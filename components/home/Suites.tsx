"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { rooms, site } from "@/lib/content";
import SplitText from "@/components/ui/SplitText";
import SectionCurve from "@/components/ui/SectionCurve";
import { photo } from "@/lib/photos";

// Three photographs per room keeps the homepage section light and readable.
const suiteImages: Record<string, ReturnType<typeof photo>[]> = {
  "superior-room": [
    photo("suite-king-2"),
    photo("suite-king-3"),
    photo("bathroom"),
  ],
  "premium-balcony-room": [
    photo("suite-king-1"),
    photo("balcony"),
    photo("room-detail"),
  ],
  "executive-suite": [
    photo("presidential-suite"),
    photo("suite-king-5"),
    photo("lounge"),
  ],
  "executive-suite-with-balcony": [
    photo("presidential-room"),
    photo("balcony"),
    photo("bathroom-4"),
  ],
  "family-room": [
    photo("family-room"),
    photo("room-32"),
    photo("room-34"),
  ],
  "presidential-room": [
    photo("green-room"),
    photo("green-room-2"),
    photo("bathroom-6"),
  ],
};

export default function Suites() {
  const [active, setActive] = useState(0);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const lastChange = useRef(0);
  const room = rooms[active];
  const images = suiteImages[room.slug] ?? [room.image];

  const goSlide = useCallback(
    (dir: number) => {
      lastChange.current = performance.now();
      setSlide((s) => (s + dir + images.length) % images.length);
    },
    [images.length],
  );
  const next = () => goSlide(1);
  const prev = () => goSlide(-1);

  const paraRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // automatic image choreography
  useEffect(() => {
    if (reduce || paused || images.length < 2) return;
    const id = setInterval(() => {
      // If the pointer just changed the slide, let that change land first.
      if (performance.now() - lastChange.current < 2500) return;
      lastChange.current = performance.now();
      setSlide((sl) => (sl + 1) % images.length);
    }, 4500);
    return () => clearInterval(id);
  }, [images.length, reduce, paused]);
  const { scrollYProgress } = useScroll({
    target: paraRef,
    offset: ["start end", "end start"],
  });
  const paraY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const tiltY = useTransform(scrollYProgress, [0, 0.5, 1], [5, 0, -5]);

  return (
    <section className="relative isolate surface-warm py-20 md:py-32" aria-labelledby="suites-heading">
      <SectionCurve tone="walnut" variant={2} />
      <div className="shell">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3" data-reveal="fade">
              <span className="block h-[2px] w-8 bg-crimson" />
              <span className="eyebrow text-crimson" style={{ fontSize: "0.95rem", fontWeight: 800, letterSpacing: "0.14em" }}>Stay</span>
            </div>
            <SplitText
              text="Six ways to stay."
              highlight="stay."
              as="h3"
              id="suites-heading"
              className="mt-6 text-[clamp(2.1rem,3.7vw,3.7rem)] font-bold leading-[0.98] tracking-[-0.04em]"
            />
          </div>
          <p className="body-copy md:col-span-4 md:col-start-9" data-reveal="fade">
            Twenty-five rooms across six categories — from a Superior Room to the Presidential Room with a jacuzzi.
          </p>
        </div>

        {/* Room switcher */}
        <div
          className="no-scrollbar mt-10 flex w-full gap-1 overflow-x-auto bg-blush p-1 sm:w-auto"
          role="tablist"
          aria-label="Room type"
          data-reveal="fade"
        >
          {rooms.map((r, i) => (
            <button
              key={r.slug}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => {
                setActive(i);
                setSlide(0);
                lastChange.current = performance.now();
              }}
              className={`relative shrink-0 whitespace-nowrap px-5 py-3 text-center text-[0.68rem] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ${
                i === active
                  ? "bg-crimson text-ivory"
                  : "text-crimson/70 hover:text-crimson"
              }`}
            >
              {r.name}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-7">
            <motion.div
              ref={paraRef}
              className="relative overflow-hidden rounded-2xl bg-paper-2"
              data-reveal="zoom"
              onPointerEnter={(e) => {
                if (e.pointerType === "touch") return;
                setPaused(true);
                next();
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "touch") return;
                setPaused(false);
              }}
              style={
                reduce
                  ? { perspective: 1400, transformStyle: "preserve-3d" }
                  : { perspective: 1400, transformStyle: "preserve-3d", rotateY: tiltY }
              }
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <motion.div
                  style={reduce ? undefined : { y: paraY, scale: 1.06 }}
                  className="absolute inset-0"
                >
                  {images.map((src, i) => (
                    <motion.div
                      key={`${room.slug}-${src.src}`}
                      initial={false}
                      animate={{
                        opacity: i === slide ? 1 : 0,
                        scale: i === slide ? 1 : 1.08,
                        rotateY: i === slide ? 0 : 4,
                      }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={src}
                        alt={`${room.name} at Still Season`}
                        title={`${room.name} at Still Season`}
                        width={1600}
                        height={900}
                        sizes="(min-width: 768px) 700px, 100vw"
                        quality={65}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </motion.div>
                  ))}
                </motion.div>

                <div className="absolute inset-0 bg-gradient-to-t from-deep/45 via-transparent to-transparent" />

                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous photo"
                  className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-ivory/90 text-deep backdrop-blur transition hover:bg-ivory"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M14.5 6 8.5 12l6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next photo"
                  className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-ivory/90 text-deep backdrop-blur transition hover:bg-ivory"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="m9.5 6 6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between">
                  <span className="tabular bg-deep/70 px-2.5 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ivory backdrop-blur">
                    {String(slide + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
                  </span>
                  <span className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ivory/80">
                    {room.name}
                  </span>
                </div>
              </div>

              <div className="flex gap-2 p-3">
                {images.map((src, i) => (
                  <button
                    key={src.src + i}
                    type="button"
                    onClick={() => setSlide(i)}
                    aria-label={`Show photo ${i + 1}`}
                    aria-current={i === slide}
                    className={`relative aspect-[1.5/1] flex-1 overflow-hidden transition ${
                      i === slide
                        ? "ring-2 ring-crimson"
                        : "opacity-45 hover:opacity-80"
                    }`}
                  >
                    <Image
                      src={src}
                      alt={`${room.name} — photo ${i + 1}`}
                      title={`${room.name} — photo ${i + 1}`}
                      width={1600}
                      height={900}
                      sizes="140px"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <div className="card-ivory p-6 md:p-8" data-reveal="zoom">
              <p className="eyebrow text-crimson">
                {room.count} · {room.bestFor}
              </p>
              <h3 className="mt-3 text-[clamp(1.6rem,2.6vw,2.4rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                {room.name}
              </h3>
              <p className="mt-4 text-[0.93rem] leading-[1.7] text-ink/70">
                {room.description}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-6">
                {room.amenities.map((a) => (
                  <li
                    key={a}
                    className="bg-paper px-2.5 py-1.5 text-[0.72rem] font-medium text-ink/80"
                  >
                    {a}
                  </li>
                ))}
              </ul>

              <div className="mt-7 border-t border-line pt-6">
                <p className="eyebrow text-stone">Direct booking</p>
              </div>

              <Link href={`/stay/${room.slug}`} className="btn mt-6 w-full justify-between">
                View this room
                <Arrow />
              </Link>
              <Link
                href="/contact"
                className="btn btn-ghost mt-3 w-full justify-between border-line hover:border-crimson"
              >
                Reserve this room
                <Arrow />
              </Link>
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                  `Hello Still Season, I would like to ask about the ${room.name}.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="link-line mt-5 inline-block text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-crimson"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Arrow() {
  return (
    <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="arrow-static">
      <path d="M2 12L12 2M12 2H4M12 2V10" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
