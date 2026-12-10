import { Car, Zap } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { onRequestServices, venueAddOns } from "@/lib/site-data";
import { containerClass } from "@/lib/ui";

export function AdditionalServices() {
  return (
    <section id="additional-services" className="bg-ivory py-20 sm:py-24">
      <div className={containerClass}>
        <Reveal>
          <SectionHeading
            eyebrow="Venue Add-Ons &amp; Services"
            title={
              <>
                Venue Add-Ons &amp;
                <span className="text-gold-deep"> Additional Services</span>
              </>
            }
            description="Optional venue facilities available alongside your booking package, plus custom on-request arrangements."
          />
        </Reveal>

        {/* Separate Venue Add-Ons (Valet Parking & Generator Backup) */}
        <Reveal delay={80}>
          <div className="mt-12">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <h3 className="font-display text-2xl font-bold text-forest sm:text-3xl">
                Venue Add-Ons
              </h3>
              <span className="rounded-full border border-gold/40 bg-cream px-3.5 py-1 text-xs font-bold tracking-wider text-gold-deep uppercase">
                + GST Applicable · Selectable During Checkout
              </span>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {venueAddOns.map((addon) => (
                <div
                  key={addon.id}
                  className="flex flex-col justify-between rounded-3xl border-2 border-gold/30 bg-white p-6 shadow-sm transition duration-300 hover:border-gold hover:shadow-lux sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-gold/15 pb-4">
                    <div className="flex items-center gap-3.5">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-gold/30 bg-cream text-gold-deep">
                        {addon.id === "valet-parking" ? (
                          <Car className="size-6" />
                        ) : (
                          <Zap className="size-6" />
                        )}
                      </span>
                      <div>
                        <h4 className="font-display text-2xl font-bold text-forest">
                          {addon.title}
                        </h4>
                        <p className="text-xs font-semibold tracking-wider text-muted uppercase">
                          Venue Facility Add-On
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-cream px-3 py-1 text-xs font-bold text-forest uppercase tracking-wider shrink-0">
                      + GST
                    </span>
                  </div>

                  {addon.packagePrices ? (
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-gold/25 bg-ivory p-4">
                        <span className="text-xs font-bold tracking-wider text-muted uppercase">
                          Package A &amp; B (8 hrs)
                        </span>
                        <p className="font-display mt-1 text-2xl font-bold text-gold-deep">
                          ₹{addon.packagePrices.A.toLocaleString("en-IN")}{" "}
                          <span className="text-sm font-semibold text-forest">+ Diesel</span>
                        </p>
                      </div>
                      <div className="rounded-2xl border border-gold/25 bg-ivory p-4">
                        <span className="text-xs font-bold tracking-wider text-muted uppercase">
                          Package C (24 hrs)
                        </span>
                        <p className="font-display mt-1 text-2xl font-bold text-gold-deep">
                          ₹{addon.packagePrices.C.toLocaleString("en-IN")}{" "}
                          <span className="text-sm font-semibold text-forest">+ Diesel</span>
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-5 flex flex-wrap items-baseline gap-2.5 rounded-2xl border border-gold/25 bg-ivory p-4">
                      <span className="font-display text-3xl font-bold text-gold-deep sm:text-4xl">
                        {addon.price}
                      </span>
                      <span className="text-sm font-bold text-forest">
                        / driver for 4 hours
                      </span>
                      <span className="text-xs font-semibold text-muted uppercase">
                        (+ GST)
                      </span>
                    </div>
                  )}

                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {addon.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* On Request Services */}
        <Reveal delay={140}>
          <div className="mt-14 border-t border-gold/20 pt-10">
            <h3 className="font-display mb-5 text-2xl font-bold text-forest sm:text-3xl">
              On Request Services
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {onRequestServices.map((service) => (
                <div
                  key={service.title}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-gold/25 bg-cream/50 px-5 py-4 transition duration-300 hover:border-gold/60 hover:bg-white hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-gold/30 bg-ivory text-gold-deep font-bold text-sm">
                      +
                    </span>
                    <h4 className="font-display text-xl font-bold text-forest">
                      {service.title}
                    </h4>
                  </div>
                  <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-bold tracking-wider text-gold-deep uppercase shrink-0">
                    On Request
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
