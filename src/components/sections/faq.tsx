"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs, site } from "@/lib/site-data";
import { containerClass } from "@/lib/ui";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-ivory py-24 sm:py-32">
      <div className={containerClass}>
        <Reveal>
          <SectionHeading
            eyebrow="Common questions"
            title={
              <>
                Answers,
                <span className="text-gold-deep"> all in one place.</span>
              </>
            }
            description={`Still unsure about something? Call us on ${site.phoneDisplay} or send a WhatsApp inquiry.`}
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="mx-auto mt-14 max-w-4xl divide-y divide-gold/20 overflow-hidden rounded-[1.75rem] border border-gold/25 bg-white shadow-lux">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={faq.question}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-button-${index}`}
                      className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left transition-colors hover:bg-cream/60 sm:px-8"
                    >
                      <span className="flex items-start gap-3">
                        <HelpCircle
                          className={`mt-0.5 size-4 shrink-0 transition-colors ${
                            isOpen ? "text-gold-deep" : "text-muted/60"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="text-sm leading-6 font-semibold text-forest sm:text-[15px]">
                          {faq.question}
                        </span>
                      </span>
                      <ChevronDown
                        className={`size-4 shrink-0 text-gold-deep transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-button-${index}`}
                    hidden={!isOpen}
                    className="px-6 pb-6 sm:px-8"
                  >
                    <p className="ml-7 text-[13px] leading-7 text-muted text-justify">{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        <p className="mt-8 text-center text-xs text-muted">
          Package {site.packagePrice} · {site.gst} · Security Deposit {site.securityDeposit} · {site.cancellationPolicy}
        </p>
      </div>
    </section>
  );
}
