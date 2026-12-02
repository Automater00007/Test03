"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { gallery } from "@/lib/content";
import SectionCurve from "@/components/ui/SectionCurve";
import useReducedMotionSafe from "@/lib/useReducedMotionSafe";
import { photoQuality } from "@/lib/photos";

/**
 * 3D curved cover-flow.
 *
 * Five cards sit on the inside of a cylinder: the active card is flat and
 * sharp, its neighbours rotate toward the centre and recede, and the outer
 * cards fall further back into blur and fade. It loops forever, advances
 * automatically, and can be driven by click, drag, swipe or the arrow keys.
 */
export default function CoverFlowGallery() {
  const reduce = useReducedMotionSafe();
  const [active, setActive] = useState(0);
  const [compact, setCompact] = useState(false);
  const [paused, setPaused] = useState(false);
  const drag = useRef({ x: 0, active: false });
  const lastChange = useRef(0);
  const count = gallery.length;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setCompact(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const go = useCallback(
    (dir: number) => {
      lastChange.current = performance.now();
      setActive((a) => (a + dir + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (reduce || paused || count < 2) return;
    const id = window.setInterval(() => {
      // A hover/drag just moved the reel — let that transition finish.
      if (performance.now() - lastChange.current < 2800) return;
      lastChange.current = performance.now();
      setActive((a) => (a + 1) % count);
    }, 5200);
    return () => window.clearInterval(id);
  }, [reduce, paused, count]);

  if (reduce) {
    return (
      <section className="relative isolate surface-warm-2 py-20 md:py-28" aria-labelledby="gallery-heading">
        <SectionCurve tone="paper" variant={2} />
        <div className="shell">
          <GalleryHeader />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((g, i) => (
              <figure key={g.src.src} className="overflow-hidden rounded-3xl bg-paper">
                <div className="relative aspect-[3/4]">
                  <Image src={g.src} alt={g.alt} title={g.alt} width={1600} height={2133} sizes="(min-width: 768px) 33vw, 100vw" quality={photoQuality(g.src)} className="absolute inset-0 h-full w-full object-cover" />
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const maxVisible = compact ? 1 : 2;

  return (
    <section
      className="relative isolate overflow-hidden surface-warm-2 py-20 md:py-28"
      aria-labelledby="gallery-heading"
    >
      <SectionCurve tone="paper" variant={2} />
      <div className="shell">
        <GalleryHeader />
      </div>

      <div
        className="relative mx-auto mt-12 w-full max-w-[1400px] outline-none"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Gallery photographs"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            go(1);
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(-1);
          }
        }}
        onPointerEnter={(e) => {
          if (e.pointerType === "touch") return;
          setPaused(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "touch") return;
          setPaused(false);
        }}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, active: true };
          setPaused(true);
        }}
        onPointerUp={(e) => {
          if (!drag.current.active) return;
          const dx = e.clientX - drag.current.x;
          drag.current.active = false;
          if (Math.abs(dx) > 44) go(dx < 0 ? 1 : -1);
          setPaused(false);
        }}
        onPointerCancel={() => {
          drag.current.active = false;
          setPaused(false);
        }}
      >
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous photograph"
          className="absolute left-1 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-ivory/50 bg-deep/85 text-ivory shadow-[0_10px_30px_-8px_rgba(20,10,4,0.6)] backdrop-blur transition-colors hover:bg-deep md:left-4 md:grid"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next photograph"
          className="absolute right-1 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-ivory/50 bg-deep/85 text-ivory shadow-[0_10px_30px_-8px_rgba(20,10,4,0.6)] backdrop-blur transition-colors hover:bg-deep md:right-4 md:grid"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>

        <div
          className="relative mx-auto flex items-center justify-center"
          style={{
            height: compact ? "clamp(380px, 88vw, 540px)" : "clamp(470px, 44vw, 700px)",
            touchAction: "pan-y",
          }}
        >
          {gallery.map((g, i) => {
            let d = i - active;
            if (d > count / 2) d -= count;
            if (d < -count / 2) d += count;

            const abs = Math.abs(d);
            const visible = abs <= maxVisible;
            const isActive = d === 0;

            return (
              <div
                key={g.src.src}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{
                  width: compact ? "clamp(190px, 62vw, 320px)" : "clamp(210px, 27vw, 400px)",
                  zIndex: 20 - abs,
                  pointerEvents: visible ? "auto" : "none",
                }}
              >
              <motion.figure
                className="origin-center will-change-transform [backface-visibility:hidden]"
                animate={{
                  x: `${d * (compact ? 58 : 56)}%`,
                  scale: 1 - abs * (compact ? 0.08 : 0.1),
                  opacity: !visible ? 0 : 1,
                }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  type="button"
                  onClick={() => {
                    lastChange.current = performance.now();
                    setActive(i);
                  }}
                  aria-current={isActive}
                  className={`group block w-full text-left ${isActive ? "cursor-default" : "cursor-pointer"}`}
                >
                  <div
                    className="relative aspect-[3/4] overflow-hidden rounded-[24px] bg-paper shadow-[0_24px_60px_-28px_rgba(42,26,14,0.5)]"
                  >
                    <Image
                      src={g.src}
                      alt={g.alt}
                      title={g.alt}
                      width={1600}
                      height={1200}
                      sizes={compact ? "62vw" : "(min-width: 768px) 27vw, 62vw"}
                      quality={photoQuality(g.src)}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    {/* Depth wash — the side cards stay photographic but
                        recede toward paper instead of losing their colour. */}
                    <motion.span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[24px] bg-paper"
                      animate={{ opacity: isActive ? 0 : abs === 1 ? 0.28 : 0.6 }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    />
                    <span className="pointer-events-none absolute inset-0 rounded-[24px] ring-1 ring-inset ring-ink/10" />
                    {isActive && (
                      <span aria-hidden="true" className="absolute left-4 top-4 rounded-full bg-deep/95 px-2.5 py-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-ivory">
                        {String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                      </span>
                    )}
                  </div>
                  {/* subtitle/caption intentionally removed */}
                </button>
              </motion.figure>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-center gap-2.5">
          {gallery.map((g, i) => (
            <button
              key={g.src.src}
              type="button"
              onClick={() => {
                lastChange.current = performance.now();
                setActive(i);
              }}
              aria-label={`Go to image ${i + 1}: ${g.alt}`}
              aria-current={i === active}
              className="grid h-12 w-12 place-items-center rounded-full transition-colors hover:bg-ink/5"
            >
              <span
                aria-hidden="true"
                className={`h-2 rounded-full transition-all duration-500 ${
                  i === active ? "w-8 bg-crimson" : "w-2 bg-ink/20"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryHeader() {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div>
        <div className="flex items-center gap-3" data-reveal="fade">
          <span className="block h-[2px] w-8 bg-crimson" />
          <span className="eyebrow text-crimson" style={{ fontSize: "0.95rem", fontWeight: 800, letterSpacing: "0.14em" }}>The grounds</span>
        </div>
        <h3
          id="gallery-heading"
          className="mt-5 max-w-[18ch] text-[clamp(2.1rem,3.9vw,3.9rem)] font-bold leading-[0.96] tracking-[-0.04em]"
          data-reveal="zoom"
        >
          A walk through <em className="mark-sage">the house.</em>
        </h3>
      </div>
      <div className="flex items-end gap-6">
        <Link
          href="/gallery"
          className="link-line text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-crimson"
          data-reveal="fade"
        >
          All photographs →
        </Link>
      </div>
    </div>
  );
}
