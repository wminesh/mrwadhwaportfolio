"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

type UiStyle = "current" | "halftone";

const STORAGE_KEY = "ui-style";
const SCROLL_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  " ",
  "Spacebar",
]);

function readDocumentStyle(): UiStyle {
  if (typeof document === "undefined") return "current";
  return document.documentElement.getAttribute("data-style") === "halftone"
    ? "halftone"
    : "current";
}

function saveStylePreference(next: UiStyle): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage unavailable (private mode / blocked); switching still works in-memory.
  }
}

function subscribeToDocumentStyle(callback: () => void): () => void {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-style"],
  });
  return () => observer.disconnect();
}

function getServerStyle(): UiStyle {
  return "current";
}

/**
 * Floating 48 px style toggle anchored bottom-right on the homepage.
 * Switches `html[data-style]` between `current` and `halftone` without reloading
 * or resetting scroll, and manages the scroll-aware onboarding tooltip.
 */
export function StyleToggle() {
  const style = useSyncExternalStore(
    subscribeToDocumentStyle,
    readDocumentStyle,
    getServerStyle
  );
  const [autoVisible, setAutoVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const autoVisibleRef = useRef(false);
  const autoFinishedRef = useRef(false);
  const userInputActiveRef = useRef(false);
  const userScrollStartedRef = useRef(false);
  const anchorYRef = useRef<number | null>(null);
  const anchorJumpUntilRef = useRef(0);
  const scrollStopTimerRef = useRef<number | null>(null);

  const clearScrollStopTimer = useCallback(() => {
    if (scrollStopTimerRef.current !== null) {
      window.clearTimeout(scrollStopTimerRef.current);
      scrollStopTimerRef.current = null;
    }
  }, []);

  const finishAutoTooltip = useCallback(() => {
    clearScrollStopTimer();
    autoVisibleRef.current = false;
    autoFinishedRef.current = true;
    setAutoVisible(false);
  }, [clearScrollStopTimer]);

  // Automatic tooltip lifecycle: 500 ms fade-in, stays until first user scroll stops.
  useEffect(() => {
    const showTimer = window.setTimeout(() => {
      if (!autoFinishedRef.current) {
        autoVisibleRef.current = true;
        setAutoVisible(true);
      }
    }, 500);

    const markAnchorJump = () => {
      anchorJumpUntilRef.current = Date.now() + 800;
      userInputActiveRef.current = false;
      anchorYRef.current = null;
    };

    const handleDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const link = target?.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      if (href.startsWith("#") || href.startsWith("/#")) {
        markAnchorJump();
      }
    };

    const activateUserScrollInput = () => {
      if (autoFinishedRef.current) return;
      if (Date.now() <= anchorJumpUntilRef.current) return;
      if (!userInputActiveRef.current) {
        userInputActiveRef.current = true;
        anchorYRef.current = window.scrollY;
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > 0 || Math.abs(e.deltaX) > 0) {
        activateUserScrollInput();
      }
    };

    const handleTouchMove = () => {
      activateUserScrollInput();
    };

    const handlePointerDown = (e: PointerEvent) => {
      // Detect scrollbar track/thumb interaction near the right viewport edge.
      if (e.clientX >= document.documentElement.clientWidth - 20) {
        activateUserScrollInput();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        finishAutoTooltip();
        setHovered(false);
        setFocused(false);
        return;
      }
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || target?.isContentEditable) {
        return;
      }
      if (SCROLL_KEYS.has(e.key)) {
        activateUserScrollInput();
      }
    };

    const handleScroll = () => {
      if (autoFinishedRef.current || !autoVisibleRef.current) return;
      if (Date.now() <= anchorJumpUntilRef.current) {
        anchorYRef.current = window.scrollY;
        return;
      }
      if (!userInputActiveRef.current) return;

      if (!userScrollStartedRef.current) {
        const baseline = anchorYRef.current ?? window.scrollY;
        if (Math.abs(window.scrollY - baseline) < 10) {
          return;
        }
        userScrollStartedRef.current = true;
      }

      clearScrollStopTimer();
      scrollStopTimerRef.current = window.setTimeout(() => {
        finishAutoTooltip();
      }, 300);
    };

    window.addEventListener("hashchange", markAnchorJump);
    document.addEventListener("click", handleDocClick, true);
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.clearTimeout(showTimer);
      clearScrollStopTimer();
      window.removeEventListener("hashchange", markAnchorJump);
      document.removeEventListener("click", handleDocClick, true);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [clearScrollStopTimer, finishAutoTooltip]);

  const handleToggle = () => {
    const next: UiStyle = style === "halftone" ? "current" : "halftone";
    document.documentElement.setAttribute("data-style", next);
    saveStylePreference(next);
    finishAutoTooltip();
    setHovered(false);
    setFocused(false);
  };

  const tooltipVisible = autoVisible || hovered || focused;
  const tooltipText =
    style === "halftone" ? "Switch to dark view" : "Switch to light view";

  return (
    <div className="fixed right-[calc(1rem+env(safe-area-inset-right))] bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 md:right-[calc(1.5rem+env(safe-area-inset-right))] md:bottom-[calc(1.5rem+env(safe-area-inset-bottom))]">
      <div
        id="style-toggle-tooltip"
        role="tooltip"
        aria-hidden={!tooltipVisible}
        className={`pointer-events-none absolute top-1/2 right-[calc(100%+12px)] -translate-y-1/2 max-w-[calc(100vw-5.5rem)] truncate border border-[#232730] bg-[#111318] px-3 py-1.5 font-mono text-xs text-[#f4f3ee] transition-opacity duration-200 motion-reduce:transition-none ${
          tooltipVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        {tooltipText}
      </div>

      <button
        type="button"
        aria-label={tooltipText}
        aria-pressed={style === "halftone"}
        aria-describedby="style-toggle-tooltip"
        data-sound-press="click"
        data-sound-volume="0.5"
        onClick={handleToggle}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="flex h-12 w-12 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-[#232730] bg-[#111318] text-[#ff5c28] transition-colors hover:bg-[#171a21] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c28] motion-reduce:transition-none"
      >
        {style === "halftone" ? (
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="currentColor"
          >
            <circle cx="9" cy="9" r="6" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="currentColor"
          >
            <circle cx="4" cy="4" r="1.4" />
            <circle cx="9" cy="4" r="1.4" />
            <circle cx="14" cy="4" r="1.4" />
            <circle cx="4" cy="9" r="1.4" />
            <circle cx="9" cy="9" r="1.6" />
            <circle cx="14" cy="9" r="1.4" />
            <circle cx="4" cy="14" r="1.4" />
            <circle cx="9" cy="14" r="1.4" />
            <circle cx="14" cy="14" r="1.4" />
          </svg>
        )}
      </button>
    </div>
  );
}
