import { Suspense } from "react";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { AvailabilityGate } from "@/components/sections/availability-gate";
import { Lunch } from "@/components/sections/lunch";
import { Gallery } from "@/components/sections/gallery";
import { EventsSection } from "@/components/sections/events";
import { WeddingPackage } from "@/components/sections/wedding-package";
import { BookingGateway } from "@/components/booking-gateway";
import { Location } from "@/components/sections/location";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { PromoPopup } from "@/components/promo-popup";
import { SITE_URL } from "@/lib/seo";
import { faqs, site } from "@/lib/site-data";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: site.name,
      alternateName: ["Budzet Kalyanam", site.heroTitle],
      inLanguage: "en-IN",
    },
    {
      "@type": ["EventVenue", "LocalBusiness"],
      "@id": `${SITE_URL}/#venue`,
      name: site.heroTitle,
      alternateName: "Budzet Kalyanam",
      description: site.description,
      url: SITE_URL,
      logo: `${SITE_URL}/images/logo.png`,
      hasMap: site.mapsUrl,
      telephone: "+91-7845374747",
      email: site.email,
      priceRange: "₹1,00,000 - ₹2,40,000",
      maximumAttendeeCapacity: 300,
      image: [
        `${SITE_URL}/images/hero-mandap.jpg`,
        `${SITE_URL}/images/gallery/mandapam-01.webp`,
        `${SITE_URL}/images/promo-banner.jpg`,
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address,
        addressLocality: "Korattur",
        addressRegion: "Chennai, Tamil Nadu",
        postalCode: "600076",
        addressCountry: "IN",
      },
      areaServed: [
        "Korattur",
        "Padi",
        "Madhavaram",
        "Anna Nagar",
        "Ambattur",
        "Chennai",
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "06:00",
          closes: "22:00",
        },
      ],
      amenityFeature: [
        {
          "@type": "LocationFeatureSpecification",
          name: "Air-Conditioned Ceremony & Dining Hall",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Ceiling Projector & Sound System",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Bride & Groom Private Rooms",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Cooking with RO Water",
          value: true,
        },
      ],
      makesOffer: [
        {
          "@type": "Offer",
          name: "Package A — Morning Event (6am - 2pm · 8 Hours · With A/C)",
          price: "120000",
          priceCurrency: "INR",
        },
        {
          "@type": "Offer",
          name: "Package B — Evening Reception & DJ (3pm - 10pm · 8 Hours · With A/C)",
          price: "120000",
          priceCurrency: "INR",
        },
        {
          "@type": "Offer",
          name: "Package C — 24 Hours Full Celebration (3pm - 2pm next day · With A/C)",
          price: "240000",
          priceCurrency: "INR",
        },
        {
          "@type": "Offer",
          name: "Package D — Hall Rent Only (8 Hours Morning or Evening)",
          price: "15000",
          priceCurrency: "INR",
        },
        {
          "@type": "Offer",
          name: "Package D — Hall Rent Only (24 Hours)",
          price: "30000",
          priceCurrency: "INR",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="print:hidden">
        {/* Promotional Pop-up Modal on Home Page Load */}
        <PromoPopup />

        {/* 1. Home / Concept */}
        <Hero />

        {/* 2. About the Mandapam */}
        <About />

        {/* 3. Gallery */}
        <Gallery />

        {/* 4. OTP Login & Live Availability (Green / Red) */}
        <AvailabilityGate />

        {/* 5. Packages, Add-Ons (Food Menu & Venue Service) & Terms */}
        <WeddingPackage />

        {/* 6. Selectable Food Menu & Breakfast Varieties */}
        <Lunch />

        {/* 7. Events and Celebrations */}
        <EventsSection />
      </div>

      {/* 8. Checkout Summary & Payment */}
      <div id="book">
        <Suspense fallback={<div className="min-h-[400px] bg-cream" />}>
          <BookingGateway />
        </Suspense>
      </div>

      <div className="print:hidden">
        {/* 9. Location */}
        <Location />

        {/* 10. Contact & FAQ */}
        <Contact />
        <Faq />
      </div>
    </>
  );
}
