# Still Season — working context

## Project

Marketing website for **Still Season**, a 4-star hotel with 25 rooms across six
categories, part of Defoy Hotels & Resorts. Built by cloning the Twin Towers by
Defoy Next.js + Sanity site and rewriting the brand, room inventory, imagery and
copy against `still_seson_hotel_business_brief.md`.

## Stack

- Next.js 15 App Router, TypeScript, Tailwind CSS v4
- Framer Motion 12 + Lenis for motion, `next/font` for typography
- Sanity 4 Studio at `/studio` (posts, authors, categories, reviews, booking enquiries)
- Static fallbacks for blog/reviews when Sanity credentials are absent
- Google Places (New) reviews + Google Apps Script booking receiver (optional)

## Source of truth

- Hotel facts and requirements: `still_seson_hotel_business_brief.md`
- Site facts and all fallback copy: `lib/content.ts` (has `TODO:` markers)
- Photos: `Still-Season/` (original JPGs) → `public/Still-Season/` (optimized WebP)
- Rebuild the image slots with `bash scripts/prepare-images.sh`

## Brand decisions

- Navbar and footer use the Defoy logo (`public/images/logo-defoy.webp`), as requested.
- Footer lockup is "Still Season by [Defoy logo]" with a large outlined "Still Season" wordmark.
- Hero uses the supplied balcony photograph with a slow drift; no property film was supplied.

## Confirmed facts

Address Laddi, Pahalgam, Anantnag, J&K 192401; coordinates
33.942897371453576, 75.2893136329258; phone +91 95418 98817;
email stillseason@defoy.in; check-in 2:00 PM / check-out 12:00 noon.
Room, dining, amenity and policy details were gathered from the official site
(stillseason.defoy.in) and the client brief.

## Important: still unconfirmed

Meal timings, pool details/photography, spa/fitness availability, and exact
facilities for the Family and Presidential rooms remain marked `TODO` in the UI.
See `HANDOVER.md`.

## Sanity

Wire up via `.env.local` (see `.env.example`), then run `npm run seed` to upload
the three starter journal posts. Without credentials the site uses the static
posts in `lib/content.ts`.
