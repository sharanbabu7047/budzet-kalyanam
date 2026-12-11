/**
 * EDITABLE SITE CONTENT
 * ---------------------
 * All venue information, pricing, package inclusions, menus, gallery captions,
 * add-ons, on-request services, policies and FAQs.
 */

import type { IconKey } from "@/components/ui/icon";

export const MAX_GUESTS = 300;

export function clampGuestCount(value: unknown, fallback = MAX_GUESTS): number {
  const numeric =
    typeof value === "number"
      ? value
      : Number.parseInt(String(value ?? "").trim(), 10);
  if (!Number.isFinite(numeric)) {
    return Math.max(1, Math.min(MAX_GUESTS, fallback));
  }
  return Math.max(1, Math.min(MAX_GUESTS, Math.round(numeric)));
}

export const site = {
  name: "SRI SEETHA RAMAR THIRUMANA MANDAPAM",
  heroTitle: "SRI SEETHA RAMAR THIRUMANA MANDAPAM - A/C",
  shortName: "SRI SEETHA RAMAR",
  mandapamName: "SRI SEETHA RAMAR THIRUMANA MANDAPAM",
  tagline: "Sacred Kalyana Mandapam Adjacent to Sri Ramar Temple · Complete Events within Budget",
  description:
    "Located adjacent to the revered Sri Kodhanda Ramar Temple in Agraharam, Korattur, Chennai. Celebrating sacred marriages, receptions, and family events with divine spiritual grace while ensuring complete function completion within your specific planned budget.",
  phoneDisplay: "78 4537 4747",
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
  packagePrice: "₹1,20,000",
  packageAPriceWithAc: "₹1,20,000",
  packageBPriceWithAc: "₹1,20,000",
  packageCPriceWithAc: "₹2,40,000",
  securityDeposit: "₹1,00,000",
  gst: "+ GST",
  bookingTiming: "Schedule A: 6am - 2pm -(8 hours) | Schedule B: 3pm - 10pm- (8 hours) | Schedule C: 3pm - 2pm(nextday)- (24 hrs)",
  scheduleA: "6am - 2pm -(8 hours)",
  scheduleB: "3pm - 10pm- (8 hours)",
  scheduleC: "3pm - 2pm(nextday)- (24 hrs)",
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
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Availability", href: "/#availability" },
  { label: "Package", href: "/#package" },
  { label: "Food Menu", href: "/#menu" },
  { label: "Events", href: "/#events" },
  { label: "Location", href: "/#location" },
  { label: "Contact", href: "/#contact" },
] as const;

export const occasionOptions = [
  "Wedding / Muhurtham",
  "Reception & Celebration",
  "Engagement / Nichayathartham",
  "Conference / Seminar",
  "Corporate Event / AGM",
  "Club Event / Gala",
  "Other Traditional Ceremony",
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
      title: "Breakfast / Dinner / Feast for 300 Members",
      detail: "Package A: Breakfast (Lunch add-on available) · Package B: Dinner · Package C: Breakfast, Lunch & Dinner",
      icon: "utensils",
    },
    {
      title: "One Room Each for the Bride and Groom",
      detail: "Dedicated, comfortable private rooms included in package",
      icon: "heart",
    },
  ];

export interface MenuItemEntry {
  name: string;
  description: string;
  selectableOptions?: string[];
  addOnId?: string;
}

/** BREAKFAST MENU (Exact 10 items in requested order) */
export const breakfastMenu: MenuItemEntry[] = [
  { name: "Sweet", description: "Traditional sweet delight" },
  { name: "Idli", description: "Steamed soft rice cakes" },
  { name: "Pongal", description: "Traditional ghee ven pongal" },
  { name: "Vada", description: "Crisp golden medu vada" },
  {
    name: "Poori / Dosa / Uthappam",
    description: "Choose Poori, Dosa, or Uthappam (pick your exact style below)",
    selectableOptions: ["Poori", "Dosa", "Uthappam"],
  },
  { name: "Sambar", description: "Traditional spiced lentil and vegetable sambar" },
  {
    name: "White Chutney + Red / Green Chutney",
    description: "Fresh coconut white chutney with your choice of Red Chutney or Green Chutney",
    selectableOptions: ["White + Red Chutney", "White + Green Chutney"],
  },
  {
    name: "Coffee / Tea",
    description: "Hot authentic South Indian filter coffee or fresh tea",
    selectableOptions: ["Coffee", "Tea"],
  },
  {
    name: "Water Bottle (add on)",
    description: "Packaged drinking water bottle add-on (₹10/each + GST)",
    addOnId: "water-bottle",
  },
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

/** LUNCH MENU (Includes Paan & Ghee add-ons) */
export const lunchMenu: MenuItemEntry[] = [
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
  {
    name: "Ghee (add on)",
    description: "Pure traditional cow ghee add-on (Price TBA)",
    addOnId: "ghee",
  },
  {
    name: "Paan (add on)",
    description: "Traditional sweet wedding paan / beeda add-on (Price TBA)",
    addOnId: "paan",
  },
  {
    name: "Water Bottle (add on)",
    description: "Packaged drinking water bottle add-on (₹10/each + GST)",
    addOnId: "water-bottle",
  },
  { name: "300 Banana Leaves", description: "Sacred banana leaf dining for 300 guests" },
];

/** DINNER MENU (Package B & Package C — includes Ghee & Paan add-ons + selectable choices) */
export const dinnerMenu: MenuItemEntry[] = [
  { name: "Gulab Jamun", description: "Soft melt-in-the-mouth sweet dumplings" },
  {
    name: "Cutlet / Vada / Pokada",
    description: "Choose crispy Cutlet, Vada, or Pokada for your evening menu",
    selectableOptions: ["Cutlet", "Vada", "Pokada"],
  },
  { name: "Kuttu", description: "Traditional wholesome spiced vegetable dish" },
  { name: "Poriyal", description: "Fresh tempered vegetable stir-fry" },
  {
    name: "Sambar Sadam / Besi Veda Bath / Kadamba Sadam",
    description: "Choose your specialty rice variety",
    selectableOptions: ["Sambar Sadam", "Besi Veda Bath", "Kadamba Sadam"],
  },
  {
    name: "Chips / Appadam",
    description: "Choose crunchy evening Chips or crisp Appadam",
    selectableOptions: ["Chips", "Appadam"],
  },
  { name: "White Rice", description: "Steamed hot white rice" },
  { name: "Rasam", description: "Tangy pepper and cumin digestive broth" },
  { name: "Vatha Kolabu", description: "Traditional tangy South Indian gravy" },
  { name: "Curd Rice", description: "Tempered soothing curd rice with mustard" },
  { name: "Pickle", description: "Tangy South Indian spiced pickle" },
  {
    name: "Ghee (add on)",
    description: "Pure traditional cow ghee add-on for Package B & South Indian dinner (Price TBA)",
    addOnId: "ghee",
  },
  {
    name: "Paan (add on)",
    description: "Traditional sweet wedding paan / beeda add-on (Price TBA)",
    addOnId: "paan",
  },
  {
    name: "Water Bottle (add on)",
    description: "Packaged drinking water bottle add-on (₹10/each + GST)",
    addOnId: "water-bottle",
  },
  { name: "300 Plates / Banana Leaves", description: "Dining service for 300 guests" },
];

/** NORTH INDIAN MENU (Rasam removed; Butter, Butter Milk & Paan add-ons added; selectable options) */
export const northIndianMenu: MenuItemEntry[] = [
  {
    name: "Sweet (Gulab Jamun / Rasgulla)",
    description: "Choose Gulab Jamun or Rasgulla",
    selectableOptions: ["Gulab Jamun", "Rasgulla"],
  },
  {
    name: "Phulka / Butter Roti / Naan",
    description: "Choose your preferred hot Indian bread variety",
    selectableOptions: ["Phulka", "Butter Roti", "Naan"],
  },
  { name: "Paneer Butter Masala", description: "Rich creamy cottage cheese cubes in aromatic tomato-cashew gravy" },
  {
    name: "Dal Makhani / Dal Tadka",
    description: "Choose creamy Dal Makhani or spiced Dal Tadka",
    selectableOptions: ["Dal Makhani", "Dal Tadka"],
  },
  { name: "Mixed Vegetable Sabzi", description: "Seasonal fresh vegetables tossed in traditional North Indian spices" },
  {
    name: "Jeera Rice / Veg Pulao",
    description: "Choose fragrant Jeera Rice or Veg Pulao",
    selectableOptions: ["Jeera Rice", "Veg Pulao"],
  },
  { name: "Steamed White Rice", description: "Hot steamed premium long-grain rice" },
  {
    name: "Boondi Raita / Curd",
    description: "Choose Boondi Raita or chilled fresh Curd",
    selectableOptions: ["Boondi Raita", "Curd"],
  },
  { name: "Green Salad & Roasted Papad", description: "Fresh garden salad slices with crunchy roasted papad" },
  { name: "Pickle & Mint Chutney", description: "Tangy North Indian pickle and zesty fresh mint chutney" },
  {
    name: "Butter (add on)",
    description: "Extra creamy table butter / butter topping add-on (Price TBA)",
    addOnId: "butter",
  },
  {
    name: "Butter Milk (add on)",
    description: "Chilled spiced traditional chaas / butter milk add-on (Price TBA)",
    addOnId: "butter-milk",
  },
  {
    name: "Paan (add on)",
    description: "Traditional sweet wedding paan / beeda add-on (Price TBA)",
    addOnId: "paan",
  },
  {
    name: "Water Bottle (add on)",
    description: "Packaged drinking water bottle add-on (₹10/each + GST)",
    addOnId: "water-bottle",
  },
  { name: "300 Plates / Banana Leaves", description: "Complete dining service setup for 300 guests" },
];

export type PackageCode = "A" | "B" | "C" | "D";
export type PackageDSession = "morning" | "evening" | "24hrs";

export const PACKAGE_D_SESSIONS: Record<
  PackageDSession,
  {
    id: PackageDSession;
    label: string;
    shortLabel: string;
    timing: string;
    duration: string;
    physicalSlotId: "A" | "B" | "C";
    numericPrice: number;
    displayPrice: string;
  }
> = {
  morning: {
    id: "morning",
    label: "8 Hours — Morning (6am - 2pm)",
    shortLabel: "Morning (8 Hrs)",
    timing: "6am - 2pm -(8 hours)",
    duration: "8 Hours",
    physicalSlotId: "A",
    numericPrice: 15000,
    displayPrice: "₹15,000",
  },
  evening: {
    id: "evening",
    label: "8 Hours — Evening (3pm - 10pm)",
    shortLabel: "Evening (8 Hrs)",
    timing: "3pm - 10pm- (8 hours)",
    duration: "8 Hours",
    physicalSlotId: "B",
    numericPrice: 15000,
    displayPrice: "₹15,000",
  },
  "24hrs": {
    id: "24hrs",
    label: "24 Hours — Full Day (3pm - 2pm next day)",
    shortLabel: "Full 24 Hrs",
    timing: "3pm - 2pm(nextday)- (24 hrs)",
    duration: "24 Hours",
    physicalSlotId: "C",
    numericPrice: 30000,
    displayPrice: "₹30,000",
  },
};

export interface CheckoutTermItem {
  id: string;
  title: string;
  description: string;
}

export const CHECKOUT_TERMS_AND_CONDITIONS: CheckoutTermItem[] = [
  {
    id: "electricity",
    title: "Electricity Usage (100 Units Free)",
    description:
      "Electricity 100 units FREE (200 units for 24-hr Package C; Hall-only Package D metered). Additional consumption above free limit is chargeable at ₹20 per unit.",
  },
  {
    id: "food-300",
    title: "Food Included for 300 Guests (Additional Chargeable)",
    description:
      "Food for 300 guests is inclusive in Packages A, B & C (Package D is Hall Rent Only). Additional plates/guests are chargeable at ₹200 per plate.",
  },
  {
    id: "deposit-deductions",
    title: "Security Deposit Settlement",
    description:
      "Security deposit will be refunded after deducting add-ons, missing items, and any venue damages.",
  },
  {
    id: "admission",
    title: "Right of Admission Reserved",
    description: "Right of admission is reserved by the mandapam management.",
  },
  {
    id: "no-cancellation",
    title: "No Cancellation & No Refunds",
    description: "Confirmed bookings are strictly No Cancellation and No Refunds.",
  },
];

export interface AddOnItem {
  id: string;
  title: string;
  price: string;
  unit?: string;
  description: string;
  category: "venue" | "food";
  pricingType:
    | "fixed-per-person"
    | "fixed-per-unit"
    | "fixed-per-driver"
    | "package-based"
    | "on-request";
  numericPrice?: number;
  packagePrices?: {
    A: number;
    B: number;
    C: number;
    extraNote?: string;
  };
  defaultQty?: number;
  intimatedLater?: boolean;
  corporateOnly?: boolean;
  allowedSlots?: ("A" | "B" | "C")[];
  allowedPackages?: PackageCode[];
  fullMenuAddon?: boolean;
}

export function isCorporateOccasion(occasion?: string | null): boolean {
  if (!occasion) return false;
  const lower = occasion.toLowerCase();
  return lower.includes("corporate") || lower.includes("conference");
}

/** ADD-ONS (Venue Add-Ons + Food & Beverage Add-Ons) */
export const addOns: AddOnItem[] = [
  {
    id: "valet-parking",
    title: "Valet Parking",
    price: "₹1,000",
    unit: "per driver · 4 hrs",
    category: "venue",
    pricingType: "fixed-per-driver",
    numericPrice: 1000,
    defaultQty: 1,
    description: "Trained valet parking drivers at ₹1,000 per driver for 4 hours (+ GST).",
  },
  {
    id: "generator-backup",
    title: "Generator Backup",
    price: "₹1,500 / ₹2,500 + Diesel",
    unit: "8 Hrs / 24 Hrs",
    category: "venue",
    pricingType: "package-based",
    packagePrices: {
      A: 1500,
      B: 1500,
      C: 2500,
      extraNote: "+ Diesel",
    },
    description: "8 Hours (Pkg A, B & D-8hr): ₹1,500 + Diesel · 24 Hours (Pkg C & D-24hr): ₹2,500 + Diesel (+ GST).",
  },
  {
    id: "cleaning",
    title: "Cleaning Service",
    price: "Price TBA",
    unit: "Venue Service",
    category: "venue",
    pricingType: "on-request",
    intimatedLater: true,
    allowedPackages: ["D"],
    description: "Hall cleaning and sanitation service arranged for your hall rental booking (Price TBA).",
  },
  {
    id: "current-electricity",
    title: "Current / Electricity",
    price: "₹20 / Unit (Metered)",
    unit: "Venue Service",
    category: "venue",
    pricingType: "on-request",
    intimatedLater: true,
    allowedPackages: ["D"],
    description: "Metered electricity / current supply charges at ₹20 per unit (or TBA settlement).",
  },
  {
    id: "stage-decor",
    title: "Stage Decor",
    price: "On Request",
    unit: "Venue Service",
    category: "venue",
    pricingType: "on-request",
    description: "Customized floral, theme, or contemporary stage decor arranged on request.",
    intimatedLater: true,
  },
  {
    id: "garland",
    title: "Garland",
    price: "On Request",
    unit: "Venue Service",
    category: "venue",
    pricingType: "on-request",
    description: "Traditional fresh floral garlands for the couple and ceremonies.",
    intimatedLater: true,
  },
  {
    id: "backdrop",
    title: "Backdrop",
    price: "On Request",
    unit: "Venue Service",
    category: "venue",
    pricingType: "on-request",
    description: "Elegant customized stage backdrops and thematic drapes.",
    intimatedLater: true,
  },
  {
    id: "video-photography",
    title: "Video and Photography",
    price: "On Request",
    unit: "Venue Service",
    category: "venue",
    pricingType: "on-request",
    description: "Professional traditional and candid photography & cinematic video coverage.",
    intimatedLater: true,
  },
  {
    id: "bridal-makeup",
    title: "Bridal Makeup",
    price: "On Request",
    unit: "Venue Service",
    category: "venue",
    pricingType: "on-request",
    description: "Professional bridal makeup, hairstyling, and saree draping services.",
    intimatedLater: true,
  },
  {
    id: "flex-banner",
    title: "Flex Banner",
    price: "On Request",
    unit: "Venue Service",
    category: "venue",
    pricingType: "on-request",
    description: "Personalized welcome flex banners designed and mounted at entrance.",
    intimatedLater: true,
  },
  {
    id: "guest-rooms-ac",
    title: "Guest Rooms (AC)",
    price: "On Request",
    unit: "Venue Service",
    category: "venue",
    pricingType: "on-request",
    description: "Comfortable air-conditioned accommodation for family and guests.",
    intimatedLater: true,
  },
  {
    id: "tv-live-events",
    title: "TV for Live Events",
    price: "On Request",
    unit: "Venue Service",
    category: "venue",
    pricingType: "on-request",
    description: "HD television display setup for live event streaming and ceremony viewing.",
    intimatedLater: true,
  },
  {
    id: "projector",
    title: "Projector",
    price: "On Request",
    unit: "Corporate Event",
    category: "venue",
    pricingType: "on-request",
    description: "High-lumen ceiling/stage projector setup for presentations and corporate sessions.",
    intimatedLater: true,
    corporateOnly: true,
  },
  {
    id: "mic",
    title: "Mic",
    price: "On Request",
    unit: "Corporate Event",
    category: "venue",
    pricingType: "on-request",
    description: "Wireless / podium microphone and PA audio setup for conferences and corporate events.",
    intimatedLater: true,
    corporateOnly: true,
  },
  {
    id: "water-bottle",
    title: "Water Bottle",
    price: "₹10/each",
    unit: "per bottle",
    category: "food",
    pricingType: "fixed-per-unit",
    numericPrice: 10,
    defaultQty: 300,
    description: "Packaged drinking water bottle priced at ₹10/each (+ GST).",
  },
  {
    id: "veg-biryani",
    title: "Veg Biryani + Brinjal Curry",
    price: "₹100 each",
    unit: "per person",
    category: "food",
    pricingType: "fixed-per-person",
    numericPrice: 100,
    description: "Fragrant vegetable biryani served with authentic spiced brinjal curry (GST applicable)",
  },
  {
    id: "birinji-kurma",
    title: "Birinji + Kurma",
    price: "₹100",
    unit: "per person",
    category: "food",
    pricingType: "fixed-per-person",
    numericPrice: 100,
    description: "Flavored South Indian spiced birinji rice paired with rich vegetable kurma (GST applicable)",
  },
  {
    id: "fried-rice",
    title: "Fried Rice + Ketchup",
    price: "₹100",
    unit: "per person",
    category: "food",
    pricingType: "fixed-per-person",
    numericPrice: 100,
    description: "Wok-tossed vegetable fried rice served with tangy ketchup (GST applicable)",
  },
  {
    id: "palav-raita",
    title: "Palav + Raita",
    price: "₹100",
    unit: "per person",
    category: "food",
    pricingType: "fixed-per-person",
    numericPrice: 100,
    description: "Aromatic vegetable palav prepared with whole spices, served with fresh raita (GST applicable)",
  },
  {
    id: "noodles-sauce",
    title: "Noodles + Sauce",
    price: "₹100",
    unit: "per person",
    category: "food",
    pricingType: "fixed-per-person",
    numericPrice: 100,
    description: "Stir-fried savory vegetable noodles accompanied by delectable sauce (GST applicable)",
  },
  {
    id: "chappati",
    title: "Chappati + Kurma / Chenna / Panner Masala",
    price: "₹50",
    unit: "per person",
    category: "food",
    pricingType: "fixed-per-person",
    numericPrice: 50,
    description: "Soft layered chappatis with your choice of Kurma, Chenna, or Panner Masala (GST applicable)",
  },
  {
    id: "extra-dessert",
    title: "Extra Dessert",
    price: "₹50",
    unit: "per person",
    category: "food",
    pricingType: "fixed-per-person",
    numericPrice: 50,
    description: "Additional sweet delicacy or dessert serving for your guests (GST applicable)",
  },
  {
    id: "extra-savory",
    title: "Extra Savory",
    price: "₹50",
    unit: "per person",
    category: "food",
    pricingType: "fixed-per-person",
    numericPrice: 50,
    description: "Crispy additional savory snack serving to complement the feast (GST applicable)",
  },
  {
    id: "breakfast-menu-addon",
    title: "Breakfast Menu (Add-On · 300 Guests)",
    price: "Price TBA",
    unit: "Full Food Menu",
    category: "food",
    pricingType: "on-request",
    intimatedLater: true,
    allowedPackages: ["D"],
    fullMenuAddon: true,
    description: "Complete 10-item auspicious Morning Breakfast menu for 300 guests (Price TBA).",
  },
  {
    id: "north-indian-menu-addon",
    title: "North Indian Menu (Add-On · 300 Guests)",
    price: "Price TBA",
    unit: "Full Food Menu",
    category: "food",
    pricingType: "on-request",
    intimatedLater: true,
    allowedPackages: ["D"],
    fullMenuAddon: true,
    description: "Complete 14-item North Indian feast menu for 300 guests (Price TBA).",
  },
  {
    id: "lunch-addon",
    title: "Lunch Menu (Add-On · 300 Guests)",
    price: "Price TBA",
    unit: "Full Food Menu",
    category: "food",
    pricingType: "on-request",
    intimatedLater: true,
    allowedPackages: ["A", "D"],
    fullMenuAddon: true,
    description: "Complete traditional South Indian Banana Leaf Lunch feast for 300 guests (Price TBA).",
  },
  {
    id: "dinner-menu-addon",
    title: "Dinner Menu (Add-On · 300 Guests)",
    price: "Price TBA",
    unit: "Full Food Menu",
    category: "food",
    pricingType: "on-request",
    intimatedLater: true,
    allowedPackages: ["D"],
    fullMenuAddon: true,
    description: "Complete traditional evening Dinner feast menu for 300 guests (Price TBA).",
  },
  {
    id: "paan",
    title: "Paan",
    price: "Price TBA",
    unit: "Package B & North Indian Add-On",
    category: "food",
    pricingType: "on-request",
    intimatedLater: true,
    allowedSlots: ["B", "C"],
    allowedPackages: ["B", "C", "D"],
    description: "Traditional sweet wedding paan / beeda served after meals (Price TBA).",
  },
  {
    id: "ghee",
    title: "Ghee",
    price: "Price TBA",
    unit: "South Indian / Package B Add-On",
    category: "food",
    pricingType: "on-request",
    intimatedLater: true,
    allowedSlots: ["B", "C"],
    allowedPackages: ["B", "C", "D"],
    description: "Pure traditional cow ghee add-on for South Indian meals (Price TBA).",
  },
  {
    id: "butter",
    title: "Butter",
    price: "Price TBA",
    unit: "North Indian Add-On",
    category: "food",
    pricingType: "on-request",
    intimatedLater: true,
    allowedSlots: ["B", "C"],
    allowedPackages: ["B", "C", "D"],
    description: "Creamy table butter add-on served with Phulka, Butter Roti, Naan & North Indian dishes (Price TBA).",
  },
  {
    id: "butter-milk",
    title: "Butter Milk",
    price: "Price TBA",
    unit: "North Indian Add-On",
    category: "food",
    pricingType: "on-request",
    intimatedLater: true,
    allowedSlots: ["B", "C"],
    allowedPackages: ["B", "C", "D"],
    description: "Chilled spiced traditional chaas / butter milk add-on with North Indian menu (Price TBA).",
  },
];

export const venueAddOns = addOns.filter((item) => item.category === "venue");
export const foodAddOns = addOns.filter((item) => item.category === "food");
export const packageDFullMenuAddOns = foodAddOns.filter(
  (item) => item.fullMenuAddon,
);

export function getMenuDetailsForAddOnId(id: string): {
  menuName: "Breakfast Menu" | "North Indian Menu" | "Lunch Menu" | "Dinner Menu";
  items: MenuItemEntry[];
} | null {
  switch (id) {
    case "breakfast-menu-addon":
      return { menuName: "Breakfast Menu", items: breakfastMenu };
    case "north-indian-menu-addon":
      return { menuName: "North Indian Menu", items: northIndianMenu };
    case "lunch-addon":
      return { menuName: "Lunch Menu", items: lunchMenu };
    case "dinner-menu-addon":
      return { menuName: "Dinner Menu", items: dinnerMenu };
    default:
      return null;
  }
}

export function getVenueAddOnsForOccasion(
  occasion?: string | null,
  packageCode?: PackageCode | null,
): AddOnItem[] {
  const showCorporate = isCorporateOccasion(occasion);
  return venueAddOns.filter(
    (item) =>
      (!item.corporateOnly || showCorporate) &&
      (!item.allowedPackages ||
        !packageCode ||
        item.allowedPackages.includes(packageCode)),
  );
}

export function getFoodAddOnsForSlot(
  packageOrSlot?: PackageCode | null,
): AddOnItem[] {
  if (!packageOrSlot) {
    return foodAddOns.filter((item) => !item.fullMenuAddon || item.id === "lunch-addon");
  }
  if (packageOrSlot === "D") {
    // Full 4 Food Menus render in their dedicated section inside Package D Add-Ons
    return foodAddOns.filter((item) => !item.fullMenuAddon);
  }
  return foodAddOns.filter((item) => {
    if (item.allowedPackages) {
      return item.allowedPackages.includes(packageOrSlot);
    }
    return !item.allowedSlots || item.allowedSlots.includes(packageOrSlot);
  });
}

export function getAllowedMealPlansForSlot(
  packageOrSlot?: PackageCode | null,
): ("Breakfast Menu" | "North Indian Menu" | "Lunch Menu" | "Dinner Menu")[] {
  if (packageOrSlot === "A") return ["Breakfast Menu"];
  if (packageOrSlot === "B") return ["Dinner Menu"];
  if (packageOrSlot === "D") return [];
  return ["Breakfast Menu", "North Indian Menu", "Lunch Menu", "Dinner Menu"];
}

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
    timing: "6am - 2pm",
    slot: "Morning Session",
    duration: "8 Hours",
    description: "6am - 2pm -(8 hours) · Morning Kalyanam & Muhurtham ceremonies.",
  },
  {
    code: "Schedule B",
    timing: "3pm - 10pm",
    slot: "Evening Session",
    duration: "8 Hours",
    description: "3pm - 10pm- (8 hours) · Evening receptions, DJ, corporate & gala events.",
  },
  {
    code: "Schedule C",
    timing: "3pm - 2pm (nextday)",
    slot: "Full 24 Hours Session",
    duration: "24 Hours",
    description: "3pm - 2pm(nextday)- (24 hrs) · Overnight celebration covering reception & morning rituals.",
  },
] as const;

export interface EventPackage {
  id: "package-a" | "package-b" | "package-c" | "package-d";
  packageCode: PackageCode;
  slotId: "A" | "B" | "C";
  code: string;
  name: string;
  title: string;
  priceWithAc: string;
  priceWithAcNumeric: number;
  priceSub: string;
  timing: string;
  duration: string;
  scheduleCode: string;
  inclusions: string[];
  description: string;
  badge?: string;
  popular?: boolean;
  hallOnly?: boolean;
}

/** PACKAGES LIST (Package A, Package B, Package C + Package D Hall Rent Only) */
export const eventPackages: EventPackage[] = [
  {
    id: "package-a",
    packageCode: "A",
    slotId: "A",
    code: "Package A",
    name: "PACKAGE A",
    title: "Morning Traditional Event (With A/C)",
    priceWithAc: "₹1,20,000",
    priceWithAcNumeric: 120000,
    priceSub: "+ GST",
    timing: "6am - 2pm -(8 hours)",
    duration: "8 Hours",
    scheduleCode: "Schedule A",
    badge: "Morning · 8 Hours · With A/C",
    description: "Morning ceremony A/C package with Purohit, Melam & Breakfast for 300 (Lunch available as Add-On).",
    inclusions: [
      "Air-Conditioned Hall Rent",
      "Electricity – 100 Units FREE (Extra at ₹20/Unit)",
      "Purohit + Pooja Items",
      "Melam + Nadhaswaram",
      "Channel Music",
      "Breakfast for 300 Members (Lunch as Add-On)",
      "One Room Each for Bride & Groom",
    ],
  },
  {
    id: "package-b",
    packageCode: "B",
    slotId: "B",
    code: "Package B",
    name: "PACKAGE B",
    title: "Evening Reception & DJ Party (With A/C)",
    priceWithAc: "₹1,20,000",
    priceWithAcNumeric: 120000,
    priceSub: "+ GST",
    timing: "3pm - 10pm- (8 hours)",
    duration: "8 Hours",
    scheduleCode: "Schedule B",
    badge: "Evening · 8 Hours · With A/C",
    description: "Evening reception & DJ A/C celebration with Dinner for 300.",
    inclusions: [
      "Air-Conditioned Hall Rent",
      "Electricity – 100 Units FREE (Extra at ₹20/Unit)",
      "DJ",
      "Channel Music",
      "Dinner for 300 Members",
      "One Room Each for Bride & Groom",
    ],
  },
  {
    id: "package-c",
    packageCode: "C",
    slotId: "C",
    code: "Package C",
    name: "PACKAGE C",
    title: "24 Hours Full Celebration (With A/C)",
    priceWithAc: "₹2,40,000",
    priceWithAcNumeric: 240000,
    priceSub: "+ GST",
    timing: "3pm - 2pm(nextday)- (24 hrs)",
    duration: "24 Hours",
    scheduleCode: "Schedule C",
    badge: "24 Hours · Full Event · With A/C",
    popular: true,
    description: "Complete 24-hour A/C package (3pm to 2pm next day) with Breakfast, Lunch & Dinner for 300.",
    inclusions: [
      "Air-Conditioned Hall Rent for 24 Hours",
      "Electricity – 200 Units FREE (Extra at ₹20/Unit)",
      "Purohit + Pooja Items",
      "Melam + Nadhaswaram",
      "DJ",
      "Channel Music",
      "Breakfast, Lunch & Dinner for 300 Members",
      "One Room Each for Bride & Groom",
    ],
  },
  {
    id: "package-d",
    packageCode: "D",
    slotId: "A",
    code: "Package D",
    name: "PACKAGE D",
    title: "Hall Rent Only (8 Hours / 24 Hours)",
    priceWithAc: "₹15,000 / ₹30,000",
    priceWithAcNumeric: 15000,
    priceSub: "+ GST",
    timing: "8 Hrs (Morning or Evening) · ₹15,000 | 24 Hrs · ₹30,000",
    duration: "8 Hrs / 24 Hrs",
    scheduleCode: "Morning / Evening / 24 Hrs",
    badge: "Hall Rent Only · Flexible Timing",
    hallOnly: true,
    description: "Only for Hall Rent — choose 8 Hours Morning/Evening (₹15,000 + GST) or 24 Hours (₹30,000 + GST). Customize Cleaning, Current, Generator & Venue Add-Ons separately.",
    inclusions: [
      "Mandapam Hall Rent Only (Morning 8 Hrs, Evening 8 Hrs, or Full 24 Hrs)",
      "No Included Catering (Self-Arrange or Book Optional Add-Ons)",
      "Cleaning Service Available in Venue Add-Ons",
      "Current / Electricity Metered (₹20/Unit) in Venue Add-Ons",
      "Generator Backup Available (8 Hrs ₹1,500 / 24 Hrs ₹2,500 + Diesel)",
      "All Venue Services Add-Ons Selectable (Decor, Valet, Rooms, AV)",
    ],
  },
];

export const pricingRows = [
  {
    description: "GST",
    amount: site.gst,
    note: "Applicable on all Packages & ADD-ONs.",
    emphasis: true,
  },
  {
    description: "Extra Electricity (Above Free Units)",
    amount: "₹20 / Unit",
    note: "Charged beyond 100 free units (200 for Package C).",
  },
  {
    description: "Security Deposit",
    amount: site.securityDeposit,
    note: "Collected separately.",
    emphasis: true,
  },
] as const;

export const depositPolicy = [
  "₹1,00,000 Security Deposit collected separately.",
  "Covers venue security, damages, or pending liabilities.",
  "Settled post-event after hall inspection per mandapam policy.",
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
    question: "Can we bring additional items, caterers, or decorators?",
    answer:
      "Yes — parties are welcome to bring additional items or arrangements at no extra charge.",
  },
  {
    question: "Are rooms included for the bride, groom, and guests?",
    answer:
      "Bride & Groom rooms (1 each) are included in Packages A, B, and C; extra Guest Rooms (AC) are available on request.",
  },
  {
    question: "How is the Security Deposit settled?",
    answer:
      "Collected separately and settled post-event after inspecting the hall for damages or pending charges.",
  },
  {
    question: "Can we visit the mandapam before booking?",
    answer:
      "Yes — call 78 4537 4747 or email sriseetharamarmandapam@gmail.com to schedule a hall inspection.",
  },
];
