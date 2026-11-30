import Image from "next/image";
import { CheckCircle2, Clock3, Landmark, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site-data";
import { containerClass } from "@/lib/ui";

const highlights = [
  "Adjacent to sacred Sri Kodhanda Ramalayam (Ramar Temple)",
  "Concept Sales: Event completion within your specific budget",
  "PACKAGE A (or) B at ₹1,00,000 + GST (Rs. 1.00 Lakh)",
  "PACKAGE A & B Combined at ₹2,00,000 + GST (Rs. 2.00 Lakhs)",
  "PACKAGE C: Hall Rent Only from ₹20,000 (+ Current & Cleaning)",
  "Purohit + Pooja items, Melam + Nada Swaram & Channel music",
  "Electricity 100 units included FREE (Extra at ₹20/unit)",
  "Food for 300 persons prepared with RO water on banana leaves",
];

const stats = [
  { icon: Users, value: "300", label: "Members catered for on banana leaves" },
  { icon: Landmark, value: "Ramar Temple", label: "Adjacent in Agraharam, Korattur" },
  { icon: Clock3, value: "3 Schedules", label: "Schedule A, B & C (24-Hr Traditional)" },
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
                eyebrow="About the mandapam · Spiritual Touch & Concept Sales"
                align="left"
                title={
                  <>
                    Sacred Grace Adjacent to Ramar Temple.
                    <span className="text-gold-deep"> Completion within Specific Budget.</span>
                  </>
                }
                description={
                  <>
                    {site.name} is nestled in the tranquil agraharam of Korattur, Chennai, directly adjacent to the historic Sri Kodhanda Ramalayam (Ramar Temple). This sacred neighborhood bestows a peaceful, divine spiritual touch upon every Vedic homam, muhurtham, and celebration.
                  </>
                }
              />

              {/* Concept Sales Spotlight */}
              <div className="mt-6 rounded-2xl border border-gold/30 bg-cream/70 p-5 shadow-sm">
                <p className="text-xs font-bold tracking-wider text-gold-deep uppercase">
                  Concept Sales: Completion of Event within Specific Budget
                </p>
                <p className="mt-2 text-xs leading-6 text-ink/80 text-justify">
                  Every family aspires to conduct their auspicious wedding or ceremony grandly without runaway costs or unexpected billing surprises. Our packages are engineered around total budget certainty: you receive the air-conditioned hall, 100 units electricity free, Purohit with pooja samagri or DJ music, Melam + Nada Swaram, private rooms, and traditional feast for 300 guests at one transparent, fixed cost.
                </p>
              </div>

              <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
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
                      <p className="font-sans text-xl font-bold tracking-tight leading-none text-forest">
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
