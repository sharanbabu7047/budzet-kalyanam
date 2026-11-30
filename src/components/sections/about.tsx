import Image from "next/image";
import { CheckCircle2, Landmark, Sparkles, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site-data";
import { containerClass } from "@/lib/ui";

const highlights = [
  "Directly adjacent to Sri Kodhanda Ramar Temple",
  "Sacred spiritual aura and Vedic tranquility",
  "Auspicious Agraharam heritage setting in Korattur",
  "Concept: Complete event within your specific budget",
  "Spacious air-conditioned traditional ceremony hall",
  "Dedicated dining hall with fresh banana-leaf service",
  "Traditional cooking prepared hygienically using RO water",
  "Convenient location near Thadan Kuppam Bus Stop",
];

const stats = [
  { icon: Landmark, value: "Adjacent", label: "To Sri Ramar Temple" },
  { icon: Sparkles, value: "Budget", label: "Specific Budget Planning" },
  { icon: Users, value: "300+", label: "Dining Hall Capacity" },
];

export function About() {
  return (
    <section id="about" className="bg-paper relative py-24 sm:py-32">
      <div className={containerClass}>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Main authentic mandapam photo */}
          <Reveal>
            <div className="relative mx-auto max-w-lg lg:mx-0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-gold/25 shadow-lux">
                <Image
                  src="/images/gallery/mandapam-01.webp"
                  alt={`${site.name} — Authentic Mandapam View Adjacent to Sri Ramar Temple`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/40 via-transparent to-transparent" />
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <Reveal delay={120}>
            <div>
              <SectionHeading
                eyebrow="Spiritual Sanctuary · Adjacent to Sri Ramar Temple"
                align="left"
                title={
                  <>
                    Sacred Divine Presence,
                    <span className="text-gold-deep"> Celebrations Within Your Budget.</span>
                  </>
                }
                description={
                  <>
                    Located directly adjacent to the historic Sri Kodhanda Ramalayam Temple
                    in the peaceful heritage Agraharam of Korattur, {site.name} carries a
                    revered spiritual aura. Every marriage and sacred ceremony begins under the
                    divine blessings of Lord Sri Rama, surrounded by traditional devotion, Vedic
                    sanctity, and classical Melam + Nadhaswaram.
                  </>
                }
              />

              {/* Concept Sales Highlight Box */}
              <div className="mt-6 rounded-2xl border-2 border-gold/30 bg-gold/10 p-5 text-forest">
                <p className="text-[11px] font-bold text-gold-deep uppercase tracking-[0.2em]">
                  Concept Sales: Event Completion Within Specific Budget
                </p>
                <p className="mt-2 text-xs leading-6 text-ink/85 text-justify">
                  Our core philosophy is simple: enabling every family to achieve the complete,
                  flawless fulfillment of their marriage, reception, or sacred function within their
                  specific planned budget. Through transparent terms, dedicated coordination, and
                  all-inclusive planning, we eliminate financial anxiety so you can focus entirely on
                  celebrating with sacred joy.
                </p>
              </div>

              <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-gold-deep"
                      aria-hidden="true"
                    />
                    <span className="text-[13px] leading-6 text-ink/80">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 grid gap-4 border-t border-gold/20 pt-8 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex items-start gap-3">
                    <stat.icon className="mt-0.5 size-5 shrink-0 text-gold-deep" aria-hidden="true" />
                    <div>
                      <p className="font-sans text-2xl font-bold tracking-tight leading-none text-forest">
                        {stat.value}
                      </p>
                      <p className="mt-1.5 text-[11px] leading-4 text-muted">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
