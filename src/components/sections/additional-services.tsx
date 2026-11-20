import { Check, Plus, Sparkles } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { onRequestServices, packageInclusions, site } from "@/lib/site-data";
import { containerClass, goldButtonClass } from "@/lib/ui";

export function AdditionalServices() {
  return (
    <section id="additional-services" className="bg-ivory py-24 sm:py-32">
      <div className={containerClass}>
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="Beyond the package"
                align="left"
                title={
                  <>
                    On Request
                    <span className="text-gold-deep"> Services</span>
                  </>
                }
                description="We want you to know exactly what is included in the ₹1,00,000 package — and what can be arranged on request. Anything outside the package is tailored to your requirements."
              />
              <div className="mt-9 overflow-hidden rounded-2xl border border-gold/25 bg-white shadow-lux">
                <div className="border-b border-gold/20 bg-forest px-6 py-4">
                  <p className="font-display text-xl font-semibold text-ivory">
                    Package Inclusions vs On Request
                  </p>
                  <p className="mt-1 text-[11px] text-gold-soft">
                    Transparent overview · {site.packagePrice} package
                  </p>
                </div>
                <div className="grid sm:grid-cols-2">
                  <div className="border-b border-gold/10 p-6 sm:border-r sm:border-b-0">
                    <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-forest uppercase">
                      <Check className="size-3.5 text-gold-deep" aria-hidden="true" />
                      Included in Package
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {packageInclusions.map((item) => (
                        <li key={item.title} className="flex items-start gap-2 text-[11px] leading-5 text-ink/80">
                          <Check className="mt-0.5 size-3 shrink-0 text-gold-deep" aria-hidden="true" />
                          <span>{item.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-6">
                    <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-gold-deep uppercase">
                      <Plus className="size-3.5" aria-hidden="true" />
                      On Request Services
                    </p>
                    <ul className="mt-4 space-y-2 text-[11px] leading-5 text-ink/80">
                      {onRequestServices.map((service) => (
                        <li key={service.title} className="flex items-center gap-2">
                          <span className="size-1.5 rounded-full bg-gold-deep" />
                          <span>{service.title}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 rounded-lg bg-cream p-3 text-[10px] leading-relaxed text-muted text-justify">
                      These additional services are available on request through the mandapam management. Parties are also welcome to bring their own items freely at no extra charge.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div>
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                  Available On Request
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-cream px-3 py-1 text-[11px] font-semibold text-gold-deep">
                  <Sparkles className="size-3" />
                  Customizable
                </span>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                {onRequestServices.map((service) => (
                  <div
                    key={service.title}
                    className="group rounded-2xl border border-gold/20 bg-cream/60 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-gold/50 hover:bg-white hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-gold/30 bg-ivory text-gold-deep font-semibold text-xs">
                        +
                      </span>
                      <span className="rounded-full bg-gold/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-gold-deep uppercase">
                        On Request
                      </span>
                    </div>
                    <h4 className="font-display mt-3 text-lg font-semibold text-forest">
                      {service.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-5 text-muted text-justify">
                      {service.description}
                    </p>
                  </div>
                ))}

                <div className="sm:col-span-2 flex flex-col items-start justify-between gap-5 rounded-2xl border border-gold/30 bg-forest p-7 sm:flex-row sm:items-center text-ivory">
                  <div>
                    <p className="font-display text-2xl font-semibold text-ivory">
                      Have specific service requirements?
                    </p>
                    <p className="mt-1.5 text-xs text-ivory/70">
                      Discuss extra guest rooms, custom decor, or banner designs with management before booking.
                    </p>
                  </div>
                  <a href="#contact" className={goldButtonClass}>
                    Discuss Your Requirements
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
