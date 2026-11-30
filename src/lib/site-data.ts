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
  tagline: "Sacred Kalyana Mandapam Adjacent to Sri Ramar Temple · Complete Events within Budget",
  description:
    "Located adjacent to the revered Sri Kodhanda Ramar Temple in Agraharam, Korattur, Chennai. Celebrating sacred marriages, receptions, and family events with divine spiritual grace while ensuring complete function completion within your specific planned budget.",
  phoneDisplay: "7845 37 4747",
  phoneHref: "tel:+917845374747",
  email: "sriseetharamarmandapam@gmail.com",
  emailHref: "mailto:sriseetharamarmandapam@gmail.com",
  whatsappNumber: "917845374747",
  whatsappHref:
    "https://wa.me/917845374747?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20booking%20SRI%20SEETHA%20RAMAR%20THIRUMANA%20MANDAPAM%20for%20an%20event.",
  googleShareUrl: "https://share.google/D55550bQMpgMXFWH9",
  mapsUrl: "https://maps.app.goo.gl/N77QrpqiUnyaCMwK8?g_st=aw",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Sri+Seetha+Ramar+Thirumana+Mandapam+Agraharam+Korattur+Chennai&output=embed",
  packagePrice: "₹1,00,000",
  packageAPrice: "₹1,00,000",
  packageBPrice: "₹1,00,000",
  packageABPrice: "₹2,00,000",
  packageC8HrPrice: "₹20,000",
  packageC24HrPrice: "₹40,000",
  packageCCurrentRate: "₹20 / Unit",
  packageCCleaningFee: "₹5,000",
  securityDeposit: "₹1,00,000",
  gst: "18% Extra",
  bookingTiming: "Schedule A: 6.00 am to 1.00 pm | Schedule B: 2.00 pm to 10.00 pm | Schedule C: 2.00 pm to next day 1.00 pm",
  scheduleA: "6.00 am to 1.00 pm",
  scheduleB: "2.00 pm to 10.00 pm",
  scheduleC: "2.00 pm to next day 1.00 pm",
  guestCount: "300",
  copyrightYear: 2026,
  address: "No. 1700/1, Annai Nagar, Agraharam, Korattur, Chennai, Tamil Nadu 600076",
  landmark:
    "Near Thadan Kuppam Bus Stop · 1/2 Km from Inner Ring Road (Padi-Madhavaram Highway), after Padi Junction · Near Kodhanda Ramalayam Temple / DRJ Hospital, Agraharam",
  locationDirections:
    "1/2 Km from Inner Ring Road (Padi-Madhavaram Highway), after Padi Junction. Near Thadan Kuppam Bus Stop.",
  busStop: "Thadan Kuppam Bus Stop",
  highwayAccess: "1/2 Km from Inner Ring Road (Padi-Madhavaram Highway)",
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
  { name: "Vada", description: "Crisp golden medu vada" },
  { name: "Idli", description: "Steamed soft rice cakes" },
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

/** NORTH INDIAN MENU (For 300 Persons) */
export const northIndianMenu: { name: string; description: string }[] = [
  { name: "Sweet (Gulab Jamun / Rasgulla)", description: "Rich traditional melt-in-the-mouth sweet delicacy" },
  { name: "Phulka / Butter Roti / Naan", description: "Freshly prepared hot tandoori & tawa Indian breads" },
  { name: "Paneer Butter Masala", description: "Rich creamy cottage cheese cubes in aromatic tomato-cashew gravy" },
  { name: "Dal Makhani / Dal Tadka", description: "Slow-cooked authentic spiced lentils tempered with cumin & butter" },
  { name: "Mixed Vegetable Sabzi", description: "Seasonal fresh vegetables tossed in traditional North Indian spices" },
  { name: "Jeera Rice / Veg Pulao", description: "Fragrant basmati rice infused with cumin seeds and whole spices" },
  { name: "Steamed White Rice", description: "Hot steamed premium long-grain rice" },
  { name: "Rasam", description: "Digestive tangy pepper and tamarind South-North fusion broth" },
  { name: "Boondi Raita / Curd", description: "Chilled whisked yogurt with crisp boondi and roasted cumin powder" },
  { name: "Green Salad & Roasted Papad", description: "Fresh garden salad slices with crunchy roasted papad" },
  { name: "Pickle & Mint Chutney", description: "Tangy North Indian pickle and zesty fresh mint chutney" },
  { name: "Water Bottle", description: "Packaged drinking water bottle for each guest" },
  { name: "300 Plates / Banana Leaves", description: "Complete dining service setup for 300 guests" },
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

/** TIMING SCHEDULES */
export const eventSchedules = [
  {
    code: "Schedule A",
    timing: "6.00 am to 1.00 pm",
    slot: "Morning Session",
    duration: "7 Hours",
    description: "Traditional auspicious morning slot for Kalyanam, Muhurtham, and morning ceremonies.",
  },
  {
    code: "Schedule B",
    timing: "2.00 pm to 10.00 pm",
    slot: "Evening Session",
    duration: "8 Hours",
    description: "Evening reception, DJ celebration, engagements, corporate events, and gala parties.",
  },
  {
    code: "Schedule C",
    timing: "2.00 pm to next day 1.00 pm",
    slot: "Full 24 Hours Session",
    duration: "24 Hours (Overnight)",
    description: "Complete full-day & overnight celebration covering both reception and morning rituals.",
  },
] as const;

export interface EventPackage {
  id: string;
  code: string;
  name: string;
  title: string;
  price: string;
  priceSub: string;
  timing: string;
  scheduleCode: string;
  inclusions: string[];
  options?: { label: string; price: string; note?: string }[];
  additionalCharges?: string[];
  description: string;
  badge?: string;
  popular?: boolean;
}

/** PACKAGES LIST (Package A, Package B, Package A & B, Package C) */
export const eventPackages: EventPackage[] = [
  {
    id: "package-a",
    code: "Package A",
    name: "PACKAGE A",
    title: "Morning Traditional Event",
    price: "₹1,00,000",
    priceSub: "+ 18% GST",
    timing: "6.00 am to 1.00 pm",
    scheduleCode: "Schedule A",
    badge: "Traditional Muhurtham",
    description: "Complete traditional event package with hall rent, electricity, purohit, pooja items, melam, and catering for 300 persons.",
    inclusions: [
      "Hall Rent",
      "Electricity – 100 Units FREE (Extra at ₹20/Unit)",
      "Purohit + Pooja Items",
      "Melam + Nadhaswaram",
      "Channel Music",
      "Breakfast OR Lunch for 300 Members",
      "One Room Each for Bride & Groom",
    ],
  },
  {
    id: "package-b",
    code: "Package B",
    name: "PACKAGE B",
    title: "Evening Reception & DJ Party",
    price: "₹1,00,000",
    priceSub: "+ 18% GST",
    timing: "2.00 pm to 10.00 pm",
    scheduleCode: "Schedule B",
    badge: "Reception & DJ",
    description: "Vibrant reception and celebration package with hall rent, electricity, professional DJ, channel music, and delicious feast for 300 persons.",
    inclusions: [
      "Hall Rent",
      "Electricity – 100 Units FREE (Extra at ₹20/Unit)",
      "DJ",
      "Channel Music",
      "Dinner OR Lunch for 300 Members",
      "One Room Each for Bride & Groom",
    ],
  },
  {
    id: "package-ab",
    code: "Package A & B",
    name: "PACKAGE A & B",
    title: "Full Day Grand Celebration (A + B)",
    price: "₹2,00,000",
    priceSub: "+ 18% GST",
    timing: "Schedule A & Schedule B (Full Day)",
    scheduleCode: "Schedule A + B",
    badge: "Grand All-Inclusive",
    popular: true,
    description: "Comprehensive celebration combining both Package A and Package B (Rs. 2.00 Lakh + GST) for a full day grand event.",
    inclusions: [
      "Hall Rent for Both Sessions",
      "Electricity – 200 Units FREE (Extra at ₹20/Unit)",
      "Purohit + Pooja Items",
      "Melam + Nadhaswaram",
      "DJ",
      "Channel Music",
      "Food for 300 Persons for both sessions",
      "One Room Each for Bride & Groom",
    ],
  },
  {
    id: "package-c",
    code: "Package C",
    name: "PACKAGE C",
    title: "Hall Rent Only",
    price: "₹20,000 / ₹40,000",
    priceSub: "+ 18% GST",
    timing: "Schedule A / B (8 Hours) or Schedule C (24 Hours)",
    scheduleCode: "Schedule C (or 8 Hrs Slot)",
    badge: "Hall Rent Only",
    description: "Flexible hall rental only. Options for 8 Hours or 24 Hours.",
    inclusions: [
      "Hall Rent only",
    ],
    options: [
      {
        label: "8 Hours Slot",
        price: "Rs. 20,000",
        note: "Schedule A: 6.00 am to 1.00 pm OR Schedule B: 2.00 pm to 10.00 pm",
      },
      {
        label: "24 Hours Slot",
        price: "Rs. 40,000",
        note: "Schedule C: 2.00 pm to next day 1.00 pm (24 Hours)",
      },
    ],
    additionalCharges: [
      "Current: Rs. 20 / Unit",
      "Cleaning & Maintenance: Rs. 5,000",
    ],
  },
];

export const pricingRows = [
  {
    description: "Package A (or) B",
    amount: "₹1,00,000",
    note: "Package A: 6.00 am to 1.00 pm (Hall Rent, Current 100 Units, Purohit+Pooja Items, Melam+Nadhaswaram, Food for 300). Package B: 2.00 pm to 10.00 pm (Hall Rent, Current 100 Units, DJ, Channel Music, Food for 300).",
    emphasis: true,
  },
  {
    description: "GST",
    amount: site.gst,
    note: "GST is 18% Extra, applicable for packages and all ADD-ON Services. Strictly No GST on Security Deposit.",
    emphasis: true,
  },
  {
    description: "Package A & B (Full Day Grand Event)",
    amount: "₹2,00,000",
    note: "Both sessions combined (Rs. 2.00 Lakh + GST). Comprehensive Package A & Package B with full inclusions and catering for 300 members.",
    emphasis: true,
  },
  {
    description: "Package C — Hall Rent Only (8 Hours)",
    amount: "₹20,000",
    note: "Hall Rent only for 8 Hours (Schedule A: 6.00 am to 1.00 pm OR Schedule B: 2.00 pm to 10.00 pm). + Current ₹20/Unit + Cleaning & Maintenance: ₹5,000.",
  },
  {
    description: "Package C — Hall Rent Only (24 Hours)",
    amount: "₹40,000",
    note: "Hall Rent only for 24 Hours (Schedule C: 2.00 pm to next day 1.00 pm). + Current ₹20/Unit + Cleaning & Maintenance: ₹5,000.",
  },
  {
    description: "Package C Mandatory Usage Charges",
    amount: "₹20/Unit + ₹5,000",
    note: "For Package C (Hall Rent only): Current consumption charged at ₹20 per Unit + Cleaning & Maintenance fee of ₹5,000.",
  },
  {
    description: "Security Deposit",
    amount: site.securityDeposit,
    note: "Collected separately as security deposit for venue safety and damages. Strictly No GST on Security Deposit.",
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
