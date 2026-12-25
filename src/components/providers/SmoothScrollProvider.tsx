"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface SmoothScrollContextValue {
  scrollToSection: (sectionId: string) => void;
  scrollToElement: (elementId: string, offset?: number) => boolean;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToSection: () => {},
  scrollToElement: () => false,
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

const DEFAULT_HEADER_HEIGHT = 57;
const HEADER_SCROLL_GAP = 16;

function getHeaderScrollOffset(): number {
  if (typeof window === "undefined") {
    return -(DEFAULT_HEADER_HEIGHT + HEADER_SCROLL_GAP);
  }
  const raw = window
    .getComputedStyle(document.documentElement)
    .getPropertyValue("--site-header-height");
  const parsed = Number.parseFloat(raw);
  const height = Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_HEADER_HEIGHT;
  return -(height + HEADER_SCROLL_GAP);
}

/**
 * Syncs Lenis smooth scrolling with GSAP's ticker and ScrollTrigger,
 * and provides cross-route section scrolling for homepage anchors.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const pendingSectionRef = useRef<string | null>(null);

  const performScroll = useCallback(
    (elementId: string, offset?: number): boolean => {
      const el = document.getElementById(elementId);
      if (!el) return false;

      const resolvedOffset = offset ?? getHeaderScrollOffset();
      ScrollTrigger.refresh();

      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, {
          offset: resolvedOffset,
          duration: 1.05,
        });
      } else {
        const top =
          el.getBoundingClientRect().top + window.scrollY + resolvedOffset;
        window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
      }
      return true;
    },
    []
  );

  const scrollToSection = useCallback(
    (sectionId: string) => {
      if (pathname === "/") {
        performScroll(sectionId);
        return;
      }

      pendingSectionRef.current = sectionId;
      router.push("/");
    },
    [pathname, performScroll, router]
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const targetId =
      pendingSectionRef.current ??
      (window.location.hash ? window.location.hash.slice(1) : null);
    if (!targetId) return;

    pendingSectionRef.current = null;
    let cancelled = false;
    let rafId = 0;
    let attempts = 0;

    const tryScroll = () => {
      if (cancelled) return;
      if (performScroll(targetId)) return;
      attempts += 1;
      if (attempts < 12) {
        rafId = window.requestAnimationFrame(tryScroll);
      }
    };

    const timer = window.setTimeout(() => {
      rafId = window.requestAnimationFrame(tryScroll);
    }, 60);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname, performScroll]);

  return (
    <SmoothScrollContext.Provider
      value={{ scrollToSection, scrollToElement: performScroll }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
