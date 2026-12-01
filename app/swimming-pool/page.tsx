import type { Metadata } from "next";
import Image from "next/image";
import PoolJourney from "@/components/pool/PoolJourney";
import { JsonLd, breadcrumb } from "@/lib/schema";
import { photo } from "@/lib/photos";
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

export default function SwimmingPoolPage() {
  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Swimming pool", path: "/swimming-pool" },
        ])}
      />

      <PoolJourney>
        {/* Scene 1 — the hero: one image and a few words. */}
        <div data-scene="arrival" className="relative isolate min-h-svh overflow-hidden bg-deep">
          <Image
            src={photo("pool-hero")}
            alt="The swimming pool at Still Season by Defoy"
            title="The swimming pool at Still Season by Defoy"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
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
                      fill
                      sizes="(min-width: 768px) 60vw, 100vw"
                      quality={60}
                      className="object-cover"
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
                      fill
                      sizes="60vw"
                      quality={60}
                      className="object-cover object-bottom"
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
                { src: photo("pool-hero"), alt: "The pool in the afternoon light" },
                { src: photo("pool"), alt: "The pool in the evening" },
                { src: photo("balcony"), alt: "A balcony with mountain views" },
                { src: photo("lawn"), alt: "The lawns at Still Season" },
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
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    quality={60}
                    className="object-cover"
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>
      </PoolJourney>
    </>
  );
}
