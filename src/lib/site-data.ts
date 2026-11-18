/**
 * EDITABLE SITE CONTENT
 * ---------------------
 * All venue information, pricing, package inclusions, menus, gallery captions and
 * FAQs live in this one file so the mandapam management can update them easily.
 *
 * IMPORTANT: Only information supplied by the owner is stated as fact.
 * Indicative/placeholder items are clearly labelled in the UI.
 */

import type { IconKey } from "@/components/ui/icon";

export const site = {
  name: "Sri Seetha Ramar Thirumana Mandapam",
  shortName: "Sri Seetha Ramar",
  mandapamName: "Sri Seetha Ramar Thirumana Mandapam",
  tagline: "Traditional South Indian Kalyana Mandapam",
  description:
    "A revered, traditional Kalyana Mandapam located in Agraharam, Korattur, Chennai. Celebrating auspicious weddings with divine grace, traditional rituals, classical music, and authentic South Indian feast for 300 guests.",
  phoneDisplay: "7845 37 4747",
  phoneHref: "tel:+917845374747",
  whatsappNumber: "917845374747", // WhatsApp country code + number (+91 for India).
  whatsappHref:
    "https://wa.me/917845374747?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20booking%20Sri%20Seetha%20Ramar%20Thirumana%20Mandapam%20for%20a%20wedding.",
  googleShareUrl: "https://share.google/D55550bQMpgMXFWH9",
  mapsUrl: "https://maps.app.goo.gl/N77QrpqiUnyaCMwK8?g_st=aw",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Sri+Seetha+Ramar+Thirumana+Mandapam+Agraharam+Korattur+Chennai&output=embed",
  packagePrice: "₹1,00,000",
  securityDeposit: "₹1,00,000",
  gst: "18% Extra",
  bookingTiming: "6:00 AM to 2:00 PM",
  guestCount: "300",
  copyrightYear: 2026,
  address: "No. 1700/1, Annai Nagar, Agraharam, Korattur, Chennai, Tamil Nadu 600076",
  landmark: "Near Kodhanda Ramalayam Temple / DRJ Hospital, Agraharam",
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Package", href: "/package" },
  { label: "Food Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "Location", href: "/location" },
  { label: "Contact", href: "/contact" },
] as const;

export const packageInclusions: {
  title: string;
  detail: string;
  icon: IconKey;
}[] = [
  { title: "Hall Rent", detail: "The wedding hall for your ceremony", icon: "building" },
  { title: "Electricity (Current)", detail: "Power for the entire event", icon: "zap" },
  { title: "Purohit", detail: "Priest for the wedding rituals", icon: "flame" },
  { title: "Pooja Items", detail: "Essential items for the pooja", icon: "flower" },
  { title: "Dol + Nadha Swaram", detail: "Traditional wedding music", icon: "drum" },
  { title: "Channel Music", detail: "Curated background music", icon: "music" },
  {
    title: "Traditional Meals for 300 Guests",
    detail: "Authentic banana-leaf wedding feast for 300 guests",
    icon: "utensils",
  },
];

/** TRADITIONAL WEDDING FEAST MENU (EDITABLE) — exact items supplied by the owner. */
export const lunchMenu: { name: string; description: string }[] = [
  { name: "Vada", description: "Crisp traditional fritter" },
  { name: "Payasam", description: "Classic sweet pudding" },
  { name: "Rice", description: "Steamed white rice" },
  { name: "Kuthu", description: "Spiced dry curry" },
  { name: "Poriyal", description: "Seasoned vegetable stir-fry" },
  { name: "Sambar", description: "Lentil and vegetable curry" },
  { name: "Rasam", description: "Tangy pepper broth" },
  { name: "Butter Milk", description: "Cool, refreshing pairing" },
  { name: "Pickle", description: "House-style spice accent" },
  { name: "Salt", description: "On the meal leaf" },
  { name: "Appadam", description: "Crisp papad" },
  { name: "RO Water", description: "Purified drinking water" },
];

export const additionalServices: {
  title: string;
  description: string;
  icon: IconKey;
}[] = [
  {
    title: "Additional items & arrangements",
    description:
      "Special items or arrangements, if requested from the mandapam management, can be provided at extra charges. Parties are also welcome to bring their own items freely at no extra charge.",
    icon: "sparkles",
  },
  {
    title: "Special menu requirements",
    description:
      "Share your preferences with the management in advance so they can be discussed and confirmed.",
    icon: "clipboard",
  },
  {
    title: "Extra guest requirements",
    description:
      "Food arrangements beyond the 300 guests included in the package can be accommodated with prior discussion.",
    icon: "users",
  },
  {
    title: "Other services",
    description:
      "Any additional service outside the listed package is subject to availability and separate discussion.",
    icon: "utensils",
  },
];

export const pricingRows = [
  {
    description: "Complete Wedding Package",
    amount: site.packagePrice,
    note: "Hall, rituals, music and food for 300 guests",
    emphasis: true,
  },
  {
    description: "Refundable Security Deposit",
    amount: site.securityDeposit,
    note: "Collected separately, refunded as per policy",
  },
  {
    description: "GST",
    amount: site.gst,
    note: "Extra on applicable package charges",
  },
] as const;

export const depositPolicy = [
  "A refundable security deposit of ₹1,00,000 is required separately from the package amount.",
  "The deposit is collected for security and damage-related purposes.",
  "After the event, if the mandapam is returned without damages, issues or pending liabilities, the full deposit is refunded.",
  "If damages or other issues occur, applicable deductions may be made according to the mandapam's policies.",
];

export const galleryImages: { src: string; alt: string; caption: string }[] = [
  {
    src: "/images/gallery/mandapam-01.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Entrance & Exterior View",
    caption: "Mandapam Entrance & Front View",
  },
  {
    src: "/images/gallery/mandapam-02.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Main Marriage Stage",
    caption: "Traditional Wedding Stage",
  },
  {
    src: "/images/gallery/mandapam-03.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Grand Stage Decoration",
    caption: "Grand Floral Stage Setup",
  },
  {
    src: "/images/gallery/mandapam-04.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Main Hall Seating Area",
    caption: "Main Hall & Guest Seating",
  },
  {
    src: "/images/gallery/mandapam-05.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Rituals & Ceremonies Area",
    caption: "Sacred Pooja & Ritual Stage",
  },
  {
    src: "/images/gallery/mandapam-06.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Traditional Brass Kuthuvilakku Decor",
    caption: "Traditional Brass Kuthuvilakku",
  },
  {
    src: "/images/gallery/mandapam-07.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Dining Hall Setup",
    caption: "Dining Hall (Bhojana Saala)",
  },
  {
    src: "/images/gallery/mandapam-08.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Banana Leaf Feast Tables",
    caption: "Traditional Feast Seating for 300 Guests",
  },
  {
    src: "/images/gallery/mandapam-09.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Stage Backdrop & Lighting",
    caption: "Stage Lighting & Backdrop",
  },
  {
    src: "/images/gallery/mandapam-10.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Spacious Guest Seating Rows",
    caption: "Spacious Guest Seating Rows",
  },
  {
    src: "/images/gallery/mandapam-11.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Mandapam Architecture & Pillars",
    caption: "Pillar Architecture & Hall View",
  },
  {
    src: "/images/gallery/mandapam-12.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Traditional Entrance Welcome Arch",
    caption: "Auspicious Welcome Arch",
  },
  {
    src: "/images/gallery/mandapam-13.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Wedding Canopy View",
    caption: "Ceremonial Wedding Canopy",
  },
  {
    src: "/images/gallery/mandapam-14.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Function Hall Wide View",
    caption: "Main Function Hall Wide View",
  },
  {
    src: "/images/gallery/mandapam-15.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Traditional Floral Accents",
    caption: "Festive Floral Accents",
  },
  {
    src: "/images/gallery/mandapam-16.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Banquet Pavilion Arrangement",
    caption: "Banquet & Dining Pavilion",
  },
  {
    src: "/images/gallery/mandapam-17.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Stage Side Perspective",
    caption: "Stage Side Perspective",
  },
  {
    src: "/images/gallery/mandapam-18.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Reception Seating & Aisles",
    caption: "Reception Seating & Aisles",
  },
  {
    src: "/images/gallery/mandapam-19.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Traditional Event Space",
    caption: "Traditional Event Space",
  },
  {
    src: "/images/gallery/mandapam-20.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Hall Ceiling & Lighting Decor",
    caption: "Ceiling & Ambient Lighting",
  },
  {
    src: "/images/gallery/mandapam-21.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Guest Dining Facility",
    caption: "Guest Dining Facilities",
  },
  {
    src: "/images/gallery/mandapam-22.webp",
    alt: "Sri Seetha Ramar Thirumana Mandapam - Overall Venue Perspective",
    caption: "Sri Seetha Ramar Mandapam Overview",
  },
];

export const faqs = [
  {
    question: "What is included in the ₹1,00,000 wedding package?",
    answer:
      "The package includes hall rent, electricity (current), purohit, pooja items, Dol + Nadha Swaram, channel music, and traditional wedding meals for 300 guests.",
  },
  {
    question: "How many guests are included in the food package?",
    answer:
      "Traditional wedding meals for 300 guests are included in the ₹1,00,000 package. Additional guest requirements may incur extra charges.",
  },
  {
    question: "What are the mandapam event timings?",
    answer:
      "The dedicated event timing is 6:00 AM to 2:00 PM. Please send an inquiry to confirm availability for your wedding date.",
  },
  {
    question: "Are additional items or services available?",
    answer:
      "Yes. If specific additional items or arrangements are required and provided by the mandapam, extra charges apply. Alternatively, parties are welcome to bring their own items directly at no additional charge.",
  },
  {
    question: "Is GST included in the package?",
    answer:
      "No. 18% GST is extra on applicable package charges.",
  },
  {
    question: "Is the security deposit refundable?",
    answer:
      "Yes. A refundable security deposit of ₹1,00,000 is collected separately from the package amount.",
  },
  {
    question: "What are the security deposit refund conditions?",
    answer:
      "The full deposit is refunded after the event if the mandapam is returned without damages, issues or pending liabilities. If damages or other issues occur, applicable deductions may be made as per the mandapam's policies.",
  },
  {
    question: "How can I book the mandapam?",
    answer:
      "Call 7845 37 4747, send a WhatsApp inquiry, or submit the booking inquiry form on this page. The management will confirm availability and next steps.",
  },
  {
    question: "How can I check wedding date availability?",
    answer:
      "Use the “Check Date Availability” button or the inquiry form on this page, or call 7845 37 4747 directly with your preferred date.",
  },
];
