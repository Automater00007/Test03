import Image from "next/image";
import Link from "next/link";
import { photo, photoQuality } from "@/lib/photos";

/**
 * Quiet, typography-led pool section.
 *
 * A short film is going to be supplied by the hotel. Drop the finished file at
 * `/public/Still-Season/pool-film.mp4` and set POOL_FILM_SRC below; until then
 * the section shows the poster still with no broken video request.
 */
const POOL_FILM_SRC = "";

export default function PoolStory() {
  return (
    <section
      data-living-water
      className="relative isolate overflow-hidden bg-[#203631] text-ivory"
      aria-labelledby="pool-story-heading"
    >
      {/* Soft light so the dark ground never reads as flat. */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(210,190,150,0.12),transparent_55%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-[20%] top-[-30%] h-[80vh] w-[80vh] rounded-full bg-sand/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="shell relative z-10 grid min-h-svh items-center gap-14 py-24 md:grid-cols-12 md:gap-16 md:py-32">
        <div className="md:col-span-6">
          <div className="flex items-center gap-4">
            <span className="block h-px w-10 bg-sand" />
            <span className="eyebrow text-sand">06 · The pool</span>
          </div>

          <h3
            id="pool-story-heading"
            className="mt-9 text-[clamp(2.8rem,5.6vw,5.4rem)] font-bold leading-[0.96] tracking-[-0.05em]"
          >
            The pool,
            <span className="mt-2 block font-light text-sand">in its own time.</span>
          </h3>

          <div className="mt-10 h-px w-24 bg-ivory/30" />

          <p className="body-copy mt-10 max-w-[42ch] text-ivory/75">
            An open-air pool set among the pines, made for a few quiet lengths
            and an unhurried afternoon in the sun.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-ivory/20 pt-8">
            <span className="eyebrow text-ivory/60">Open-air pool</span>
            <span className="eyebrow text-ivory/60">In-house guests</span>
          </div>

          <Link
            href="/swimming-pool"
            className="btn btn-ivory mt-12"
          >
            Explore the pool
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="arrow-static">
              <path d="M2 12L12 2M12 2H4M12 2V10" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </Link>
        </div>

        <div className="md:col-span-6">
          <div className="relative overflow-hidden rounded-[28px] bg-[#152724] shadow-[0_50px_120px_-60px_rgba(0,0,0,0.9)]">
            <div className="relative aspect-[4/5] md:aspect-[5/6]">
              {POOL_FILM_SRC ? (
                <video
                  className="absolute inset-0 h-full w-full object-cover"
                  src={POOL_FILM_SRC}
                  poster={photo("pool-hero").src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="A short film of the pool at Still Season"
                />
              ) : (
                <Image
                  src={photo("pool-hero")}
                  alt="The swimming pool at Still Season by Defoy"
                  title="The swimming pool at Still Season by Defoy"
                  width={photo("pool-hero").width}
                  height={photo("pool-hero").height}
                  sizes="(min-width: 768px) 45vw, 100vw"
                  quality={photoQuality(photo("pool-hero"))}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10201d]/70 via-transparent to-[#10201d]/20" />
            </div>

            <div className="pointer-events-none absolute inset-x-7 bottom-7 flex items-end justify-between gap-4">
              <p className="font-display text-[1.2rem] leading-tight text-ivory">
                The pool at
                <span className="block font-light text-sand">Still Season.</span>
              </p>
              <span className="tabular shrink-0 border border-ivory/40 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-ivory/80">
                Laddi · Pahalgam
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
