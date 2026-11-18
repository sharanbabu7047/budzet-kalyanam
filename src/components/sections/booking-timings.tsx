import Link from "next/link";
import { ArrowUpRight, CalendarCheck, Clock3, Phone } from "lucide-react";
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
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-9">
                <div className="grid size-20 shrink-0 place-items-center rounded-2xl border border-gold/45 bg-ivory/5 text-gold-soft sm:size-24">
                  <Clock3 className="size-10 sm:size-12" strokeWidth={1.2} aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[10px] font-semibold tracking-[0.3em] text-gold-soft uppercase">
                    Event Timings
                  </span>
                  <p className="font-display mt-2 text-5xl leading-none font-semibold text-ivory sm:text-6xl lg:text-7xl">
                    {site.bookingTiming}
                  </p>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-ivory/70 text-justify">
                    Plan your ceremony and celebrations within this dedicated
                    event timing (6:00 AM to 2:00 PM). Availability for your preferred wedding date
                    is confirmed by the management on inquiry.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link href="/book" className={goldButtonClass}>
                  <CalendarCheck className="size-4" aria-hidden="true" />
                  Check Date Availability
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
