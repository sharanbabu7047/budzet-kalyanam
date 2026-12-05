import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { PageBanner } from "@/components/ui/page-banner";
import { WeddingPackage } from "@/components/sections/wedding-package";
import { Pricing } from "@/components/sections/pricing";
import { BookingTimings } from "@/components/sections/booking-timings";
import { AdditionalServices } from "@/components/sections/additional-services";
import { site } from "@/lib/site-data";
import { containerClass, goldButtonClass } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Event Packages & Pricing — Package A, B, A&B and Package C",
  description: `Event packages at ${site.name}: Package A (₹1,00,000), Package B (₹1,00,000), Package A & B (₹2,00,000), and Package C (Hall Rent from ₹20,000). Flexible Schedules A, B & C.`,
};

export default function PackagePage() {
  return (
    <div className="bg-paper min-h-screen">
      <PageBanner
        eyebrow="All-Inclusive Event Packages"
        title="Tailored packages for every celebration, in clear transparent prices."
        description={`At ${site.name}, choose from Package A (Morning Kalyanam - ₹1,00,000), Package B (Evening Reception & DJ - ₹1,00,000), Package A & B (Full Day - ₹2,00,000), or Package C (Hall Rent Only from ₹20,000). 3 convenient schedules. ${site.cancellationPolicy}`}
        breadcrumbs={[{ label: "Event Packages & Pricing" }]}
      />

      <WeddingPackage />
      <Pricing />
      <BookingTimings />
      <AdditionalServices />

      {/* Book CTA Banner */}
      <section className="bg-forest-texture border-t border-gold/20 py-20">
        <div className={`${containerClass} text-center`}>
          <h2 className="font-display text-3xl font-semibold text-ivory sm:text-4xl">
            Ready to confirm your event date?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-ivory/70 sm:text-base">
            Reach out directly to check availability for your auspicious date and schedule a hall visit.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/contact" className={goldButtonClass}>
              Submit Booking Inquiry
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
