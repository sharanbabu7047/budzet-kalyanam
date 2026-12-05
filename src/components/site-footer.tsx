import Link from "next/link";
import { ArrowUpRight, Flower2, Mail, MapPin, Phone } from "lucide-react";
import { navLinks, site } from "@/lib/site-data";
import { containerClass } from "@/lib/ui";

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep border-t border-gold/20 pt-16 pb-8 text-ivory">
      <div className={containerClass}>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full border border-gold/50 text-gold-soft">
                <Flower2 className="size-5" strokeWidth={1.4} aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-lg font-semibold">{site.name}</p>
                <p className="text-[9px] tracking-[0.28em] text-gold-soft uppercase">
                  Kalyana Mandapam
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-xs leading-6 text-ivory/60 text-justify">
              {site.description}
            </p>
            <div className="mt-6 space-y-2.5 text-xs">
              <a
                href={site.phoneHref}
                className="flex items-center gap-2.5 text-ivory/80 transition hover:text-gold-soft"
              >
                <Phone className="size-3.5 text-gold-soft" aria-hidden="true" />
                {site.phoneDisplay}
              </a>
              <a
                href={site.emailHref}
                className="flex items-center gap-2.5 text-ivory/80 transition hover:text-gold-soft"
              >
                <Mail className="size-3.5 text-gold-soft" aria-hidden="true" />
                {site.email}
              </a>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-ivory/80 transition hover:text-gold-soft"
              >
                <MapPin className="size-3.5 text-gold-soft" aria-hidden="true" />
                Google Maps Location
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.25em] text-gold-soft uppercase">
              Quick Navigation
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-ivory/65 transition hover:text-gold-soft"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.25em] text-gold-soft uppercase">
              Package &amp; Schedules
            </h3>
            <ul className="mt-5 space-y-2 text-xs text-ivory/65">
              <li>PACKAGE A (6 AM – 1 PM) — Rs. 1.00 Lakh + GST</li>
              <li>PACKAGE B (2 PM – 10 PM) — Rs. 1.00 Lakh + GST</li>
              <li>PACKAGE A &amp; B Combined — Rs. 2.00 Lakhs + GST</li>
              <li>PACKAGE C (Hall Rent Only) — From ₹20,000</li>
              <li>Schedule C: 2 PM to Next Day 1 PM (24-Hr)</li>
              <li>Current: 100 Units Free (Extra @ ₹20/Unit)</li>
              <li>Food for 300 Persons (Banana Leaves)</li>
              <li>North Indian Menu Available</li>
              <li>Security Deposit — {site.securityDeposit} (No GST)</li>
              <li>Policy — {site.cancellationPolicy}</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.25em] text-gold-soft uppercase">
              Plan Your Event
            </h3>
            <p className="mt-5 text-xs leading-6 text-ivory/60 text-justify">
              Share your date and requirements. We&apos;ll help you confirm
              availability and plan a beautiful celebration or conference.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/book"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-xs font-semibold text-forest-deep transition hover:bg-gold-soft"
              >
                Check Availability &amp; Book
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
              <p className="text-[10px] text-gold-soft/80 text-center">
                {site.cancellationPolicy}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-gold/15 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-[11px] text-ivory/45">
            © {site.copyrightYear} {site.name}. All rights reserved.
          </p>
          <p className="text-[11px] text-ivory/45">
            Traditional South Indian Event &amp; Convention Venue · Korattur, Chennai
          </p>
        </div>
      </div>
    </footer>
  );
}
