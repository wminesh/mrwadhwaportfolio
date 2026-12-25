"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { stripBasePath } from "@/lib/paths";
import { bind, play } from "@/lib/sound";

interface Point {
  x: number;
  y: number;
}

interface BlobTransitionContextValue {
  navigateWithBlob: (href: string, origin?: Point) => void;
}

const BlobTransitionContext = createContext<BlobTransitionContextValue>({
  navigateWithBlob: () => {},
});

export function useBlobTransition() {
  return useContext(BlobTransitionContext);
}

const BLOB_POINTS = 40;
const EXPAND_MS = 340;
const RECEDE_MS = 320;
const HOLD_FALLBACK_MS = 1200;

function drawOrganicBlob(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  elapsed: number,
  wobbleAmp: number
) {
  const pts: Point[] = new Array(BLOB_POINTS);
  for (let i = 0; i < BLOB_POINTS; i++) {
    const theta = (i / BLOB_POINTS) * Math.PI * 2;
    const wave =
      Math.sin(theta * 3 + elapsed * 3.2) * wobbleAmp +
      Math.cos(theta * 5 - elapsed * 2.4 + 1.1) * (wobbleAmp * 0.55);
    const r = radius * (1 + wave);
    pts[i] = {
      x: cx + Math.cos(theta) * r,
      y: cy + Math.sin(theta) * r,
    };
  }

  ctx.beginPath();
  for (let i = 0; i < BLOB_POINTS; i++) {
    const p1 = pts[i];
    const p2 = pts[(i + 1) % BLOB_POINTS];
    const midX = (p1.x + p2.x) * 0.5;
    const midY = (p1.y + p2.y) * 0.5;
    if (i === 0) {
      const prev = pts[BLOB_POINTS - 1];
      ctx.moveTo((prev.x + p1.x) * 0.5, (prev.y + p1.y) * 0.5);
    }
    ctx.quadraticCurveTo(p1.x, p1.y, midX, midY);
  }
  ctx.closePath();
}

/**
 * Global full-screen organic blob transition overlay for navigating to
 * project detail pages (/work/*).
 */
export function BlobTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const stateRef = useRef<{
    phase: "idle" | "expanding" | "holding" | "receding";
    startTime: number;
    originX: number;
    originY: number;
    targetHref: string;
    rafId: number;
    fallbackTimer: number;
  }>({
    phase: "idle",
    startTime: 0,
    originX: 0,
    originY: 0,
    targetHref: "",
    rafId: 0,
    fallbackTimer: 0,
  });

  const getAccentHex = () =>
    typeof document !== "undefined" &&
    document.documentElement.getAttribute("data-style") === "halftone"
      ? "#B83507"
      : "#FF5C28";

  const startRecede = useCallback(() => {
    const st = stateRef.current;
    if (st.phase !== "holding") return;
    if (st.fallbackTimer) {
      window.clearTimeout(st.fallbackTimer);
      st.fallbackTimer = 0;
    }
    st.phase = "receding";
    st.startTime = performance.now();
  }, []);

  const stepRef = useRef<(now: number) => void>(() => {});

  useEffect(() => {
    stepRef.current = (now: number) => {
      const st = stateRef.current;
      const canvas = canvasRef.current;
      if (!canvas || st.phase === "idle") {
        st.rafId = 0;
        return;
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(vw * dpr);
      const targetH = Math.round(vh * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        st.phase = "idle";
        canvas.style.display = "none";
        st.rafId = 0;
        return;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);
      ctx.fillStyle = getAccentHex();

      const elapsed = (now - st.startTime) * 0.001;

      if (st.phase === "expanding") {
        const t = Math.min(1, (now - st.startTime) / EXPAND_MS);
        const eased =
          t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const maxReach =
          Math.hypot(
            Math.max(st.originX, vw - st.originX),
            Math.max(st.originY, vh - st.originY)
          ) * 1.15;
        const radius = 16 + eased * maxReach;
        const wobble = 0.14 * (1 - eased * 0.85);

        drawOrganicBlob(ctx, st.originX, st.originY, radius, elapsed, wobble);
        ctx.fill();

        if (t >= 1) {
          st.phase = "holding";
          ctx.fillRect(0, 0, vw, vh);
          router.push(st.targetHref);
          st.fallbackTimer = window.setTimeout(startRecede, HOLD_FALLBACK_MS);
        }
      } else if (st.phase === "holding") {
        ctx.fillRect(0, 0, vw, vh);
      } else if (st.phase === "receding") {
        const t = Math.min(1, (now - st.startTime) / RECEDE_MS);
        const eased = 1 - Math.pow(1 - t, 3);
        const maxReach = Math.hypot(vw, vh) * 1.05;
        const radius = Math.max(0, (1 - eased) * maxReach);
        const wobble = 0.08 * (1 - eased);

        if (radius > 1) {
          drawOrganicBlob(
            ctx,
            vw * 0.5,
            vh * 0.25 * (1 - eased),
            radius,
            elapsed,
            wobble
          );
          ctx.fill();
        }

        if (t >= 1) {
          st.phase = "idle";
          canvas.style.display = "none";
          st.rafId = 0;
          return;
        }
      }

      st.rafId = window.requestAnimationFrame(stepRef.current);
    };
  }, [router, startRecede]);

  useEffect(() => {
    bind();
  }, []);

  // Recede once Next.js finishes committing the new route
  useEffect(() => {
    if (stateRef.current.phase === "holding") {
      startRecede();
    }
  }, [pathname, startRecede]);

  const navigateWithBlob = useCallback(
    (href: string, origin?: Point) => {
      const st = stateRef.current;
      if (st.phase !== "idle") return;

      play("tick", { volume: 0.5 });

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReducedMotion || !canvasRef.current) {
        router.push(href);
        return;
      }

      const canvas = canvasRef.current;
      canvas.style.display = "block";
      st.phase = "expanding";
      st.startTime = performance.now();
      st.originX =
        origin && (origin.x > 0 || origin.y > 0)
          ? origin.x
          : window.innerWidth * 0.5;
      st.originY =
        origin && (origin.x > 0 || origin.y > 0)
          ? origin.y
          : window.innerHeight * 0.5;
      st.targetHref = href;
      st.rafId = window.requestAnimationFrame(stepRef.current);
    },
    [router]
  );

  // Intercept any anchor link pointing to a /work/* project detail page
  useEffect(() => {
    const st = stateRef.current;

    const onDocClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const targetEl = e.target as HTMLElement | null;
      const anchor = targetEl?.closest("a[href]") as HTMLAnchorElement | null;
      if (
        !anchor ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }

      const internalPathname = stripBasePath(url.pathname);
      if (
        url.origin !== window.location.origin ||
        !internalPathname.startsWith("/work/")
      ) {
        return;
      }

      const nextPath = `${internalPathname}${url.search}${url.hash}`;
      const currentPath = `${stripBasePath(window.location.pathname)}${window.location.search}${window.location.hash}`;
      if (nextPath === currentPath) return;

      e.preventDefault();
      navigateWithBlob(nextPath, { x: e.clientX, y: e.clientY });
    };

    document.addEventListener("click", onDocClick);
    return () => {
      document.removeEventListener("click", onDocClick);
      if (st.rafId) window.cancelAnimationFrame(st.rafId);
      if (st.fallbackTimer) window.clearTimeout(st.fallbackTimer);
    };
  }, [navigateWithBlob]);

  return (
    <BlobTransitionContext.Provider value={{ navigateWithBlob }}>
      {children}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[100] hidden h-full w-full"
      />
    </BlobTransitionContext.Provider>
  );
}
