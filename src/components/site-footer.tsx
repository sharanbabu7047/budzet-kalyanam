import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone, Shield } from "lucide-react";
import { navLinks, site } from "@/lib/site-data";
import { containerClass } from "@/lib/ui";

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep border-t border-gold/20 pt-16 pb-8 text-ivory print:hidden">
      <div className={containerClass}>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt={`${site.name} Logo`}
                width={48}
                height={48}
                className="size-12 shrink-0 rounded-full object-contain shadow-sm ring-1 ring-gold/40"
              />
              <div>
                <p className="font-display text-lg font-semibold">{site.name}</p>
                <p className="text-[11px] tracking-[0.24em] text-gold-soft uppercase">
                  Kalyana Mandapam - A/C
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-6 text-ivory/70 text-justify">
              {site.address}
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              <a
                href={site.phoneHref}
                className="flex items-center gap-2.5 text-ivory/85 transition hover:text-gold-soft"
              >
                <Phone className="size-4 text-gold-soft" aria-hidden="true" />
                {site.phoneDisplay}
              </a>
              <a
                href={site.emailHref}
                className="flex items-center gap-2.5 text-ivory/85 transition hover:text-gold-soft"
              >
                <Mail className="size-4 text-gold-soft" aria-hidden="true" />
                {site.email}
              </a>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-ivory/85 transition hover:text-gold-soft"
              >
                <MapPin className="size-4 text-gold-soft" aria-hidden="true" />
                Google Maps Location
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.22em] text-gold-soft uppercase">
              Quick Navigation
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/75 transition hover:text-gold-soft"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.22em] text-gold-soft uppercase">
              Policies &amp; Support
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-ivory/75">
              <li>{site.cancellationPolicy}</li>
              <li>Security Deposit: {site.securityDeposit} (No GST)</li>
              <li>{site.cookingWater}</li>
              <li>Advance reservations confirmed upon inquiry</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.22em] text-gold-soft uppercase">
              Plan Your Event
            </h3>
            <p className="mt-5 text-sm leading-6 text-ivory/70 text-justify">
              Share your date and requirements. We&apos;ll help you confirm
              availability and plan a beautiful celebration or conference.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/#availability"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-forest-deep transition hover:bg-gold-soft"
              >
                Login &amp; Check Availability
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <p className="text-xs text-gold-soft/85 text-center">
                {site.cancellationPolicy}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-gold/15 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-ivory/55">
            © {site.copyrightYear} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <p className="text-xs text-ivory/55">
              Traditional South Indian Event &amp; Convention Venue · Korattur, Chennai
            </p>
            <Link
              href="/admin"
              title="Admin Portal"
              aria-label="Admin Portal"
              className="grid size-7 shrink-0 place-items-center rounded-full border border-gold/25 bg-forest text-gold-soft/75 transition hover:border-gold hover:bg-gold hover:text-forest-deep"
            >
              <Shield className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
