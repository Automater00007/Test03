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
import { photo, photoQuality } from "@/lib/photos";

/** Three photographs per room keeps the homepage section light and readable. */
const suiteImages: Record<string, ReturnType<typeof photo>[]> = {
  // No Superior Room photographs supplied yet — placeholders.
  "superior-room": [
    photo("suite-king-2"),
    photo("suite-king-3"),
    photo("room-31"),
  ],
  "premium-balcony-room": [
    photo("premium-1"),
    photo("premium-2"),
    photo("premium-3"),
  ],
  "executive-suite": [
    photo("executive-1"),
    photo("executive-2"),
    photo("executive-3"),
  ],
  "executive-suite-with-balcony": [
    photo("executive-balcony-1"),
    photo("executive-balcony-2"),
    photo("executive-balcony-3"),
  ],
  "family-room": [
    photo("family-1"),
    photo("family-2"),
    photo("family-3"),
  ],
  "presidential-room": [
    photo("presidential-1"),
    photo("presidential-2"),
    photo("presidential-3"),
  ],
};

/** Short labels keep the switcher calm; the full room name stays in the tooltip. */
const shortNames = [
  "Superior",
  "Premium",
  "Executive",
  "Executive+",
  "Family",
  "Presidential",
];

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

  // Slow, unobtrusive image choreography.
  useEffect(() => {
    if (reduce || paused || images.length < 2) return;
    const id = setInterval(() => {
      if (performance.now() - lastChange.current < 3000) return;
      lastChange.current = performance.now();
      setSlide((sl) => (sl + 1) % images.length);
    }, 5000);
    return () => clearInterval(id);
  }, [images.length, reduce, paused]);

  const { scrollYProgress } = useScroll({
    target: paraRef,
    offset: ["start end", "end start"],
  });
  const paraY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const tiltY = useTransform(scrollYProgress, [0, 0.5, 1], [4, 0, -4]);

  return (
    <section
      className="relative isolate surface-warm py-24 md:py-36"
      aria-labelledby="suites-heading"
    >
      <SectionCurve tone="walnut" variant={2} />
      <div className="shell">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3" data-reveal="fade">
              <span className="block h-[2px] w-8 bg-crimson" />
              <span className="eyebrow text-crimson">Stay</span>
            </div>
            <SplitText
              text="Six ways to stay."
              highlight="stay."
              as="h3"
              id="suites-heading"
              className="mt-6 text-[clamp(2.4rem,4.4vw,4.6rem)] font-bold leading-[0.98] tracking-[-0.045em]"
            />
          </div>
          <p className="body-copy max-w-[38ch] md:col-span-4 md:col-start-9" data-reveal="fade">
            Twenty-five rooms across six categories — each with its own way of
            looking out at the valley.
          </p>
        </div>

        {/* Room switcher — short labels on one quiet line. */}
        <div
          className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-y border-line py-5"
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
              aria-label={r.name}
              title={r.name}
              onClick={() => {
                setActive(i);
                setSlide(0);
                lastChange.current = performance.now();
              }}
              className={`border-b-2 pb-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ${
                i === active
                  ? "border-crimson text-crimson"
                  : "border-transparent text-ink/65 hover:text-ink"
              }`}
            >
              {shortNames[i] ?? r.name}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-16">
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
              <div className="relative aspect-[5/4] overflow-hidden">
                <motion.div
                  style={reduce ? undefined : { y: paraY, scale: 1.05 }}
                  className="absolute inset-0"
                >
                  {images.map((src, i) => (
                    <motion.div
                      key={`${room.slug}-${src.src}`}
                      initial={false}
                      animate={{
                        opacity: i === slide ? 1 : 0,
                        scale: i === slide ? 1 : 1.07,
                        rotateY: i === slide ? 0 : 3,
                      }}
                      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={src}
                        alt={`${room.name} at Still Season`}
                        title={`${room.name} at Still Season`}
                        width={1600}
                        height={900}
                        sizes="(min-width: 768px) 700px, 100vw"
                        quality={photoQuality(src)}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </motion.div>
                  ))}
                </motion.div>

                <div className="absolute inset-0 bg-gradient-to-t from-deep/40 via-transparent to-transparent" />

                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous photo"
                  className="absolute left-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-ivory/90 text-deep backdrop-blur transition hover:bg-ivory"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M14.5 6 8.5 12l6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next photo"
                  className="absolute right-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-ivory/90 text-deep backdrop-blur transition hover:bg-ivory"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="m9.5 6 6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                <div className="absolute bottom-5 left-5 flex items-center gap-3">
                  <span className="tabular bg-deep/70 px-2.5 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ivory backdrop-blur">
                    {String(slide + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
                  </span>
                  <span className="flex items-center gap-1.5">
                    {images.map((src, i) => (
                      <button
                        key={src.src + i}
                        type="button"
                        onClick={() => setSlide(i)}
                        aria-label={`Show photo ${i + 1}`}
                        aria-current={i === slide}
                        className={`h-1.5 rounded-full transition-all ${
                          i === slide ? "w-6 bg-ivory" : "w-1.5 bg-ivory/50 hover:bg-ivory"
                        }`}
                      />
                    ))}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <div className="card-ivory p-8 md:p-10" data-reveal="zoom">
              <p className="eyebrow text-crimson">
                {room.count} · {room.bestFor}
              </p>
              <h3 className="mt-4 text-[clamp(1.8rem,2.8vw,2.6rem)] font-bold leading-[1.04] tracking-[-0.035em]">
                {room.name}
              </h3>
              <p className="mt-6 text-[0.95rem] leading-[1.85] text-ink/70">
                {room.description}
              </p>

              <ul className="mt-8 flex flex-wrap gap-2 border-t border-line pt-7">
                {room.amenities.slice(0, 4).map((a) => (
                  <li
                    key={a}
                    className="bg-paper px-3 py-1.5 text-[0.72rem] font-medium text-ink/80"
                  >
                    {a}
                  </li>
                ))}
              </ul>

              <div className="mt-9 border-t border-line pt-7">
                <Link href={`/stay/${room.slug}`} className="btn w-full justify-between">
                  View this room
                  <Arrow />
                </Link>
                <a
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                    `Hello Still Season, I would like to ask about the ${room.name}.`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line mt-6 inline-block text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-crimson"
                >
                  Ask on WhatsApp
                </a>
              </div>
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
