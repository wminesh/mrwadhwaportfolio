"use client";

import { type RefObject, useEffect, useRef } from "react";

interface HeroTextInversionOverlayProps {
  headlineRef: RefObject<HTMLHeadingElement | null>;
  scrollProgressRef: RefObject<number>;
  className?: string;
}

interface WordBox {
  text: string;
  x: number;
  y: number;
}

const AMOEBA_POINTS = 48;
const DOT_GRID_SPACING = 24;
const IDLE_TIMEOUT_MS = 2400;
const TRAIL_LOBES = 7;
const LATTICE_SPACING = 34;
const LATTICE_BLEED = 24;

function drawTelemetryLattice(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  headX: number,
  headY: number,
  elapsed: number,
  color: string
) {
  const spanW = width + LATTICE_BLEED * 2;
  const spanH = height + LATTICE_BLEED * 2;
  const cols = Math.max(2, Math.ceil(spanW / LATTICE_SPACING) + 1);
  const rows = Math.max(2, Math.ceil(spanH / LATTICE_SPACING) + 1);
  const cellW = spanW / (cols - 1);
  const cellH = spanH / (rows - 1);

  const gridPts: { x: number; y: number }[][] = [];
  for (let r = 0; r < rows; r++) {
    const row: { x: number; y: number }[] = [];
    for (let c = 0; c < cols; c++) {
      const bx = -LATTICE_BLEED + c * cellW;
      const by = -LATTICE_BLEED + r * cellH;
      const dist = Math.hypot(bx - headX, by - headY);
      const lift = Math.max(0, 1 - dist / 125) * 8;
      const wave =
        Math.sin(c * 0.65 + elapsed * 1.6) * 2.8 +
        Math.cos(r * 0.7 + elapsed * 1.2) * 2.8;
      row.push({ x: bx, y: by - wave - lift });
    }
    gridPts.push(row);
  }

  ctx.save();
  ctx.globalCompositeOperation = "source-atop";
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const p = gridPts[r][c];
      if (c < cols - 1) {
        const right = gridPts[r][c + 1];
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(right.x, right.y);
      }
      if (r < rows - 1) {
        const down = gridPts[r + 1][c];
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(down.x, down.y);
      }
    }
  }
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.beginPath();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if ((r + c) % 3 !== 0) continue;
      const p = gridPts[r][c];
      ctx.moveTo(p.x + 2, p.y);
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    }
  }
  ctx.fill();

  ctx.beginPath();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if ((r + c) % 3 === 0) continue;
      const p = gridPts[r][c];
      ctx.moveTo(p.x + 1.2, p.y);
      ctx.arc(p.x, p.y, 1.2, 0, Math.PI * 2);
    }
  }
  ctx.fill();
  ctx.restore();
}

function drawAmoebaContour(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  angle: number,
  elapsed: number,
  wobbleAmp: number,
  pseudopodAmp: number
) {
  const pts: { x: number; y: number }[] = new Array(AMOEBA_POINTS);
  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);

  for (let i = 0; i < AMOEBA_POINTS; i++) {
    const theta = (i / AMOEBA_POINTS) * Math.PI * 2;
    const baseWave =
      Math.sin(theta * 2 + elapsed * 1.15) * wobbleAmp +
      Math.cos(theta * 3 - elapsed * 0.85 + 1.1) * (wobbleAmp * 0.72) +
      Math.sin(theta * 5 + elapsed * 0.65 + 2.3) * (wobbleAmp * 0.38);

    const pseudopods =
      pseudopodAmp > 0
        ? (Math.sin(theta * 4 - elapsed * 1.6 + 0.6) * 0.6 +
            Math.cos(theta * 6 + elapsed * 1.3) * 0.4) *
          pseudopodAmp
        : 0;

    const scale = 1 + baseWave + pseudopods;
    const lx = Math.cos(theta) * rx * scale;
    const ly = Math.sin(theta) * ry * scale;

    pts[i] = {
      x: cx + lx * cosA - ly * sinA,
      y: cy + lx * sinA + ly * cosA,
    };
  }

  ctx.beginPath();
  for (let i = 0; i < AMOEBA_POINTS; i++) {
    const p0 = pts[(i - 1 + AMOEBA_POINTS) % AMOEBA_POINTS];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % AMOEBA_POINTS];
    const p3 = pts[(i + 2) % AMOEBA_POINTS];

    if (i === 0) {
      ctx.moveTo(p1.x, p1.y);
    }
    ctx.bezierCurveTo(
      p1.x + (p2.x - p0.x) / 6,
      p1.y + (p2.y - p0.y) / 6,
      p2.x - (p3.x - p1.x) / 6,
      p2.y - (p3.y - p1.y) / 6,
      p2.x,
      p2.y
    );
  }
  ctx.closePath();
}

/**
 * Dual-canvas hero interaction layer:
 * 1. Single-pitch, single-color background telemetry dot-grid (`z-0`).
 * 2. Foreground organic spring-physics blob (`z-20`) with position-only cursor tracking,
 *    velocity-responsive trailing tail, idle sine-harmonic drift, consistent headline letter
 *    inversion, and scroll membrane wipe.
 */
export function HeroTextInversionOverlay({
  headlineRef,
  scrollProgressRef,
  className = "",
}: HeroTextInversionOverlayProps) {
  const dotCanvasRef = useRef<HTMLCanvasElement>(null);
  const blobCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const dotCanvas = dotCanvasRef.current;
    const blobCanvas = blobCanvasRef.current;
    const headline = headlineRef.current;
    if (!dotCanvas || !blobCanvas || !headline) return;

    const host = blobCanvas.parentElement;
    if (!host) return;

    const dctx = dotCanvas.getContext("2d");
    const bctx = blobCanvas.getContext("2d");
    if (!dctx || !bctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let fontString = "";
    let letterSpacing = "0px";
    let words: WordBox[] = [];
    let isHalftone =
      document.documentElement.getAttribute("data-style") === "halftone";

    let mouseActive = false;
    let lastMoveTime = -1e9;
    const target = { x: 0, y: 0 };
    const anchor = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    const vel = { x: 0, y: 0 };
    const trail = Array.from({ length: TRAIL_LOBES }, () => ({ x: 0, y: 0 }));
    let currentRadius = 24;
    let idleRadius = 24;
    let lastHeadLeft = 0;
    let lastHeadTop = 0;
    let isInView = true;
    let rafId = 0;
    const startTime = performance.now();
    let lastNow = startTime;

    const measureWords = () => {
      const hostRect = host.getBoundingClientRect();
      const cs = getComputedStyle(headline);
      const fontSizePx = parseFloat(cs.fontSize) || 72;

      fontString = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      letterSpacing = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;

      bctx.font = fontString;
      const metrics = bctx.measureText("H");
      const fontAscent = metrics.fontBoundingBoxAscent || fontSizePx * 0.88;
      const fontDescent = metrics.fontBoundingBoxDescent || fontSizePx * 0.12;
      const naturalFontBox = fontAscent + fontDescent;

      const headRect = headline.getBoundingClientRect();
      lastHeadLeft = headRect.left - hostRect.left;
      lastHeadTop = headRect.top - hostRect.top;

      const charEls = headline.querySelectorAll<HTMLElement>("[data-hero-char]");
      const wordEls = headline.querySelectorAll<HTMLElement>("[data-word]");
      const glyphEls = charEls.length > 0 ? charEls : wordEls;

      words = Array.from(glyphEls).map((el) => {
        const box = el.getBoundingClientRect();
        const rawText = el.textContent ?? "";
        const halfLeading = (box.height - naturalFontBox) / 2;
        return {
          text:
            cs.textTransform === "uppercase"
              ? rawText.toUpperCase()
              : rawText,
          x: box.left - hostRect.left,
          y: box.top - hostRect.top + fontAscent + halfLeading,
        };
      });

      idleRadius = Math.max(14, Math.min(30, fontSizePx * 0.115));
      const lastWordEl = wordEls[wordEls.length - 1];
      if (lastWordEl && hostRect.width > 0) {
        const lastBox = lastWordEl.getBoundingClientRect();
        const lastHalfLeading = (lastBox.height - naturalFontBox) / 2;
        anchor.x = Math.min(
          hostRect.width - idleRadius - 10,
          lastBox.right - hostRect.left + idleRadius * 1.1
        );
        anchor.y =
          lastBox.top -
          hostRect.top +
          fontAscent +
          lastHalfLeading -
          idleRadius * 0.82;
      } else {
        anchor.x = hostRect.width * 0.88;
        anchor.y = hostRect.height * 0.56;
      }
    };

    const measure = () => {
      const hostRect = host.getBoundingClientRect();
      width = Math.max(hostRect.width, 1);
      height = Math.max(hostRect.height, 1);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      dotCanvas.width = Math.round(width * dpr);
      dotCanvas.height = Math.round(height * dpr);
      blobCanvas.width = Math.round(width * dpr);
      blobCanvas.height = Math.round(height * dpr);

      measureWords();

      if (pos.x === 0 && pos.y === 0) {
        pos.x = anchor.x;
        pos.y = anchor.y;
        target.x = pos.x;
        target.y = pos.y;
        for (let i = 0; i < TRAIL_LOBES; i++) {
          trail[i].x = pos.x;
          trail[i].y = pos.y;
        }
        currentRadius = idleRadius;
      }
    };

    const drawFrame = (now: number) => {
      if (width === 0 || height === 0) return;

      const dt = Math.min(0.032, Math.max(0.001, (now - lastNow) * 0.001));
      lastNow = now;
      const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;
      const scrollP = Math.min(1, Math.max(0, scrollProgressRef.current ?? 0));

      // Re-sync glyph coordinates during entrance animation or if headline shifted
      const hostRect = host.getBoundingClientRect();
      const headRect = headline.getBoundingClientRect();
      if (
        elapsed < 1.6 ||
        Math.abs(headRect.left - hostRect.left - lastHeadLeft) > 0.5 ||
        Math.abs(headRect.top - hostRect.top - lastHeadTop) > 0.5
      ) {
        measureWords();
      }

      const idleTimedOut =
        !mouseActive || now - lastMoveTime > IDLE_TIMEOUT_MS;
      // Keep the blob anchored at its current cursor position once scroll wipe begins
      const isIdle = idleTimedOut && scrollP <= 0.04;

      const idleGoalX = anchor.x + Math.sin(elapsed * 0.9) * 2.5;
      const idleGoalY = anchor.y + Math.cos(elapsed * 0.75) * 2;
      const goalX = isIdle ? idleGoalX : target.x;
      const goalY = isIdle ? idleGoalY : target.y;

      const activeBaseR = Math.max(64, Math.min(width, 960) * 0.084);
      const idleBaseR = idleRadius;
      const targetBaseR = isIdle ? idleBaseR : activeBaseR;

      if (prefersReducedMotion) {
        pos.x = goalX;
        pos.y = goalY;
        vel.x = 0;
        vel.y = 0;
        for (let i = 0; i < TRAIL_LOBES; i++) {
          trail[i].x = pos.x;
          trail[i].y = pos.y;
        }
        currentRadius = targetBaseR;
      } else {
        // Spring-physics tracking with tactile drag and velocity-responsive trail
        const stiffness = isIdle ? 42 : 420;
        const damping = isIdle ? 11 : 34;
        const ax = (goalX - pos.x) * stiffness - vel.x * damping;
        const ay = (goalY - pos.y) * stiffness - vel.y * damping;
        vel.x += ax * dt;
        vel.y += ay * dt;
        pos.x += vel.x * dt;
        pos.y += vel.y * dt;

        const trailHeadLerp = 1 - Math.exp(-36 * dt);
        const trailTailLerp = 1 - Math.exp(-32 * dt);
        trail[0].x += (pos.x - trail[0].x) * trailHeadLerp;
        trail[0].y += (pos.y - trail[0].y) * trailHeadLerp;
        for (let i = 1; i < TRAIL_LOBES; i++) {
          trail[i].x += (trail[i - 1].x - trail[i].x) * trailTailLerp;
          trail[i].y += (trail[i - 1].y - trail[i].y) * trailTailLerp;
        }

        const radLerp = 1 - Math.exp(-7 * dt);
        currentRadius += (targetBaseR - currentRadius) * radLerp;
      }

      // 1. Single-pitch, single-color, single-size background dot-grid
      dctx.setTransform(1, 0, 0, 1, 0, 0);
      dctx.clearRect(0, 0, dotCanvas.width, dotCanvas.height);
      dctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (scrollP < 0.52) {
        const gridFade =
          scrollP < 0.25 ? 1 : Math.max(0, 1 - (scrollP - 0.25) / 0.27);
        const dotR = 1.05;
        const influenceR = 135;

        for (
          let gx = DOT_GRID_SPACING * 0.5;
          gx < width;
          gx += DOT_GRID_SPACING
        ) {
          for (
            let gy = DOT_GRID_SPACING * 0.5;
            gy < height;
            gy += DOT_GRID_SPACING
          ) {
            const dist = Math.hypot(gx - pos.x, gy - pos.y);
            const k =
              dist < influenceR && scrollP < 0.25 ? 1 - dist / influenceR : 0;

            if (isHalftone) {
              const r = Math.round(197 - k * 55);
              const g = Math.round(197 - k * 55);
              const b = Math.round(188 - k * 52);
              dctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${gridFade.toFixed(2)})`;
            } else {
              const alpha = (0.28 + k * 0.26) * gridFade;
              dctx.fillStyle = `rgba(94, 102, 115, ${alpha.toFixed(2)})`;
            }

            dctx.beginPath();
            dctx.arc(gx, gy, dotR, 0, Math.PI * 2);
            dctx.fill();
          }
        }
      }

      // 2. Foreground Organic Amoeba Blob & Scroll Membrane Wipe
      bctx.setTransform(1, 0, 0, 1, 0, 0);
      bctx.clearRect(0, 0, blobCanvas.width, blobCanvas.height);
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const accentHex = isHalftone ? "#B83507" : "#FF5C28";
      const invertInk = isHalftone ? "#F2F2ED" : "#090A0C";

      if (scrollP < 0.58) {
        // Grow organically out of the blob's current position to 100% viewport coverage
        const swell = Math.min(1, Math.max(0, (scrollP - 0.06) / 0.46));
        const maxReach = Math.hypot(
          Math.max(pos.x, width - pos.x),
          Math.max(pos.y, height - pos.y)
        );
        const rBase =
          currentRadius + Math.pow(swell, 1.85) * maxReach * 1.15;

        const wobbleAmp =
          swell > 0.35
            ? 0.08 * (1 - (swell - 0.35) / 0.65)
            : isIdle
              ? 0.085
              : 0.1;
        const pseudopodAmp =
          swell > 0.02 && swell < 0.85 ? Math.sin(swell * Math.PI) * 0.22 : 0;

        drawAmoebaContour(
          bctx,
          pos.x,
          pos.y,
          rBase,
          rBase,
          0,
          elapsed,
          wobbleAmp,
          pseudopodAmp
        );
        bctx.fillStyle = accentHex;
        bctx.fill();

        // Trailing lobes that stretch behind the cursor at higher velocities without rotating
        const trailScale = swell < 0.15 ? 1 - swell / 0.15 : 0;
        if (trailScale > 0.01) {
          for (let i = 0; i < TRAIL_LOBES; i++) {
            const pt = trail[i];
            const dist = Math.hypot(pt.x - pos.x, pt.y - pos.y);
            if (dist < 1.5) continue;
            const t = (i + 1) / TRAIL_LOBES;
            const trailR = rBase * (0.86 - t * 0.56) * trailScale;
            bctx.beginPath();
            bctx.arc(pt.x, pt.y, trailR, 0, Math.PI * 2);
            bctx.fill();
          }
        }

        // Animated telemetry lattice inside the blob (`source-atop`), matching the work card blob
        const latticeColor = isHalftone
          ? "rgba(242, 242, 237, 0.22)"
          : "rgba(9, 10, 12, 0.20)";
        drawTelemetryLattice(
          bctx,
          width,
          height,
          pos.x,
          pos.y,
          elapsed,
          latticeColor
        );

        // Consistent inverted headline letters across the entire name (`source-atop`)
        // Fade synchronously with the DOM headline so text never vanishes abruptly mid-swell
        const textAlpha =
          scrollP < 0.18 ? 1 : Math.max(0, 1 - (scrollP - 0.18) / 0.32);
        if (textAlpha > 0.01) {
          bctx.save();
          bctx.globalCompositeOperation = "source-atop";
          bctx.globalAlpha = textAlpha;

          if ("letterSpacing" in bctx) {
            (
              bctx as CanvasRenderingContext2D & { letterSpacing: string }
            ).letterSpacing = letterSpacing;
          }
          bctx.font = fontString;
          bctx.textBaseline = "alphabetic";
          bctx.fillStyle = invertInk;

          for (let i = 0; i < words.length; i++) {
            bctx.fillText(words[i].text, words[i].x, words[i].y);
          }

          if ("letterSpacing" in bctx) {
            (
              bctx as CanvasRenderingContext2D & { letterSpacing: string }
            ).letterSpacing = "0px";
          }
          bctx.restore();
        }
      } else {
        // Organic amoeba contraction directly uncovering AboutMeSection underneath
        const clearP = Math.min(1, (scrollP - 0.58) / 0.4);
        const maxReach = Math.hypot(width, height) * 1.1;
        const rClear = Math.max(0, (1 - Math.pow(clearP, 0.85)) * maxReach);
        if (rClear > 2) {
          drawAmoebaContour(
            bctx,
            width * 0.5,
            height * 0.15 * (1 - clearP),
            rClear,
            rClear * 0.92,
            0,
            elapsed,
            0.06 * clearP,
            0
          );
          bctx.fillStyle = accentHex;
          bctx.fill();

          const latticeColor = isHalftone
            ? "rgba(242, 242, 237, 0.22)"
            : "rgba(9, 10, 12, 0.20)";
          drawTelemetryLattice(
            bctx,
            width,
            height,
            pos.x,
            pos.y,
            elapsed,
            latticeColor
          );
        }
      }

      if (!prefersReducedMotion && isInView) {
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        rafId = 0;
      }
    };

    const ensureRunning = () => {
      if (prefersReducedMotion) {
        drawFrame(performance.now());
        return;
      }
      if (rafId === 0 && isInView) {
        lastNow = performance.now();
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const hostRect = host.getBoundingClientRect();
      const px = e.clientX - hostRect.left;
      const py = e.clientY - hostRect.top;

      if (px >= 0 && px <= width && py >= 0 && py <= height) {
        if (!mouseActive) {
          // Ease in from where the cursor entered rather than flying from a parked spot
          pos.x = px;
          pos.y = py;
          vel.x = 0;
          vel.y = 0;
          for (let i = 0; i < TRAIL_LOBES; i++) {
            trail[i].x = px;
            trail[i].y = py;
          }
          currentRadius = Math.max(36, currentRadius * 0.72);
        }
        target.x = px;
        target.y = py;
        mouseActive = true;
        lastMoveTime = performance.now();
        ensureRunning();
      } else if (mouseActive) {
        mouseActive = false;
      }
    };

    const onPointerLeave = () => {
      mouseActive = false;
    };

    const styleObserver = new MutationObserver(() => {
      isHalftone =
        document.documentElement.getAttribute("data-style") === "halftone";
      if (prefersReducedMotion) {
        drawFrame(performance.now());
      }
    });
    styleObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-style"],
    });

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isInView = entry.isIntersecting;
        if (!isInView && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        } else if (isInView) {
          ensureRunning();
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(host);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onPointerLeave, {
      passive: true,
    });

    let resizeObserver: ResizeObserver | null = null;
    let disposed = false;

    const readyPromise =
      document.fonts && document.fonts.load
        ? document.fonts
            .load('1em "Bebas Neue"')
            .catch(() => undefined)
            .then(() => document.fonts.ready)
        : Promise.resolve();

    readyPromise.then(() => {
      if (disposed) return;
      measure();
      resizeObserver = new ResizeObserver(measure);
      resizeObserver.observe(host);
      resizeObserver.observe(headline);
      ensureRunning();
    });

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseleave", onPointerLeave);
      styleObserver.disconnect();
      resizeObserver?.disconnect();
      intersectionObserver.disconnect();
    };
  }, [headlineRef, scrollProgressRef]);

  return (
    <>
      <canvas
        ref={dotCanvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 h-full w-full ${className}`}
      />
      <canvas
        ref={blobCanvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-20 h-full w-full ${className}`}
      />
    </>
  );
}
