"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import ParallaxImage from "@/components/ui/ParallaxImage";
import SplitText from "@/components/ui/SplitText";
import SectionCurve from "@/components/ui/SectionCurve";
import { photo } from "@/lib/photos";

const timings = [
  { k: "Breakfast", v: "7:30 – 10:30" },
  { k: "Lunch", v: "12:00 – 15:00" },
  { k: "Dinner", v: "19:00 – 22:30" },
];

export default function Restaurant() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 42%"] });
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["circle(8% at 50% 50%)", "circle(140% at 50% 50%)"],
  );
  const scale = useTransform(scrollYProgress, [0, 1], [1.24, 1]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [-9, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], ["2rem", "1.5rem"]);

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden surface-warm py-20 md:py-32"
      aria-labelledby="restaurant-heading"
    >
      <SectionCurve tone="paper-2" variant={1} />
      <div className="shell">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-6" style={{ perspective: 1200 }}>
            <motion.div
              className="relative overflow-hidden rounded-3xl bg-paper-2 shadow-[0_30px_80px_-40px_rgba(42,26,14,0.4)]"
              style={
                reduce
                  ? undefined
                  : ({ clipPath, scale, rotateY, borderRadius: radius, transformPerspective: 1300 } as never)
              }
            >
                <ParallaxImage
                  src={photo("restaurant")}
                  alt="The restaurant at Still Season"
                  width={1600}
                  height={900}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  speed={0.08}
                  className="reveal-media aspect-[4/3]"
                />
                <span className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-ivory/20" />
            </motion.div>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <div className="flex items-center gap-3" data-reveal="fade">
              <span className="block h-[2px] w-8 bg-crimson" />
              <span className="eyebrow text-crimson" style={{ fontSize: "0.95rem", fontWeight: 800, letterSpacing: "0.14em" }}>Dining</span>
            </div>
            <SplitText
              text="An outdoor table, and a kitchen that cooks for the house."
              as="h3"
              id="restaurant-heading"
              className="mt-6 text-[clamp(2.1rem,3.5vw,3.5rem)] font-bold leading-[0.98] tracking-[-0.04em]"
            />
            <p className="body-copy mt-8 max-w-md" data-reveal>
              Aura Restaurant & Cafe serves local and international dishes in a setting made for slowing down. Reservations are recommended.
            </p>

            <dl className="mt-10 border-t border-line">
              {timings.map((t, i) => (
                <div
                  key={t.k}
                  className="grid grid-cols-[6rem_1fr] items-baseline gap-4 border-b border-line py-3.5"
                  data-reveal="fade"
                  style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}
                >
                  <dt className="eyebrow text-stone">{t.k}</dt>
                  <dd className="text-[0.94rem] font-medium">{t.v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[0.72rem] leading-[1.6] text-ink/55">
              Indicative hours — exact service times are confirmed on arrival.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5" data-reveal="zoom">
              <Link href="/dining" className="btn btn-ghost">
                See the dining page
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="arrow-static">
                  <path d="M2 12L12 2M12 2H4M12 2V10" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
