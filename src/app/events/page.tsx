import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building,
  Calendar,
  CheckCircle2,
  Mic,
  MonitorPlay,
  PartyPopper,
  Phone,
  Presentation,
  ShieldCheck,
  Sparkles,
  Users2,
  Volume2,
  Wind,
  Zap,
} from "lucide-react";
import { PageBanner } from "@/components/ui/page-banner";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { site } from "@/lib/site-data";
import { containerClass, goldButtonClass, darkOutlineButtonClass } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Events and Celebrations",
  description: `Host conferences, corporate events, club meetings, gala events, and celebrations at ${site.name}. Equipped with projector, sound system, and modern facilities.`,
};

const eventCategories = [
  {
    title: "Conferences",
    icon: Presentation,
    description:
      "Host high-impact professional conferences, symposiums, educational seminars, and keynote lectures with comfortable theater-style seating.",
    highlights: [
      "Whiteboard & presentation stage",
      "Ceiling-mounted projector setup",
      "Wide viewing angles for all attendees",
    ],
  },
  {
    title: "Corporate Events",
    icon: Briefcase,
    description:
      "Ideal venue for Annual General Meetings (AGMs), corporate town halls, dealer meets, executive training workshops, and employee felicitations.",
    highlights: [
      "Air-conditioned spacious function hall",
      "Professional PA system & microphones",
      "Dedicated dining hall for networking meals",
    ],
  },
  {
    title: "Club Events",
    icon: Users2,
    description:
      "A respected community venue for Rotary clubs, Lions clubs, welfare associations, alumni reunions, and cultural group gatherings.",
    highlights: [
      "Flexible chair arrangements",
      "Podium & announcement audio",
      "Centrally accessible Korattur location",
    ],
  },
  {
    title: "Gala Events",
    icon: Sparkles,
    description:
      "Celebrate milestone accomplishments, awards ceremonies, cultural festivals, music recitals, and prestigious evening galas.",
    highlights: [
      "Elevated stage for performances",
      "Festive lighting & stage backdrops",
      "Spacious seating for 300+ guests",
    ],
  },
  {
    title: "Other Celebrations",
    icon: PartyPopper,
    description:
      "From sacred ceremonies (Upanayanam, Ayushya Homam, Seemantham) to milestone birthdays and family anniversaries.",
    highlights: [
      "Traditional ambiance with modern comfort",
      "Authentic banana-leaf catering",
      "Clean private preparation rooms",
    ],
  },
];

const facilities = [
  {
    title: "Projector",
    icon: MonitorPlay,
    detail:
      "Ceiling-mounted high-definition projector and wide presentation screen for PowerPoint slides, seminar lectures, videos, and live feeds.",
  },
  {
    title: "Sound System",
    icon: Volume2,
    detail:
      "Complete professional public address sound system with wireless handheld and collar microphones, stage speakers, and balanced acoustics.",
  },
  {
    title: "Other Event Facilities",
    icon: Building,
    detail:
      "Central air-conditioning, generator power backup, elevated presentation stage with whiteboard, private organizer rooms, separate banquet dining hall, and dedicated vehicle parking.",
  },
];

export default function EventsAndCelebrationsPage() {
  return (
    <div className="bg-paper min-h-screen">
      <PageBanner
        eyebrow="Versatile Mandapam &amp; Convention Space"
        title="Events and Celebrations"
        description={`Beyond auspicious traditional rituals, ${site.name} is a versatile, air-conditioned venue in Korattur, Chennai — fully equipped with modern audio-visual infrastructure for conferences, corporate gatherings, club meetings, and special celebrations.`}
        breadcrumbs={[{ label: "Events and Celebrations" }]}
      />

      {/* Real Conference Visual Showcase (Featuring the 2 uploaded conference images) */}
      <section className="py-20 sm:py-28 bg-ivory">
        <div className={containerClass}>
          <Reveal>
            <SectionHeading
              eyebrow="Real Conference &amp; Seminar Moments"
              title={
                <>
                  Designed for Productive Gatherings &amp;
                  <span className="text-gold-deep"> Joyous Celebrations</span>
                </>
              }
              description="See our hall in session — equipped with ceiling projection, interactive whiteboard, stage podium, and comfortable guest seating rows."
            />
          </Reveal>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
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
                  <span className="absolute top-4 left-4 rounded-full border border-gold/40 bg-forest-deep/85 px-3.5 py-1 text-[11px] font-semibold text-gold-soft uppercase backdrop-blur-md">
                    Ceiling Projector &amp; Stage
                  </span>
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-bold text-forest">
                    Conferences &amp; Seminar Sessions
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-muted text-justify">
                    Auditorium seating with clear sightlines, ceiling-mounted digital projector, whiteboard presentation area, and air-conditioned hall comfort for seminars and meetings.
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
                  <span className="absolute top-4 left-4 rounded-full border border-gold/40 bg-forest-deep/85 px-3.5 py-1 text-[11px] font-semibold text-gold-soft uppercase backdrop-blur-md">
                    Speaker &amp; Workshop Session
                  </span>
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-bold text-forest">
                    Corporate Training &amp; Club Meets
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-muted text-justify">
                    Elevated stage with whiteboard setup enables interactive discussions, trainer workshops, annual general meetings, and community presentations.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Event Categories */}
      <section className="py-20 sm:py-28 bg-cream border-t border-gold/20">
        <div className={containerClass}>
          <Reveal>
            <SectionHeading
              eyebrow="Event Types We Host"
              title={
                <>
                  Event Categories at
                  <span className="text-gold-deep"> {site.shortName}</span>
                </>
              }
              description="Whether an executive corporate meet or a joyous family milestone, our venue adapts seamlessly to your event format."
            />
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {eventCategories.map((cat, index) => {
              const IconComp = cat.icon;
              return (
                <Reveal key={cat.title} delay={index * 60}>
                  <div className="group flex h-full flex-col justify-between rounded-2xl border border-gold/25 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-lux">
                    <div>
                      <span className="grid size-12 place-items-center rounded-xl border border-gold/30 bg-cream text-gold-deep transition group-hover:bg-gold group-hover:text-forest-deep">
                        <IconComp className="size-6" />
                      </span>
                      <h3 className="font-display mt-5 text-2xl font-bold text-forest">
                        {cat.title}
                      </h3>
                      <p className="mt-2 text-xs leading-6 text-muted text-justify">
                        {cat.description}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-2 border-t border-gold/15 pt-5 text-xs text-ink/80">
                      {cat.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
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

      {/* Facilities Available Section (Requested in Requirement 9) */}
      <section className="py-20 sm:py-28 bg-forest text-ivory relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 20%, rgba(195,154,62,0.35), transparent 50%)",
          }}
          aria-hidden="true"
        />
        <div className={`${containerClass} relative`}>
          <Reveal>
            <SectionHeading
              light
              eyebrow="Modern Infrastructure"
              title={
                <>
                  Facilities
                  <span className="text-gold-soft"> Available</span>
                </>
              }
              description="Essential amenities pre-installed and ready to make your conference or celebration running smoothly."
            />
          </Reveal>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {facilities.map((fac, index) => {
              const FacIcon = fac.icon;
              return (
                <Reveal key={fac.title} delay={index * 80}>
                  <div className="h-full rounded-2xl border border-gold/30 bg-forest-deep/80 p-8 shadow-lux">
                    <span className="grid size-14 place-items-center rounded-2xl border border-gold/40 bg-gold/15 text-gold-soft">
                      <FacIcon className="size-7" />
                    </span>
                    <h3 className="font-display mt-6 text-2xl font-bold text-ivory">
                      {fac.title}
                    </h3>
                    <p className="mt-3 text-xs leading-6 text-ivory/75 text-justify">
                      {fac.detail}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Quick specs grid */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-3 rounded-xl border border-gold/25 bg-forest-deep/60 p-4">
              <Wind className="size-5 text-gold-soft shrink-0" />
              <div>
                <p className="text-xs font-bold text-ivory">Air-Conditioned Hall</p>
                <p className="text-[11px] text-ivory/60">Comfortable climate control</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-gold/25 bg-forest-deep/60 p-4">
              <Zap className="size-5 text-gold-soft shrink-0" />
              <div>
                <p className="text-xs font-bold text-ivory">Power Backup</p>
                <p className="text-[11px] text-ivory/60">100 Units Free + Generator</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-gold/25 bg-forest-deep/60 p-4">
              <Mic className="size-5 text-gold-soft shrink-0" />
              <div>
                <p className="text-xs font-bold text-ivory">Sound System &amp; Mics</p>
                <p className="text-[11px] text-ivory/60">Stage audio &amp; wireless mics</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-gold/25 bg-forest-deep/60 p-4">
              <ShieldCheck className="size-5 text-gold-soft shrink-0" />
              <div>
                <p className="text-xs font-bold text-ivory">Dedicated Parking</p>
                <p className="text-[11px] text-ivory/60">Vehicular parking space</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events CTA Section */}
      <section className="py-20 bg-forest-texture border-t border-gold/25 text-center">
        <div className={containerClass}>
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-semibold text-ivory sm:text-5xl">
              Plan Your Conference or Event With Us
            </h2>
            <p className="mt-4 text-sm leading-7 text-ivory/70 sm:text-base">
              Call our venue management team to discuss date availability, seating configuration, catering menus, and audio-visual setup for your upcoming function.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className={goldButtonClass}>
                Inquire About Venue Booking
                <ArrowRight className="size-4" />
              </Link>
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-3.5 text-xs font-semibold text-ivory transition hover:bg-white/10"
              >
                <Phone className="size-4 text-gold-soft" />
                Call {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
