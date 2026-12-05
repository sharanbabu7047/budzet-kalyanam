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
            eyebrow="Transparent pricing"
            title={
              <>
                Clear numbers,
                <span className="text-gold-deep"> no surprises.</span>
              </>
            }
            description="The package amount, Security Deposit and GST are shown separately so you can plan with confidence."
          />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* Pricing table */}
          <Reveal>
            <div className="overflow-hidden rounded-[1.75rem] border border-gold/25 bg-ivory shadow-lux">
              <div className="flex items-center justify-between gap-4 border-b border-gold/20 bg-forest px-6 py-5 sm:px-8">
                <div className="flex items-center gap-3">
                  <BadgeIndianRupee className="size-5 text-gold-soft" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-semibold text-ivory">
                    Payment Details
                  </h3>
                </div>
                <span className="text-[10px] tracking-[0.2em] text-gold-soft uppercase">
                  All amounts in INR
                </span>
              </div>

              <div className="hidden grid-cols-[1fr_auto] gap-6 border-b border-gold/15 px-8 py-4 text-[10px] font-semibold tracking-[0.22em] text-muted uppercase sm:grid">
                <span>Description</span>
                <span className="text-right">Amount</span>
              </div>

              <div className="divide-y divide-gold/15">
                {pricingRows.map((row) => (
                  <div
                    key={row.description}
                    className={`flex flex-col gap-2 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8 ${
                      "emphasis" in row && row.emphasis ? "bg-gold/[0.06]" : ""
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-forest">{row.description}</p>
                      <p className="mt-1 text-[11px] leading-5 text-muted">{row.note}</p>
                    </div>
                    <p className="font-display text-2xl font-semibold whitespace-nowrap text-gold-deep sm:text-right sm:text-3xl">
                      {row.amount}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-gold/20 bg-cream/70 px-6 py-5 sm:px-8">
                <div className="flex items-start gap-2.5 text-[11px] leading-relaxed text-muted">
                  <Info className="mt-0.5 size-3.5 shrink-0 text-gold-deep" aria-hidden="true" />
                  <div className="w-full space-y-1.5">
                    <p className="text-justify">
                      <strong className="font-semibold text-forest">Package A or B:</strong> Rs. 1,00,000 + GST | <strong className="font-semibold text-forest">A &amp; B Combined:</strong> Rs. 2,00,000 + GST.
                    </p>
                    <p className="text-justify">
                      <strong className="font-semibold text-forest">Package C (Hall Rent Only):</strong> Rs. 20,000 for 8 Hours · Rs. 40,000 for 24 Hours (Schedule C: 2.00 pm to next day 1.00 pm) + Current at Rs. 20/Unit + Cleaning &amp; Maintenance: Rs. 5,000 + 18% GST.
                    </p>
                    <p className="text-justify">
                      <strong className="font-semibold text-forest">Note:</strong> GST ({site.gst}) is applicable on Package A, Package B, Package A &amp; B, Package C, and for all ADD-ON services. There is strictly <strong className="text-forest">No GST on Security Deposit</strong> ({site.securityDeposit}).
                    </p>
                    <p className="text-justify text-xs text-forest/90 font-medium">
                      Popular Add-Ons: Podi, Pachadi and Ghee @ ₹25 per person · Additional AC Rooms @ ₹1,000 / night.
                    </p>
                    <p className="text-justify text-forest font-semibold">
                      Policy: {site.cancellationPolicy}
                    </p>
                    <p className="text-muted/90 text-justify">
                      Certain additional items or special arrangements, if requested and provided by the mandapam management, will incur extra charges. Parties are also welcome to bring their own items directly at no additional charge.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Deposit + Policy + GST */}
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
                    <p className="text-[11px] text-muted font-medium">
                      Security Deposit · {site.securityDeposit} (No GST)
                    </p>
                  </div>
                </div>
                <ul className="mt-6 space-y-3.5">
                  {depositPolicy.map((point) => (
                    <li key={point} className="flex gap-3 text-xs leading-6 text-ink/75 text-justify">
                      <span className="mt-2 size-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* No Cancellation Policy Card */}
              <div className="rounded-[1.75rem] border border-maroon/30 bg-maroon-deep p-6 text-ivory">
                <div className="flex items-center gap-2.5 text-gold-soft">
                  <ShieldAlert className="size-4" />
                  <span className="text-[11px] font-bold tracking-wider uppercase">
                    Cancellation &amp; Refund Policy
                  </span>
                </div>
                <p className="font-display mt-2 text-2xl font-bold text-ivory">
                  {site.cancellationPolicy}
                </p>
                <p className="mt-2 text-xs leading-5 text-ivory/70">
                  Bookings once confirmed are strictly non-cancellable and non-refundable. Please confirm your dates and requirements carefully before reserving.
                </p>
              </div>

              <div className="rounded-[1.75rem] border border-gold/30 bg-forest p-7 text-ivory sm:p-8">
                <p className="text-[10px] font-semibold tracking-[0.25em] text-gold-soft uppercase">
                  GST Information
                </p>
                <p className="font-display mt-3 text-4xl font-semibold text-gold-soft">
                  18% GST Extra
                </p>
                <p className="mt-3 text-xs leading-6 text-ivory/80 text-justify">
                  GST is charged at 18% on packages (Package A/B: ₹1,00,000; Package A &amp; B Combined: ₹2,00,000; Package C: ₹20,000 / ₹40,000) and is applicable for all services. Strictly No GST on Security Deposit.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
