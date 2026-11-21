/**
 * EDITABLE SITE CONTENT
 * ---------------------
 * All venue information, pricing, package inclusions, menus, gallery captions,
 * add-ons, on-request services, policies and FAQs.
 */

import type { IconKey } from "@/components/ui/icon";

export const site = {
  name: "SRI SEETHA RAMAR THIRUMANA MANDAPAM",
  heroTitle: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - A/C",
  shortName: "SRI SEETHA RAMAR",
  mandapamName: "SRI SEETHA RAMAR THIRUMANA MANDAPAM",
  tagline: "Traditional South Indian Kalyana Mandapam",
  description:
    "A revered, traditional Kalyana Mandapam located in Agraharam, Korattur, Chennai. Celebrating auspicious events with divine grace, traditional rituals, classical music, and authentic South Indian feast for 300 guests.",
  phoneDisplay: "7845 37 4747",
  phoneHref: "tel:+917845374747",
  whatsappNumber: "917845374747",
  whatsappHref:
    "https://wa.me/917845374747?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20booking%20SRI%20SEETHA%20RAMAR%20THIRUMANA%20MANDAPAM%20for%20an%20event.",
  googleShareUrl: "https://share.google/D55550bQMpgMXFWH9",
  mapsUrl: "https://maps.app.goo.gl/N77QrpqiUnyaCMwK8?g_st=aw",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Sri+Seetha+Ramar+Thirumana+Mandapam+Agraharam+Korattur+Chennai&output=embed",
  packagePrice: "₹1,00,000",
  securityDeposit: "₹1,00,000",
  gst: "18% Extra",
  bookingTiming: "6:00 AM to 1:00 PM",
  guestCount: "300",
  copyrightYear: 2026,
  address: "No. 1700/1, Annai Nagar, Agraharam, Korattur, Chennai, Tamil Nadu 600076",
  landmark:
    "Located just half a kilometre from Inner Ring Road, after Padi Junction. Near Kodhanda Ramalayam Temple / DRJ Hospital, Agraharam",
  locationDirections:
    "Located just half a kilometre from Inner Ring Road, after Padi Junction.",
  cancellationPolicy: "No Cancellation, No Refund.",
  cookingWater: "Cooking is done using RO Water.",
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Package", href: "/package" },
  { label: "Food Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "Events and Celebrations", href: "/events" },
  { label: "Location", href: "/location" },
  { label: "Contact", href: "/contact" },
] as const;

export const packageInclusions: {
  title: string;
  detail: string;
  icon: IconKey;
}[] = [
  {
    title: "Hall Rent",
    detail: "Spacious traditional air-conditioned event hall for your ceremony",
    icon: "building",
  },
  {
    title: "Electricity – 100 Units FREE",
    detail: "100 units included free (Extra usage at ₹20 per unit)",
    icon: "zap",
  },
  {
    title: "Purohit",
    detail: "Experienced Vedic priest for all sacred event rituals",
    icon: "flame",
  },
  {
    title: "Pooja Items",
    detail: "Complete essential items and samagri for pooja & rituals",
    icon: "flower",
  },
  {
    title: "Melam + Nadhaswaram",
    detail: "Live traditional South Indian divine auspicious music",
    icon: "drum",
  },
  {
    title: "Channel Music",
    detail: "Curated ambient traditional and event background music",
    icon: "music",
  },
  {
    title: "Breakfast OR Lunch for 300 Members",
    detail: "Authentic feast prepared fresh for 300 guests (Breakfast OR Lunch)",
    icon: "utensils",
  },
  {
    title: "One Room Each for the Bride and Groom",
    detail: "Dedicated, comfortable private rooms included in package",
    icon: "heart",
  },
];

/** BREAKFAST MENU (Exact 10 items in requested order) */
export const breakfastMenu: { name: string; description: string }[] = [
  { name: "Sweet", description: "Traditional sweet delight" },
  { name: "Idli", description: "Steamed soft rice cakes" },
  { name: "Vada", description: "Crisp golden medu vada" },
  { name: "Pongal", description: "Traditional ghee ven pongal" },
  {
    name: "Poori / Dosa / Uthappam",
    description: "Freshly prepared varieties (select your preferred style below)",
  },
  { name: "Sambar", description: "Traditional spiced lentil and vegetable sambar" },
  {
    name: "White Chutney + Red / Green Chutney",
    description: "Freshly ground coconut white chutney and spicy red/green chutney",
  },
  { name: "Coffee / Tea", description: "Hot authentic South Indian filter coffee & tea" },
  { name: "Water Bottle", description: "Packaged drinking water bottle for each guest" },
  { name: "300 Banana Leaves", description: "Traditional fresh banana leaf dining service" },
];

/** BREAKFAST MENU VARIETIES (Structured expandable options) */
export const breakfastVarieties = {
  poori: {
    category: "Poori",
    title: "Poori",
    options: [
      "Poori + Masala",
      "Poori + Channa",
      "Poori + Kurma",
    ],
  },
  dosa: {
    category: "Dosa",
    title: "Dosa",
    options: [
      "Plain Dosa",
      "Masala Dosa",
      "Podi Dosa",
      "Onion Dosa",
    ],
    formatted: "Plain Dosa / Masala Dosa / Podi Dosa / Onion Dosa",
  },
  uthappam: {
    category: "Uthappam",
    title: "Uthappam",
    options: [
      "Onion Uthappam",
      "Tomato Uthappam",
      "Peas Uthappam",
    ],
    formatted: "Onion Uthappam / Tomato Uthappam / Peas Uthappam",
  },
  accompaniments: [
    "Sambar",
    "White Chutney",
    "Red Chutney / Green Chutney",
  ],
};

/** LUNCH MENU (Exact 14 items in requested order with Vada & Payasam first) */
export const lunchMenu: { name: string; description: string }[] = [
  { name: "Vada", description: "Crisp traditional savory vada" },
  { name: "Payasam", description: "Auspicious rich festive sweet pudding" },
  { name: "Rice", description: "Steamed premium white rice" },
  { name: "Kuthu", description: "Traditional spiced vegetable kootu" },
  { name: "Poriyal", description: "Seasoned vegetable stir-fry" },
  { name: "Sambar", description: "Aromatic lentil and mixed vegetable curry" },
  { name: "Rasam", description: "Tangy pepper and tamarind digestive broth" },
  { name: "Vatha Kolambu", description: "Spicy traditional sun-dried berry curry" },
  { name: "Butter Milk", description: "Cool seasoned traditional spiced moru" },
  { name: "Pickle", description: "Authentic house-style spice pickle" },
  { name: "Salt", description: "Served traditional-style on banana leaf" },
  { name: "Appadam", description: "Crisp fried traditional papad" },
  { name: "Water Bottle", description: "Packaged drinking water bottle" },
  { name: "300 Banana Leaves", description: "Sacred banana leaf dining for 300 guests" },
];

/** DINNER MENU (Exact 13 items in requested order) */
export const dinnerMenu: { name: string; description: string }[] = [
  { name: "Gulab Jamun", description: "Soft melt-in-the-mouth sweet dumplings" },
  { name: "Cutlet / Vada / Pokada", description: "Hot crispy evening snack specialty" },
  { name: "Kuttu", description: "Traditional wholesome spiced vegetable dish" },
  { name: "Poriyal", description: "Fresh tempered vegetable stir-fry" },
  {
    name: "Sambar Sadam / Besi Veda Bath / Kadamba Sadam",
    description: "Rich flavorful traditional mixed specialty rice",
  },
  { name: "Chips / Appadam", description: "Crunchy evening accompaniments" },
  { name: "White Rice", description: "Steamed hot white rice" },
  { name: "Rasam", description: "Tangy pepper and cumin digestive broth" },
  { name: "Vatha Kolabu", description: "Traditional tangy South Indian gravy" },
  { name: "Curd Rice", description: "Tempered soothing curd rice with mustard" },
  { name: "Pickle", description: "Tangy South Indian spiced pickle" },
  { name: "Water Bottle", description: "Packaged drinking water bottle" },
  { name: "300 Plates / Banana Leaves", description: "Dining service for 300 guests" },
];

export interface AddOnItem {
  title: string;
  price: string;
  unit?: string;
  description: string;
  intimatedLater?: boolean;
}

/** ADD-ONS */
export const addOns: AddOnItem[] = [
  {
    title: "Veg Biryani + Brinjal Curry",
    price: "₹100 each",
    unit: "per person",
    description: "Fragrant vegetable biryani served with authentic spiced brinjal curry (GST applicable)",
  },
  {
    title: "Birinji + Kurma",
    price: "₹100",
    unit: "per person",
    description: "Flavored South Indian spiced birinji rice paired with rich vegetable kurma (GST applicable)",
  },
  {
    title: "Fried Rice + Ketchep",
    price: "₹100",
    unit: "per person",
    description: "Wok-tossed vegetable fried rice served with tangy ketchup (GST applicable)",
  },
  {
    title: "Palav + Raita",
    price: "₹100",
    unit: "per person",
    description: "Aromatic vegetable palav prepared with whole spices, served with fresh raita (GST applicable)",
  },
  {
    title: "Noodles + Sauce",
    price: "₹100",
    unit: "per person",
    description: "Stir-fried savory vegetable noodles accompanied by delectable sauce (GST applicable)",
  },
  {
    title: "Chappati + Kurma / Chenna / Panner Masala",
    price: "₹50",
    unit: "per person",
    description: "Soft layered chappatis with your choice of Kurma, Chenna, or Panner Masala (GST applicable)",
  },
  {
    title: "Extra Desert",
    price: "₹50",
    unit: "per person",
    description: "Additional sweet delicacy or dessert serving for your guests (GST applicable)",
  },
  {
    title: "Extra Savory",
    price: "₹50",
    unit: "per person",
    description: "Crispy additional savory snack serving to complement the feast (GST applicable)",
  },
  {
    title: "Diesel",
    price: "Price will be intimated later.",
    unit: "Additional Service",
    description: "Fuel provision for generator and venue operations. Price will be intimated later upon booking confirmation.",
    intimatedLater: true,
  },
  {
    title: "Generator",
    price: "Price will be intimated later.",
    unit: "Additional Service",
    description: "Uninterrupted heavy-duty power backup generator facility. Price will be intimated later upon booking confirmation.",
    intimatedLater: true,
  },
];

/** ON REQUEST SERVICES (Additional services available on request) */
export const onRequestServices = [
  {
    title: "Garland",
    description: "Traditional fresh floral garlands for the couple and ceremonies",
  },
  {
    title: "Stage Decoration",
    description: "Customized floral, theme, or contemporary stage decoration",
  },
  {
    title: "Backdrop",
    description: "Elegant customized stage backdrops and thematic drapes",
  },
  {
    title: "Video and Photography",
    description: "Professional traditional and candid photography & cinematic video coverage",
  },
  {
    title: "Bridal Makeup",
    description: "Professional bridal makeup, hairstyling, and saree draping services",
  },
  {
    title: "Flex Banner",
    description: "Personalized welcome flex banners designed and mounted at entrance",
  },
  {
    title: "Guest Rooms (AC)",
    description: "Comfortable air-conditioned accommodation for family and guests",
  },
];

export const pricingRows = [
  {
    description: "Complete Event Package",
    amount: site.packagePrice,
    note: "Hall rent, 100 units electricity free, purohit, pooja items, Melam + Nadhaswaram, channel music, bride & groom rooms, and Breakfast OR Lunch for 300 members",
    emphasis: true,
  },
  {
    description: "GST",
    amount: site.gst,
    note: "Extra at 18% on the package amount. GST is applicable for all ADD-ON services. (No GST on Security Deposit)",
  },
  {
    description: "Security Deposit",
    amount: site.securityDeposit,
    note: "Collected separately as security deposit for damages and liability. No GST on Security Deposit.",
  },
] as const;

export const depositPolicy = [
  "A Security Deposit of ₹1,00,000 is required separately from the package amount.",
  "No GST on Security Deposit (Security Deposit is completely exempt from GST).",
  "The Security Deposit is collected for venue security and damage-related purposes.",
  "After the event, if the mandapam is returned without damages, issues or pending liabilities, the Security Deposit is settled as per policy.",
  "If damages or other issues occur, applicable deductions may be made according to the mandapam's policies.",
  "Policy Statement: No Cancellation, No Refund.",
];

/**
 * GALLERY IMAGES
 * Ordered logically:
 * 1. Stage photographs & Building photographs at the very top.
 * 2. Chairs and other facilities (Dining, Rangoli, Altars, Courtyards, Pooja).
 * Note: Conference/whiteboard presentation images have been removed from this general gallery
 * and placed on the dedicated 'Events and Celebrations' page.
 */
export const galleryImages: { src: string; alt: string; caption: string }[] = [
  // Top 1: Stage photographs
  {
    src: "/images/gallery/mandapam-11.webp",
    alt: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - Stage Floral Backdrop with Royal Sofa",
    caption: "Stage Floral Backdrop & Sofa Setup",
  },
  {
    src: "/images/gallery/mandapam-08.webp",
    alt: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - Stage Floral Decoration and Lighting",
    caption: "Stage Decoration with Floral Backdrop & Lighting",
  },
  {
    src: "/images/gallery/mandapam-19.webp",
    alt: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - Couple Reception on Decorated Stage",
    caption: "Event Reception Stage with Couple Garlands",
  },

  // Top 2: Building photographs
  {
    src: "/images/gallery/mandapam-01.webp",
    alt: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - Mandapam Building & Front Entrance",
    caption: "Mandapam Building & Front Entrance View",
  },
  {
    src: "/images/gallery/mandapam-15.webp",
    alt: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - Building Exterior and Front Street Approach",
    caption: "Building Exterior & Front Street Approach",
  },
  {
    src: "/images/gallery/mandapam-20.webp",
    alt: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - Mandapam Frontage & Street Approach",
    caption: "Mandapam Frontage & Street View",
  },
  {
    src: "/images/gallery/mandapam-21.webp",
    alt: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - Temple Complex Gated Entrance Arch",
    caption: "Temple Complex & Mandapam Entrance Arch",
  },
  {
    src: "/images/gallery/mandapam-22.webp",
    alt: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - Temple Gopuram and Outer Shrine at Sunset",
    caption: "Temple Gopuram & Outer Pavilion at Sunset",
  },

  // Following: Chairs and other facilities
  {
    src: "/images/gallery/mandapam-04.webp",
    alt: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - Main Function Hall Seating with Covered Chairs",
    caption: "Main Function Hall & Covered Chair Seating",
  },
  {
    src: "/images/gallery/mandapam-05.webp",
    alt: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - Guest Seating Arrangement with Golden Chair Covers",
    caption: "Guest Seating Rows with Elegant Chair Covers",
  },
  {
    src: "/images/gallery/mandapam-14.webp",
    alt: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - Air-Conditioned Main Hall Seating and Gathering Area",
    caption: "A/C Main Hall Seating & Gathering Area",
  },
  {
    src: "/images/gallery/mandapam-09.webp",
    alt: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - Main Hall Seating and Gathering with Guests",
    caption: "Spacious Function Hall Seating",
  },
  {
    src: "/images/gallery/mandapam-18.webp",
    alt: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - Dining Hall with Traditional Dining Tables and Banana Leaves",
    caption: "Dining Hall with Traditional Dining Tables",
  },
  {
    src: "/images/gallery/mandapam-07.webp",
    alt: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - Traditional Rangoli and Kolam Art in Function Hall",
    caption: "Traditional Rangoli & Kolam Art in Function Hall",
  },
  {
    src: "/images/gallery/mandapam-10.webp",
    alt: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - Sacred SRI SEETHA RAMAR Deity Floral Altar",
    caption: "SRI SEETHA RAMAR Sacred Deity Altar & Floral Decor",
  },
  {
    src: "/images/gallery/mandapam-12.webp",
    alt: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - SRI SEETHA RAMAR Hand-Carved Wall Mural",
    caption: "SRI SEETHA RAMAR Sculpted Wall Mural",
  },
  {
    src: "/images/gallery/mandapam-06.webp",
    alt: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - Pillared Courtyard and Open Temple Pavilion",
    caption: "Pillared Courtyard & Open Temple Pavilion",
  },
  {
    src: "/images/gallery/mandapam-13.webp",
    alt: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - Temple Sannidhi & Sacred Sanctum Entrance",
    caption: "Temple Sannidhi & Sanctum Entrance",
  },
  {
    src: "/images/gallery/mandapam-02.webp",
    alt: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - Traditional Vedic Rituals & Homam with Purohit",
    caption: "Traditional Vedic Rituals & Homam Ceremony",
  },
  {
    src: "/images/gallery/mandapam-16.webp",
    alt: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - Sacred Pooja Offerings and Ritual Blessings",
    caption: "Sacred Pooja Offerings & Blessings",
  },
];

export const faqs = [
  {
    question: "What is included in the ₹1,00,000 event package?",
    answer:
      "The ₹1,00,000 package includes Hall Rent, Electricity – 100 Units FREE, Purohit, Pooja Items, Melam + Nadhaswaram, Channel Music, Breakfast OR Lunch for 300 Members, and One Room Each for the Bride and Groom.",
  },
  {
    question: "How many guests are included in the food package?",
    answer:
      "The package includes your choice of Breakfast OR Lunch for 300 Members. Cooking is done using RO Water, and packaged drinking Water Bottles are served for each guest.",
  },
  {
    question: "What are the mandapam event timings?",
    answer:
      "The dedicated event timing is 6:00 AM to 1:00 PM. Please call 7845 37 4747 to confirm availability for your event date.",
  },
  {
    question: "Are rooms included for the bride and groom?",
    answer:
      "Yes, One Room Each for the Bride and Groom is completely included as part of the ₹1,00,000 package without any extra charge. Additional Guest Rooms (AC) are available on request.",
  },
  {
    question: "What is the cancellation and refund policy?",
    answer:
      "Our clearly stated policy is: No Cancellation, No Refund.",
  },
  {
    question: "What are the Security Deposit and GST details?",
    answer:
      "A Security Deposit of ₹1,00,000 is collected separately from the package amount for venue security and damage-related purposes. Strictly No GST on Security Deposit. 18% GST is extra and charged on the ₹1,00,000 package amount, and GST is applicable for all ADD-ON services.",
  },
  {
    question: "What ADD-ONS are available for the food menu and venue?",
    answer:
      "We offer Veg Biryani + Brinjal Curry (₹100 each), Birinji + Kurma (₹100), Fried Rice + Ketchep (₹100), Palav + Raita (₹100), Noodles + Sauce (₹100), Chappati + Kurma / Chenna / Panner Masala (₹50), Extra Desert (₹50), and Extra Savory (₹50). We also provide Diesel and Generator (Price will be intimated later). GST is applicable for all ADD-ON services.",
  },
  {
    question: "What additional services can be arranged on request?",
    answer:
      "We provide Garland, Stage Decoration, Backdrop, Video and Photography, Bridal Makeup, Flex Banner, and Guest Rooms (AC) upon request.",
  },
  {
    question: "How can I book the mandapam or check date availability?",
    answer:
      "Call 7845 37 4747 directly, send a WhatsApp inquiry, or check availability on this website. Our team will assist you immediately.",
  },
];
