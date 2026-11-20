import type { Metadata } from "next";
import { Suspense } from "react";
import { PageBanner } from "@/components/ui/page-banner";
import { BookingGateway } from "@/components/booking-gateway";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Check Date Availability & Online Booking Payment",
  description: `Check live event date availability and securely reserve your booking at ${site.name}. ₹1,00,000 all-inclusive package for 300 members with Breakfast OR Lunch included.`,
};

export default function BookPage() {
  return (
    <div className="bg-paper min-h-screen">
      <PageBanner
        eyebrow="Online Date Reservation"
        title="Check Availability & Book Your Auspicious Date."
        description={`Plan your sacred celebration with transparency. Check live date availability for ${site.bookingTiming}, review our complete ₹1,00,000 package, and secure your booking with our integrated payment gateway. Policy: ${site.cancellationPolicy}`}
        breadcrumbs={[{ label: "Check Availability & Book" }]}
      />

      <Suspense fallback={<div className="min-h-[400px] bg-cream" />}>
        <BookingGateway />
      </Suspense>
    </div>
  );
}
