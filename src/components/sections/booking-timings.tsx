import Link from "next/link";
import { ArrowUpRight, CalendarCheck, Clock3, Phone, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { eventSchedules, site } from "@/lib/site-data";
import { containerClass, darkOutlineButtonClass, goldButtonClass } from "@/lib/ui";

export function BookingTimings() {
  return (
    <section id="timings" className="bg-ivory py-20 sm:py-24">
      <div className={containerClass}>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-gold/25 bg-forest-deep shadow-lux p-8 sm:p-12 lg:p-16">
            <div
              className="pointer-events-none absolute -top-24 -right-16 size-80 rounded-full border border-gold-soft/15"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-4 -bottom-32 size-96 rounded-full border border-gold-soft/10"
              aria-hidden="true"
            />

            <div className="relative">
              {/* Heading */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gold/20 pb-8">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-gold-soft/30 bg-gold/10 px-4 py-1.5 text-[10px] font-semibold tracking-[0.25em] text-gold-soft uppercase">
                    <Clock3 className="size-3.5" aria-hidden="true" />
                    Flexible Event Timings
                  </span>
                  <h2 className="font-display mt-4 text-3xl font-bold text-ivory sm:text-4xl lg:text-5xl">
                    Event Schedules &amp; Slots
                  </h2>
                  <p className="mt-2 text-xs leading-6 text-ivory/70 sm:text-sm max-w-xl">
                    Choose from three convenient time schedules designed for traditional ceremonies, evening receptions, or full 24-hour celebrations.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link href="/book" className={goldButtonClass}>
                    <CalendarCheck className="size-4" aria-hidden="true" />
                    Check Date Availability
                  </Link>
                  <a href={site.phoneHref} className={darkOutlineButtonClass}>
                    <Phone className="size-4 text-gold-soft" aria-hidden="true" />
                    {site.phoneDisplay}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* 3 Schedules Grid */}
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {eventSchedules.map((sched, idx) => (
                  <div
                    key={sched.code}
                    className="group relative flex flex-col justify-between rounded-2xl border-2 border-gold/25 bg-ivory/[0.04] p-6 transition duration-300 hover:border-gold hover:bg-ivory/[0.08]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-block rounded-full bg-gold/20 border border-gold/40 px-3 py-1 font-mono text-xs font-bold text-gold-soft uppercase tracking-wider">
                          {sched.code}
                        </span>
                        <span className="text-[11px] font-semibold text-ivory/60">
                          {sched.duration}
                        </span>
                      </div>

                      <p className="mt-4 text-xs font-semibold text-gold-soft uppercase tracking-wider">
                        {sched.slot}
                      </p>

                      <p className="font-display mt-2 text-2xl sm:text-3xl font-bold text-ivory">
                        {sched.timing}
                      </p>

                      <p className="mt-3 text-xs leading-relaxed text-ivory/75 text-justify">
                        {sched.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-gold/15 pt-4">
                      <span className="text-[11px] font-medium text-gold-soft/80 flex items-center gap-1.5">
                        <Sparkles className="size-3 text-gold" />
                        {idx === 0 && "Suitable for Package A & C"}
                        {idx === 1 && "Suitable for Package B & C"}
                        {idx === 2 && "Suitable for Package C (24 Hrs) & Combined A+B"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
