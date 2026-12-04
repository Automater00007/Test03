# Still Season — handover

## Homepage hero film

The supplied clip is encoded in two web sizes under `public/Video/`:

- `hero-1080.mp4` — 1920×1080, served at 1280px and wider
- `hero-720.mp4` — 1280×720, served below 1280px

`components/home/HeroVideo.tsx` renders the balcony photograph first as the
LCP image. The film is mounted only after the page has loaded and the browser
is idle (so it never blocks the first render), is skipped for reduced-motion,
data-saver and 2G visitors, and starts playing as soon as the signature intro
exits (or immediately on reloads, when the intro is remembered). Replace the
two files with new cuts of the same name to update it — no code changes needed.

The signature intro runs on phones too, and is skipped on repeat visits. When
it is skipped, the inline script in `app/layout.tsx` leaves `data-intro` unset
(so the stage never shows) and CSS runs the hero headline and supporting copy
as a first-paint animation, so the largest text is painted with the photograph
instead of waiting for hydration.

## Run locally

```bash
npm install
npm run dev
# http://localhost:3000
```

Build and type check:

```bash
npx tsc --noEmit
npm run build
```

> **Do not run `npm run build` while `npm run dev` is running.** Both write to
> `.next`; running them together produces `Cannot find module './…js'` errors and
> broken CSS in the dev server. If that happens, stop the dev server, delete
> `.next`, and start `npm run dev` again.

## Connect Sanity

1. Create a project at [sanity.io/manage](https://sanity.io/manage).
2. Copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET` (usually `production`)
   - `SANITY_API_TOKEN` (Editor token — needed for drafts, reviews and enquiries)
   - `SANITY_PREVIEW_SECRET`, `SANITY_REVALIDATE_SECRET` (random strings)
   - `NEXT_PUBLIC_SITE_URL` (final domain)
3. Add CORS origins in Sanity → API → CORS for localhost and the deployed domain.
4. Run `npm run seed` to upload the author, categories and three starter posts.
5. Open `/studio` to edit journal posts, reviews and booking enquiries.
6. In Sanity → API → Webhooks, point a publish webhook at
   `https://<your-domain>/api/revalidate` with the `SANITY_REVALIDATE_SECRET`.

Without credentials the site runs from static fallback content — no build step depends on Sanity.

## Confirmed from the client / official website

- Address: **Laddi, Pahalgam, Anantnag, Jammu & Kashmir 192401, India**
- Coordinates: **33.942897371453576, 75.2893136329258**
- Check-in **2:00 PM**, check-out **12:00 noon**; late check-out on request (chargeable)
- Phone / WhatsApp **+91 95418 98817**; email **stillseason@defoy.in**
- Free high-speed Wi‑Fi, daily housekeeping, 24-hour front desk, self-parking, heating, airport transfers on request
- Dining: **Aura Restaurant & Cafe** plus a **Library Bar** (Scholar's Retreat literary lounge opening soon)
- Cancellation: free up to 48 hours before check-in; within 48 hours / no-show = full cost; refunds 7–10 business days
- Srinagar Airport ~95 km, 1.5–2 hours by road; Pahalgam altitude ~2,130 m

## Homepage pool section

The homepage pool section (`components/pool/PoolStory.tsx`) is now a quiet,
typography-led editorial section with a framed still image. Three.js/WebGL has
been removed from the site, along with the `three` dependency and the old
`components/water/*` modules. To add the hotel's 8–9 second film, save it as
`public/Still-Season/pool-film.mp4` and set `POOL_FILM_SRC` in `PoolStory.tsx`;
the section will then loop it muted behind the same editorial layout.

The `/swimming-pool` page keeps its four-scene GSAP journey but uses still
photography for the "into the water" scene. Its hero and gallery now use the
hotel's own pool photographs (`pool-hero.webp`, `pool.webp`, `pool-2.webp`,
`pool-3.webp`, `pool-4.webp`), with the Gemini sparkle cropped out of every
supplied frame. The hero is art-directed: the full landscape frame on tablets
and desktop, and a portrait crop (`pool-hero-mobile.webp`) on phones so the
water stays in view instead of mostly sky.

## Still to confirm before launch

- [ ] **Superior Room photographs** — the hotel supplied photography for Premium, Executive, Executive with Balcony, Family and Presidential, all now wired into `lib/content.ts` and `components/home/Suites.tsx`. The **Superior Room** folder is still empty, so it keeps clearly-marked placeholder shots until the client sends the set.
- [ ] Exact bed type, occupancy and size for the **Family Room** and **Presidential Room**. These two categories are **not published on the official rooms page**, so all unverified specifics — including the brief's jacuzzi claim — have been removed from public copy. They now say details are confirmed with the booking.
- [ ] The official rooms page only publishes the Superior, Premium with Balcony and Executive – Valley View. Room copy now uses those published facts only; the two Executive categories, Family and Presidential entries do not claim unverified sizes, beds or features.
- [ ] Exact Aura Restaurant hours and reservation rules. The site now shows **indicative** hours (breakfast 7:30–10:30, lunch 12:00–15:00, dinner 19:00–22:30) with a visible note that the kitchen confirms them on arrival.
- [ ] Pool hours and poolside service. Timing has been removed from the site; access is described as in-house guests and service as "ask the team on arrival".
- [x] **Property pool photography** — the hotel's own pool frames are now in use. The faint Gemini sparkle in each supplied image was cropped out (bottom edge for portraits, right edge for the landscape shot) rather than painted over, then re-encoded under 100 KB. Source originals are kept out of git via `room-photos-source/` in `.gitignore`.
- [ ] The hotel's **8–9 second pool film** — drop it in as described above.
- [ ] Spa / fitness: whether these are offered and their details (from the brief; not on the official site)
- [ ] Which meals are included in each room rate
- [ ] Policy conflict: the official site says **full payment at check-in and free cancellation up to 48 hours before arrival**, while this site's booking copy currently says **50% advance and free cancellation 15+ days out**. Confirm which is current before launch.
- [ ] Google Places API key and Place ID for live reviews (optional)
- [ ] Google Apps Script URL and secret for emailing booking enquiries (optional)

## Images

The 40 delivered JPGs are in `Still-Season/`. `scripts/prepare-images.sh`
converts them to WebP and maps them to the slots referenced in `lib/photos.ts`.
If you replace a photo, re-run the script or overwrite the matching file in
`public/Still-Season/`.

### Image weight budget

The SEO crawl flags every image over 100 KB. Two rules keep that at zero:

- `next.config.ts` caps `images.deviceSizes` at **1200px** (the sources are
  around 1200–1670px wide, so the optimizer never upscales past its cap) and
  includes qualities 38/40/45.
- `photoQuality()` in `lib/photos.ts` sets the optimizer quality per photo:
  **45** for most, **40** for the façade and pool hero, **38** for the exterior.
  The hero still is 50 and the gallery lightbox 60.
- Source files in `public/Still-Season/` are kept under ~95 KB each, because
  priority images and the Open Graph card are fetched directly (not through the
  optimizer). `poster-1.webp` is the default social image.

Modern browsers receive AVIF at the full 1200px width; the 100 KB ceiling only
constrains the JPEG/WebP fallback that the crawler requests.

Room photography follows the same rule. Each category's supplied JPGs were
re-encoded to `premium-*.webp`, `executive-*.webp`,
`executive-balcony-*.webp`, `family-*.webp` and `presidential-*.webp` at 1200px
wide (760px for the portrait pool frames), quality-tuned to stay under 95 KB.
The raw client folder is ignored by git; only the web-ready files ship.

## Routes

`/`, `/hotel`, `/stay`, `/stay/[slug]`, `/swimming-pool`, `/dining`, `/gallery`,
`/location`, `/reviews`, `/review`, `/faq`, `/policies`, `/contact`,
`/thank-you`, `/post`, `/post/[slug]`, `/studio`.
