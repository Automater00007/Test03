"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Hero background.
 *
 * The photograph is the instant, LCP-friendly first frame; the property film
 * fades in over it as soon as it can play. Reduced-motion visitors keep the
 * photograph perfectly still.
 */
const COVER = "/Still-Season/balcony.webp";
const FILM = "/hero.MP4";

export default function HeroVideo() {
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Autoplay can begin before React attaches its media handlers; catch that
  // case so the film still fades in over the still.
  useEffect(() => {
    const video = videoRef.current;
    if (video && !video.paused && video.readyState >= 2) setPlaying(true);
  }, [reduce]);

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

      {!reduce ? (
        <video
          ref={videoRef}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          style={{ opacity: playing ? 1 : 0 }}
          src={FILM}
          poster={COVER}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onCanPlay={() => {
            const video = videoRef.current;
            if (!video) return;
            video
              .play()
              .then(() => setPlaying(true))
              .catch(() => {
                // Autoplay can be blocked; the still image remains as the hero.
              });
          }}
          onPlaying={() => setPlaying(true)}
        />
      ) : null}

      {/* Warm print pass — lifts the highlights without flattening the shadows. */}
      <div className="hero-grade pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* One legibility scrim: gentle at the top, deeper under the headline. */}
      <div className="hero-scrim pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Fine grain — gives the film and photography a printed texture. */}
      <div className="hero-grain pointer-events-none absolute inset-0" aria-hidden="true" />
    </div>
  );
}
