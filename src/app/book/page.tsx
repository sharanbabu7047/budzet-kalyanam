import type { Metadata } from "next";
import { Suspense } from "react";
import { PageBanner } from "@/components/ui/page-banner";
import { BookingGateway } from "@/components/booking-gateway";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Check Date Availability & Booking Advance",
  description: `Check live event date availability and reserve your booking at ${site.name}. ₹1,00,000 all-inclusive packages with direct bank transfer and UPI options.`,
};

export default function BookPage() {
  return (
    <div className="bg-paper min-h-screen">
      <PageBanner
        eyebrow="Online Date Reservation"
        title="Check Availability & Book Your Preferred Date."
        description={`Plan your celebration or conference with complete transparency. Check live date availability across Morning (6:00 AM – 2:00 PM) and Evening (2:00 PM – 10:00 PM) slots, review the all-inclusive ₹1,00,000 package, and reserve your date via official Bank Details / UPI. Policy: ${site.cancellationPolicy}`}
        breadcrumbs={[{ label: "Check Availability & Book" }]}
      />

      <Suspense fallback={<div className="min-h-[400px] bg-cream" />}>
        <BookingGateway />
      </Suspense>
    </div>
  );
}
