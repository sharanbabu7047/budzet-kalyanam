import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { PageBanner } from "@/components/ui/page-banner";
import { WeddingPackage } from "@/components/sections/wedding-package";
import { Pricing } from "@/components/sections/pricing";
import { site } from "@/lib/site-data";
import { containerClass, goldButtonClass } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Event Packages & Pricing — Package A, B, C & D",
  description: `Event packages at ${site.name}: With A/C Package A & B (8 Hours — ₹1,20,000 + GST), Package C (24 Hours — ₹2,40,000 + GST), and Package D (Hall Rent Only — ₹15,000 for 8 Hrs / ₹30,000 for 24 Hrs + GST).`,
};

export default function PackagePage() {
  return (
    <div className="bg-paper min-h-screen">
      <PageBanner
        eyebrow="Packages, Pricing &amp; Services"
        title="Tailored packages with clear, transparent terms."
        description="Select a package below to inspect complete inclusions, GST &amp; Security Deposit terms, and optional On Request arrangements."
        breadcrumbs={[{ label: "Event Packages & Pricing" }]}
      />

      <WeddingPackage />
      <Pricing />

      {/* Book CTA Banner */}
      <section className="bg-forest-texture border-t border-gold/20 py-20">
        <div className={`${containerClass} text-center`}>
          <h2 className="font-display text-3xl font-semibold text-ivory sm:text-4xl">
            Ready to confirm your event date?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-ivory/70 sm:text-base">
            Check available timing schedules and reserve your preferred date online.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/book" className={goldButtonClass}>
              Check Timings &amp; Book Date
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
