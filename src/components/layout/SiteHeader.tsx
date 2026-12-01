"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { SITE_META } from "@/data/portfolio";

const NAV_ITEMS = [
  { index: "01", label: "Work", href: "/#work", match: "/#work" },
  { index: "02", label: "Experience", href: "/#experience", match: "/#experience" },
  { index: "03", label: "Projects", href: "/projects", match: "/projects" },
];

interface SiteHeaderProps {
  hidden?: boolean;
}

/**
 * Sticky hairline-bordered navigation bar with mobile drawer support.
 */
export function SiteHeader({ hidden = false }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isMenuOpen = !hidden && menuOpen;

  return (
    <header
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
      className={`sticky top-0 z-40 border-b border-hairline bg-canvas transition-[opacity,transform] duration-300 ease-out ${
        hidden
          ? "pointer-events-none -translate-y-full opacity-0"
          : "pointer-events-auto translate-y-0 opacity-100"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link
          href="/"
          data-brand-link
          onClick={() => setMenuOpen(false)}
          className="relative inline-flex items-center font-mono text-xs tracking-widest text-ink-primary uppercase transition-colors hover:text-signal"
        >
          <span
            data-brand-pixel
            aria-hidden="true"
            className="absolute -left-3.5 text-[10px] leading-none text-signal opacity-0 transition-opacity"
          >
            ■
          </span>
          {SITE_META.wordmark}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.match === "/projects" &&
              (pathname.startsWith("/projects") || pathname.startsWith("/work"));
            return (
              <Link
                key={item.href}
                href={item.href}
                data-sound-select={item.href === "/projects" ? "tick" : undefined}
                data-sound-volume={item.href === "/projects" ? "0.5" : undefined}
                className={`hidden font-mono text-xs tracking-wider uppercase transition-colors hover:text-signal sm:inline-flex ${
                  isActive ? "text-signal" : "text-ink-secondary"
                }`}
              >
                <span className="mr-1.5 text-ink-muted">[{item.index}]</span>
                {item.label}
              </Link>
            );
          })}

          <a
            href={`mailto:${SITE_META.email}`}
            className="hidden border border-hairline bg-surface px-3 py-1.5 font-mono text-xs tracking-wider text-signal uppercase transition-colors hover:bg-surface-hover sm:inline-flex"
          >
            Contact
          </a>

          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center border border-hairline bg-surface p-2 text-ink-primary transition-colors hover:bg-surface-hover sm:hidden"
          >
            {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </nav>
      </div>

      {isMenuOpen ? (
        <div className="border-t border-hairline bg-canvas px-6 py-4 sm:hidden">
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-sound-select={item.href === "/projects" ? "tick" : undefined}
                data-sound-volume={item.href === "/projects" ? "0.5" : undefined}
                onClick={() => setMenuOpen(false)}
                className="border-b border-hairline pb-3 font-mono text-xs tracking-wider text-ink-secondary uppercase transition-colors hover:text-signal"
              >
                <span className="mr-2 text-ink-muted">[{item.index}]</span>
                {item.label}
              </Link>
            ))}
            <a
              href={`mailto:${SITE_META.email}`}
              onClick={() => setMenuOpen(false)}
              className="mt-1 inline-flex w-full justify-center border border-signal/40 bg-signal/10 px-4 py-2.5 font-mono text-xs tracking-wider text-signal uppercase"
            >
              {SITE_META.email}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
