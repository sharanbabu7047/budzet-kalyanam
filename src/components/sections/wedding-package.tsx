import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { packageInclusions, site } from "@/lib/site-data";
import { containerClass, goldButtonClass } from "@/lib/ui";

export function WeddingPackage() {
  return (
    <section id="package" className="bg-forest-texture relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute -top-32 right-0 size-[420px] rounded-full border border-gold/10" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-20 right-16 size-[280px] rounded-full border border-gold/10" aria-hidden="true" />

      <div className={`${containerClass} relative`}>
        <Reveal>
          <SectionHeading
            eyebrow="The complete package"
            light
            title={
              <>
                Everything you need,
                <span className="text-gold-soft"> in one clear price.</span>
              </>
            }
            description="A traditional wedding celebration with the hall, rituals, music and food already arranged — no guesswork, no hidden extras."
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-16 overflow-hidden rounded-[2rem] border border-gold/25 bg-forest-deep/60 shadow-lux backdrop-blur-sm">
            {/* Price banner */}
            <div className="grid gap-8 border-b border-gold/20 bg-gradient-to-r from-maroon-deep/70 via-forest-deep/50 to-forest-deep/70 p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-gold-soft/30 px-4 py-1.5 text-[10px] font-semibold tracking-[0.25em] text-gold-soft uppercase">
                  <Sparkles className="size-3" aria-hidden="true" />
                  Complete Wedding Package
                </span>
                <h3 className="font-display mt-5 text-4xl leading-tight font-semibold text-ivory sm:text-5xl">
                  One celebration. Every essential included.
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-7 text-ivory/65 text-justify">
                  The package covers the hall, electricity, priest and pooja
                  items, traditional and channel music, and authentic wedding
                  meals for 300 guests.
                </p>
              </div>
              <div className="rounded-2xl border border-gold/40 bg-ivory/[0.04] p-7 text-center lg:min-w-[290px]">
                <p className="text-[10px] font-semibold tracking-[0.28em] text-gold-soft uppercase">
                  Package Price
                </p>
                <p className="font-display text-gold-gradient mt-3 text-5xl leading-none font-bold sm:text-6xl">
                  {site.packagePrice}
                </p>
                <p className="mt-3 text-[11px] text-ivory/55">
                  GST 18% extra · Security deposit separately
                </p>
              </div>
            </div>

            {/* Inclusions */}
            <div className="p-8 sm:p-12">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <h4 className="font-display text-2xl font-semibold text-ivory sm:text-3xl">
                  Package Includes
                </h4>
                <span className="rounded-full bg-gold/15 px-4 py-1.5 text-[11px] font-semibold tracking-wide text-gold-soft">
                  {packageInclusions.length} services included
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {packageInclusions.map((item, index) => (
                  <div
                    key={item.title}
                    className="group relative overflow-hidden rounded-xl border border-gold/15 bg-ivory/[0.035] p-5 transition duration-300 hover:border-gold/40 hover:bg-ivory/[0.07]"
                  >
                    <div className="flex items-start gap-4">
                      <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-gold/30 bg-gold/10 text-gold-soft transition group-hover:bg-gold/20">
                        <Icon name={item.icon} className="size-5" />
                      </span>
                      <div className="min-w-0">
                        <h5 className="text-sm leading-6 font-semibold text-ivory">
                          {item.title}
                        </h5>
                        <p className="mt-1 text-xs leading-5 text-ivory/55">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                    <span className="absolute right-4 bottom-3 text-[10px] font-medium text-gold-soft/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-xl border border-gold/20 bg-forest-deep/60 p-6 sm:flex-row">
                <p className="flex items-center gap-3 text-sm text-ivory/80">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gold/15 text-gold-soft">
                    <Check className="size-4" aria-hidden="true" />
                  </span>
                  Traditional wedding meals for <strong className="text-ivory">300 guests</strong> are included in this package.
                </p>
                <Link href="/contact" className={goldButtonClass}>
                  Check Availability
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
