import { Plus, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { onRequestServices, site } from "@/lib/site-data";
import { containerClass, goldButtonClass } from "@/lib/ui";

export function AdditionalServices() {
  return (
    <section id="additional-services" className="bg-ivory py-24 sm:py-32">
      <div className={containerClass}>
        <Reveal>
          <SectionHeading
            eyebrow="Beyond the package"
            title={
              <>
                On Request
                <span className="text-gold-deep"> Services</span>
              </>
            }
            description="The services below are available on request through the mandapam management. They are arranged separately to suit your exact requirements, or parties are welcome to bring their own arrangements at no extra charge."
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-14">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {onRequestServices.map((service) => (
                <div
                  key={service.title}
                  className="group flex flex-col justify-between rounded-2xl border border-gold/25 bg-cream/50 p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-gold/30 bg-ivory text-gold-deep font-bold text-sm">
                        +
                      </span>
                      <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-gold-deep uppercase">
                        On Request
                      </span>
                    </div>
                    <h3 className="font-display mt-4 text-xl font-bold text-forest">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted text-justify">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}

              {/* Call to action block fitting the grid */}
              <div className="flex flex-col justify-between rounded-2xl border-2 border-gold/40 bg-forest p-6 text-ivory sm:col-span-2 lg:col-span-1">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-soft">
                    <Sparkles className="size-3.5" />
                    Custom Arrangements
                  </span>
                  <h3 className="font-display mt-2 text-xl font-bold text-ivory">
                    Special Requests?
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ivory/75 text-justify">
                    Discuss custom stage decoration, extra guest rooms (AC), video/photo packages, or welcome banners with our management.
                  </p>
                </div>
                <div className="mt-6">
                  <a href="#contact" className={goldButtonClass}>
                    Discuss Requirements
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-gold/25 bg-cream/70 p-4 text-center text-xs text-muted">
              Note: On request services are arranged separately upon discussion. Parties are also welcome to bring their own items freely at no extra charge.
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
