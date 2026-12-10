import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { PageBanner } from "@/components/ui/page-banner";
import { EventsSection } from "@/components/sections/events";
import { site } from "@/lib/site-data";
import { containerClass, goldButtonClass } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Events and Celebrations",
  description: `Host conferences, corporate events, club meetings, gala events, and celebrations at ${site.name}. Equipped with projector, sound system, and modern facilities.`,
  alternates: {
    canonical: "/events",
  },
};

export default function EventsAndCelebrationsPage() {
  return (
    <div className="bg-paper min-h-screen">
      <PageBanner
        eyebrow="Versatile Mandapam &amp; Convention Space"
        title="Events and Celebrations"
        description={`Beyond auspicious traditional rituals, ${site.name} is a versatile, air-conditioned venue in Korattur, Chennai — equipped with modern audio-visual infrastructure for conferences, corporate gatherings, club meetings, and special celebrations.`}
        breadcrumbs={[{ label: "Events and Celebrations" }]}
      />

      <EventsSection />

      {/* Events CTA Section */}
      <section className="py-20 bg-forest-texture border-t border-gold/25 text-center">
        <div className={containerClass}>
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-semibold text-ivory sm:text-5xl">
              Plan Your Conference or Event With Us
            </h2>
            <p className="mt-4 text-sm leading-7 text-ivory/70 sm:text-base">
              Call our venue management team to discuss date availability, seating configuration, catering menus, and audio-visual setup for your upcoming function.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className={goldButtonClass}>
                Inquire About Venue Booking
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
        </div>
      </section>
    </div>
  );
}
