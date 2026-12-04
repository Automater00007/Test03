# Still Season — website build (cloned from Twin Towers by Defoy)

Status: complete. Open `HANDOVER.md` for the client-filled items still outstanding.

## 1. Scaffold
- [x] 1.1 Copy the Twin Towers Next.js + Sanity codebase into this folder (exclude `node_modules`, `.next`, `.git`, Twin-Tower-only media).
- [x] 1.2 Install dependencies and confirm the baseline builds.

## 2. Brand + config rebrand
- [x] 2.1 Global brand strings: package name, Studio title/name, site URL, metadata, manifest, theme colour.
- [x] 2.2 Navbar uses the Defoy logo; footer uses the "Still Season by Defoy" lockup and outlined wordmark.
- [x] 2.3 Contact details (phone / email / address / map coordinates) replaced with clearly-marked TODO placeholders.
- [x] 2.4 `.env.local` + `.env.example` set up with empty Sanity, Google Places and booking secrets; static fallbacks keep the site running.

## 3. Images
- [x] 3.1 Convert the 40 supplied JPGs to optimized WebP and map them to meaningful slots (`scripts/prepare-images.sh`).
- [x] 3.2 Update every image reference to use the new Still Season photos (hero, rooms, dining, balcony, exterior, gallery).
- [x] 3.3 Replace the Twin Towers hero film with a still-image hero using the supplied balcony photograph.

## 4. Content — rewrite for the Still Season brief
- [x] 4.1 Room inventory: 25 rooms across 6 categories (Superior, Premium with Balcony, Executive Suite, Executive Suite with Balcony, Family, Presidential with jacuzzi).
- [x] 4.2 Homepage sections: hero, introduction, building, hotel collage, rooms, amenities, dining, cover-flow gallery, balcony, location, reviews, journal, FAQ, closing CTA, footer.
- [x] 4.3 Supporting pages: rooms + 6 room details, swimming pool, dining, gallery, location, blog + article, contact, FAQ, policies, reviews.
- [x] 4.4 Removed all Twin Towers / attic / Pahalgam copy; unconfirmed facts marked TODO.
- [x] 4.5 Journal content and review copy rewritten for Still Season.

## 5. Sanity
- [x] 5.1 Studio at `/studio` with post/author/category/review/booking schemas; retitled for Still Season.
- [x] 5.2 Seed script rewritten with Still Season posts; works with empty credentials via fallbacks.
- [x] 5.3 Draft preview, revalidate webhook and booking/review API routes retained and documented in `HANDOVER.md`.

## 6. Verify
- [x] 6.1 `npx tsc --noEmit` and `npm run build` pass (37 pages).
- [x] 6.2 Browser check across all routes: 0 broken images, 0 console errors; desktop hero screenshot reviewed.
- [x] 6.3 Handover notes written in `HANDOVER.md` (Sanity project, contact details, image confirmations).

## Round 2 — supplied address + online research + homepage changes
- [x] 7.1 Fill in verified address (Laddi, Pahalgam, Anantnag, J&K 192401), coordinates, phone/email, check-in/out across the whole site.
- [x] 7.2 Pull room/dining/amenity/policy details from the official site + listings and update copy accordingly.
- [x] 7.3 Remove "The building" (BuildingExplorer) section from the homepage.
- [x] 7.4 Simplify the homepage rooms section to 3 photos per room (tabs now scroll horizontally on mobile).
- [x] 7.5 Add a swimming-pool section to the homepage with a scroll-driven marquee, animated waves and a floating "pool pass".
- [x] 7.6 Location section: show real destinations (Betaab Valley, Aru Valley, Lidder River, Pahalgam market, Chandanwari, Baisaran).
- [x] 7.7 Rebuild and re-verify all routes (tsc + build pass; 0 console errors, 0 broken images).

## Round 3 — Infinite Pool Expansion (GSAP)
- [x] 8.1 Added a temporary pool photograph (`public/Still-Season/pool.webp`) — image generation failed and no pool photo was supplied; swappable in one file.
- [x] 8.2 Rebuilt the homepage pool section as a pinned GSAP ScrollTrigger sequence: contained photograph → full-viewport expansion → radius to zero → sandstone dissolve → cinematic push-in → caption reveal.
- [x] 8.3 Added a masked, mirrored water reflection with a looping ripple, plus reduced-motion and mobile static fallbacks.
- [x] 8.4 Updated the `/swimming-pool` page to use the new pool image.
- [x] 8.5 Verified pin range, expansion and zero console errors in the browser; tsc + build pass.

## Round 4 — Cinematic Scroll Journey (Swimming Pool page)
- [x] 9.1 Added `components/pool/PoolJourney.tsx`: a client GSAP wrapper with four pinned, scrubbed scenes driven by `data-*` hooks.
- [x] 9.2 Scene 1 — existing hero pinned; photograph pushes in with perspective, heading lifts and fades.
- [x] 9.3 Scene 2 — bottom-to-top waterline mask reveal, 3D straightening, mirrored water reflection with ripple, masked editorial typography.
- [x] 9.4 Scene 3 — existing details content: copy from the left, photography from the right, oversized outlined "POOL" drifting behind.
- [x] 9.5 Scene 4 — layered poolside photographs in perspective with overlapping reveals and closing caption.
- [x] 9.6 Preserved all brand colours, typography, navigation, footer, buttons and existing sections; desktop-only pinning, reduced-motion + mobile static fallback, full ScrollTrigger cleanup.
- [x] 9.7 Verified 4 pin spacers, no horizontal overflow, all scene transitions firing, 0 console errors; tsc + build pass.

## Round 5 — Living Water (real-time WebGL / GLSL)
- [x] 10.1 Installed Three.js + `@types/three`; kept GSAP ScrollTrigger as the camera choreography system.
- [x] 10.2 Built isolated modules: `shaders.ts`, `WaterRippleInteraction.ts`, `UnderwaterEnvironment.ts`, `ScrollCameraController.ts`, `LivingWaterCanvas.tsx`, `LivingWater.tsx`.
- [x] 10.3 Real-time water surface: three overlapping wave frequencies, analytic normals, fresnel reflections, highlights, refracted floor caustics, transparent depth.
- [x] 10.4 Mouse ripples via raycasting onto the water plane; up to eight overlapping, decaying radial waves that distort reflections.
- [x] 10.5 Scroll-controlled camera: approach → descent → underwater dive (particles, caustics, shafts) → emergence into the pool photograph and final caption.
- [x] 10.6 Performance/fallbacks: lazy mount on approach, IntersectionObserver pause offscreen, DPR cap + adaptive resolution, WebGL/reduced-motion/mobile still-photo fallback, full disposal and ScrollTrigger cleanup.
- [x] 10.7 Replaced the homepage GSAP pool section with the WebGL experience; verified all four phases via WebGL pixel sampling, pointer interaction, no console errors, no horizontal overflow; tsc + build pass.

## Round 6 — lighting, smoothness and pool page water
- [x] 11.1 Reworked water lighting: procedural sandstone/sky/sun environment, warm sun + cool fill speculars, fresnel, refracted caustics, crest sparkle, underwater absorption.
- [x] 11.2 Smoothed the homepage camera: continuous eased keyframes, frame-rate-independent damping, fixed DPR (no mid-scroll buffer reallocation), refresh guarded while scrubbing.
- [x] 11.3 Added a compact live WebGL water layer to the swimming pool page's "into the water" scene (`PoolWaterCanvas` + `PoolWaterStage`) with mouse ripples, static-photo fallback and offscreen pause.
- [x] 11.4 Verified both pages: live teal water pixels at every phase, 4 pinned scenes on the pool page, no console errors, no horizontal overflow; tsc + build pass.

## Round 7 — photorealistic pool upgrade (existing homepage WebGL)
- [x] 14.1 Replace the infinite water plane with a physical rectangular basin: floor, interior walls, stone coping and deck strips.
- [x] 14.2 Rewrite the water shader: low-amplitude Gerstner-style waves, fine ripples, natural fresnel reflections, restrained specular, depth colour, edge foam — remove glowing dots.
- [x] 14.3 Improve the floor: smaller ceramic tiles with grout, per-tile variation, irregular animated caustics, depth fade.
- [x] 14.4 Upgrade lighting/environment: soft sky, sun, architectural reflection band, depth absorption, underwater shafts.
- [x] 14.5 Improve interaction: faster decaying cursor ripples and a stronger, wider click disturbance with adjustable propagation.
- [x] 14.6 Refine camera choreography for the physical pool and add gentle roll; keep underwater transition smooth.
- [x] 14.7 Keep performance safeguards: capped DPR, one-time quality choice, offscreen pause, reduced-motion/mobile/WebGL fallbacks.
- [x] 14.8 Verify: tsc + build, browser screenshots at several scroll phases, zero console errors.
- [x] 14.9 Applied the same physical basin, natural water shader, lighting, tiling, interaction and adaptive quality to the dedicated `/swimming-pool` live canvas.

## Round 8 — content, clarity and reliability
- [x] 15.1 Rework the homepage Stay/rooms section so it breathes: simpler room switcher, fewer stacked CTAs, generous spacing, no horizontal tab congestion.
- [x] 15.2 Replace the contact page room radio grid with a proper dropdown (`<select>`), keeping URL-fragment preselection and API payload.
- [x] 15.3 Remove Three.js/WebGL from the homepage pool section; replace it with a premium typographic section with a ready slot for the client's 8–9 second film.
- [x] 15.4 Remove the WebGL water layer from `/swimming-pool` (Scene 2 uses the still image), and remove the now-unused Three.js files and dependency.
- [x] 15.5 Reproduce and fix the error when navigating to individual pages from the homepage, especially `/swimming-pool`.
- [x] 15.6 Remove pool timings and remaining pool TODO copy.
- [x] 15.7 Verify the location sketch facts (airport distance/time, altitude, destinations) against online sources.
- [x] 15.8 Replace the `/swimming-pool` hero image with a strong, visible pool photograph (Unsplash source) and improve legibility.
- [x] 15.9 Replace dining `TODO: timings` with sourced or clearly-indicative meal hours on the dining page and homepage.
- [x] 15.10 Verify: tsc, build (37 pages), browser check of every affected route, zero console errors.
- [x] 15.11 Report any information that still needs confirmation from the hotel (see HANDOVER.md).
- [x] 15.12 Wire the supplied `public/hero.MP4` into the homepage hero as a muted, looping background with a still-image first frame and reduced-motion fallback.

## Round 9 — reverted worktree commit, then content cleanup
- [x] 16.0 Revert the commit made from the other folder; keep the local baseline (no Three.js, hero film, no Contact in nav).
- [x] 16.1 Correct room image mappings/galleries (more images to follow from client).
- [x] 16.2 Correct dining images, including `dining-window.webp`.
- [x] 16.3 Location setting/copy: change drive time from 2.5–3 hours to 1.5–2 hours everywhere.
- [x] 16.4 Swimming pool text corrections and simpler copy sitewide.
- [x] 16.5 Swimming pool hero: image + text only.
- [x] 16.6 Delete the pool "Good to know" section.
- [x] 16.7 Delete the "Poolside / Still Season" atmosphere section; keep a 3–4 image pool gallery only.
- [x] 16.8 Delete the "Poolside" section(s) on the pool page.
- [x] 16.9 Remove the unnecessary journal sections on `/post` and the "The road in / Where the valley opens up" note on `/location`.
- [x] 16.10 Verify: tsc, build (37 pages), browser check of affected routes, zero console errors.

## Round 10 — copy, imagery and room facts
- [x] 17.1 Replace the homepage pool section copy with professional, restrained language; keep the film slot.
- [x] 17.2 Fix the "Explore the pool" button's hover state (contrast).
- [x] 17.3 Balcony section: use a genuinely different image for Midday.
- [x] 17.4 "The house" collage: match labels to images and remove the mismatched subtitles.
- [x] 17.5 Room details: keep only officially confirmed facts (official rooms page); remove unverified specifics from the other categories and record what is client-brief only.
- [x] 17.6 Pool gallery: start the reveal later, when the gallery is actually entering the viewport.
- [x] 17.7 Verify: tsc, build, browser check, zero console errors.

## Round 11 — navigation parity, verified details and mobile motion
- [x] 18.1 Match the "Reserve directly" button placement/style to Twin Tower and Jade River; replace it with a Contact link in the mobile hamburger menu.
- [x] 18.2 Fix the placement of the boutique-hotel line on the hotel page.
- [x] 18.3 Find and remove the duplicate "Dining" label.
- [x] 18.4 Re-verify all room amenities against official sources; correct anything unconfirmed.
- [x] 18.5 Trim each individual room gallery to exactly three images.
- [x] 18.6 Add the pool page's "A different pace" and gallery reveal animations on mobile (hero is already fine).
- [x] 18.7 Rewrite dining page copy in a professional tone, less narrowly focused on "local".
- [x] 18.8 Fix gallery alignment where mixed image sizes cause uneven layout.
- [x] 18.9 Verify: tsc, build, browser check, zero console errors.

## Round 12 — desktop performance and accessibility
- [x] 19.1 Replace the 19 MB `public/hero.MP4` with 1080p/720p encodes (895 KB / 688 KB), chosen by viewport.
- [x] 19.2 Load the hero film after `load` + idle, skip save-data/2G and reduced motion, and drop the duplicate poster.
- [x] 19.3 Inline the global stylesheet to remove the render-blocking CSS request.
- [x] 19.4 Drop Next's unused ES2019 polyfill module from the browser bundle.
- [x] 19.5 Load GSAP on demand on `/swimming-pool` so the homepage prefetch no longer downloads it.
- [x] 19.6 Replace non-composited nav colour transitions and the intro's stroke-dash draw with transform/opacity.
- [x] 19.7 Raise the `+91` prefix (popup + inline form), placeholders and field borders to pass WCAG AA.
- [x] 19.8 Verify: tsc, build (37 pages), Lighthouse desktop (98 perf / 100 a11y), browser checks, zero console errors.

## Round 13 — mobile performance
- [x] 20.1 Skip the signature intro on phones so the walnut stage no longer blocks first paint.
- [x] 20.2 Keep the hero as a still photograph on phones (film only from 768px), cutting the mobile payload to ~547 KB.
- [x] 20.3 Paint the hero headline and supporting copy from CSS on first paint when the intro is skipped, so they no longer wait for hydration.
- [x] 20.4 Verify: tsc, build (37 pages), Lighthouse desktop (92 perf / 100 a11y) and mobile, no video request at 390px, zero console errors.

## Round 14 — supplied room photography and hotel pool images
- [x] 21.1 Re-encode the supplied room JPGs by category into web-ready WebP assets (`premium-*`, `executive-*`, `executive-balcony-*`, `family-*`, `presidential-*`) and register them in `lib/photos.ts`.
- [x] 21.2 Wire the individual galleries: Premium (3), Executive (8), Executive with Balcony (4), Family (6), Presidential (4), and use the lead shot as each room hero.
- [x] 21.3 Keep clearly-marked placeholder photography for the **Superior Room** — its supplied folder is empty.
- [x] 21.4 Update the homepage `suiteImages` switcher to the new room sets (three per category).
- [x] 21.5 Replace the stock pool photography with the hotel's own pool frames on the homepage and `/swimming-pool`.
- [x] 21.6 Remove the faint Gemini sparkle from every pool frame by cropping the watermark edge, and expand the pool gallery to four hotel shots.
- [x] 21.7 Keep every shipped and raw source image under the 100 KB audit budget; ignore the raw client folder in git.
- [x] 21.8 Verify: `tsc`, production build, browser check on all six room routes and the pool page (zero broken images), 112 optimizer responses all under 100 KB.

## Round 15 — pool framing correction
- [x] 22.1 Keep the landscape pool frame on `/swimming-pool` for desktop, but stop cropping the pool out of the hero (restored the full frame height, removed only the watermark edge).
- [x] 22.2 Art-direct the pool hero: phones receive a portrait crop of the same frame (`pool-hero-mobile.webp`) so the water fills the lower half instead of mostly sky. A single `<picture>` loads only the chosen file.
- [x] 22.3 Move the homepage pool section to portrait `pool-3` and keep the four-shot gallery portrait, so no landscape frame is squeezed into a portrait slot.
- [x] 22.4 Verify: `tsc`, production build, desktop + mobile hero, water scene, gallery and homepage pool section, 0 broken images, 0 missing dimensions, 114 optimizer responses under 100 KB (mobile hero 50–58 KB).
