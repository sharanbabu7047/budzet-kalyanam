import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/page-banner";
import { Location } from "@/components/sections/location";
import { BookingTimings } from "@/components/sections/booking-timings";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Mandapam Location & Directions",
  description: `Find ${site.name} on Google Maps in Korattur, Chennai. Get driving directions, address details, and booking timings.`,
};

export default function LocationPage() {
  return (
    <div className="bg-paper min-h-screen">
      <PageBanner
        eyebrow="Easy Accessibility"
        title="Located conveniently in Korattur, Chennai."
        description={`Nestled in a peaceful, traditional neighborhood, ${site.name} is readily accessible for your family, relatives, and wedding guests.`}
        breadcrumbs={[{ label: "Location & Directions" }]}
      />

      <Location />
      <BookingTimings />
    </div>
  );
}
