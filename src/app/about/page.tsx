import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { PageBanner } from "@/components/ui/page-banner";
import { About } from "@/components/sections/about";
import { site } from "@/lib/site-data";
import { containerClass, goldButtonClass } from "@/lib/ui";

export const metadata: Metadata = {
  title: "About Us — Sacred Mandapam Adjacent to Sri Ramar Temple",
  description: `Discover ${site.name} located adjacent to Sri Kodhanda Ramalayam Temple in Agraharam, Korattur, Chennai. Complete marriage and event execution within your specific planned budget.`,
};

export default function AboutPage() {
  return (
    <div className="bg-paper min-h-screen">
      <PageBanner
        eyebrow="Spiritual Sanctity &amp; Budget Fulfillment"
        title="About SRI SEETHA RAMAR THIRUMANA MANDAPAM"
        description={`Located immediately adjacent to the revered Sri Kodhanda Ramalayam Temple in Agraharam, Korattur, Chennai. Our core concept is simple: enabling families to achieve the complete fulfillment of their marriage, reception, or family function within a specific, transparent budget. ${site.locationDirections}`}
        breadcrumbs={[{ label: "About Us" }]}
      />

      <About />

      {/* About CTA */}
      <section className="bg-forest-texture border-t border-gold/20 py-20">
        <div className={`${containerClass} text-center`}>
          <h2 className="font-display text-3xl font-semibold text-ivory sm:text-4xl">
            Visit Our Mandapam in Korattur
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-ivory/70 sm:text-base">
            We invite you and your family to tour the hall, review the seating arrangements, and discuss your event date.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/contact" className={goldButtonClass}>
              Contact &amp; Bookings
              <ArrowRight className="size-4" />
            </Link>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-3.5 text-xs font-semibold text-ivory transition hover:bg-white/10"
            >
              <Phone className="size-4 text-gold-soft" />
              Call {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
