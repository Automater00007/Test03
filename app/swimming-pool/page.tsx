import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import PoolJourney from "@/components/pool/PoolJourney";
import { JsonLd, breadcrumb } from "@/lib/schema";
import { photo, photoQuality } from "@/lib/photos";
import { site } from "@/lib/content";
import { socialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: "The Swimming Pool, Pahalgam",
  description:
    "The swimming pool at Still Season by Defoy, Laddi, Pahalgam. A quiet place to swim and rest.",
  alternates: { canonical: "/swimming-pool" },
  ...socialMeta({
    title: "Swimming Pool — Still Season",
    description: "A quiet place to swim and rest at Still Season by Defoy.",
    path: "/swimming-pool",
  }),
};

// Art direction for the hero: the landscape frame is the true hero photograph,
// but cropped into a portrait container it is mostly sky. Phones get a portrait
// frame of the same pool with the water in view; both come from one <picture>,
// so only the chosen file is downloaded.
const heroAlt = "The swimming pool at Still Season by Defoy";
const heroSizes = "100vw";
const heroDesktop = getImageProps({
  src: photo("pool-hero"),
  alt: heroAlt,
  sizes: heroSizes,
  quality: photoQuality(photo("pool-hero")),
  priority: true,
}).props;
const heroMobile = getImageProps({
  src: photo("pool-hero-mobile"),
  alt: heroAlt,
  sizes: heroSizes,
  quality: photoQuality(photo("pool-hero-mobile")),
  priority: true,
}).props;

export default function SwimmingPoolPage() {
  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Swimming pool", path: "/swimming-pool" },
        ])}
      />
      {/* Preload the art-directed hero the same way <Image priority> would. */}
      <link
        rel="preload"
        as="image"
        media="(max-width: 767px)"
        imageSrcSet={heroMobile.srcSet}
        imageSizes={heroSizes}
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        media="(min-width: 768px)"
        imageSrcSet={heroDesktop.srcSet}
        imageSizes={heroSizes}
        fetchPriority="high"
      />

      <PoolJourney>
        {/* Scene 1 — the hero: one image and a few words. */}
        <div data-scene="arrival" className="relative isolate min-h-svh overflow-hidden bg-deep">
          <picture>
            <source media="(max-width: 767px)" srcSet={heroMobile.srcSet} sizes={heroSizes} />
            <source media="(min-width: 768px)" srcSet={heroDesktop.srcSet} sizes={heroSizes} />
            <img
              {...heroDesktop}
              alt={heroAlt}
              title={heroAlt}
              sizes={heroSizes}
              className="absolute inset-0 h-full w-full object-cover object-center md:object-left-bottom"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-deep/55 via-deep/20 to-deep/75" aria-hidden="true" />
          <div className="shell relative z-10 flex min-h-svh flex-col justify-end pb-20 text-ivory md:pb-28">
            <p className="eyebrow text-sand">Swimming pool · The property</p>
            <h1 className="mt-6 max-w-[14ch] text-[clamp(2.8rem,7vw,6.4rem)] font-bold leading-[0.9] tracking-[-0.055em]">
              A slower kind of <em className="font-light text-sand">afternoon.</em>
            </h1>
            <p className="mt-6 max-w-[36ch] text-[1rem] leading-[1.7] text-ivory/80">
              Swim a few lengths. Then take the rest of the day slowly. An open-air pool among the pines, open to the sky and the mountain light.
            </p>
          </div>
        </div>

        {/* Scene 2 — into the water: image and a short line. */}
        <section
          data-scene="water"
          className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden bg-[#e9e1d5] py-20 md:py-24"
          aria-labelledby="water-heading"
        >
          <div className="surface-warm pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="shell relative z-10">
            <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
              <div className="md:col-span-7">
                <div
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-[28px] bg-deep shadow-[0_40px_90px_-45px_rgba(42,26,14,0.6)]"
                  style={{ perspective: 1200 }}
                >
                  <div data-water-image className="absolute inset-0 will-change-transform">
                    <Image
                      src={photo("pool-hero")}
                      alt="The swimming pool at Still Season by Defoy"
                      title="The swimming pool at Still Season by Defoy"
                      width={photo("pool-hero").width}
                      height={photo("pool-hero").height}
                      sizes="(min-width: 768px) 60vw, 100vw"
                      quality={photoQuality(photo("pool-hero"))}
                      className="absolute inset-0 h-full w-full object-cover object-bottom"
                    />
                  </div>
                  <div
                    data-water-reflection
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] will-change-transform"
                    style={{
                      transform: "scaleY(-1)",
                      transformOrigin: "bottom",
                      maskImage: "linear-gradient(to top, rgba(0,0,0,0.9), transparent 88%)",
                      WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0.9), transparent 88%)",
                      opacity: 0,
                    }}
                  >
                    <Image
                      src={photo("pool")}
                      alt="The swimming pool in the evening light"
                      title="The swimming pool in the evening light"
                      width={photo("pool").width}
                      height={photo("pool").height}
                      sizes="60vw"
                      quality={photoQuality(photo("pool"))}
                      className="absolute inset-0 h-full w-full object-cover object-bottom"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/45 via-transparent to-transparent" />
                </div>
              </div>

              <div className="md:col-span-4 md:col-start-9">
                <h2
                  id="water-heading"
                  className="text-[clamp(2.4rem,4.4vw,4.2rem)] font-bold leading-[0.95] tracking-[-0.05em]"
                >
                  <span className="block overflow-hidden pb-1">
                    <span data-water-line className="block">A different</span>
                  </span>
                  <span className="block overflow-hidden pb-1">
                    <span data-water-line className="block text-clay">pace.</span>
                  </span>
                </h2>
                <p className="body-copy mt-7 max-w-[32ch]">
                  The waterline rises. The afternoon slows down.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Scene 3 — a simple pool gallery. Nothing else. */}
        <section
          data-scene="atmosphere"
          className="relative isolate bg-paper py-16 md:py-24"
          aria-label="Pool gallery"
        >
          <div className="shell">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                { src: photo("pool-3"), alt: "The pool and waterfall in the evening light" },
                { src: photo("pool"), alt: "Loungers beside the pool" },
                { src: photo("pool-2"), alt: "Striped towels on the pool loungers" },
                { src: photo("pool-4"), alt: "The pool under the sunset sky" },
              ].map((image, i) => (
                <figure
                  key={i}
                  data-atmo-img
                  className="relative aspect-[4/5] overflow-hidden rounded-xl bg-paper-2 md:aspect-[3/4]"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    title={image.alt}
                    width={image.src.width}
                    height={image.src.height}
                    sizes="(min-width: 768px) 25vw, 50vw"
                    quality={photoQuality(image.src)}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>
      </PoolJourney>

      <section className="border-t border-line bg-paper py-14 md:py-20" aria-labelledby="pool-notes-heading">
        <div className="shell grid gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-3">
            <p className="eyebrow text-ink/65">Good to know</p>
          </div>
          <div className="md:col-span-8 md:col-start-5">
            <h3
              id="pool-notes-heading"
              className="max-w-[26ch] font-display text-[clamp(1.7rem,3vw,2.6rem)] leading-[1.05] tracking-[-0.03em]"
            >
              A pool in the pines
            </h3>
            <p className="mt-5 max-w-[70ch] text-[1rem] leading-[1.8] text-ink/75">
              The pool at Still Season is open-air and set among the pines within
              the property grounds. It is a place for a few unhurried lengths
              rather than laps against a clock — the water catches the mountain
              light through the morning and turns a deeper green as the afternoon
              moves on.
            </p>
            <p className="mt-5 max-w-[70ch] text-[1rem] leading-[1.8] text-ink/75">
              Guests come down from their rooms in the middle of the day, swim,
              and stay for the quiet. There is space to sit and dry off in the
              sun, and the lawn and balcony are a short walk away if you would
              rather read than swim. The pool is reserved for in-house guests.
            </p>
            <p className="mt-5 max-w-[70ch] text-[1rem] leading-[1.8] text-ink/75">
              It sits alongside the rest of the house: Aura Restaurant &amp; Cafe
              for lunch, the library bar in the evening, and the gardens in
              between. In the cooler months the water is bracing and the air is
              sharp; in summer it is the coolest part of the day.
            </p>
            <p className="mt-5 max-w-[70ch] text-[1rem] leading-[1.8] text-ink/75">
              If you are planning a stay, the team can tell you what the pool is
              like in the season you are travelling. Write to{" "}
              <a href={`mailto:${site.email}`} className="link-line text-ink">
                {site.email}
              </a>{" "}
              or call{" "}
              <a href={site.phoneHref} className="link-line text-ink">
                {site.phone}
              </a>
              .
            </p>
            <p className="mt-5 max-w-[70ch] text-[1rem] leading-[1.8] text-ink/75">
              Like the rest of the house, the pool follows the seasons. Spring
              and autumn bring clear, cold mornings and warm afternoons; summer
              is green and generous; winter is quiet, and the mountains carry
              snow. Whichever season you visit, the water and the view are the
              point.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
