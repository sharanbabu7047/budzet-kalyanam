import Link from "next/link";
import { ArrowUpRight, CalendarCheck, Moon, Phone, Sun } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site-data";
import { containerClass, darkOutlineButtonClass, goldButtonClass } from "@/lib/ui";

export function BookingTimings() {
  return (
    <section className="bg-ivory py-20 sm:py-24">
      <div className={containerClass}>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-gold/25 bg-maroon-deep shadow-lux">
            <div
              className="pointer-events-none absolute -top-24 -right-16 size-80 rounded-full border border-gold-soft/15"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-4 -bottom-32 size-96 rounded-full border border-gold-soft/10"
              aria-hidden="true"
            />
            <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center lg:p-16">
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-semibold tracking-[0.3em] text-gold-soft uppercase">
                    Mandapam Event Timings &amp; Slots
                  </span>
                  <h3 className="font-display mt-2 text-3xl font-semibold text-ivory sm:text-4xl lg:text-5xl">
                    Two Dedicated Slots. One Grand Venue.
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-ivory/70 text-justify">
                    Plan your traditional ceremony, auspicious wedding, corporate conference, or vibrant evening reception in our air-conditioned hall. Choose your preferred slot at ₹1,00,000 (+ 18% GST).
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Slot 1: Morning */}
                  <div className="rounded-2xl border border-gold/30 bg-ivory/5 p-5 backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-[11px] font-bold text-gold-soft uppercase">
                        <Sun className="size-3.5" />
                        Package 1: Morning Slot
                      </span>
                      <span className="font-sans text-xs font-bold text-gold-soft">₹1,00,000</span>
                    </div>
                    <p className="font-sans mt-3 text-2xl font-bold tracking-tight text-ivory sm:text-3xl">
                      6:00 AM – 2:00 PM
                    </p>
                    <p className="mt-2 text-xs leading-5 text-ivory/75 text-justify">
                      Includes Purohit, Sacred Pooja Items, Melam + Nadhaswaram, Channel Music, Bride &amp; Groom Rooms, and Breakfast OR Lunch for 300 Members.
                    </p>
                  </div>

                  {/* Slot 2: Evening */}
                  <div className="rounded-2xl border border-gold/30 bg-ivory/5 p-5 backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-[11px] font-bold text-gold-soft uppercase">
                        <Moon className="size-3.5" />
                        Package 2: Evening Slot
                      </span>
                      <span className="font-sans text-xs font-bold text-gold-soft">₹1,00,000</span>
                    </div>
                    <p className="font-sans mt-3 text-2xl font-bold tracking-tight text-ivory sm:text-3xl">
                      2:00 PM – 10:00 PM
                    </p>
                    <p className="mt-2 text-xs leading-5 text-ivory/75 text-justify">
                      Includes Professional DJ Music System, Channel Music &amp; Sound, Bride &amp; Groom Rooms, and Traditional Dinner for 300 Members (Ideal for Receptions &amp; Conferences).
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:min-w-[220px]">
                <Link href="/book" className={goldButtonClass}>
                  <CalendarCheck className="size-4" aria-hidden="true" />
                  Check Availability &amp; Book
                </Link>
                <a href={site.phoneHref} className={darkOutlineButtonClass}>
                  <Phone className="size-4" aria-hidden="true" />
                  Call {site.phoneDisplay}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
