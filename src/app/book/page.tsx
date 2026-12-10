import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingGateway } from "@/components/booking-gateway";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Checkout Summary & Booking Receipt",
  description: `Review your selected package, menus, add-ons cart, GST & refundable deposit summary, and confirm your booking at ${site.name}.`,
};

export default function BookPage() {
  return (
    <div className="bg-cream min-h-screen pt-16 sm:pt-20 print:bg-white print:pt-0">
      <Suspense fallback={<div className="min-h-[400px] bg-cream" />}>
        <BookingGateway />
      </Suspense>
    </div>
  );
}
