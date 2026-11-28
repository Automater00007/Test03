import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import SectionCurve from "@/components/ui/SectionCurve";
import EditorialNote from "@/components/EditorialNote";
import PoolJourney from "@/components/pool/PoolJourney";
import { JsonLd, breadcrumb } from "@/lib/schema";
import { photo } from "@/lib/photos";
import { socialMeta } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Swimming Pool",
  description:
    "The swimming pool at Still Season — a place for a slow swim and an unhurried afternoon in Laddi, Pahalgam.",
  alternates: { canonical: "/swimming-pool" },
  ...socialMeta({
    title: "Swimming Pool — Still Season",
    description:
      "A pool for a slow swim and an unhurried afternoon at Still Season.",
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
        {/* Scene 1 — the arrival. The existing hero is unchanged. */}
        <div data-scene="arrival" className="relative isolate overflow-hidden">
          <PageHeader
            image={photo("pool-hero")}
            imageAlt="The swimming pool at Still Season by Defoy, Laddi, Pahalgam"
            fullViewport
            eyebrow="Swimming pool · The property"
            title={
              <>
                A slower kind of <em>afternoon.</em>
              </>
            }
            intro="A pool for a few lengths, a long pause, and the rest of the day to itself."
          />
        </div>

        {/* Scene 2 — into the water: waterline mask + masked editorial type. */}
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
                      quality={82}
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
                    <Image src={photo("pool-hero")} alt="" fill sizes="60vw" quality={60} className="object-cover object-bottom" />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/45 via-transparent to-transparent" />
                </div>
              </div>

              <div className="md:col-span-4 md:col-start-9">
                <div className="flex items-center gap-3" data-reveal="fade">
                  <span className="block h-px w-10 bg-crimson" />
                  <span className="eyebrow text-crimson">Into the water</span>
                </div>
                <h2
                  id="water-heading"
                  className="mt-6 text-[clamp(2.4rem,4.4vw,4.2rem)] font-bold leading-[0.95] tracking-[-0.05em]"
                >
                  <span className="block overflow-hidden pb-1">
                    <span data-water-line className="block">
                      A different
                    </span>
                  </span>
                  <span className="block overflow-hidden pb-1">
                    <span data-water-line className="block text-clay">
                      pace.
                    </span>
                  </span>
                </h2>
                <p className="body-copy mt-7 max-w-[36ch]" data-reveal="fade">
                  The waterline rises, the light settles, and the afternoon
                  stops asking for anything. Nothing here is scheduled.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Scene 3 — the details. Existing content and layout, with motion hooks. */}
        <section
          data-scene="details"
          className="relative isolate overflow-hidden bg-paper py-16 md:py-24 md:min-h-svh md:flex md:items-center"
          aria-labelledby="pool-details"
        >
          <span
            data-details-deco
            aria-hidden="true"
            className="pointer-events-none absolute -left-[4vw] top-1/2 -translate-y-1/2 font-display text-[clamp(10rem,26vw,26rem)] font-bold leading-none tracking-[-0.08em] text-transparent opacity-0"
            style={{ WebkitTextStroke: "1px rgba(67,41,17,0.10)" }}
          >
            POOL
          </span>
          <SectionCurve tone="paper-2" variant={0} />
          <div className="shell relative z-10">
            <div className="grid gap-10 md:grid-cols-12 md:gap-12">
              <div data-details-copy className="md:col-span-5">
                <div className="flex items-center gap-3" data-reveal="fade">
                  <span className="block h-px w-10 bg-crimson" />
                  <span className="eyebrow text-crimson">Good to know</span>
                </div>
                <h2
                  id="pool-details"
                  className="mt-5 text-[clamp(1.9rem,3.2vw,3.2rem)] font-bold leading-[1] tracking-[-0.04em]"
                  data-reveal="zoom"
                >
                  The details, <em className="text-clay">simply.</em>
                </h2>
                <dl className="mt-8 divide-y divide-line border-y border-line">
                  {[
                    { k: "Access", v: "In-house guests" },
                    { k: "Setting", v: "Open-air, with mountain views" },
                    { k: "Poolside service", v: "Ask the team on arrival" },
                  ].map((row, i) => (
                    <div
                      key={row.k}
                      className="grid grid-cols-[7rem_1fr] items-baseline gap-4 py-4"
                      data-reveal="fade"
                      style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
                    >
                      <dt className="eyebrow text-stone">{row.k}</dt>
                      <dd className="text-[0.95rem] font-medium">{row.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="md:col-span-6 md:col-start-7">
                <div
                  data-details-image
                  className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-paper-2"
                  data-reveal="mask"
                >
                  <Image
                    src={photo("pool-hero")}
                    alt="The swimming pool at Still Season by Defoy"
                    title="The swimming pool at Still Season by Defoy"
                    width={1600}
                    height={900}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <p className="mt-4 text-[0.78rem] leading-[1.7] text-ink/65">
                  Illustrative pool photograph.
                </p>
                <Link href="/contact" className="btn mt-8">
                  Ask about the pool
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Scene 4 — poolside atmosphere: layered photographs in perspective. */}
        <section
          data-scene="atmosphere"
          className="relative isolate flex min-h-svh items-center overflow-hidden bg-walnut py-20 text-ivory"
          aria-label="Poolside atmosphere"
        >
          <div
            className="absolute inset-0"
            style={{ perspective: 1400, transformStyle: "preserve-3d" }}
            aria-hidden="true"
          >
            {[
              { src: photo("pool-hero"), alt: "The pool in the afternoon light" },
              { src: photo("lounge"), alt: "A quiet lounge at Still Season" },
              { src: photo("balcony"), alt: "The view from a private balcony" },
            ].map((image, i) => (
              <div
                key={i}
                data-atmo-img
                className="absolute inset-0 will-change-transform"
                style={{ zIndex: i + 1 }}
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="100vw"
                  quality={75}
                  className="object-cover"
                />
              </div>
            ))}
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-deep/85 via-deep/30 to-deep/40" />
          </div>

          <div className="shell relative z-20">
            <div data-atmo-caption className="max-w-[22ch]">
              <p className="eyebrow text-sand">Poolside · Still Season</p>
              <h2 className="mt-6 text-[clamp(2.6rem,5.6vw,5.4rem)] font-bold leading-[0.9] tracking-[-0.055em]">
                The rest of the day, <em className="font-light text-sand">unplanned.</em>
              </h2>
              <p className="mt-7 max-w-[40ch] text-[1rem] leading-[1.75] text-ivory/80">
                Swim a few lengths. Dry off in the sun. Let the hours between
                breakfast and dinner take care of themselves.
              </p>
              <Link href="/contact" className="btn mt-9 border-ivory/30 bg-ivory text-deep hover:bg-sand">
                Ask about the pool
              </Link>
            </div>
          </div>
        </section>

        <EditorialNote
          eyebrow="Poolside"
          title="The afternoon, left open"
          paragraphs={[
            "Some days do not need a plan. Swim a few lengths, dry off in the sun, and let the rest of the afternoon happen on its own. The pool is there for the hours between breakfast and dinner — the ones an itinerary usually fills.",
            "Daily hours and poolside service are confirmed by the team at check-in, so the day can unfold exactly as you like.",
          ]}
        />
      </PoolJourney>
    </>
  );
}
