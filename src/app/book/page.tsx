import type { Metadata } from "next";
import { Suspense } from "react";
import { PageBanner } from "@/components/ui/page-banner";
import { BookingGateway } from "@/components/booking-gateway";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Check Date Availability & Online Booking Payment",
  description: `Check live wedding date availability and securely reserve your wedding at ${site.name}. ₹1,00,000 all-inclusive package with 12-item traditional feast for 300 guests.`,
};

export default function BookPage() {
  return (
    <div className="bg-paper min-h-screen">
      <PageBanner
        eyebrow="Online Date Reservation"
        title="Check Availability & Book Your Auspicious Date."
        description={`Plan your sacred celebration with transparency. Check live date availability for 6:00 AM – 2:00 PM, review our complete ₹1,00,000 package, and secure your booking with our integrated payment gateway.`}
        breadcrumbs={[{ label: "Check Availability & Book" }]}
      />

      <Suspense fallback={<div className="min-h-[400px] bg-cream" />}>
        <BookingGateway />
      </Suspense>
    </div>
  );
}
