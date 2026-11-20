import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/page-banner";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact & Booking Inquiries",
  description: `Contact ${site.name} at ${site.phoneDisplay} for event hall bookings, date availability, and package inquiries.`,
};

export default function ContactPage() {
  return (
    <div className="bg-forest-texture min-h-screen">
      <PageBanner
        eyebrow="Direct Bookings & Inquiries"
        title="We are here to assist your auspicious celebration."
        description={`Reach our mandapam team via direct call, WhatsApp, or through our inquiry form. We'll assist with availability for your event dates and answer all questions. ${site.cancellationPolicy}`}
        breadcrumbs={[{ label: "Contact & Bookings" }]}
      />

      <Contact />
      <Faq />
    </div>
  );
}
