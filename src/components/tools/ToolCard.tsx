"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Images,
  X,
} from "lucide-react";
import type { PersonalTool } from "@/data/tools";
import { TagPill } from "@/components/ui/TagPill";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function resolveAssetPath(src: string): string {
  if (!basePath || src.startsWith("http") || src.startsWith(basePath)) {
    return src;
  }
  return `${basePath}${src}`;
}

interface ToolCardProps {
  tool: PersonalTool;
}

/**
 * Personal Lab tool card with direct new-tab launch and an optional
 * lightweight screenshot preview modal.
 */
export function ToolCard({ tool }: ToolCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const hasScreenshots = tool.screenshots.length > 0;
  const externalHref = tool.liveUrl ?? tool.repoUrl;
  const defaultHref = tool.briefHref ?? externalHref;
  const opensInternally = Boolean(tool.briefHref);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const closePreview = useCallback(() => setPreviewIndex(null), []);

  const stepPreview = useCallback(
    (delta: number) => {
      if (!hasScreenshots) return;
      setPreviewIndex((prev) => {
        if (prev === null) return 0;
        const total = tool.screenshots.length;
        return (prev + delta + total) % total;
      });
    },
    [hasScreenshots, tool.screenshots.length]
  );

  useEffect(() => {
    if (previewIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePreview();
      if (e.key === "ArrowRight") stepPreview(1);
      if (e.key === "ArrowLeft") stepPreview(-1);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewIndex, closePreview, stepPreview]);

  const activeShot =
    previewIndex !== null ? tool.screenshots[previewIndex] : null;

  return (
    <>
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        className="group relative flex w-full flex-col justify-between overflow-hidden border-r border-b border-hairline bg-surface/80 p-7 backdrop-blur-sm transition-all duration-300 hover:bg-surface-hover"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 92, 40, 0.12), transparent 65%)",
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-xs tracking-widest text-ink-muted uppercase">
              TOOL · {tool.eyebrow}
            </span>
            {opensInternally ? (
              <Link
                href={defaultHref}
                aria-label={`Open ${tool.title} brief`}
                className="text-ink-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal"
              >
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </Link>
            ) : (
              <a
                href={defaultHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${tool.title} in a new tab`}
                className="text-ink-muted transition-transform duration-300 hover:translate-x-0.5 hover:-translate-y-0.5 hover:text-signal"
              >
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
            )}
          </div>

          <h3 className="mt-5 font-display text-3xl leading-[1.02] tracking-wide text-ink-primary transition-colors group-hover:text-signal sm:text-4xl">
            {opensInternally ? (
              <Link
                href={defaultHref}
                className="after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
              >
                {tool.title}
              </Link>
            ) : (
              <a
                href={defaultHref}
                target="_blank"
                rel="noopener noreferrer"
                className="after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
              >
                {tool.title}
              </a>
            )}
          </h3>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-secondary">
            {tool.tagline}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {tool.stack.map((tech) => (
              <TagPill key={tech} variant="default">
                {tech}
              </TagPill>
            ))}
          </div>
        </div>

        <div className="relative z-20 mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-hairline/70 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            {opensInternally ? (
              <Link
                href={defaultHref}
                className="inline-flex items-center gap-1.5 border border-signal/50 bg-signal/10 px-3 py-1.5 font-mono text-[11px] tracking-wider text-signal uppercase transition-colors hover:bg-signal hover:text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                <FileText className="h-3.5 w-3.5" />
                Read Brief
              </Link>
            ) : null}

            <a
              href={externalHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[11px] tracking-wider uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${
                opensInternally
                  ? "border-hairline bg-surface text-ink-secondary hover:border-signal/60 hover:text-signal"
                  : "border-signal/50 bg-signal/10 text-signal hover:bg-signal hover:text-canvas"
              }`}
            >
              {tool.liveUrl ? "Launch Live" : "Open on GitHub"}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {tool.liveUrl ? (
              <a
                href={tool.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-hairline bg-surface px-3 py-1.5 font-mono text-[11px] tracking-wider text-ink-secondary uppercase transition-colors hover:border-ink-muted hover:text-ink-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>

          {hasScreenshots ? (
            <button
              type="button"
              onClick={() => setPreviewIndex(0)}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-hairline bg-canvas px-3 py-1.5 font-mono text-[11px] tracking-wider text-ink-secondary uppercase transition-colors hover:border-signal/60 hover:text-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              <Images className="h-3.5 w-3.5" />
              Preview UI ({tool.screenshots.length})
            </button>
          ) : null}
        </div>
      </div>

      {activeShot !== null && previewIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${tool.title} UI screenshots`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
          onClick={closePreview}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-5xl flex-col border border-hairline bg-canvas text-ink-primary shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-hairline px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="font-mono text-[11px] tracking-widest text-signal uppercase">
                  {tool.title} · Screen {previewIndex + 1} of{" "}
                  {tool.screenshots.length}
                </p>
                <p className="truncate font-sans text-sm font-medium text-ink-primary">
                  {activeShot.title}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={externalHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden items-center gap-1.5 border border-signal/50 bg-signal/10 px-3 py-1.5 font-mono text-[11px] tracking-wider text-signal uppercase transition-colors hover:bg-signal hover:text-canvas sm:inline-flex"
                >
                  {tool.liveUrl ? "Launch Live" : "Open on GitHub"}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={closePreview}
                  aria-label="Close screenshot preview"
                  className="inline-flex cursor-pointer items-center justify-center border border-hairline bg-surface p-1.5 text-ink-secondary transition-colors hover:border-signal/60 hover:text-signal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-surface p-3 sm:p-5">
              <Image
                src={resolveAssetPath(activeShot.src)}
                alt={activeShot.alt}
                width={activeShot.width}
                height={activeShot.height}
                className="max-h-[62vh] w-auto border border-hairline object-contain"
                priority
              />

              {tool.screenshots.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => stepPreview(-1)}
                    aria-label="Previous screenshot"
                    className="absolute top-1/2 left-3 -translate-y-1/2 cursor-pointer border border-hairline bg-canvas/90 p-2 text-ink-primary transition-colors hover:border-signal hover:text-signal sm:left-5"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepPreview(1)}
                    aria-label="Next screenshot"
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer border border-hairline bg-canvas/90 p-2 text-ink-primary transition-colors hover:border-signal hover:text-signal sm:right-5"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="border-t border-hairline px-4 py-3 sm:px-6">
              <p className="text-xs leading-relaxed text-ink-secondary sm:text-sm">
                {activeShot.caption}
              </p>

              {tool.screenshots.length > 1 ? (
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {tool.screenshots.map((shot, idx) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setPreviewIndex(idx)}
                      className={`shrink-0 cursor-pointer border px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase transition-colors ${
                        idx === previewIndex
                          ? "border-signal bg-signal/15 text-signal"
                          : "border-hairline bg-surface text-ink-muted hover:text-ink-primary"
                      }`}
                    >
                      {shot.title}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
