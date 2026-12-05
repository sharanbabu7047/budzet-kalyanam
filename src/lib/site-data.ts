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
  tagline: "Adjacent to Sacred Ramar Temple · Completion within Your Specific Budget",
  description:
    "A revered, traditional Kalyana Mandapam located adjacent to the sacred Sri Kodhanda Ramalayam (Ramar Temple) in Agraharam, Korattur, Chennai. Celebrating auspicious events with divine spiritual grace, sacred Vedic rituals, Melam + Nada Swaram, authentic feast for 300 guests, and guaranteed completion within your specific budget.",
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
  packagePriceLakh: "Rs. 1.00 Lakh",
  packageABCombinedPrice: "₹2,00,000",
  packageABCombinedPriceLakh: "Rs. 2.00 Lakhs",
  securityDeposit: "₹1,00,000",
  gst: "18% Extra",
  bookingTiming: "Schedule A: 6.00 am to 1.00 pm | Schedule B: 2.00 pm to 10.00 pm | Schedule C: 2.00 pm to next day 1.00 pm",
  morningTiming: "6:00 AM to 1:00 PM",
  eveningTiming: "2:00 PM to 10:00 PM",
  overnightTiming: "2:00 PM to next day 1:00 PM",
  electricityPerUnit: "₹20 / Unit",
  cleaningMaintenanceFee: "₹5,000",
  schedules: [
    {
      id: "schedule-a",
      name: "Schedule A",
      timing: "6.00 am to 1.00 pm",
      duration: "7 Hours",
      badge: "Morning Muhurtham Slot",
      description: "Ideal for traditional Muhurthams, Engagements, Upanayanams, and sacred ceremonies with Breakfast or Lunch.",
    },
    {
      id: "schedule-b",
      name: "Schedule B",
      timing: "2.00 pm to 10.00 pm",
      duration: "8 Hours",
      badge: "Evening Reception Slot",
      description: "Ideal for Grand Receptions, Corporate Meetings, Conferences, Birthday Celebrations & Dinner with DJ music.",
    },
    {
      id: "schedule-c",
      name: "Schedule C",
      timing: "2.00 pm to next day 1.00 pm",
      duration: "23 Hours",
      badge: "Full Traditional Wedding Slot",
      description: "Complete 23-hour traditional wedding schedule covering both evening reception and next day morning Muhurtham.",
    },
  ],
  guestCount: "300",
  copyrightYear: 2026,
  address: "No. 1700/1, Annai Nagar, Agraharam, Korattur, Chennai, Tamil Nadu 600076",
  landmark:
    "Near Thadan Kuppam Bus Stop · 1/2 Km from Inner Ring Road (Padi-Madhavaram Highway), after Padi Junction · Near Kodhanda Ramalayam Temple / DRJ Hospital, Agraharam",
  locationDirections:
    "Located in Agraharam, Korattur, adjacent to Sri Kodhanda Ramalayam (Ramar Temple), 1/2 Km from Inner Ring Road (Padi-Madhavaram Highway) after Padi Junction. Near Thadan Kuppam Bus Stop.",
  busStop: "Thadan Kuppam Bus Stop",
  highwayAccess: "1/2 Km from Inner Ring Road (Padi-Madhavaram Highway)",
  cancellationPolicy: "No Cancellation, No Refund.",
  cookingWater: "Cooking is done using RO Water.",
  bankDetails: {
    accountName: "SRI SEETHA RAMAR THIRUMANA MANDAPAM",
    bankName: "State Bank of India",
    accountNumber: "3849 0281 9281",
    ifscCode: "SBIN0001829",
    branch: "Korattur Branch, Chennai",
    accountType: "Current Account",
    upiId: "7845374747@upi",
  },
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

export const packagesList = [
  {
    id: "package-a",
    name: "PACKAGE A: Morning / Muhurtham Event Package",
    shortName: "Package A",
    badge: "Traditional Muhurtham & Sacred Ceremonies",
    timing: "Schedule A: 6.00 am to 1.00 pm",
    scheduleKey: "Schedule A",
    hours: "7 Hours",
    price: "₹1,00,000",
    priceLakh: "Rs. 1.00 Lakh",
    gst: "18% Extra",
    foodNote: "Food for 300 Persons (Breakfast OR Lunch)",
    musicNote: "Melam + Nada Swaram & Channel Music",
    idealFor: "Weddings, Muhurthams, Engagements, Upanayanams & Sacred Ceremonies",
    inclusions: [
      {
        title: "Hall Rent",
        detail: "Air-conditioned traditional event hall for your sacred morning ceremony",
        icon: "building" as IconKey,
      },
      {
        title: "Current 100 Units",
        detail: "100 electricity units included FREE (Extra usage at ₹20 per unit)",
        icon: "zap" as IconKey,
      },
      {
        title: "Purohit + Pooja Items",
        detail: "Vedic purohit and complete essential pooja samagri for sacred rituals",
        icon: "flame" as IconKey,
      },
      {
        title: "Melam + Nada Swaram",
        detail: "Live traditional South Indian auspicious music and divine melodies",
        icon: "drum" as IconKey,
      },
      {
        title: "Channel Music",
        detail: "Curated ambient classical music and sound system",
        icon: "music" as IconKey,
      },
      {
        title: "Food for 300 Persons",
        detail: "Authentic feast prepared fresh with RO water (Breakfast OR Lunch) on 300 banana leaves",
        icon: "utensils" as IconKey,
      },
      {
        title: "One Room Each for Bride & Groom",
        detail: "Two dedicated, comfortable air-conditioned private rooms included",
        icon: "heart" as IconKey,
      },
    ],
  },
  {
    id: "package-b",
    name: "PACKAGE B: Evening / Reception & Celebrations Package",
    shortName: "Package B",
    badge: "Receptions, Conferences, Meetings & Parties",
    timing: "Schedule B: 2.00 pm to 10.00 pm",
    scheduleKey: "Schedule B",
    hours: "8 Hours",
    price: "₹1,00,000",
    priceLakh: "Rs. 1.00 Lakh",
    gst: "18% Extra",
    foodNote: "Food for 300 Persons (Traditional Dinner)",
    musicNote: "DJ Music System & Channel Music",
    idealFor: "Receptions, Corporate Meetings, Conferences, Birthday Parties & Celebrations",
    inclusions: [
      {
        title: "Hall Rent",
        detail: "Air-conditioned traditional hall for your grand evening reception or conference",
        icon: "building" as IconKey,
      },
      {
        title: "Current 100 Units",
        detail: "100 electricity units included FREE (Extra usage at ₹20 per unit)",
        icon: "zap" as IconKey,
      },
      {
        title: "DJ",
        detail: "Professional DJ music setup with energetic reception tracks & lighting",
        icon: "music" as IconKey,
      },
      {
        title: "Channel Music",
        detail: "High-clarity sound system for background music and announcements",
        icon: "music" as IconKey,
      },
      {
        title: "Food for 300 Persons",
        detail: "Delicious evening dinner feast prepared fresh for 300 guests on banana leaves",
        icon: "utensils" as IconKey,
      },
      {
        title: "One Room Each for Bride & Groom / Hosts",
        detail: "Two dedicated, comfortable air-conditioned private rooms included",
        icon: "heart" as IconKey,
      },
    ],
  },
  {
    id: "package-ab",
    name: "PACKAGE A & B: Full Day Grand Wedding Package",
    shortName: "Package A & B",
    badge: "Full Day Wedding (Muhurtham + Reception)",
    timing: "Schedule A & B (Full Day: Morning 6.00 am to 1.00 pm & Evening 2.00 pm to 10.00 pm)",
    scheduleKey: "Schedule A & B",
    hours: "Full Day (Morning + Evening)",
    price: "₹2,00,000",
    priceLakh: "Rs. 2.00 Lakhs",
    gst: "18% Extra",
    foodNote: "Food for 300 Persons (Morning Feast + Evening Dinner)",
    musicNote: "Melam + Nada Swaram, DJ & Channel Music",
    idealFor: "Complete traditional weddings with both morning Muhurtham and grand evening reception",
    inclusions: [
      {
        title: "Hall Rent (Full Day)",
        detail: "Air-conditioned hall access for both morning and evening celebrations",
        icon: "building" as IconKey,
      },
      {
        title: "Current 200 Units",
        detail: "100 units included free for each slot (Total 200 units FREE)",
        icon: "zap" as IconKey,
      },
      {
        title: "Purohit + Pooja Items",
        detail: "Complete Vedic priest and pooja samagri for sacred morning muhurtham",
        icon: "flame" as IconKey,
      },
      {
        title: "Melam + Nada Swaram",
        detail: "Live traditional South Indian auspicious music for morning rituals",
        icon: "drum" as IconKey,
      },
      {
        title: "DJ & Channel Music",
        detail: "Professional DJ music system for evening reception plus ambient audio",
        icon: "music" as IconKey,
      },
      {
        title: "Food for 300 Persons (2 Meals)",
        detail: "Morning Muhurtham Feast (Breakfast/Lunch) AND Grand Evening Reception Dinner",
        icon: "utensils" as IconKey,
      },
      {
        title: "Bride & Groom AC Rooms",
        detail: "Dedicated private rooms available throughout the entire day",
        icon: "heart" as IconKey,
      },
    ],
  },
  {
    id: "package-c",
    name: "PACKAGE C: Hall Rent Only",
    shortName: "Package C",
    badge: "Custom Events, External Catering, Meetings & Seminars",
    timing: "8 Hours (₹20,000) or 24 Hours Schedule C: 2.00 pm to next day 1.00 pm (₹40,000)",
    scheduleKey: "Schedule C / 8 Hrs",
    hours: "8 Hours or 24 Hours",
    price: "From ₹20,000",
    priceLakh: "Rs. 20,000 / Rs. 40,000",
    gst: "18% Extra",
    foodNote: "Hall Rent Only (External Catering Allowed)",
    musicNote: "Standard Audio & Stage Setup",
    idealFor: "Seminars, Conferences, Cultural Events, Custom Catering, or External Caterers",
    inclusions: [
      {
        title: "Hall Rent (A/C)",
        detail: "₹20,000 for 8 Hours | ₹40,000 for 24 Hours (Schedule C: 2.00 pm to next day 1.00 pm)",
        icon: "building" as IconKey,
      },
      {
        title: "Current: Rs. 20 / Unit",
        detail: "Electricity billed as per actual meter consumption at ₹20 per unit",
        icon: "zap" as IconKey,
      },
      {
        title: "Cleaning & Maintenance: Rs. 5,000",
        detail: "Mandatory venue sanitization and post-event waste management fee",
        icon: "sparkles" as IconKey,
      },
      {
        title: "Dining Hall & Stage Facility",
        detail: "Full access to air-conditioned dining hall, stage, and handwash areas",
        icon: "utensils" as IconKey,
      },
      {
        title: "External Catering Allowed",
        detail: "Complete freedom to bring your own caterer and customized menu",
        icon: "utensils" as IconKey,
      },
      {
        title: "Bride & Groom Changing Rooms",
        detail: "Two private air-conditioned changing and preparation rooms",
        icon: "heart" as IconKey,
      },
    ],
  },
];

export const packageInclusions = packagesList[0].inclusions;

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

/** NORTH INDIAN MENU (12 authentic items) */
export const northIndianMenu: { name: string; description: string }[] = [
  { name: "Welcome Drink / Soup", description: "Hot Cream of Tomato Soup or chilled Kesariya Badam Milk" },
  { name: "Starter / Savory", description: "Tandoori Paneer Tikka or crispy Hara Bhara Kabab" },
  { name: "Sweet", description: "Warm Gulab Jamun or soft Bengali Rasgulla" },
  { name: "Indian Breads", description: "Butter Naan, Tandoori Roti, Kulcha & fluffy Pooris" },
  { name: "Paneer Special Gravy", description: "Rich Paneer Butter Masala or royal Shahi Paneer" },
  { name: "Dal Special", description: "Slow-simmered Dal Makhani or aromatic Dal Tadka" },
  { name: "Seasonal Vegetable Subzi", description: "Spiced Aloo Gobi Matar or Veg Kadhai" },
  { name: "Rice Specialty", description: "Aromatic Jeera Rice, Veg Dum Pulao or Biryani" },
  { name: "Raita", description: "Chilled Boondi Raita or fresh Mixed Vegetable Raita" },
  { name: "Salad, Papad & Pickle", description: "Fresh Green Salad, Roasted Masala Papad & Tangy North Indian Pickle" },
  { name: "Water Bottle", description: "Packaged drinking water bottle for each guest" },
  { name: "300 Plates / Banana Leaves", description: "Hygienic dining setup and service for 300 guests" },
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
    title: "Podi, Pachadi and Ghee",
    price: "₹25",
    unit: "per person",
    description: "Authentic flavorful paruppu podi, traditional pachadi, and pure aromatic ghee",
  },
  {
    title: "Additional AC Rooms",
    price: "₹1,000",
    unit: "per room / night",
    description: "Additional air-conditioned guest accommodation. (One room each for bride & groom is already included free in the package)",
  },
  {
    title: "Veg Biryani + Brinjal Curry",
    price: "₹100 each",
    unit: "per person",
    description: "Fragrant vegetable biryani served with authentic spiced brinjal curry",
  },
  {
    title: "Birinji + Kurma",
    price: "₹100",
    unit: "per person",
    description: "Flavored South Indian spiced birinji rice paired with rich vegetable kurma",
  },
  {
    title: "Fried Rice + Ketchep",
    price: "₹100",
    unit: "per person",
    description: "Wok-tossed vegetable fried rice served with tangy ketchup",
  },
  {
    title: "Palav + Raita",
    price: "₹100",
    unit: "per person",
    description: "Aromatic vegetable palav prepared with whole spices, served with fresh raita",
  },
  {
    title: "Noodles + Sauce",
    price: "₹100",
    unit: "per person",
    description: "Stir-fried savory vegetable noodles accompanied by delectable sauce",
  },
  {
    title: "Chappati + Kurma / Chenna / Panner Masala",
    price: "₹50",
    unit: "per person",
    description: "Soft layered chappatis with your choice of Kurma, Chenna, or Panner Masala",
  },
  {
    title: "Extra Desert",
    price: "₹50",
    unit: "per person",
    description: "Additional sweet delicacy or dessert serving for your guests",
  },
  {
    title: "Extra Savory",
    price: "₹50",
    unit: "per person",
    description: "Crispy additional savory snack serving to complement the feast",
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
    description: "Additional AC rooms available @ ₹1,000 per room / night. (One room each for bride & groom is already included free in the package)",
  },
];

export const pricingRows = [
  {
    description: "Package A: Morning Event (Schedule A: 6.00 am to 1.00 pm)",
    amount: "₹1,00,000",
    note: "Hall rent, 100 units electricity free, Purohit + Pooja items, Melam + Nada Swaram, Channel music, Bride & Groom rooms, and Food for 300 persons (Breakfast OR Lunch)",
    emphasis: true,
  },
  {
    description: "Package B: Evening Event (Schedule B: 2.00 pm to 10.00 pm)",
    amount: "₹1,00,000",
    note: "Hall rent, 100 units electricity free, DJ, Channel music, Bride & Groom / Host rooms, and Food for 300 persons (Dinner) — ideal for Receptions, Conferences & Parties",
    emphasis: true,
  },
  {
    description: "Package A & B Combined: Full Day Grand Wedding",
    amount: "₹2,00,000",
    note: "Full day grand wedding covering both Schedule A & B (Morning Muhurtham + Evening Reception) with both feasts, 200 units electricity, and complete music setups",
    emphasis: true,
  },
  {
    description: "Package C: Hall Rent Only (8 Hours)",
    amount: "₹20,000",
    note: "Air-conditioned hall rent only for 8 hours (+ Electricity @ ₹20/unit + Cleaning & Maintenance: ₹5,000 + 18% GST)",
  },
  {
    description: "Package C: Hall Rent Only (24 Hours — Schedule C: 2.00 pm to next day 1.00 pm)",
    amount: "₹40,000",
    note: "Air-conditioned hall rent only for 24-hour traditional wedding schedule (+ Electricity @ ₹20/unit + Cleaning & Maintenance: ₹5,000 + 18% GST)",
  },
  {
    description: "Current / Electricity (Package C & Extra Units)",
    amount: "₹20 / Unit",
    note: "Billed as per actual meter reading. (100 units included FREE in Package A and Package B)",
  },
  {
    description: "Cleaning & Maintenance (For Package C)",
    amount: "₹5,000",
    note: "Mandatory venue sanitization and post-event waste management fee for Hall Rent Only bookings",
  },
  {
    description: "GST",
    amount: "18% Extra",
    note: "18% GST extra applicable for all packages and services. (No GST on Security Deposit)",
  },
  {
    description: "Security Deposit",
    amount: site.securityDeposit,
    note: "Collected separately as refundable security deposit for venue liability and damages. Completely exempt from GST. Refundable after event.",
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
    question: "What packages are available at SRI SEETHA RAMAR THIRUMANA MANDAPAM?",
    answer:
      "We offer transparent, budget-friendly packages: PACKAGE A (Schedule A: 6.00 am to 1.00 pm) for ₹1,00,000 + GST with Hall Rent, Current 100 Units, Purohit + Pooja items, Melam + Nada Swaram, Channel Music, Bride & Groom Rooms, and Food for 300 Persons (Breakfast OR Lunch). PACKAGE B (Schedule B: 2.00 pm to 10.00 pm) for ₹1,00,000 + GST with Hall Rent, Current 100 Units, DJ, Channel Music, Bride & Groom / Host Rooms, and Food for 300 Persons (Traditional Dinner). PACKAGE A & B COMBINED is available for ₹2,00,000 + GST for full day grand weddings. PACKAGE C is Hall Rent Only (₹20,000 for 8 Hours or ₹40,000 for 24 Hours on Schedule C + Current @ ₹20/unit + Cleaning & Maintenance: ₹5,000 + GST).",
  },
  {
    question: "What are the mandapam event timings and schedules?",
    answer:
      "We provide three dedicated schedules: Schedule A (6.00 am to 1.00 pm - Morning Muhurtham Slot), Schedule B (2.00 pm to 10.00 pm - Evening Reception Slot), and Schedule C (2.00 pm to next day 1.00 pm - Full 23-Hour / 24-Hour Traditional Wedding Slot). Please call 7845 37 4747 to confirm availability for your event date.",
  },
  {
    question: "How many guests are included in the food package?",
    answer:
      "Package A and Package B include catering for 300 Persons (Breakfast OR Lunch for Package A; Traditional Dinner for Package B; both meals for Combined Package A & B). Cooking is done using purified RO Water, and packaged drinking water bottles are provided for all guests on banana leaves. North Indian cuisine is also available.",
  },
  {
    question: "Are rooms included for the bride and groom?",
    answer:
      "Yes, One Room Each for the Bride and Groom is completely included in Package A and Package B. Additional Guest Rooms (AC) are available @ ₹1,00,0 per room / night.",
  },
  {
    question: "What is the cancellation and refund policy?",
    answer:
      "Our clearly stated policy is: No Cancellation, No Refund.",
  },
  {
    question: "What are the Security Deposit and GST details?",
    answer:
      "A Security Deposit of ₹1,00,000 is collected separately from the package amount for venue security and damage-related purposes. Strictly No GST on Security Deposit. 18% GST is extra and applicable on all packages and services.",
  },
  {
    question: "What ADD-ONS are available for the food menu and venue?",
    answer:
      "We offer Podi, Pachadi and Ghee (₹25), Veg Biryani + Brinjal Curry (₹100 each), Birinji + Kurma (₹100), Fried Rice + Ketchep (₹100), Palav + Raita (₹100), Noodles + Sauce (₹100), Chappati + Kurma / Chenna / Panner Masala (₹50), Extra Desert (₹50), Extra Savory (₹50), and Additional AC Rooms (₹1,000/night). We also provide Diesel and Generator (Price will be intimated later). 18% GST extra.",
  },
  {
    question: "What additional services can be arranged on request?",
    answer:
      "We provide Garland, Stage Decoration, Backdrop, Video and Photography, Bridal Makeup, Flex Banner, and Additional Guest Rooms (AC) upon request.",
  },
  {
    question: "How can I book the mandapam or check date availability?",
    answer:
      "Call 7845 37 4747 directly, send a WhatsApp inquiry, or check availability on this website. Bank transfer details and direct UPI options are provided for booking advance deposits.",
  },
];
