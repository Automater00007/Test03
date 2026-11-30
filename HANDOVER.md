# Still Season — handover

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
- Srinagar Airport ~95 km, 2.5–3 hours by road; Pahalgam altitude ~2,130 m

## Homepage pool section

The homepage pool section is now a real-time Three.js / GLSL water scene
(`components/water/*`) with richer lighting, scroll-controlled camera phases and
mouse ripples. The swimming pool page's "into the water" scene also uses a live
water layer (`PoolWaterCanvas`). Both lazy-load on approach, pause offscreen,
fall back to the pool photograph on mobile / reduced-motion / no WebGL, and keep
a fixed pixel ratio so the canvas never reallocates mid-scroll. The one file to
replace with the hotel's real photography is `public/Still-Season/pool.webp`.

## Homepage pool scene

The `/swimming-pool` page uses the same upgraded water shader and physical
basin in its "into the water" scene, with click/hover ripples and a slow
architectural camera drift. On narrow screens it uses the lighter still-photo
fallback.

The homepage pool is a real-time Three.js scene with a contained rectangular
basin (tiled floor, interior walls, sandstone coping and deck), low-amplitude
Gerstner-style waves, natural fresnel reflections, restrained highlights,
irregular caustics and depth-based colour. Hover/click ripples, underwater
transition and the scroll-controlled camera remain. It lazy-loads, pauses
offscreen, caps resolution once at startup and falls back to the still photo on
mobile / reduced-motion / no WebGL.

## Images pending

Room and dining photographs have been reassigned from the supplied set, but
more room images are expected. Replace the files in `public/Still-Season/`
and re-run `bash scripts/prepare-images.sh` if the source JPGs change.

## Still to confirm before launch (marked `TODO` in the site)

- [ ] Exact bed type, occupancy, size and inclusions for the **Family Room** and **Presidential Room** (jacuzzi confirmed from the brief)
- [ ] Meal timings and reservation details for Aura Restaurant
- [ ] Pool hours, access rules, seasonal availability and poolside service
- [ ] **Pool photography** — none was supplied. A clearly-marked stock placeholder (`public/Still-Season/pool.webp`, source `Still-Season/pool-placeholder.jpg`) is used so the GSAP "Infinite Pool Expansion" can be evaluated. Replace that one file with the hotel's real pool photo; no code changes needed.
- [ ] Spa / fitness: whether these are offered and their details (from the brief; not on the official site)
- [ ] Which meals are included in each room rate
- [ ] Google Places API key and Place ID for live reviews (optional)
- [ ] Google Apps Script URL and secret for emailing booking enquiries (optional)

## Images

The 40 delivered JPGs are in `Still-Season/`. `scripts/prepare-images.sh`
converts them to WebP and maps them to the slots referenced in `lib/photos.ts`.
If you replace a photo, re-run the script or overwrite the matching file in
`public/Still-Season/`.

## Routes

`/`, `/hotel`, `/stay`, `/stay/[slug]`, `/swimming-pool`, `/dining`, `/gallery`,
`/location`, `/reviews`, `/review`, `/faq`, `/policies`, `/contact`,
`/thank-you`, `/post`, `/post/[slug]`, `/studio`.
