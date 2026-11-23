import Image from "next/image";
import { CheckCircle2, Clock3, Landmark, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site-data";
import { containerClass } from "@/lib/ui";

const highlights = [
  "Traditional auspicious event atmosphere",
  "Convenient, well-organised arrangements",
  "Hall rental with 100 units electricity free",
  "Purohit and pooja samagri arrangements",
  "Melam + Nadhaswaram and channel music",
  "Dedicated rooms for bride and groom",
  "Breakfast OR Lunch for 300 members",
  "Affordable, transparent pricing (₹1,00,000)",
];

const stats = [
  { icon: Users, value: "300", label: "Members catered for" },
  { icon: Landmark, value: "8", label: "Services included" },
  { icon: Clock3, value: "2 Slots", label: "6 AM – 2 PM | 2 PM – 10 PM" },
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
                  alt={`${site.name} — Authentic Mandapam View`}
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
                eyebrow="About the mandapam"
                align="left"
                title={
                  <>
                    A sacred space for
                    <span className="text-gold-deep"> every tradition.</span>
                  </>
                }
                description={
                  <>
                    {site.name} brings together the beauty of traditional South
                    Indian culture and the ease of thoughtful planning. From the
                    moment guests arrive to the final meal served, the essentials
                    are taken care of — so families and organizers can stay present in every
                    ritual, ceremony and celebration.
                  </>
                }
              />

              <ul className="mt-9 grid gap-x-8 gap-y-3 sm:grid-cols-2">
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
