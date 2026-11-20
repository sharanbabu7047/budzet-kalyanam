"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Flower2, Menu, Phone, X } from "lucide-react";
import { navLinks, site } from "@/lib/site-data";
import { containerClass } from "@/lib/ui";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const handleHash = () => {
      setActiveHash(window.location.hash);
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);

    // Track scroll section on home page
    if (pathname === "/") {
      const handleScrollSpy = () => {
        const aboutEl = document.getElementById("about");
        if (aboutEl) {
          const rect = aboutEl.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveHash("#about");
            return;
          }
        }
        if (window.scrollY < 200) {
          setActiveHash("");
        }
      };

      window.addEventListener("scroll", handleScrollSpy, { passive: true });
      return () => {
        window.removeEventListener("hashchange", handleHash);
        window.removeEventListener("scroll", handleScrollSpy);
      };
    }

    return () => {
      window.removeEventListener("hashchange", handleHash);
    };
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-gold/20 bg-ivory/95 shadow-[0_8px_30px_-20px_rgba(18,55,46,0.5)] backdrop-blur-xl"
          : "border-b border-white/10 bg-forest-deep/80 backdrop-blur-md lg:bg-transparent"
      }`}
    >
      <div className={`${containerClass} flex h-[76px] items-center justify-between gap-6`}>
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
          aria-label={`${site.name} — home`}
        >
          <span
            className={`grid size-10 place-items-center rounded-full border transition-colors duration-500 ${
              scrolled
                ? "border-gold/60 text-gold-deep"
                : "border-gold-soft/70 text-gold-soft"
            }`}
          >
            <Flower2 className="size-5" strokeWidth={1.4} aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span
              className={`font-display block text-lg font-semibold tracking-wide transition-colors duration-500 sm:text-xl ${
                scrolled ? "text-forest" : "text-ivory"
              }`}
            >
              {site.shortName}
            </span>
            <span
              className={`hidden text-[9px] font-medium tracking-[0.28em] uppercase sm:block ${
                scrolled ? "text-gold-deep" : "text-gold-soft/90"
              }`}
            >
              Kalyana Mandapam
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-3.5 2xl:gap-5 xl:flex" aria-label="Main navigation">
          {navLinks.map((link) => {
            const [targetPath, targetHash] = link.href.split("#");
            const normTargetPath = targetPath || "/";

            let isActive = false;
            if (targetHash) {
              isActive =
                pathname === normTargetPath && activeHash === `#${targetHash}`;
            } else {
              if (normTargetPath === "/") {
                isActive =
                  pathname === "/" && (!activeHash || activeHash === "#home");
              } else {
                isActive = pathname === normTargetPath;
              }
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative whitespace-nowrap text-xs 2xl:text-[13px] font-medium tracking-wide transition-colors duration-300 after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:transition-all after:duration-300 ${
                  isActive
                    ? "text-gold-soft font-semibold after:w-full after:bg-gold"
                    : scrolled
                      ? "text-forest/80 hover:text-forest after:w-0 after:bg-gold hover:after:w-full"
                      : "text-ivory/80 hover:text-ivory after:w-0 after:bg-gold-soft hover:after:w-full"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.phoneHref}
            className={`hidden items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors duration-300 lg:inline-flex ${
              scrolled
                ? "border-gold/40 text-forest hover:bg-gold/10"
                : "border-white/25 text-ivory hover:bg-white/10"
            }`}
          >
            <Phone className="size-3.5" aria-hidden="true" />
            {site.phoneDisplay}
          </a>
          <Link
            href="/book"
            className="hidden items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold text-forest-deep transition hover:bg-gold-soft xl:inline-flex"
          >
            Book Online / Check Dates
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className={`grid size-10 place-items-center rounded-full border transition-colors xl:hidden ${
              scrolled
                ? "border-gold/40 text-forest"
                : "border-white/25 text-ivory"
            }`}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-gold/15 bg-ivory transition-[max-height,opacity] duration-500 xl:hidden ${
          open ? "max-h-[85vh] opacity-100" : "max-h-0 opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav className={`${containerClass} grid gap-1 py-6`} aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className="border-b border-gold/10 py-3 font-display text-xl font-semibold text-forest transition-colors hover:text-gold-deep"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/book"
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-forest-deep shadow-md"
          >
            <ArrowUpRight className="size-4" aria-hidden="true" />
            Book Online / Check Dates
          </Link>
          <a
            href={site.phoneHref}
            tabIndex={open ? 0 : -1}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-ivory"
          >
            <Phone className="size-4" aria-hidden="true" />
            Call {site.phoneDisplay}
          </a>
        </nav>
      </div>
    </header>
  );
}
