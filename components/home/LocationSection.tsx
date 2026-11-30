"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { site } from "@/lib/content";
import { mapsHref } from "@/lib/utils";
import Magnetic from "@/components/ui/Magnetic";

const attractions = [
  { name: "Betaab Valley", note: "Short drive · morning light" },
  { name: "Aru Valley", note: "Half-day · meadows & treks" },
  { name: "Lidder River", note: "Close by · evening walks" },
  { name: "Pahalgam Main Market", note: "Short drive · shawls & saffron" },
  { name: "Chandanwari", note: "Amarnath Yatra base" },
  { name: "Baisaran", note: "Pony rides · pine meadows" },
];

const facts = [
  { k: "Airport", v: "Srinagar · 95 km" },
  { k: "Drive", v: "2.5 to 3 hours" },
  { k: "Altitude", v: site.elevation },
  { k: "Address", v: site.address },
];

export default function LocationSection() {
  const ref = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 78%", "end 45%"],
  });
  // The route line tracks the whole section rather than just the map panel:
  // it starts drawing as the section comes into view and is fully drawn by the
  // time the section's centre passes the middle of the viewport — halfway
  // through the section — so the line always reaches Still Season in time.
  const { scrollYProgress: routeProgress } = useScroll({
    target: sectionRef,
    offset: ["start 90%", "center 55%"],
  });
  const mapRotateX = useTransform(scrollYProgress, [0, 0.5, 1], [2.5, 0, -1.5]);
  const mapRotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-2, 0, 2]);
  const mapScale = useTransform(scrollYProgress, [0, 1], [0.965, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip surface-warm py-20 md:py-32"
      aria-labelledby="location-heading"
    >
      <div className="shell">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3" data-reveal="fade">
              <span className="block h-[2px] w-8 bg-crimson" />
              <span className="eyebrow text-crimson" style={{ fontSize: "0.95rem", fontWeight: 800, letterSpacing: "0.14em" }}>Location</span>
            </div>
            <h3
              id="location-heading"
              className="mt-6 text-[clamp(2.1rem,3.7vw,3.7rem)] font-bold leading-[0.96] tracking-[-0.04em]"
              data-reveal
            >
              The road ends. <em className="mark-sage">The mountains begin.</em>
            </h3>

            <p className="body-copy mt-8 max-w-md" data-reveal>
              Srinagar Airport is about 95 km away — roughly 2.5 to 3 hours by
              road. Laddi sits in a quieter pocket of Pahalgam, close to the
              Lidder River and a short drive from Betaab Valley.
            </p>

            <dl className="mt-10 border-t border-line">
              {facts.map((f, i) => (
                <div
                  key={f.k}
                  className="grid grid-cols-[6rem_1fr] items-baseline gap-4 border-b border-line py-3.5"
                  data-reveal="fade"
                  style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}
                >
                  <dt className="eyebrow text-stone">{f.k}</dt>
                  <dd className="text-[0.92rem] font-medium">{f.v}</dd>
                </div>
              ))}
            </dl>

            <div
              className="mt-8 flex flex-wrap items-center gap-5"
              data-reveal="zoom"
              style={{ ["--reveal-delay" as string]: "140ms" }}
            >
              <Magnetic>
                <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="btn">
                  Get directions
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="arrow-static">
                    <path d="M2 12L12 2M12 2H4M12 2V10" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </a>
              </Magnetic>
              <Link
                href="/location"
                className="link-line text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-crimson"
              >
                More on location →
              </Link>
            </div>
          </div>

          <div className="md:col-span-6 md:col-start-7" ref={ref}>
            <motion.div
              className="location-map relative overflow-hidden rounded-3xl bg-sand p-4 md:p-6"
              style={
                reduce
                  ? undefined
                  : {
                      rotateX: mapRotateX,
                      rotateY: mapRotateY,
                      scale: mapScale,
                      transformPerspective: 1600,
                      transformOrigin: "center center",
                    }
              }
            >
              <svg
                viewBox="0 0 560 520"
                className="w-full"
                fill="none"
                role="img"
                aria-label="Sketch of the route from Srinagar Airport to Laddi, Pahalgam, where Still Season sits"
              >
                {[0, 1, 2, 3, 4].map((i) => (
                  <path
                    key={i}
                    d={`M-20 ${120 + i * 74} C 120 ${60 + i * 80}, 220 ${230 + i * 60}, 360 ${150 + i * 74} S 520 ${90 + i * 86}, 600 ${160 + i * 82}`}
                    stroke="#211C1C"
                    strokeOpacity={0.09}
                    strokeWidth="1"
                  />
                ))}

                <path
                  d="M-20 476 C 110 458, 210 486, 330 456 S 500 432, 590 458"
                  stroke="#211C1C"
                  strokeOpacity="0.12"
                  strokeWidth="1"
                />

                <path
                  d="M70 430 C 150 395, 165 340, 250 318 S 365 285, 410 230 S 428 214, 438 206"
                  stroke="#211C1C"
                  strokeOpacity="0.18"
                  strokeWidth="1"
                  strokeDasharray="2 8"
                />

                <motion.path
                  d="M70 430 C 150 395, 165 340, 250 318 S 365 285, 410 230 S 428 214, 438 206"
                  stroke="#432911"
                  strokeWidth="1.8"
                  style={{ pathLength: reduce ? 1 : routeProgress }}
                />

                <circle cx="70" cy="430" r="4" fill="#211C1C" />
                <circle cx="70" cy="430" r="9" stroke="#211C1C" strokeOpacity="0.18" />

                {/* Still Season: one small ring around a single point. */}
                <circle cx="438" cy="206" r="9" stroke="#432911" strokeOpacity="0.35" />
                <circle cx="438" cy="206" r="4.5" fill="#432911" />

                <text x="58" y="468" fill="#211C1C" fillOpacity="0.65" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600" letterSpacing="2">
                  SRINAGAR AIRPORT
                </text>
                <text x="300" y="306" fill="#211C1C" fillOpacity="0.65" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600" letterSpacing="2">
                  LADDI
                </text>
                <text x="300" y="320" fill="#211C1C" fillOpacity="0.5" fontSize="9" fontFamily="Inter, sans-serif" letterSpacing="1.5">
                  2,130 M
                </text>
                <text x="410" y="168" fill="#432911" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="700" letterSpacing="2">
                  STILL SEASON
                </text>
                <text x="410" y="182" fill="#211C1C" fillOpacity="0.55" fontSize="9" fontFamily="Inter, sans-serif" letterSpacing="1.5">
                  LADDI · PAHALGAM
                </text>
                <text x="72" y="492" fill="#211C1C" fillOpacity="0.45" fontSize="9" fontFamily="Inter, sans-serif" letterSpacing="1.5">
                  95 KM · 2.5–3 HRS
                </text>
              </svg>

              <div className="flex items-end justify-between border-t border-ink/10 pt-4">
                <div>
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ink/75">
                    Exact location
                  </p>
                  <p className="tabular mt-1 text-[0.72rem] font-medium tracking-tight">
                    {site.coords}
                  </p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center border border-ink/15">
                  <span className="block h-2 w-2 bg-crimson" />
                </span>
              </div>
            </motion.div>

            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-1">
              {attractions.map((a, i) => (
                <div
                  key={a.name}
                  className="flex items-baseline gap-3 border-b border-line py-3"
                  data-reveal="fade"
                  style={{ ["--reveal-delay" as string]: `${i * 60}ms` }}
                >
                  <span className="tabular text-[0.62rem] font-semibold text-crimson">
                    0{i + 1}
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[0.9rem] font-medium">{a.name}</span>
                    <span className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-stone">
                      {a.note}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
