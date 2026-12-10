"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, X } from "lucide-react";
import { site } from "@/lib/site-data";
import { goldButtonClass } from "@/lib/ui";

export function PromoPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Open immediately on mount with a smooth slight delay for entrance animation
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      // Optional: Prevent background scrolling while modal is open
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Special Event Package Promotion"
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5"
    >
      {/* Dark backdrop with blur */}
      <div
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
      />

      {/* Modal Dialog Content */}
      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border-2 border-gold/50 bg-forest-deep shadow-2xl transition-all duration-300 animate-in zoom-in-95 max-h-[92vh] flex flex-col">
        {/* Close Button */}
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="absolute top-3 right-3 z-20 flex size-9 items-center justify-center rounded-full bg-black/60 text-ivory/90 backdrop-blur-md transition hover:bg-gold hover:text-forest-deep focus:outline-none focus:ring-2 focus:ring-gold"
          aria-label="Close promotion popup"
        >
          <X className="size-5" />
        </button>

        {/* Banner Image Container */}
        <div className="relative aspect-square w-full bg-forest overflow-hidden">
          <Image
            src="/images/promo-banner.jpg"
            alt="Budzet Kalyanam - Sri Seetha Ramar Thirumana Mandapam - Package at Rs 1.00 Lakh"
            fill
            priority
            sizes="(max-width: 640px) 100vw, 512px"
            className="object-contain"
          />
        </div>

        {/* Modal Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gold/30 bg-forest p-4 sm:p-5">
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-black/30 px-4 py-2.5 text-xs font-bold text-gold-soft hover:bg-gold/20"
          >
            <Phone className="size-4 text-gold-soft" />
            Call: {site.phoneDisplay}
          </a>
          <Link
            href="/#book"
            onClick={() => setIsOpen(false)}
            className={`${goldButtonClass} !py-2.5 !px-5 text-xs font-bold`}
          >
            Check Dates / Book Online
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
