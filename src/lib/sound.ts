/* Lightweight Web Audio UI sound engine (zero dependencies, SSR-safe).
   Synthesizes short tactile cues (`click`, `tick`) and delegates declarative
   `data-sound-{hover,press,select,toggle,typing}` attributes on the document. */

export type SoundName = "click" | "tick";

export const sounds: SoundName[] = ["click", "tick"];

const SOUND_STORAGE_KEY = "ui-sound";
let enabled = true;
let soundHydrated = false;
let master = 0.5;
let ctx: AudioContext | null = null;
const normalizedOutputs = new WeakMap<AudioContext, AudioNode>();
const enabledListeners = new Set<() => void>();

function hydrateEnabled(): void {
  if (soundHydrated || typeof window === "undefined") return;
  soundHydrated = true;
  try {
    enabled = window.localStorage.getItem(SOUND_STORAGE_KEY) !== "off";
  } catch {
    enabled = true;
  }
}

export function isEnabled(): boolean {
  hydrateEnabled();
  return enabled;
}

export function subscribeEnabled(listener: () => void): () => void {
  enabledListeners.add(listener);
  return () => {
    enabledListeners.delete(listener);
  };
}

export function setEnabled(on: boolean): void {
  soundHydrated = true;
  enabled = on;
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, on ? "on" : "off");
  } catch {
    // Storage unavailable; toggle still works in-memory.
  }
  enabledListeners.forEach((listener) => listener());
}

export function setVolume(v: number): void {
  master = Math.min(1, Math.max(0, v));
}

function audioCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  type WithWebkit = typeof window & { webkitAudioContext?: typeof AudioContext };
  const Ctor = window.AudioContext ?? (window as WithWebkit).webkitAudioContext;
  if (!Ctor) return null;
  if (!ctx) ctx = new Ctor();
  if (ctx.state === "suspended") void ctx.resume().catch(() => {});
  return ctx;
}

function normalizedOutput(c: AudioContext): AudioNode {
  const existing = normalizedOutputs.get(c);
  if (existing) return existing;
  const leveler = c.createDynamicsCompressor();
  leveler.threshold.value = -34;
  leveler.knee.value = 20;
  leveler.ratio.value = 6;
  leveler.attack.value = 0.003;
  leveler.release.value = 0.18;
  const makeup = c.createGain();
  makeup.gain.value = 1.6;
  const limiter = c.createDynamicsCompressor();
  limiter.threshold.value = -2;
  limiter.knee.value = 0;
  limiter.ratio.value = 20;
  limiter.attack.value = 0.001;
  limiter.release.value = 0.08;
  leveler.connect(makeup).connect(limiter).connect(c.destination);
  normalizedOutputs.set(c, leveler);
  return leveler;
}

export async function unlock(): Promise<boolean> {
  const c = audioCtx();
  if (!c) return false;
  if (c.state !== "running") {
    try {
      await c.resume();
    } catch {}
  }
  return (c.state as AudioContextState) === "running";
}

type ToneOpts = {
  freq: number;
  to?: number;
  type?: OscillatorType;
  at?: number;
  dur?: number;
  attack?: number;
  gain?: number;
};

function tone(c: AudioContext, t0: number, o: ToneOpts): void {
  const {
    freq,
    to,
    type = "sine",
    at = 0,
    dur = 0.2,
    attack = 0.005,
    gain = 0.15,
  } = o;
  const osc = c.createOscillator();
  const g = c.createGain();
  const start = t0 + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (to) osc.frequency.exponentialRampToValueAtTime(Math.max(1, to), start + dur);
  g.gain.setValueAtTime(0.0001, start);
  g.gain.linearRampToValueAtTime(gain * master, start + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(g).connect(normalizedOutput(c));
  osc.start(start);
  osc.stop(start + dur + 0.03);
}

function noise(
  c: AudioContext,
  t0: number,
  o: {
    at?: number;
    dur?: number;
    gain?: number;
    type?: BiquadFilterType;
    freq?: number;
    q?: number;
  }
): void {
  const {
    at = 0,
    dur = 0.12,
    gain = 0.08,
    type = "lowpass",
    freq = 1400,
    q = 0.7,
  } = o;
  const start = t0 + at;
  const frames = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, frames, c.sampleRate);
  const data = buf.getChannelData(0);
  let seed = 1337;
  for (let i = 0; i < frames; i++) {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    data[i] = (seed / 0x40000000 - 1) * (1 - i / frames);
  }
  const src = c.createBufferSource();
  src.buffer = buf;
  const filter = c.createBiquadFilter();
  filter.type = type;
  filter.frequency.value = freq;
  filter.Q.value = q;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, start);
  g.gain.linearRampToValueAtTime(gain * master, start + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  src.connect(filter).connect(g).connect(normalizedOutput(c));
  src.start(start);
  src.stop(start + dur + 0.02);
}

const PLAYERS: Record<SoundName, (c: AudioContext, t: number, v: number) => void> = {
  click(c, t, v) {
    noise(c, t, { dur: 0.009, gain: 0.105 * v, type: "highpass", freq: 4200 });
    tone(c, t, {
      freq: 2350,
      type: "square",
      dur: 0.008,
      attack: 0.001,
      gain: 0.045 * v,
    });
  },
  tick(c, t, v) {
    tone(c, t, {
      freq: 2100,
      type: "square",
      dur: 0.02,
      attack: 0.001,
      gain: 0.07 * v,
    });
    noise(c, t, { dur: 0.02, gain: 0.03 * v, type: "highpass", freq: 3000 });
  },
};

export function play(
  name: SoundName = "click",
  options?: { volume?: number }
): void {
  hydrateEnabled();
  if (!enabled) return;
  const player = PLAYERS[name];
  if (!player) return;
  const c = audioCtx();
  if (!c) return;
  const vol = options?.volume ?? 1;
  try {
    player(c, c.currentTime, Math.min(1, Math.max(0, vol)));
  } catch {
    // Blocked autoplay -> silent no-op
  }
}

const DEFAULT_CUE: Record<string, SoundName> = {
  hover: "click",
  press: "click",
  select: "click",
  toggle: "click",
  typing: "click",
};

let boundDoc = false;
let lastHoverEl: Element | null = null;
let lastHoverAt = 0;

function elementVolume(el: Element): { volume: number } | undefined {
  const raw = el.getAttribute("data-sound-volume");
  if (raw === null || raw.trim() === "") return undefined;
  const value = Number(raw);
  return Number.isFinite(value)
    ? { volume: Math.min(1, Math.max(0, value)) }
    : undefined;
}

export function bind(root?: ParentNode): void {
  if (typeof document === "undefined") return;
  hydrateEnabled();
  const target: Document | Element = (root ?? document) as Document | Element;
  if (!root) {
    if (boundDoc) return;
    boundDoc = true;
  }

  const fireFor = (attr: string, e: Event, fine: boolean) => {
    if (fine && (e as PointerEvent).pointerType === "touch") return;
    const el = (e.target as Element | null)?.closest?.(
      `[data-sound-${attr}]`
    );
    if (!el) return;
    const fire = () => {
      const volume = elementVolume(el);
      const checked =
        el instanceof HTMLInputElement
          ? el.checked
          : el.getAttribute("aria-checked") === "true";
      const isCheckbox =
        (el instanceof HTMLInputElement &&
          el.type === "checkbox" &&
          el.getAttribute("role") !== "switch") ||
        el.getAttribute("role") === "checkbox";
      if (attr === "toggle" && isCheckbox && !checked) return;
      play(
        (el.getAttribute(`data-sound-${attr}`) || DEFAULT_CUE[attr]) as SoundName,
        volume
      );
    };
    if (attr === "toggle") queueMicrotask(fire);
    else fire();
  };

  target.addEventListener("pointerover", (e) => {
    if ((e as PointerEvent).pointerType === "touch") return;
    const el =
      (e.target as Element | null)?.closest?.("[data-sound-hover]") ?? null;
    if (!el) {
      lastHoverEl = null;
      return;
    }
    if (el === lastHoverEl) return;
    lastHoverEl = el;
    const cue = (el.getAttribute("data-sound-hover") ||
      DEFAULT_CUE.hover) as SoundName;
    const now = Date.now();
    if (now - lastHoverAt < 150) return;
    lastHoverAt = now;
    play(cue, elementVolume(el));
  });

  target.addEventListener("pointerdown", (e) => fireFor("press", e, false));
  target.addEventListener("click", (e) => fireFor("select", e, false));
  target.addEventListener("click", (e) => fireFor("toggle", e, false));
  target.addEventListener("keydown", (e) => {
    const key = e as KeyboardEvent;
    if (key.metaKey || key.ctrlKey || key.altKey) return;
    if (
      key.key.length !== 1 &&
      !["Backspace", "Delete", "Enter"].includes(key.key)
    ) {
      return;
    }
    if (key.repeat) return;
    void unlock();
    fireFor("typing", e, false);
  });
}
