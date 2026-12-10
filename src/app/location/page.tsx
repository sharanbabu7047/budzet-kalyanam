import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/page-banner";
import { Location } from "@/components/sections/location";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Mandapam Location & Directions",
  description: `Find ${site.name} on Google Maps in Korattur, Chennai. ${site.locationDirections}`,
};

export default function LocationPage() {
  return (
    <div className="bg-paper min-h-screen">
      <PageBanner
        eyebrow="Easy Accessibility"
        title="Located conveniently in Korattur, Chennai."
        description={`Readily accessible for your family, relatives, and guests at Annai Nagar, Agraharam, Korattur.`}
        breadcrumbs={[{ label: "Location & Directions" }]}
      />

      <Location />
    </div>
  );
}
