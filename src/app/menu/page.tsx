import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, UtensilsCrossed } from "lucide-react";
import { PageBanner } from "@/components/ui/page-banner";
import { Lunch } from "@/components/sections/lunch";
import { AdditionalServices } from "@/components/sections/additional-services";
import { site } from "@/lib/site-data";
import { containerClass, goldButtonClass } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Food Menus: Breakfast, Lunch, Dinner & North Indian",
  description: `Authentic feasts catered for 300 members at ${site.name}. Breakfast, Lunch, Dinner, North Indian menus, and ADD-ONS.`,
};

export default function MenuPage() {
  return (
    <div className="bg-paper min-h-screen">
      <PageBanner
        eyebrow="Food Menus & Catering"
        title="Authentic flavours served on sacred banana leaves."
        description={`Food is the soul of every auspicious celebration. At ${site.name}, explore our Breakfast, Lunch, Dinner, and North Indian menus catered for 300 members. ${site.cookingWater}`}
        breadcrumbs={[{ label: "Event Feast Menu" }]}
      />

      <Lunch />
      <AdditionalServices />

      {/* Menu CTA */}
      <section className="bg-forest-texture border-t border-gold/20 py-20">
        <div className={`${containerClass} text-center`}>
          <div className="mx-auto mb-4 grid size-12 place-items-center rounded-full border border-gold/40 text-gold-soft">
            <UtensilsCrossed className="size-6" />
          </div>
          <h2 className="font-display text-3xl font-semibold text-ivory sm:text-4xl">
            Have special catering or menu requests?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-ivory/70 sm:text-base">
            We can cater additional dishes, ADD-ONS (Veg Biryani, Birinji, Fried Rice, Palav, Noodles, Chappati, Extra Desert, Extra Savory, Diesel, Generator), or extra guest counts upon prior discussion.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/contact" className={goldButtonClass}>
              Discuss Menu &amp; Bookings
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
      </section>
    </div>
  );
}
