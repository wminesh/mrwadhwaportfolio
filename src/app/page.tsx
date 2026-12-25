"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight } from "lucide-react";
import { AboutMeSection } from "@/components/about/AboutMeSection";
import { HeroTextInversionOverlay } from "@/components/canvas/HeroTextInversionOverlay";
import { CareerTimeline } from "@/components/experience/CareerTimeline";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ActionLink } from "@/components/ui/ActionLink";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WorkShowcase } from "@/components/work/WorkShowcase";
import {
  CAREER_TIMELINE_EVENTS,
  FLAGSHIP_CASE_STUDIES,
  PERSONAL_CASE_STUDIES,
  SITE_META,
} from "@/data/portfolio";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const HEADLINE_WORDS = SITE_META.heroHeadline.split(" ");
const WORK_TAB_EVENT = "work-tab-change";

function readWorkTab(): "work" | "personal" {
  if (typeof window === "undefined") return "work";
  return new URLSearchParams(window.location.search).get("tab") === "personal"
    ? "personal"
    : "work";
}

function subscribeWorkTab(callback: () => void): () => void {
  window.addEventListener("popstate", callback);
  window.addEventListener(WORK_TAB_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(WORK_TAB_EVENT, callback);
  };
}

function getServerWorkTab(): "work" | "personal" {
  return "work";
}

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroTrackRef = useRef<HTMLElement>(null);
  const heroStageRef = useRef<HTMLDivElement>(null);
  const heroBackdropRef = useRef<HTMLDivElement>(null);
  const heroTextWrapRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const heroScrollProgressRef = useRef(0);
  const [navVisible, setNavVisible] = useState(false);
  const workTab = useSyncExternalStore(
    subscribeWorkTab,
    readWorkTab,
    getServerWorkTab
  );

  const handleWorkTabChange = (nextTab: "work" | "personal") => {
    const url = new URL(window.location.href);
    if (nextTab === "personal") {
      url.searchParams.set("tab", "personal");
    } else {
      url.searchParams.delete("tab");
    }
    window.history.replaceState(
      window.history.state,
      "",
      `${url.pathname}${url.search}${url.hash}`
    );
    window.dispatchEvent(new Event(WORK_TAB_EVENT));
  };

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const heroTrack = heroTrackRef.current;

      if (prefersReducedMotion) {
        if (heroTrack) {
          ScrollTrigger.create({
            trigger: heroTrack,
            start: "bottom 65%",
            onEnter: () => setNavVisible(true),
            onLeaveBack: () => setNavVisible(false),
          });
        }
        return;
      }

      const syncHeroAtProgress = (p: number) => {
        heroScrollProgressRef.current = p;

        if (p >= 0.95) {
          setNavVisible(true);
        } else if (p < 0.88) {
          setNavVisible(false);
        }

        if (eyebrowRef.current) {
          eyebrowRef.current.style.opacity = String(Math.max(0, 1 - p / 0.14));
        }

        if (headlineRef.current) {
          const textAlpha =
            p < 0.18 ? 1 : Math.max(0, 1 - (p - 0.18) / 0.32);
          headlineRef.current.style.opacity = textAlpha.toFixed(3);
        }

        if (heroBackdropRef.current) {
          heroBackdropRef.current.style.opacity = p >= 0.52 ? "0" : "1";
        }

        if (heroTextWrapRef.current) {
          heroTextWrapRef.current.style.visibility =
            p >= 0.52 ? "hidden" : "visible";
        }

        if (heroStageRef.current) {
          const uncovered = p >= 0.54;
          heroStageRef.current.style.pointerEvents = uncovered ? "none" : "auto";
          heroStageRef.current.style.cursor = uncovered ? "auto" : "none";
        }
      };

      if (window.scrollY <= 40) {
        gsap.from("[data-hero-reveal]", {
          y: 18,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform,opacity",
          onComplete: () => syncHeroAtProgress(heroScrollProgressRef.current),
        });

        gsap.from("[data-hero-char]", {
          y: 28,
          opacity: 0,
          duration: 0.72,
          stagger: 0.048,
          delay: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          onComplete: () => syncHeroAtProgress(heroScrollProgressRef.current),
        });
      }

      if (heroTrack) {
        const heroTrigger = ScrollTrigger.create({
          trigger: heroTrack,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            syncHeroAtProgress(self.progress);
          },
        });
        syncHeroAtProgress(heroTrigger.progress);
      }

      gsap.utils
        .toArray<HTMLElement>("[data-section-reveal]")
        .forEach((sectionEl) => {
          gsap.from(sectionEl, {
            y: 20,
            opacity: 0,
            duration: 0.55,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 86%",
              once: true,
            },
          });
        });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="relative min-h-screen bg-canvas">
      <SiteHeader hidden={!navVisible} />

      <main>
        <div className="relative">
          {/* Sticky Hero + Scroll Membrane Curtain */}
          <section
            ref={heroTrackRef}
            className="relative z-20 -mt-[var(--site-header-height)] w-full pointer-events-none motion-safe:h-[145vh]"
          >
            <div
              ref={heroStageRef}
              className="pointer-events-auto relative flex w-full cursor-none flex-col justify-center overflow-hidden motion-safe:sticky motion-safe:top-0 motion-safe:h-screen motion-reduce:min-h-[85vh]"
            >
              <div
                ref={heroBackdropRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 bg-canvas"
              />

              <HeroTextInversionOverlay
                headlineRef={headlineRef}
                scrollProgressRef={heroScrollProgressRef}
              />

              <div
                ref={heroTextWrapRef}
                className="relative z-10 w-full px-5 pt-[var(--site-header-height)] sm:px-8 lg:px-12"
              >
                <p
                  ref={eyebrowRef}
                  data-hero-reveal
                  className="mb-3 max-w-2xl font-sans text-base leading-snug font-medium tracking-tight text-ink-secondary sm:mb-4 sm:text-xl"
                >
                  {SITE_META.heroEyebrow}
                </p>

                <h1
                  ref={headlineRef}
                  aria-label={SITE_META.heroHeadline}
                  className="-ml-[0.04em] w-full whitespace-nowrap font-display text-[clamp(3.15rem,15.2vw,18rem)] leading-[0.86] tracking-[0.01em] text-ink-primary will-change-transform"
                >
                  {HEADLINE_WORDS.map((word, idx) => (
                    <span key={`${word}-${idx}`}>
                      <span data-word aria-hidden="true" className="inline-block">
                        {Array.from(word).map((char, charIdx) => (
                          <span
                            key={`${word}-${idx}-${charIdx}`}
                            data-hero-char
                            className="inline-block will-change-transform"
                          >
                            {char}
                          </span>
                        ))}
                      </span>
                      {idx < HEADLINE_WORDS.length - 1 ? " " : ""}
                    </span>
                  ))}
                </h1>
              </div>
            </div>
          </section>

          {/* Directly behind the receding blob curtain: About Me + Proof Metrics */}
          <AboutMeSection />
        </div>

        <div className="relative z-30">
          <section id="work" className="mt-16 scroll-mt-20 sm:mt-24">
            <div className="mx-auto max-w-6xl px-6">
              <div data-section-reveal>
                <SectionHeader
                  index="01"
                  label="SELECTED WORK"
                  title="Learn More About My Work"
                  aside={
                    workTab === "personal"
                      ? "Tools and side builds made for my own routines."
                      : "Shipped bets across Lowe's, Byju's, HealthQ, and Tynker."
                  }
                />
              </div>

              <div className="mb-6 flex items-center justify-start">
                <div
                  role="tablist"
                  aria-label="Project type"
                  className="inline-flex border border-hairline bg-surface/80 p-1 backdrop-blur-sm"
                >
                  {(
                    [
                      { id: "work", label: "Work" },
                      { id: "personal", label: "Personal" },
                    ] as const
                  ).map((tab) => {
                    const isActive = workTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        data-sound-select="tick"
                        data-sound-volume="0.5"
                        onClick={() => handleWorkTabChange(tab.id)}
                        className={`cursor-pointer px-4 py-1.5 font-mono text-xs tracking-widest uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${
                          isActive
                            ? "bg-signal font-medium text-canvas"
                            : "text-ink-secondary hover:text-ink-primary"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mx-auto max-w-[88rem] px-6">
              <WorkShowcase
                key={workTab}
                studies={
                  workTab === "personal"
                    ? PERSONAL_CASE_STUDIES
                    : FLAGSHIP_CASE_STUDIES
                }
              />
            </div>
          </section>

          <div className="mx-auto max-w-6xl px-6">
            <section id="experience" className="mt-16 scroll-mt-20 sm:mt-24">
              <div data-section-reveal>
                <SectionHeader
                  index="02"
                  label="CAREER CONSOLE"
                  title="Experience & Credentials"
                  aside="10+ years across retail systems, EdTech, and growth."
                />
              </div>
              <CareerTimeline events={CAREER_TIMELINE_EVENTS} />
            </section>

            <section
              id="contact"
              data-section-reveal
              className="mt-16 pb-10 sm:mt-24"
            >
              <div className="border border-hairline bg-surface/80 p-8 backdrop-blur-sm sm:p-12">
                <p className="font-mono text-xs tracking-widest text-signal uppercase">
                  [03 {"//"} NEXT STEP]
                </p>
                <h2 className="mt-3 max-w-2xl font-display text-4xl leading-none tracking-wide text-ink-primary sm:text-6xl">
                  Let&apos;s talk shop.
                </h2>
                <p className="mt-3 max-w-md font-serif text-lg italic text-ink-secondary">
                  {SITE_META.location} · {SITE_META.phone}
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <ActionLink
                    href={`mailto:${SITE_META.email}`}
                    variant="primary"
                  >
                    Email {SITE_META.email}
                    <ArrowUpRight className="h-4 w-4" />
                  </ActionLink>
                  <CopyEmailButton email={SITE_META.email} />
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
