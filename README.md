# Budzet Kalyanam

A premium, responsive single-page website for **Budzet Kalyanam**, a traditional South Indian wedding venue.

The site presents the complete **₹1,00,000** wedding package, facilities, indicative breakfast and exact lunch menu, transparent pricing, booking timings, gallery, Google Maps location, contact options, inquiry form, and FAQs.

## Key information shown on the site

- **Package:** ₹1,00,000
- **Includes:** Hall rent, electricity/current, purohit, pooja items, Dol + Nadha Swaram, channel music, and breakfast/meals for 300 guests
- **Refundable security deposit:** ₹1,00,000, charged separately
- **GST:** 18% extra on applicable charges
- **Additional food/services:** available on request, charged separately
- **Booking timings:** 6:00 AM to 2:00 PM
- **Phone:** 7845 37 4747 (tap-to-call)
- **WhatsApp:** prefilled inquiry to `+91 7845 37 4747`
- **Directions:** opens the exact Google Maps short link supplied by the venue

The site does **not** collect payments or issue booking confirmations. The inquiry form either prepares a WhatsApp message or, if an endpoint is configured, posts the inquiry to that endpoint.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Editing site content

Most visible content lives in [`src/lib/site-data.ts`](src/lib/site-data.ts):

- `site`: brand name, phone numbers, WhatsApp number, package price, deposit, GST, timings, guest count, map links, and copyright year
- `navLinks`: header/footer navigation
- `packageInclusions`: the seven items in the ₹1,00,000 package
- `breakfastMenu` / `breakfastOptional`: editable indicative breakfast items
- `lunchMenu`: the exact 12-item lunch menu supplied by the management
- `additionalServices`: extra services shown as chargeable on request
- `pricingRows` / `depositPolicy`: payment and refund information
- `galleryImages`: image paths, alt text, and captions
- `faqs`: frequently asked questions and answers

The brand name and tagline in the page metadata are also derived from `site.name` and `site.tagline` in [`src/app/layout.tsx`](src/app/layout.tsx).

### Important content notes

- The owner confirmed **breakfast for 300 guests** but did not provide a fixed breakfast item list. The breakfast dishes in the UI are clearly labelled **indicative** and should be replaced with the final menu when available.
- The 12 lunch items are the exact list supplied by the management.
- No street address was supplied with the Google Maps link, so the Location section asks visitors to use the map or call for directions. If an address is supplied later, set `address` in `site-data.ts` and display it in `src/components/sections/location.tsx`.
- `copyrightYear` is a fixed number instead of `new Date()` so the page can be statically prerendered without a build-time instability warning. Update it each year.

## Images

Images are stored locally in [`public/images/`](public/images/) and served by `next/image`. They are stock images from Pexels, used as visual placeholders. Replace them with real venue photographs when available.

To change an image:

1. Replace the file in `public/images/` with the same filename, or add a new file.
2. Update the relevant path in `src/lib/site-data.ts` or the component that uses it.

## Environment variables

Environment variables are read from `.env.local` in the project root (not from `src/`). Variables prefixed with `NEXT_PUBLIC_` are inlined into the browser bundle at **build time**, so set them before running `npm run build` or deploying.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_INQUIRY_ENDPOINT` | No | HTTPS URL that accepts inquiry JSON via `POST`. When unset, the form opens a prefilled WhatsApp message instead. |
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` | No | Overrides the default map iframe URL if the embedded map location changes. |
| `NEXT_PUBLIC_SITE_URL` | No | Absolute site URL used as the metadata base for Open Graph and Twitter cards. |

Example `.env.local`:

```env
NEXT_PUBLIC_INQUIRY_ENDPOINT=https://example.com/api/wedding-inquiry
NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL=https://www.google.com/maps?q=Your%20location&output=embed
NEXT_PUBLIC_SITE_URL=https://budzetkalyanam.example
```

`.env*` files are ignored by Git. Do not commit private credentials.

## Inquiry form behavior

### Without a backend (default)

The form validates required fields, then opens:

```text
https://wa.me/917845374747?text=<encoded inquiry summary>
```

The visitor must press **Send** in WhatsApp. The on-page message says the inquiry was “prepared in WhatsApp”; it does not claim that a booking was made.

The WhatsApp number assumes India’s `+91` country code. If the venue uses a different country code, update `site.whatsappNumber` and `site.phoneHref` in `src/lib/site-data.ts`.

### With `NEXT_PUBLIC_INQUIRY_ENDPOINT`

The form sends a JSON `POST` with `Content-Type: application/json`. Example payload:

```json
{
  "customerName": "Example Name",
  "phone": "98765 43210",
  "email": "name@example.com",
  "weddingDate": "2027-02-14",
  "eventType": "Wedding",
  "guests": "300",
  "breakfast": "Included for 300 guests as per package",
  "lunch": "Need additional food items (extra charges)",
  "additionalFood": "Extra dessert counter",
  "specialRequests": "Please call after 6 PM"
}
```

Your endpoint should:

- Accept the fields above and return a `2xx` status on success.
- Store or forward the inquiry (for example, to email, CRM, or WhatsApp Business).
- Apply its own validation, rate limiting, spam protection, and CORS rules.
- Avoid treating the inquiry as a confirmed booking; availability and confirmation are handled by the management.

No backend or API route is included in this repository.

## Google Maps

- All **Get Directions** and **Google Maps** buttons use the exact short link supplied by the venue: `https://maps.app.goo.gl/N77QrpqiUnyaCMwK8?g_st=aw`
- The embedded map preview uses a resolved Google Maps embed URL derived from the same location so it renders reliably in an iframe.
- Override the preview with `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` if needed.

## Deployment

The project is a standard Next.js App Router application and can be deployed on Vercel or any Node.js host:

```bash
npm run build
npm run start
```

Before deploying, set the environment variables described above and update `NEXT_PUBLIC_SITE_URL` to the production domain.

## Project structure

```text
src/
├── app/
│   ├── globals.css        # Tailwind theme, animations, accessibility styles
│   ├── layout.tsx         # Fonts and metadata
│   └── page.tsx           # Section composition and structured data
├── components/
│   ├── sections/          # Hero, package, menus, pricing, gallery, form, etc.
│   ├── ui/                # Reveal, headings, icon map
│   ├── site-header.tsx
│   └── site-footer.tsx
└── lib/
    ├── site-data.ts       # Editable content
    └── ui.ts              # Shared class names
public/images/             # Local image assets
```

Built with Next.js, React, TypeScript, Tailwind CSS, and Lucide icons.
