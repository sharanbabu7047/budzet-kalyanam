import { ArrowUpRight, CalendarCheck, Mail, MessageCircle, Navigation, Phone, ShieldAlert } from "lucide-react";
import { InquiryForm } from "@/components/sections/inquiry-form";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { site } from "@/lib/site-data";
import { containerClass } from "@/lib/ui";

const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  `Hello ${site.name}, I would like to inquire about an event date and your package.`,
)}`;

export function Contact() {
  return (
    <section id="contact" className="bg-forest-texture py-24 sm:py-32">
      <div className={containerClass}>
        <Reveal>
          <SectionHeading
            light
            eyebrow="Get in touch"
            title={
              <>
                Let&apos;s plan your
                <span className="text-gold-soft"> special event.</span>
              </>
            }
            description="Call, message or send an inquiry — the management will help you check availability and answer all questions."
          />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <div className="grid h-full gap-5">
              <div className="rounded-[1.75rem] border border-gold/25 bg-forest-deep/60 p-7 sm:p-9">
                <h3 className="font-display text-3xl font-semibold text-ivory">
                  Contact Number
                </h3>
                <a
                  href={site.phoneHref}
                  className="font-display mt-4 block text-4xl font-semibold tracking-wide text-gold-soft transition hover:text-ivory sm:text-5xl"
                >
                  {site.phoneDisplay}
                </a>
                <p className="mt-3 text-xs text-ivory/60">
                  Tap to call directly from your mobile device.
                </p>

                <div className="mt-8 grid gap-3">
                  <a
                    href={site.phoneHref}
                    className="inline-flex items-center justify-between gap-3 rounded-xl border border-gold/35 px-5 py-4 text-sm font-medium text-ivory transition hover:bg-gold/10"
                  >
                    <span className="flex items-center gap-3">
                      <Phone className="size-4 text-gold-soft" aria-hidden="true" />
                      Call the mandapam
                    </span>
                    <ArrowUpRight className="size-4 text-gold-soft" aria-hidden="true" />
                  </a>
                  <a
                    href={site.emailHref}
                    className="inline-flex items-center justify-between gap-3 rounded-xl border border-gold/35 px-5 py-4 text-sm font-medium text-ivory transition hover:bg-gold/10"
                  >
                    <span className="flex items-center gap-3">
                      <Mail className="size-4 text-gold-soft" aria-hidden="true" />
                      {site.email}
                    </span>
                    <ArrowUpRight className="size-4 text-gold-soft" aria-hidden="true" />
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between gap-3 rounded-xl border border-gold/35 px-5 py-4 text-sm font-medium text-ivory transition hover:bg-gold/10"
                  >
                    <span className="flex items-center gap-3">
                      <MessageCircle className="size-4 text-gold-soft" aria-hidden="true" />
                      WhatsApp inquiry
                    </span>
                    <ArrowUpRight className="size-4 text-gold-soft" aria-hidden="true" />
                  </a>
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between gap-3 rounded-xl border border-gold/35 px-5 py-4 text-sm font-medium text-ivory transition hover:bg-gold/10"
                  >
                    <span className="flex items-center gap-3">
                      <Navigation className="size-4 text-gold-soft" aria-hidden="true" />
                      Google Maps directions
                    </span>
                    <ArrowUpRight className="size-4 text-gold-soft" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-gold/25 bg-maroon-deep/70 p-7 sm:p-9">
                <CalendarCheck className="size-6 text-gold-soft" aria-hidden="true" />
                <p className="font-display mt-4 text-2xl font-semibold text-ivory">
                  Checking a date?
                </p>
                <p className="mt-2 text-xs leading-6 text-ivory/70">
                  Event timing is {site.bookingTiming}. Include your preferred
                  date in the inquiry form and we will confirm availability.
                </p>
                <div className="mt-4 pt-3 border-t border-gold/20 flex items-center gap-2 text-xs text-gold-soft font-semibold">
                  <ShieldAlert className="size-4 shrink-0" />
                  <span>{site.cancellationPolicy}</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <InquiryForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
