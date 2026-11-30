import { Clock3, Compass, MapPin, Navigation, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { site } from "@/lib/site-data";
import { containerClass, goldButtonClass } from "@/lib/ui";

const mapEmbedUrl =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL || site.mapEmbedUrl;

export function Location() {
  return (
    <section id="location" className="bg-ivory py-24 sm:py-32">
      <div className={containerClass}>
        <Reveal>
          <SectionHeading
            eyebrow="Find us"
            title={
              <>
                Easy to find,
                <span className="text-gold-deep"> simple to reach.</span>
              </>
            }
            description="Use the map below or open Google Maps directly for accurate directions to the mandapam."
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-14 overflow-hidden rounded-[2rem] border border-gold/25 bg-white shadow-lux">
            <div className="relative h-[360px] w-full sm:h-[480px]">
              <iframe
                title={`Google Maps location of ${site.name}`}
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
              {/* Fallback prompt if the embed is unavailable in the visitor's browser */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center p-4">
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-gold/50 bg-forest-deep/90 px-5 py-2.5 text-xs font-semibold text-ivory shadow-lux backdrop-blur-sm transition hover:bg-forest"
                >
                  <Navigation className="size-3.5 text-gold-soft" aria-hidden="true" />
                  Open in Google Maps
                </a>
              </div>
            </div>

            <div className="grid gap-8 border-t border-gold/20 bg-cream/60 p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-display text-3xl font-semibold text-forest">
                    Visit {site.name}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-7 text-muted text-justify">
                    Conveniently located in Annai Nagar, Agraharam, Korattur. Please use the Google Maps link or call us directly for directions on your event day.
                  </p>
                  {/* Exact landmark statement as requested */}
                  <div className="mt-4 rounded-xl border border-gold/30 bg-gold/10 p-4 text-xs text-forest">
                    <p className="flex items-center gap-2 font-bold text-gold-deep uppercase tracking-wider text-[10px]">
                      <Compass className="size-3.5" />
                      LOCATION: GPS &amp; Landmarks
                    </p>
                    <div className="mt-2 space-y-1.5 font-semibold text-forest">
                      <p className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-gold-deep shrink-0" />
                        <span><strong>Bus Stop:</strong> {site.busStop}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-gold-deep shrink-0" />
                        <span><strong>Highway Access:</strong> {site.highwayAccess}</span>
                      </p>
                      <p className="text-[11px] font-normal text-forest/80 pt-1 border-t border-gold/20">
                        {site.locationDirections}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.2em] text-muted uppercase">
                        Address
                      </p>
                      <p className="mt-1 text-sm text-ink/80 font-medium">
                        {site.address}
                      </p>
                      <p className="text-xs text-muted mt-1">
                        {site.landmark}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock3 className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.2em] text-muted uppercase">
                        Booking Timings
                      </p>
                      <p className="mt-1 text-sm text-ink/80 font-semibold">{site.bookingTiming}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={goldButtonClass}
                >
                  <Navigation className="size-4" aria-hidden="true" />
                  Get Directions
                </a>
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/40 px-6 py-3 text-xs font-semibold text-forest transition hover:bg-gold/10"
                >
                  <Phone className="size-3.5" aria-hidden="true" />
                  Call {site.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
