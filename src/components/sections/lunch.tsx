import Image from "next/image";
import { Check, Leaf, Sparkles, UtensilsCrossed } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { lunchMenu, site } from "@/lib/site-data";
import { containerClass } from "@/lib/ui";

export function Lunch() {
  return (
    <section id="lunch" className="bg-cream relative overflow-hidden py-24 sm:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 90% 10%, rgba(195,154,62,0.18), transparent 35%)",
        }}
        aria-hidden="true"
      />
      <div className={`${containerClass} relative`}>
        <Reveal>
          <SectionHeading
            eyebrow="The wedding feast"
            title={
              <>
                Traditional South Indian
                <span className="text-gold-deep"> Wedding Meals</span>
              </>
            }
            description="Traditional wedding meals included for 300 guests — authentic banana-leaf feast with all 12 traditional items served with care."
          />
        </Reveal>

        {/* Authentic Banana Leaf Spread Showcase */}
        <Reveal delay={80}>
          <div className="mt-12 overflow-hidden rounded-[2rem] border border-gold/30 bg-ivory shadow-lux">
            <div className="relative aspect-[16/9] w-full bg-forest-deep sm:aspect-[21/10]">
              <Image
                src="/images/traditional-lunch-spread.jpg"
                alt="Traditional South Indian Wedding Meals on Banana Leaf with all 12 included items"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

              {/* Top floating pill */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-forest-deep/85 px-4 py-1.5 text-[11px] font-semibold tracking-wider text-gold-soft uppercase backdrop-blur-md">
                  <Leaf className="size-3.5 text-gold" aria-hidden="true" />
                  Authentic Banana Leaf Feast
                </span>
              </div>

              {/* Bottom bar inside image */}
              <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-3 sm:right-6 sm:bottom-6 sm:left-6">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/50 bg-forest-deep/90 px-4 py-2 text-xs font-semibold text-ivory shadow-lg backdrop-blur-md">
                  <Check className="size-4 text-gold-soft" aria-hidden="true" />
                  Traditional Wedding Meals Included for {site.guestCount} Guests
                </div>
                <span className="hidden rounded-full bg-black/60 px-3.5 py-1.5 text-[11px] font-medium text-ivory/90 backdrop-blur-md md:inline-block">
                  12 Authentic Items · Prepared Fresh
                </span>
              </div>
            </div>

            {/* Sub-banner caption */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gold/20 bg-forest-deep px-6 py-4 text-ivory sm:px-8">
              <p className="text-xs leading-relaxed text-ivory/85 text-justify sm:text-sm">
                Authentic wedding lunch served traditionally on a fresh banana leaf — complete with rice, sambar, rasam, kuthu, poriyal, vadai, payasam, appadam, buttermilk, and purified RO drinking water.
              </p>
              <span className="shrink-0 text-xs font-semibold text-gold-soft">
                ₹1,00,000 Package Inclusive
              </span>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14">
          {/* Menu items grid */}
          <Reveal>
            <div>
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-3xl font-semibold text-forest sm:text-4xl">
                    The 12 Included Items
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    Served hot and fresh for all {site.guestCount} guests
                  </p>
                </div>
                <span className="rounded-full border border-gold/30 bg-ivory px-3 py-1 text-[11px] font-semibold tracking-[0.2em] text-gold-deep uppercase">
                  {lunchMenu.length} items
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {lunchMenu.map((item, index) => (
                  <div
                    key={item.name}
                    className="group flex items-center gap-3.5 rounded-xl border border-gold/25 bg-ivory px-4 py-3.5 transition duration-300 hover:border-gold hover:bg-white hover:shadow-md"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-gold/30 bg-cream font-display text-xs font-bold text-gold-deep">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-forest">{item.name}</p>
                      <p className="mt-0.5 truncate text-[11px] text-muted">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 text-[11px] text-muted">
                <UtensilsCrossed className="size-3.5 text-gold-deep" aria-hidden="true" />
                Menu supplied by the mandapam management · fully customizable upon prior discussion.
              </div>
            </div>
          </Reveal>

          {/* Package details */}
          <Reveal delay={100}>
            <div className="rounded-3xl border border-gold/30 bg-forest p-7 text-ivory shadow-lux">
              <div className="flex items-center gap-2 text-gold-soft">
                <Sparkles className="size-4" aria-hidden="true" />
                <span className="text-[11px] font-semibold tracking-wider uppercase">
                  Package Highlights
                </span>
              </div>
              <h4 className="font-display mt-3 text-2xl font-semibold sm:text-3xl">
                Traditional Wedding Meals Included
              </h4>
              <p className="mt-3 text-xs leading-relaxed text-ivory/80 text-justify">
                All twelve items above are completely included for 300 guests in our ₹1,00,000 wedding package. Food is prepared hygienically and served with traditional warmth on fresh banana leaves.
              </p>

              <ul className="mt-6 space-y-3.5 border-t border-gold/20 pt-6">
                <li className="flex items-start gap-2.5 text-xs text-ivory/90">
                  <Check className="mt-0.5 size-4 shrink-0 text-gold-soft" aria-hidden="true" />
                  <span>Full feast for 300 guests included in package</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-ivory/90">
                  <Check className="mt-0.5 size-4 shrink-0 text-gold-soft" aria-hidden="true" />
                  <span>Authentic banana leaf dining experience</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-ivory/90">
                  <Check className="mt-0.5 size-4 shrink-0 text-gold-soft" aria-hidden="true" />
                  <span>Packaged purified RO drinking water</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-ivory/90">
                  <Check className="mt-0.5 size-4 shrink-0 text-gold-soft" aria-hidden="true" />
                  <span>Traditional wedding catering with quality ingredients</span>
                </li>
              </ul>

              <div className="mt-6 rounded-2xl border border-gold/25 bg-forest-deep/70 p-4">
                <p className="text-[11px] font-medium leading-relaxed text-gold-soft text-justify">
                  Additional dishes, special sweets, or extra guests beyond 300 can be arranged with the mandapam management upon request.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
