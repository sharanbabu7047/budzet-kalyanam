import { BadgeIndianRupee, Info, ShieldAlert, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { depositPolicy, pricingRows, site } from "@/lib/site-data";
import { containerClass } from "@/lib/ui";

export function Pricing() {
  return (
    <section id="pricing" className="bg-cream py-24 sm:py-32">
      <div className={containerClass}>
        <Reveal>
          <SectionHeading
            eyebrow="Charges, GST &amp; Policies"
            title={
              <>
                Clear terms,
                <span className="text-gold-deep"> no surprises.</span>
              </>
            }
            description="Taxes, electricity rates, Security Deposit, and cancellation policy."
          />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* Pricing & Tax Terms table */}
          <Reveal>
            <div className="overflow-hidden rounded-[1.75rem] border border-gold/25 bg-ivory shadow-lux">
              <div className="flex items-center justify-between gap-4 border-b border-gold/20 bg-forest px-6 py-5 sm:px-8">
                <div className="flex items-center gap-3">
                  <BadgeIndianRupee className="size-5 text-gold-soft" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-semibold text-ivory">
                    Additional Charges &amp; Tax Summary
                  </h3>
                </div>
                <span className="text-xs tracking-[0.2em] text-gold-soft uppercase">
                  INR Terms
                </span>
              </div>

              <div className="hidden grid-cols-[1fr_auto] gap-6 border-b border-gold/15 px-8 py-4 text-xs font-semibold tracking-[0.2em] text-muted uppercase sm:grid">
                <span>Item</span>
                <span className="text-right">Rate / Amount</span>
              </div>

              <div className="divide-y divide-gold/15">
                {pricingRows.map((row) => (
                  <div
                    key={row.description}
                    className={`flex flex-col gap-2 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8 ${"emphasis" in row && row.emphasis ? "bg-gold/[0.06]" : ""
                      }`}
                  >
                    <div>
                      <p className="text-base font-semibold text-forest">{row.description}</p>
                      <p className="mt-1 text-xs sm:text-sm leading-5 text-muted">{row.note}</p>
                    </div>
                    <p className="font-display text-2xl font-semibold whitespace-nowrap text-gold-deep sm:text-right sm:text-3xl">
                      {row.amount}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-gold/20 bg-cream/70 px-6 py-5 sm:px-8">
                <div className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-muted">
                  <Info className="mt-1 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  <p className="text-justify">
                    Certain additional items or special arrangements, if requested and provided by the mandapam management, will incur extra charges. Parties are also welcome to bring their own items directly at no additional charge.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Deposit + Policy */}
          <Reveal delay={100}>
            <div className="grid gap-6">
              <div className="rounded-[1.75rem] border border-gold/25 bg-ivory p-7 shadow-lux sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-xl border border-gold/30 bg-cream text-gold-deep">
                    <ShieldCheck className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-forest">
                      Security Deposit Policy
                    </h3>
                    <p className="text-xs sm:text-sm text-muted font-medium">
                      {site.securityDeposit}
                    </p>
                  </div>
                </div>
                <ul className="mt-6 space-y-3.5">
                  {depositPolicy.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-6 text-ink/85 text-justify">
                      <span className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* No Cancellation Policy Card */}
              <div className="rounded-[1.75rem] border border-maroon/30 bg-maroon-deep p-6 text-ivory">
                <div className="flex items-center gap-2.5 text-gold-soft">
                  <ShieldAlert className="size-4" />
                  <span className="text-xs font-bold tracking-wider uppercase">
                    Cancellation &amp; Refund Policy
                  </span>
                </div>
                <p className="font-display mt-2 text-2xl font-bold text-ivory sm:text-3xl">
                  {site.cancellationPolicy}
                </p>
                <p className="mt-2 text-sm leading-6 text-ivory/80">
                  Confirmed bookings cannot be cancelled or refunded.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
