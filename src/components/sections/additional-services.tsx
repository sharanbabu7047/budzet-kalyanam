import { Check, Plus } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { additionalServices, packageInclusions, site } from "@/lib/site-data";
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
                    Additional
                    <span className="text-gold-deep"> Services</span>
                  </>
                }
                description="We want you to know exactly what is included — and what can be added. Anything outside the listed package is arranged only on request."
              />
              <div className="mt-9 overflow-hidden rounded-2xl border border-gold/25 bg-white shadow-lux">
                <div className="border-b border-gold/20 bg-forest px-6 py-4">
                  <p className="font-display text-xl font-semibold text-ivory">
                    Clear inclusions
                  </p>
                  <p className="mt-1 text-[11px] text-gold-soft">
                    At a glance · {site.packagePrice} package
                  </p>
                </div>
                <div className="grid sm:grid-cols-2">
                  <div className="border-b border-gold/10 p-6 sm:border-r sm:border-b-0">
                    <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-forest uppercase">
                      <Check className="size-3.5 text-gold-deep" aria-hidden="true" />
                      Included
                    </p>
                    <ul className="mt-4 space-y-2">
                      {packageInclusions.map((item) => (
                        <li key={item.title} className="flex items-start gap-2 text-[11px] leading-5 text-ink/70">
                          <Check className="mt-0.5 size-3 shrink-0 text-gold-deep" aria-hidden="true" />
                          {item.title}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-6">
                    <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-gold-deep uppercase">
                      <Plus className="size-3.5" aria-hidden="true" />
                      On request
                    </p>
                    <ul className="mt-4 space-y-2 text-[11px] leading-5 text-ink/70">
                      <li>Additional items &amp; arrangements</li>
                      <li>Special menu requirements</li>
                      <li>Guests beyond the included {site.guestCount}</li>
                      <li>Other services, subject to availability</li>
                    </ul>
                    <p className="mt-5 rounded-lg bg-cream p-3 text-[10px] leading-relaxed text-muted text-justify">
                      If provided by the mandapam, extra charges apply. Parties are also welcome to bring their own items directly at no extra charge.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid gap-4 sm:grid-cols-2">
              {additionalServices.map((service) => (
                <div
                  key={service.title}
                  className="rounded-2xl border border-gold/20 bg-cream/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:bg-white"
                >
                  <span className="grid size-11 place-items-center rounded-xl border border-gold/30 bg-ivory text-gold-deep">
                    <Icon name={service.icon} className="size-5" />
                  </span>
                  <h3 className="font-display mt-5 text-2xl font-semibold text-forest">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-muted text-justify">{service.description}</p>
                </div>
              ))}
              <div className="sm:col-span-2 flex flex-col items-start justify-between gap-5 rounded-2xl border border-gold/30 bg-forest p-7 sm:flex-row sm:items-center">
                <div>
                  <p className="font-display text-2xl font-semibold text-ivory">
                    Have something special in mind?
                  </p>
                  <p className="mt-1.5 text-xs text-ivory/65">
                    Discuss it with the management before finalising your booking.
                  </p>
                </div>
                <a href="#contact" className={goldButtonClass}>
                  Discuss Your Requirements
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
