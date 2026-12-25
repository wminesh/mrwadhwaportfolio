"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type CaseStudy, getCaseStudyHref } from "@/data/projects";
import { TagPill } from "@/components/ui/TagPill";

interface ToolCardProps {
  study: CaseStudy;
}

/**
 * Personal Lab tool card derived directly from PERSONAL_CASE_STUDIES
 * so titles, hooks, tags, and routes stay in sync with the homepage and briefs.
 */
export function ToolCard({ study }: ToolCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const href = getCaseStudyHref(study);
  const stackTags = study.tags.filter((tag) => tag !== "Personal Lab");

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <Link
      ref={cardRef}
      href={href}
      onPointerMove={handlePointerMove}
      className="group relative flex w-full flex-col justify-between overflow-hidden border-r border-b border-hairline bg-surface/80 p-7 backdrop-blur-sm transition-all duration-300 hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-signal"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), var(--accent-signal-dim), transparent 65%)",
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-xs tracking-widest text-ink-muted uppercase">
            {study.eyebrow}
          </span>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal" />
        </div>

        <h3 className="mt-5 font-display text-3xl leading-[1.02] tracking-wide text-ink-primary transition-colors group-hover:text-signal sm:text-4xl">
          {study.title}
        </h3>

        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-secondary">
          {study.hook}
        </p>
      </div>

      <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 pt-4">
        <div className="flex flex-wrap gap-2">
          {stackTags.slice(0, 3).map((tech) => (
            <TagPill key={tech} variant="default">
              {tech}
            </TagPill>
          ))}
        </div>
        <span className="font-mono text-[11px] tracking-widest text-ink-muted uppercase transition-colors group-hover:text-signal">
          Open →
        </span>
      </div>
    </Link>
  );
}
