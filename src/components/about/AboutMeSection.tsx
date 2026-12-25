"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ABOUT_ME_DATA, type AboutMeData } from "@/data/portfolio";
import { gsap, useGSAP } from "@/lib/gsap";

interface TypewriterBioProps {
  paragraphs: string[];
  play: boolean;
  onCompleteChange?: (done: boolean) => void;
}

/**
 * Zero-reflow sequential typewriter reveal for About Me bio paragraphs.
 * Uses an invisible in-flow copy to lock height and replays whenever `play` cycles.
 */
function TypewriterBio({
  paragraphs,
  play,
  onCompleteChange,
}: TypewriterBioProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const paraRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cursorRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const totalChars = useMemo(
    () => paragraphs.reduce((sum, p) => sum + p.length, 0),
    [paragraphs]
  );

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const setAllFull = () => {
        paragraphs.forEach((text, idx) => {
          const pEl = paraRefs.current[idx];
          const cEl = cursorRefs.current[idx];
          if (pEl) pEl.textContent = text;
          if (cEl) cEl.style.display = "none";
        });
        onCompleteChange?.(true);
      };

      const setAllEmpty = () => {
        paragraphs.forEach((_, idx) => {
          const pEl = paraRefs.current[idx];
          const cEl = cursorRefs.current[idx];
          if (pEl) pEl.textContent = "";
          if (cEl) cEl.style.display = "none";
        });
        onCompleteChange?.(false);
      };

      if (prefersReducedMotion) {
        setAllFull();
        return;
      }

      if (!play) {
        setAllEmpty();
        return;
      }

      setAllEmpty();
      const tracker = { chars: 0 };
      const duration = Math.min(2.4, Math.max(1.2, totalChars * 0.0085));

      gsap.to(tracker, {
        chars: totalChars,
        duration,
        ease: "none",
        onUpdate: () => {
          let remaining = Math.floor(tracker.chars);
          let activeIdx = paragraphs.length - 1;

          for (let i = 0; i < paragraphs.length; i++) {
            const full = paragraphs[i];
            const pEl = paraRefs.current[i];
            if (!pEl) continue;

            if (remaining <= 0) {
              pEl.textContent = "";
            } else if (remaining >= full.length) {
              pEl.textContent = full;
              remaining -= full.length;
              if (i < paragraphs.length - 1 && remaining > 0) {
                activeIdx = i + 1;
              } else {
                activeIdx = i;
              }
            } else {
              pEl.textContent = full.slice(0, remaining);
              activeIdx = i;
              remaining = 0;
            }
          }

          cursorRefs.current.forEach((cEl, idx) => {
            if (!cEl) return;
            cEl.style.display = idx === activeIdx ? "inline-block" : "none";
          });
        },
        onComplete: () => {
          setAllFull();
        },
      });
    },
    { scope: wrapRef, dependencies: [play, paragraphs, totalChars] }
  );

  return (
    <div
      ref={wrapRef}
      className="relative mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg"
    >
      {/* Invisible layout spacer locking exact card height */}
      <div aria-hidden="true" className="invisible select-none space-y-3.5">
        {paragraphs.map((line) => (
          <p key={`spacer-${line}`}>{line}</p>
        ))}
      </div>

      {/* Live typed overlay */}
      <div className="absolute inset-0 space-y-3.5">
        {paragraphs.map((line, idx) => (
          <p key={`typed-${line}`}>
            <span
              ref={(el) => {
                paraRefs.current[idx] = el;
              }}
            />
            <span
              ref={(el) => {
                cursorRefs.current[idx] = el;
              }}
              aria-hidden="true"
              className="ml-0.5 hidden h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-signal"
            />
          </p>
        ))}
      </div>
    </div>
  );
}

interface AboutMeSectionProps {
  data?: AboutMeData;
}

/**
 * Sticky scroll-driven "About Me" section directly behind the receding hero blob curtain.
 * Features a dimmed full-bleed keyword wall behind a centered About Me card
 * with a replayable bio typewriter reveal and scroll-scrubbed facts.
 */
export function AboutMeSection({
  data = ABOUT_ME_DATA,
}: AboutMeSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const factsWrapRef = useRef<HTMLDListElement>(null);
  const scrollProgressRef = useRef(0);
  const bioDoneRef = useRef(false);
  const anchorProgressRef = useRef<number | null>(null);
  const factsShownRef = useRef(false);
  const [proofPlayed, setProofPlayed] = useState(false);
  const [bioDone, setBioDone] = useState(false);

  const syncFactsReveal = useCallback((p: number) => {
    const el = factsWrapRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.opacity = "1";
      el.style.transform = "translate3d(0, 0, 0)";
      return;
    }

    if (!bioDoneRef.current) {
      factsShownRef.current = false;
      el.style.opacity = "0";
      el.style.transform = "translate3d(0, 12px, 0)";
      return;
    }

    if (factsShownRef.current || p >= 0.8) {
      factsShownRef.current = true;
      el.style.opacity = "1";
      el.style.transform = "translate3d(0, 0, 0)";
      return;
    }

    if (anchorProgressRef.current === null) {
      anchorProgressRef.current = p;
    }

    const start = anchorProgressRef.current;
    const end = Math.min(0.88, start + 0.25);
    const span = Math.max(0.08, end - start);
    const localP = Math.min(1, Math.max(0, (p - start) / span));
    if (localP >= 0.99) {
      factsShownRef.current = true;
    }
    el.style.opacity = localP.toFixed(3);
    el.style.transform = `translate3d(0, ${((1 - localP) * 12).toFixed(1)}px, 0)`;
  }, []);

  useEffect(() => {
    bioDoneRef.current = bioDone;
    if (!bioDone) {
      anchorProgressRef.current = null;
      factsShownRef.current = false;
    }
    syncFactsReveal(scrollProgressRef.current);
  }, [bioDone, syncFactsReveal]);

  useGSAP(
    () => {
      const container = containerRef.current;
      const stage = stageRef.current;
      if (!container || !stage) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) return;

      const rowEls = gsap.utils.toArray<HTMLElement>("[data-kw-row]", stage);
      const cardEl = stage.querySelector<HTMLElement>("[data-about-card]");
      const revealTargets = cardEl ? [cardEl] : [];

      if (revealTargets.length > 0) {
        gsap.set(revealTargets, { opacity: 0, y: 16 });
      }

      let isRevealed = false;
      const revealCards = () => {
        if (isRevealed || revealTargets.length === 0) return;
        isRevealed = true;
        setProofPlayed(true);
        gsap.to(revealTargets, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
          overwrite: "auto",
        });
      };

      const hideCards = () => {
        if (!isRevealed || revealTargets.length === 0) return;
        isRevealed = false;
        setProofPlayed(false);
        setBioDone(false);
        bioDoneRef.current = false;
        anchorProgressRef.current = null;
        factsShownRef.current = false;
        gsap.to(revealTargets, {
          opacity: 0,
          y: 16,
          duration: 0.35,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
            if (self.progress >= 0.24) {
              revealCards();
            } else if (self.progress < 0.14) {
              hideCards();
            }
            syncFactsReveal(self.progress);
          },
        },
      });

      // Very slow, constant alternating marquee independent of scroll
      rowEls.forEach((row, idx) => {
        const dir = Number(row.dataset.dir ?? "1");
        const fromPct = dir === 1 ? -50 : 0;
        const toPct = dir === 1 ? 0 : -50;
        const duration = idx === 1 ? 72 : 88;
        const tween = gsap.fromTo(
          row,
          { xPercent: fromPct },
          {
            xPercent: toPct,
            ease: "none",
            duration,
            repeat: -1,
          }
        );
        // Stagger starting phase so rows never align
        tween.progress((idx * 0.31 + 0.12) % 1);
      });
    },
    { scope: containerRef }
  );

  const srSummary = `${data.rows
    .map((r) => r.words.join(". ") + ".")
    .join(" ")} ${data.resolvedIntro} ${data.card.heading}. ${data.card.bio.join(
    " "
  )}`;

  return (
    <section
      ref={containerRef}
      id="about"
      aria-label={data.label}
      className="relative z-10 w-full bg-canvas motion-safe:-mt-[145vh] motion-safe:h-[185vh] motion-safe:sm:h-[200vh]"
    >
      {/* Screen-reader representation of keywords + bio */}
      <p className="sr-only">{srSummary}</p>

      {/* Sticky stage for motion-safe; static flow for prefers-reduced-motion */}
      <div
        ref={stageRef}
        className="relative flex w-full items-center overflow-hidden motion-safe:sticky motion-safe:top-[var(--site-header-height)] motion-safe:h-[calc(100vh-var(--site-header-height))] motion-reduce:py-16"
      >
        {/* Faint dot-grid background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(var(--ink-muted) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

        {/* Low-opacity Full-Bleed 3-Row Keyword Wall (always visible behind) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 flex flex-col justify-center select-none"
        >
          <div className="space-y-3 sm:space-y-4 motion-reduce:hidden">
            {data.rows.map((row) => {
              const halfWords = [...row.words, ...row.words];
              return (
                <div
                  key={row.id}
                  data-kw-row
                  data-tone={row.tone}
                  data-dir={row.direction}
                  className={`flex w-max items-baseline whitespace-nowrap font-sans text-[clamp(2.5rem,7.8vw,6.75rem)] leading-[0.95] font-semibold tracking-tight will-change-transform ${
                    row.tone === "bright"
                      ? "text-ink-primary/25"
                      : "text-ink-primary/14"
                  }`}
                >
                  {[0, 1].map((copyIdx) => (
                    <div
                      key={`${row.id}-copy-${copyIdx}`}
                      className="flex shrink-0 items-baseline gap-6 pr-6 sm:gap-9 sm:pr-9"
                    >
                      {halfWords.map((word, idx) => (
                        <span key={`${row.id}-${copyIdx}-${word}-${idx}`}>
                          {word}
                          <span
                            className={
                              row.tone === "bright"
                                ? "text-signal/70"
                                : "text-signal/45"
                            }
                          >
                            .
                          </span>
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>

          {/* Reduced-motion static dimmed keyword stack */}
          <div className="mx-auto hidden w-full max-w-6xl space-y-2 px-6 motion-reduce:block">
            {data.rows.map((row) => (
              <p
                key={`static-${row.id}`}
                className={`font-sans text-2xl font-semibold tracking-tight sm:text-4xl ${
                  row.tone === "bright"
                    ? "text-ink-primary/25"
                    : "text-ink-primary/14"
                }`}
              >
                {row.words.map((word, idx) => (
                  <span key={`${row.id}-s-${word}-${idx}`} className="mr-4">
                    {word}
                    <span className="text-signal/55">.</span>
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>

        {/* Balanced veil keeping the 3-row keyword wall visible across both halves */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-canvas/35"
        />

        {/* Right-half Foreground: Taller About Me Card */}
        <div className="relative z-20 mx-auto flex w-full max-w-6xl justify-end px-6 py-6">
          <div
            data-about-card
            className="flex w-full flex-col justify-between border border-hairline border-l-2 border-l-signal bg-surface/90 px-7 py-10 backdrop-blur-md will-change-transform sm:px-9 sm:py-12 lg:min-h-[540px] lg:w-1/2 lg:px-10 lg:py-14 motion-reduce:opacity-100"
          >
            <div>
              <h2 className="font-display text-5xl leading-[0.94] tracking-wide text-ink-primary sm:text-6xl">
                {data.resolvedIntro}
              </h2>

              <TypewriterBio
                paragraphs={data.card.bio}
                play={proofPlayed}
                onCompleteChange={setBioDone}
              />
            </div>

            <dl
              ref={factsWrapRef}
              style={{ opacity: 0, transform: "translate3d(0, 12px, 0)" }}
              className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-hairline pt-6 will-change-transform motion-reduce:translate-y-0 motion-reduce:opacity-100"
            >
              {data.card.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-mono text-[11px] tracking-widest text-ink-muted uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 font-mono text-xs font-medium tracking-wider text-ink-primary uppercase sm:text-[13px]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
