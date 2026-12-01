"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface AnimatedCounterProps {
  prefix?: string;
  target: number;
  decimals?: number;
  suffix?: string;
  fallbackText: string;
  play?: boolean;
}

/**
 * GSAP numeric counter that animates from 0 to target on viewport entry (or when `play` becomes true).
 */
export function AnimatedCounter({
  prefix = "",
  target,
  decimals = 0,
  suffix = "",
  fallbackText,
  play,
}: AnimatedCounterProps) {
  const numRef = useRef<HTMLSpanElement>(null);
  const hasPlayedRef = useRef(false);

  useGSAP(
    () => {
      const el = numRef.current;
      if (!el) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        el.textContent = fallbackText;
        return;
      }

      if (play === false) {
        hasPlayedRef.current = false;
        el.textContent = `${prefix}${(0).toFixed(decimals)}${suffix}`;
        return;
      }

      if (play === true && hasPlayedRef.current) {
        return;
      }

      const counter = { val: 0 };
      const tweenConfig: gsap.TweenVars = {
        val: target,
        duration: 1.35,
        ease: "power2.out",
        onStart: () => {
          hasPlayedRef.current = true;
        },
        onUpdate: () => {
          el.textContent = `${prefix}${counter.val.toFixed(decimals)}${suffix}`;
        },
        onComplete: () => {
          el.textContent = fallbackText;
        },
      };

      if (play === undefined) {
        tweenConfig.scrollTrigger = {
          trigger: el,
          start: "top 90%",
          once: true,
        };
      }

      gsap.to(counter, tweenConfig);
    },
    {
      scope: numRef,
      dependencies: [target, decimals, prefix, suffix, fallbackText, play],
    }
  );

  return <span ref={numRef}>{fallbackText}</span>;
}
