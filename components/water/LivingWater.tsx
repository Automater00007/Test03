"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { photo } from "@/lib/photos";

const LivingWaterCanvas = dynamic(() => import("./LivingWaterCanvas"), { ssr: false });

type Mode = "pending" | "webgl" | "static";

/**
 * Homepage Swimming Pool section.
 *
 * The WebGL scene is lazy-loaded only when the section is approached, and is
 * replaced by the pool photograph on mobile, reduced-motion, or without WebGL.
 */
export default function LivingWater() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<Mode>("pending");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 1023px)").matches;
    let webgl = false;
    try {
      const probe = document.createElement("canvas");
      webgl = !!(probe.getContext("webgl2") || probe.getContext("webgl"));
    } catch {
      webgl = false;
    }

    if (reduce || mobile || !webgl) {
      setMode("static");
      return;
    }

    setMode("webgl");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: "500px" },
    );
    observer.observe(section);

    const onFailure = () => setMode("static");
    section.addEventListener("ss:water-failed", onFailure);

    return () => {
      observer.disconnect();
      section.removeEventListener("ss:water-failed", onFailure);
    };
  }, []);

  const fallback = mode === "static";

  return (
    <section
      ref={sectionRef}
      data-living-water
      className="relative isolate min-h-svh overflow-hidden bg-[#e9e1d5] text-ink"
      aria-labelledby="living-water-heading"
    >
      {/* Lightweight still background: also the no-WebGL / reduced-motion path. */}
      {fallback ? (
        <div className="absolute inset-0 z-0">
          <Image
            src={photo("pool")}
            alt="The swimming pool at Still Season by Defoy"
            title="The swimming pool at Still Season by Defoy"
            fill
            sizes="100vw"
            quality={75}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-deep/55 via-deep/20 to-deep/75" />
        </div>
      ) : null}

      {mode === "webgl" && mounted ? <LivingWaterCanvas /> : null}

      {/* Legibility scrim over the live scene: a soft shade behind the
          left-hand heading, fading out well before the pool's centre. */}
      {!fallback ? (
        <div
          className="pointer-events-none absolute inset-0 z-[12]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(14, 36, 36, 0.66) 0%, rgba(14, 36, 36, 0.30) 38%, transparent 66%), linear-gradient(0deg, rgba(14, 36, 36, 0.42) 0%, transparent 46%)",
          }}
          aria-hidden="true"
        />
      ) : null}

      {/* Stage D — the photograph dissolves in over the live scene behind the
          final caption. */}
      {mode === "webgl" ? (
        <div
          data-water-final
          className="pointer-events-none absolute inset-0 z-[15] opacity-0"
        >
          <Image
            src={photo("pool")}
            alt=""
            fill
            sizes="100vw"
            quality={82}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep/80 via-deep/25 to-deep/35" />
        </div>
      ) : null}

      <div className="shell relative z-20 flex min-h-svh flex-col justify-between py-24 md:py-28">
        <div data-water-heading className="max-w-[34ch]">
          <div className="flex items-center gap-3">
            <span className="block h-[2px] w-8 bg-sand" />
            <span className="eyebrow text-sand">06 — The pool</span>
          </div>
          <h2
            id="living-water-heading"
            className="mt-6 text-[clamp(2.9rem,6.2vw,5.6rem)] font-bold leading-[0.9] tracking-[-0.055em] text-ivory [text-shadow:0_2px_24px_rgba(0,0,0,0.5)]"
          >
            Make a splash. <em className="font-light text-sand">Then nothing.</em>
          </h2>
          <p className="body-copy mt-7 max-w-[36ch] text-ivory/80">
            A few lengths, a long pause, and the rest of the afternoon left open.
          </p>
        </div>

        <div
          data-water-caption
          className={`max-w-[30ch] ${fallback ? "text-ivory" : ""}`}
          style={fallback ? undefined : { opacity: 0 }}
        >
          <p className="eyebrow text-sand">The pool · Still Season by Defoy</p>
          <h3 className="mt-4 text-[clamp(2rem,4.4vw,4rem)] font-bold leading-[0.95] tracking-[-0.05em]">
            Where the afternoon <em className="font-light text-sand">goes quiet.</em>
          </h3>
          <p className="mt-5 max-w-[42ch] text-[0.95rem] leading-[1.7] text-ivory/80">
            Some days do not need a plan. Swim a few lengths, dry off in the sun,
            and let the rest of the day happen on its own.
          </p>
          <Link
            href="/swimming-pool"
            className="btn mt-8 border-ivory/30 bg-ivory text-deep hover:bg-sand"
          >
            Explore the pool
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="arrow-static">
              <path d="M2 12L12 2M12 2H4M12 2V10" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
