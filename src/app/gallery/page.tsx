import type { Metadata } from "next";
import { ArrowUpRight, Camera } from "lucide-react";
import { PageBanner } from "@/components/ui/page-banner";
import { Gallery } from "@/components/sections/gallery";
import { site } from "@/lib/site-data";
import { containerClass, goldButtonClass } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Event Gallery & Mandapam Photos",
  description: `Explore photos of ${site.name} — stage decorations, mandapam building, guest seating chairs, dining hall, and traditional pooja ceremonies.`,
};

export default function GalleryPage() {
  return (
    <div className="bg-forest-texture min-h-screen">
      <PageBanner
        eyebrow="Mandapam Visual Gallery"
        title="Moments, décor and sacred celebrations."
        description={`Explore the stage setups, building exteriors, guest seating chairs, dining arrangements, and authentic decor captured at ${site.name}.`}
        breadcrumbs={[{ label: "Gallery" }]}
      />

      {/* Main Gallery with lightbox */}
      <Gallery />

      {/* Google Maps / Shared Listing Photos Note */}
      <section className="bg-forest-deep/90 border-t border-gold/20 py-16">
        <div className={`${containerClass} text-center`}>
          <div className="mx-auto mb-4 grid size-12 place-items-center rounded-full border border-gold/40 text-gold-soft">
            <Camera className="size-6" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-ivory sm:text-3xl">
            Official Google Photos &amp; Reviews
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-xs leading-6 text-ivory/70 sm:text-sm">
            Explore live visitor photos, event setups, and reviews directly on the official {site.name} Google listing.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <a
              href={site.googleShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={goldButtonClass}
            >
              Open Photos in Google
              <ArrowUpRight className="size-4" />
            </a>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-3.5 text-xs font-semibold text-ivory transition hover:bg-white/10"
            >
              Google Maps Location
              <ArrowUpRight className="size-4 text-gold-soft" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
