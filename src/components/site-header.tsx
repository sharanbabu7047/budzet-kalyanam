"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Flower2, Menu, Phone, ShoppingCart, User, X } from "lucide-react";
import { getLeadGreeting, useCart } from "@/components/cart-provider";
import { navLinks, site } from "@/lib/site-data";
import { containerClass } from "@/lib/ui";

function getInitials(name?: string): string {
  const cleaned = (name ?? "").trim();
  if (!cleaned) return "";
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const pathname = usePathname();
  const { cartItemCount, setCartOpen, leadSession, setProfileOpen } = useCart();
  const profileInitials = getInitials(leadSession?.name);

  useEffect(() => {
    let rafId = 0;
    const updateScrolled = () => {
      rafId = 0;
      const next = window.scrollY > 40;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrolled);
      }
    };
    updateScrolled();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const handleHash = () => {
      setActiveHash(window.location.hash || "#home");
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);

    if (pathname === "/" && typeof IntersectionObserver !== "undefined") {
      const sectionIds = [
        "home",
        "about",
        "gallery",
        "availability",
        "package",
        "menu",
        "events",
        "location",
        "contact",
      ];
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveHash(`#${entry.target.id}`);
            }
          }
        },
        { rootMargin: "-25% 0px -65% 0px", threshold: 0 },
      );

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }

      return () => {
        window.removeEventListener("hashchange", handleHash);
        observer.disconnect();
      };
    }

    return () => {
      window.removeEventListener("hashchange", handleHash);
    };
  }, [pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    setOpen(false);
    if (pathname === "/" && href.startsWith("/#")) {
      const hashId = href.slice(2);
      const target = document.getElementById(hashId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "auto", block: "start" });
        setActiveHash(`#${hashId}`);
        window.history.replaceState(null, "", href);
      }
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 print:hidden ${
        scrolled
          ? "border-b border-gold/20 bg-ivory shadow-[0_8px_24px_-18px_rgba(18,55,46,0.45)]"
          : "border-b border-white/10 bg-forest-deep/90 lg:bg-forest-deep/70"
      }`}
    >
      <div className="mx-auto flex h-[76px] w-full max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap"
          onClick={() => setOpen(false)}
          aria-label={`${site.name} — home`}
        >
          <span
            className={`grid size-9 shrink-0 place-items-center rounded-full border transition-colors duration-500 ${
              scrolled
                ? "border-gold/60 text-gold-deep"
                : "border-gold-soft/70 text-gold-soft"
            }`}
          >
            <Flower2 className="size-4" strokeWidth={1.5} aria-hidden="true" />
          </span>
          <span className="leading-tight whitespace-nowrap">
            <span
              className={`font-display block text-base font-semibold tracking-wide transition-colors duration-500 sm:text-lg ${
                scrolled ? "text-forest" : "text-ivory"
              }`}
            >
              {site.shortName}
            </span>
            <span
              className={`hidden text-[10px] font-medium tracking-[0.2em] uppercase sm:block ${
                scrolled ? "text-gold-deep" : "text-gold-soft/90"
              }`}
            >
              Kalyana Mandapam
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-3 xl:flex 2xl:gap-5" aria-label="Main navigation">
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
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative whitespace-nowrap text-[13px] 2xl:text-sm font-medium tracking-wide transition-colors duration-200 after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:transition-all after:duration-200 ${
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

        <div className="flex shrink-0 items-center gap-2 whitespace-nowrap">
          <a
            href={site.phoneHref}
            className={`hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors duration-300 lg:inline-flex ${
              scrolled
                ? "border-gold/40 text-forest hover:bg-gold/10"
                : "border-white/25 text-ivory hover:bg-white/10"
            }`}
          >
            <Phone className="size-3.5 shrink-0" aria-hidden="true" />
            <span>{site.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className={`relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
              scrolled
                ? "border-gold/40 bg-white text-forest hover:bg-cream"
                : "border-gold-soft/50 bg-forest-deep/70 text-gold-soft hover:bg-white/10"
            }`}
            aria-label={`Open booking cart (${cartItemCount} items)`}
          >
            <ShoppingCart className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span className="grid min-w-5 place-items-center rounded-full bg-gold px-1.5 py-0.5 text-[11px] font-extrabold text-forest-deep">
              {cartItemCount}
            </span>
          </button>
          {leadSession?.otpVerified && (
            <button
              type="button"
              onClick={() => setProfileOpen(true)}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border pl-1.5 pr-3 py-1 text-xs font-semibold transition ${
                scrolled
                  ? "border-gold/45 bg-white text-forest hover:bg-cream"
                  : "border-gold-soft/60 bg-forest-deep/80 text-gold-soft hover:bg-white/10"
              }`}
              aria-label="Open customer profile and previous bookings"
            >
              <span className="grid size-6 place-items-center rounded-full bg-gold text-[10px] font-extrabold text-forest-deep">
                {profileInitials || <User className="size-3.5" />}
              </span>
              <span className="hidden sm:inline max-w-[140px] truncate">
                {getLeadGreeting({
                  ...leadSession,
                  name: leadSession.name.split(" ")[0] || "Profile",
                }).replace(/!$/, "")}
              </span>
            </button>
          )}
          <Link
            href="/book"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-4 py-2 text-xs font-semibold text-forest-deep transition hover:bg-gold-soft xl:inline-flex"
          >
            Checkout
            <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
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
              onClick={(e) => handleNavClick(e, link.href)}
              tabIndex={open ? 0 : -1}
              className="border-b border-gold/10 py-3 font-display text-xl font-semibold text-forest transition-colors hover:text-gold-deep"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#book"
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
