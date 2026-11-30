"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";

/**
 * Hero background.
 *
 * Still Season was supplied with photography rather than a property film, so
 * the hero uses the balcony image at full bleed with a very slow drift. The
 * image renders through next/image with priority so it is the LCP; reduced
 * motion visitors keep the photograph perfectly still.
 */
const COVER = "/Still-Season/balcony.webp";

export default function HeroVideo() {
  const reduce = useReducedMotion();

  return (
    <div className="hero-media absolute inset-0 overflow-hidden bg-deep">
      <div className={reduce ? "absolute inset-0" : "hero-drift absolute inset-0"}>
        <Image
          src={COVER}
          alt="A private balcony at Still Season facing the mountains"
          title="A private balcony at Still Season facing the mountains"
          width={1600}
          height={900}
          priority
          fetchPriority="high"
          quality={65}
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      {/* Warm print pass — lifts the highlights without flattening the shadows. */}
      <div className="hero-grade pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* One legibility scrim: gentle at the top, deeper under the headline. */}
      <div className="hero-scrim pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Fine grain — gives the photograph a printed texture. */}
      <div className="hero-grain pointer-events-none absolute inset-0" aria-hidden="true" />
    </div>
  );
}
