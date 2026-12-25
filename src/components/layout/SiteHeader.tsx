"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { SITE_META } from "@/data/portfolio";

const NAV_ITEMS = [
  { index: "01", label: "Work", sectionId: "work", href: "/#work" },
  {
    index: "02",
    label: "Experience",
    sectionId: "experience",
    href: "/#experience",
  },
  { index: "03", label: "Contact", sectionId: "contact", href: "/#contact" },
];

interface SiteHeaderProps {
  hidden?: boolean;
}

/**
 * Sticky hairline-bordered navigation bar with mobile drawer support.
 */
export function SiteHeader({ hidden = false }: SiteHeaderProps) {
  const { scrollToSection } = useSmoothScroll();
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const isMenuOpen = !hidden && menuOpen;

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const syncHeight = () => {
      const h = Math.round(el.getBoundingClientRect().height);
      if (h > 0) {
        document.documentElement.style.setProperty(
          "--site-header-height",
          `${h}px`
        );
      }
    };
    syncHeight();
    const ro = new ResizeObserver(syncHeight);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setMenuOpen(false);
    scrollToSection(sectionId);
  };

  return (
    <header
      ref={headerRef}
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
          data-sound-select="tick"
          data-sound-volume="0.5"
          onClick={() => setMenuOpen(false)}
          className="relative inline-flex items-center font-mono text-xs tracking-widest text-ink-primary uppercase transition-colors hover:text-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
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
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-sound-select="tick"
              data-sound-volume="0.5"
              onClick={(e) => handleNavClick(e, item.sectionId)}
              className="hidden font-mono text-xs tracking-wider text-ink-secondary uppercase transition-colors hover:text-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal sm:inline-flex"
            >
              <span className="mr-1.5 text-ink-muted">[{item.index}]</span>
              {item.label}
            </Link>
          ))}

          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            data-sound-press="click"
            data-sound-volume="0.5"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex cursor-pointer items-center justify-center border border-hairline bg-surface p-2 text-ink-primary transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal sm:hidden"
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
                data-sound-select="tick"
                data-sound-volume="0.5"
                onClick={(e) => handleNavClick(e, item.sectionId)}
                className="border-b border-hairline pb-3 font-mono text-xs tracking-wider text-ink-secondary uppercase transition-colors last:border-b-0 last:pb-0 hover:text-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
              >
                <span className="mr-2 text-ink-muted">[{item.index}]</span>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
