# The Himalayan Hideaway — Boutique Mountain Homestay

A responsive boutique homestay website for **The Himalayan Hideaway** in Mussoorie, Uttarakhand, built with React, TypeScript, and Tailwind CSS.

## Project Structure

- `src/config/propertyConfig.ts` — Centralized business configuration (property name, address, phone, WhatsApp number, email, check-in/out times, map URL, social links, policies, and `demoMode` flag).
- `src/data/rooms.ts` — Room catalogue (`The Valley View`, `The Pinewood Suite`, `The Himalayan Cottage`), starting INR rates, capacities, amenities, calendar-day night calculations, and occupancy validation.
- `src/data/siteContent.ts` — Amenities, mountain experiences, asymmetric gallery metadata, illustrative sample guest stories, nearby attractions, and FAQ items.
- `src/components/` — Modular UI views (`HomeView`, `RoomDetailsView`, `BookingEnquiryView`, `BookingEnquiryBar`, `GalleryLightbox`, `Header`, `Footer`, `ExperienceIllustration`, `ResilientImage`).

## Adapting for Live Property Launch

1. Open `src/config/propertyConfig.ts`:
   - Replace `addressLines`, `phone`, `email`, `mapUrl`, and `socialLinks` with verified business details.
   - Set `whatsappNumber` to digits only with country code (for example `'9198XXXXXXXX'`) and set `demoMode: false` to enable direct WhatsApp enquiry submission.
2. **Enable Search Engine Indexing (Demo Mode Toggle)**:
   - By default, this portfolio demo blocks indexing via `VITE_ALLOW_INDEXING=false` (which emits `<meta name="robots" content="noindex, nofollow" />`, `X-Robots-Tag: noindex, nofollow`, and `robots.txt` with `Disallow: /`).
   - When deploying for a real business, set the following build environment variables in Netlify (or `.env`):
     - `VITE_SITE_URL="https://your-real-domain.com"`
     - `VITE_ALLOW_INDEXING="true"`
   - Rebuilding with `VITE_ALLOW_INDEXING=true` automatically switches `dist/index.html` to `index, follow`, updates `dist/robots.txt` to `Allow: /` with the `Sitemap:` reference, updates canonical and Open Graph URLs, and removes the `X-Robots-Tag: noindex, nofollow` header from `dist/_headers`.

## Local Development & Build

```bash
npm install
npm run dev       # Starts Vite development server on port 3000
npm run lint      # Runs TypeScript type-checking
npm run build     # Builds production bundle into dist/
```
