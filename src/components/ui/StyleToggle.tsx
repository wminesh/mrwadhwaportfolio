"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { usePathname } from "next/navigation";
import { Volume2, VolumeX } from "lucide-react";
import { isEnabled, play, setEnabled, subscribeEnabled } from "@/lib/sound";

type UiStyle = "current" | "halftone";

const STORAGE_KEY = "ui-style";
const TOOLTIP_SESSION_KEY = "ui-style-tip-seen";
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

function getServerSoundEnabled(): boolean {
  return true;
}

/**
 * Floating bottom-right utility dock mounted globally across all routes:
 * 1. Persisted UI Sound mute/unmute toggle.
 * 2. Dark / Halftone Light style toggle with one-time homepage onboarding tooltip.
 */
export function StyleToggle() {
  const pathname = usePathname();
  const style = useSyncExternalStore(
    subscribeToDocumentStyle,
    readDocumentStyle,
    getServerStyle
  );
  const soundEnabled = useSyncExternalStore(
    subscribeEnabled,
    isEnabled,
    getServerSoundEnabled
  );

  const [autoVisible, setAutoVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [soundHovered, setSoundHovered] = useState(false);
  const [soundFocused, setSoundFocused] = useState(false);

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
    try {
      window.sessionStorage.setItem(TOOLTIP_SESSION_KEY, "1");
    } catch {
      // Ignore storage errors.
    }
  }, [clearScrollStopTimer]);

  // Automatic onboarding tooltip: show once per session on the homepage until first scroll stops.
  useEffect(() => {
    if (pathname !== "/") return;

    try {
      if (window.sessionStorage.getItem(TOOLTIP_SESSION_KEY) === "1") {
        autoFinishedRef.current = true;
        return;
      }
    } catch {
      // Ignore storage errors.
    }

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
      if (e.clientX >= document.documentElement.clientWidth - 20) {
        activateUserScrollInput();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        finishAutoTooltip();
        setHovered(false);
        setFocused(false);
        setSoundHovered(false);
        setSoundFocused(false);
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
  }, [pathname, clearScrollStopTimer, finishAutoTooltip]);

  const handleToggleStyle = () => {
    const next: UiStyle = style === "halftone" ? "current" : "halftone";
    document.documentElement.setAttribute("data-style", next);
    saveStylePreference(next);
    finishAutoTooltip();
    setHovered(false);
    setFocused(false);
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setEnabled(next);
    if (next) {
      play("click", { volume: 0.5 });
    }
    setSoundHovered(false);
    setSoundFocused(false);
  };

  const soundTooltipVisible = soundHovered || soundFocused;
  const styleTooltipVisible =
    !soundTooltipVisible && (autoVisible || hovered || focused);
  const styleTooltipText =
    style === "halftone" ? "Switch to dark view" : "Switch to light view";
  const soundTooltipText = soundEnabled ? "Mute UI sounds" : "Unmute UI sounds";

  return (
    <div className="fixed right-[calc(1rem+env(safe-area-inset-right))] bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 flex flex-col items-end gap-2.5 md:right-[calc(1.5rem+env(safe-area-inset-right))] md:bottom-[calc(1.5rem+env(safe-area-inset-bottom))]">
      {/* Sound Mute Toggle */}
      <div className="relative">
        <div
          id="sound-toggle-tooltip"
          role="tooltip"
          aria-hidden={!soundTooltipVisible}
          className={`pointer-events-none absolute top-1/2 right-[calc(100%+12px)] -translate-y-1/2 max-w-[calc(100vw-5.5rem)] truncate border border-hairline bg-surface px-3 py-1.5 font-mono text-xs text-ink-primary shadow-sm transition-opacity duration-200 motion-reduce:transition-none ${
            soundTooltipVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {soundTooltipText}
        </div>

        <button
          type="button"
          aria-label={soundTooltipText}
          aria-pressed={!soundEnabled}
          aria-describedby="sound-toggle-tooltip"
          onClick={handleToggleSound}
          onMouseEnter={() => setSoundHovered(true)}
          onMouseLeave={() => setSoundHovered(false)}
          onFocus={() => setSoundFocused(true)}
          onBlur={() => setSoundFocused(false)}
          className={`flex h-10 w-10 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-hairline bg-surface transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal motion-reduce:transition-none ${
            soundEnabled ? "text-ink-secondary hover:text-signal" : "text-ink-muted"
          }`}
        >
          {soundEnabled ? (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Theme Style Toggle */}
      <div className="relative">
        <div
          id="style-toggle-tooltip"
          role="tooltip"
          aria-hidden={!styleTooltipVisible}
          className={`pointer-events-none absolute top-1/2 right-[calc(100%+12px)] -translate-y-1/2 max-w-[calc(100vw-5.5rem)] truncate border border-hairline bg-surface px-3 py-1.5 font-mono text-xs text-ink-primary shadow-sm transition-opacity duration-200 motion-reduce:transition-none ${
            styleTooltipVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {styleTooltipText}
        </div>

        <button
          type="button"
          aria-label={styleTooltipText}
          aria-pressed={style === "halftone"}
          aria-describedby="style-toggle-tooltip"
          data-sound-press="click"
          data-sound-volume="0.5"
          onClick={handleToggleStyle}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="flex h-12 w-12 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-hairline bg-surface text-signal transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal motion-reduce:transition-none"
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
    </div>
  );
}
