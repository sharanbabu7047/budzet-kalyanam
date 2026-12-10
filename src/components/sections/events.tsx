import Image from "next/image";
import {
  Briefcase,
  Building,
  CheckCircle2,
  MonitorPlay,
  PartyPopper,
  Presentation,
  Sparkles,
  Users2,
  Volume2,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { site } from "@/lib/site-data";
import { containerClass } from "@/lib/ui";

const eventCategories = [
  {
    title: "Conferences",
    icon: Presentation,
    description: "Symposiums, seminars & lectures.",
    highlights: ["Whiteboard & stage", "Ceiling projector"],
  },
  {
    title: "Corporate Events",
    icon: Briefcase,
    description: "AGMs, town halls, workshops & meets.",
    highlights: ["A/C function hall", "PA sound & mics"],
  },
  {
    title: "Club Events",
    icon: Users2,
    description: "Rotary, Lions, alumni & association meets.",
    highlights: ["Flexible seating", "Podium & audio"],
  },
  {
    title: "Gala Events",
    icon: Sparkles,
    description: "Awards nights, music recitals & galas.",
    highlights: ["Elevated stage", "300+ seating"],
  },
  {
    title: "Other Celebrations",
    icon: PartyPopper,
    description: "Homam, birthdays, anniversaries & rituals.",
    highlights: ["Traditional ambiance", "Private rooms"],
  },
];

const facilities = [
  {
    title: "Projector",
    icon: MonitorPlay,
    detail: "Ceiling-mounted HD projector & wide screen.",
  },
  {
    title: "Sound System",
    icon: Volume2,
    detail: "PA system with wireless handheld & collar mics.",
  },
  {
    title: "Other Event Facilities",
    icon: Building,
    detail: "A/C hall, generator backup & dining hall.",
  },
];

export function EventsSection() {
  return (
    <div id="events">
      {/* Conference & Seminar Visual Showcase */}
      <section className="py-16 sm:py-24 bg-ivory">
        <div className={containerClass}>
          <Reveal>
            <SectionHeading
              eyebrow="Events and Celebrations"
              title={
                <>
                  Productive Gatherings &amp;
                  <span className="text-gold-deep"> Celebrations</span>
                </>
              }
              description="Equipped with ceiling projection, whiteboard stage, and comfortable seating."
            />
          </Reveal>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <Reveal delay={80}>
              <div className="group overflow-hidden rounded-3xl border border-gold/30 bg-white shadow-lux transition duration-300 hover:border-gold">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest-deep">
                  <Image
                    src="/images/events/conference-hall-presentation.jpg"
                    alt="Conference hall presentation at SRI SEETHA RAMAR THIRUMANA MANDAPAM with ceiling projector and seated attendees"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
                  <span className="absolute top-4 left-4 rounded-full border border-gold/40 bg-forest-deep/85 px-3.5 py-1 text-xs font-semibold text-gold-soft uppercase backdrop-blur-md">
                    Ceiling Projector &amp; Stage
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="font-display text-2xl font-bold text-forest">
                    Conferences &amp; Seminar Sessions
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted">
                    Ceiling projector, whiteboard presentation stage &amp; A/C auditorium seating.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="group overflow-hidden rounded-3xl border border-gold/30 bg-white shadow-lux transition duration-300 hover:border-gold">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest-deep">
                  <Image
                    src="/images/events/corporate-seminar-session.jpg"
                    alt="Speaker addressing audience during seminar at SRI SEETHA RAMAR THIRUMANA MANDAPAM"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
                  <span className="absolute top-4 left-4 rounded-full border border-gold/40 bg-forest-deep/85 px-3.5 py-1 text-xs font-semibold text-gold-soft uppercase backdrop-blur-md">
                    Speaker &amp; Workshop Session
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="font-display text-2xl font-bold text-forest">
                    Corporate Training &amp; Club Meets
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted">
                    Elevated speaker stage with whiteboard setup for workshops and AGMs.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Event Categories */}
      <section className="py-16 sm:py-24 bg-cream border-t border-gold/20">
        <div className={containerClass}>
          <Reveal>
            <SectionHeading
              eyebrow="Event Categories"
              title={
                <>
                  Events Hosted at
                  <span className="text-gold-deep"> {site.shortName}</span>
                </>
              }
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {eventCategories.map((cat, index) => {
              const IconComp = cat.icon;
              return (
                <Reveal key={cat.title} delay={index * 60}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-gold/25 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-lux">
                    <div>
                      <span className="grid size-10 place-items-center rounded-xl border border-gold/30 bg-cream text-gold-deep">
                        <IconComp className="size-5" />
                      </span>
                      <h3 className="font-display mt-4 text-xl font-bold text-forest">
                        {cat.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-muted">{cat.description}</p>
                    </div>

                    <ul className="mt-4 space-y-2 border-t border-gold/15 pt-3 text-xs sm:text-sm text-ink/85">
                      {cat.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-1.5">
                          <CheckCircle2 className="size-3.5 shrink-0 text-gold-deep" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Facilities Available Section */}
      <section className="py-16 sm:py-24 bg-forest text-ivory relative overflow-hidden">
        <div className={`${containerClass} relative`}>
          <Reveal>
            <SectionHeading
              light
              eyebrow="Infrastructure"
              title={
                <>
                  Facilities
                  <span className="text-gold-soft"> Available</span>
                </>
              }
            />
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {facilities.map((fac, index) => {
              const FacIcon = fac.icon;
              return (
                <Reveal key={fac.title} delay={index * 80}>
                  <div className="h-full rounded-2xl border border-gold/30 bg-forest-deep/80 p-6 shadow-lux">
                    <span className="grid size-12 place-items-center rounded-xl border border-gold/40 bg-gold/15 text-gold-soft">
                      <FacIcon className="size-6" />
                    </span>
                    <h3 className="font-display mt-4 text-2xl font-bold text-ivory">
                      {fac.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-ivory/80">
                      {fac.detail}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
