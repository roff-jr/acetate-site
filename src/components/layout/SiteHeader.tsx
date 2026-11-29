"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BRAND, NAV_LINKS } from "@/config/site";
import { cx } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the panel when the route changes. Adjusting during render rather
  // than in an effect avoids a frame where the menu covers the new page.
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    if (menuOpen) setMenuOpen(false);
  }

  // Condense the bar once the hero is behind it.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape to close, and keep focus inside the open panel.
  useEffect(() => {
    if (!menuOpen) {
      document.documentElement.style.overflow = "";
      return;
    }
    document.documentElement.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    requestAnimationFrame(() =>
      panelRef.current?.querySelector<HTMLElement>("a[href]")?.focus(),
    );
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cx(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,padding] duration-300",
        scrolled || menuOpen
          ? "border-ink-line bg-ink/95 backdrop-blur-md"
          : "border-transparent bg-ink/70 backdrop-blur-sm",
      )}
    >
      <div
        className={cx(
          "shell flex items-center justify-between gap-8 transition-[height] duration-300",
          scrolled ? "h-16" : "h-20",
        )}
      >
        {/* Wordmark */}
        <Link
          href="/"
          className="wordmark shrink-0 text-base leading-none text-bone transition-opacity hover:opacity-70"
          aria-label={`${BRAND.name} — home`}
        >
          {BRAND.name}
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cx(
                    "relative block py-2 text-sm transition-colors",
                    isActive(link.href)
                      ? "text-bone"
                      : "text-bone-dim hover:text-bone",
                  )}
                >
                  {link.label}
                  {isActive(link.href) ? (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 left-0 h-px w-full bg-brass"
                    />
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <Link href="/membership" className="btn btn-bone btn-sm hidden sm:inline-flex">
            Join now
          </Link>

          {/* Mobile / tablet toggle */}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-sm text-bone xl:hidden"
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            <svg viewBox="0 0 22 22" className="h-5 w-5" aria-hidden="true">
              {menuOpen ? (
                <path d="M4 4l14 14M18 4L4 18" stroke="currentColor" strokeWidth="1.4" fill="none" />
              ) : (
                <g stroke="currentColor" strokeWidth="1.4">
                  <path d="M2 6h18" />
                  <path d="M2 11h18" />
                  <path d="M2 16h18" />
                </g>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      <div
        id="site-menu"
        ref={panelRef}
        hidden={!menuOpen}
        className="stock-ink-deep fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-ink-line xl:hidden"
      >
        <nav aria-label="Main" className="shell flex flex-col py-6">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="border-b border-ink-line-soft">
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cx(
                    "voice-display flex items-center justify-between py-4 text-2xl",
                    isActive(link.href) ? "text-brass-light" : "text-bone",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 pb-10">
            <Link href="/fan-card" className="btn btn-outline btn-block">
              Get your Fan Card
            </Link>
            <Link href="/membership" className="btn btn-bone btn-block">
              Join membership
            </Link>
            <Link href="/partnership" className="btn btn-outline btn-block">
              Discuss a partnership
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
