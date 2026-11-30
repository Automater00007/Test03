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

## Round 8 — content and image corrections
- [x] 15.1 Room images: review the supplied photo set and correct room/gallery assignments; leave a clear note for the additional images to come.
- [x] 15.2 Dining images: use the actual dining photographs from the supplied set.
- [x] 15.3 Location settings: correct drive time and make location copy consistent.
- [x] 15.4 Replace every "2.5 to 3 hours" with "1.5 to 2 hours".
- [x] 15.5 Simplify swimming pool page copy.
- [x] 15.6 Simplify verbose copy across the website.
- [x] 15.7 Swimming pool hero: simple full-bleed image + heading + short line only.
- [x] 15.8 Delete the pool page "Good to know" details section.
- [x] 15.9 Replace the "Poolside · Still Season" atmosphere section with a simple 3–4 image gallery; delete the bottom "Poolside" editorial section.
- [x] 15.10 Delete the blog "The journal / Notes from the property" section and the location "The road in / Where the valley opens up" section.
- [x] 15.11 Verify build and browser checks; update tracking.
