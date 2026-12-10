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
        eyebrow="Direct Bookings &amp; Inquiries"
        title="We are here to assist your auspicious celebration."
        description="Reach our mandapam team via direct call, email, WhatsApp, or through the inquiry form below."
        breadcrumbs={[{ label: "Contact & Bookings" }]}
      />

      <Contact />
      <Faq />
    </div>
  );
}
