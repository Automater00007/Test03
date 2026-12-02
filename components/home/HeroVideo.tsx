"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import useReducedMotionSafe from "@/lib/useReducedMotionSafe";

/**
 * Hero background.
 *
 * The photograph is the instant, LCP-friendly first frame. The property film
 * is deliberately kept off the critical path: it is only mounted after the
 * page has finished loading and the browser is idle, is skipped entirely on
 * reduced-motion, data-saver and 2G connections, and is served at 720p below
 * 1280px. The still photograph remains the hero if the film never arrives.
 *
 * The desktop film is the untouched original (lossless stream copy at
 * 1920×1080/60, ~14 Mbps) so large screens see no encode artefacts; only the
 * 720p phone encode is compressed.
 */
const COVER = "/Still-Season/balcony.webp";
const FILM_HD = "/Video/hero-1080.mp4";
const FILM_SD = "/Video/hero-720.mp4";

type NetworkInformation = {
  saveData?: boolean;
  effectiveType?: string;
};

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: (deadline: { didTimeout: boolean }) => void,
    options?: { timeout?: number },
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export default function HeroVideo() {
  const reduce = useReducedMotionSafe();
  const [src, setSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const pendingPlayRef = useRef(false);

  // Mount the film only after load + idle, and never on metered or very slow
  // connections. The still photo is already on screen at this point.
  useEffect(() => {
    if (reduce) {
      setSrc(null);
      setPlaying(false);
      return;
    }

    const connection = (navigator as Navigator & { connection?: NetworkInformation })
      .connection;
    if (connection?.saveData) return;
    if (connection?.effectiveType && /^(slow-2g|2g)$/.test(connection.effectiveType)) {
      return;
    }

    let cancelled = false;
    let idleHandle: number | undefined;
    let timeoutHandle: ReturnType<typeof setTimeout> | undefined;

    const mount = () => {
      if (cancelled) return;
      const width = window.innerWidth;
      // The client wants the motion on small screens too; the 720p encode is
      // the lighter of the two and serves phones and small laptops.
      setSrc(width >= 1280 ? FILM_HD : FILM_SD);
    };

    const schedule = () => {
      if (cancelled) return;
      const idleWindow = window as IdleWindow;
      if (idleWindow.requestIdleCallback) {
        idleHandle = idleWindow.requestIdleCallback(mount, { timeout: 2500 });
      } else {
        timeoutHandle = setTimeout(mount, 900);
      }
    };

    if (document.readyState === "complete") {
      schedule();
    } else {
      window.addEventListener("load", schedule, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      const idleWindow = window as IdleWindow;
      if (idleHandle !== undefined) idleWindow.cancelIdleCallback?.(idleHandle);
      if (timeoutHandle) clearTimeout(timeoutHandle);
    };
  }, [reduce]);

  // Start the film once it can play — but only after the signature intro has
  // finished. On a reload the intro is skipped and its `ss:intro-done` event
  // fires before this listener exists, so the done state also has to be read
  // from storage (or the DOM) here. Without this the film would wait for an
  // event that already happened and never start.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const start = () => {
      if (video.paused) {
        video
          .play()
          .then(() => setPlaying(true))
          .catch(() => {
            // Autoplay can be blocked; the still image remains as the hero.
          });
      } else {
        setPlaying(true);
      }
    };

    let introDone = false;
    try {
      introDone = sessionStorage.getItem("ss-intro") === "1";
    } catch {
      /* private mode — fall through to the DOM check */
    }
    if (!introDone && document.documentElement.getAttribute("data-intro") !== "1") {
      introDone = true;
    }

    if (!introDone) return;

    if (video.readyState >= 2) {
      start();
    } else {
      pendingPlayRef.current = true;
    }
  }, [src]);

  // The film should pick up right as the signature preloader exits, so the
  // first frames are never lost behind the stage. Play is gated on the
  // intro-done signal so the video never starts before the preloader lifts.
  useEffect(() => {
    const play = () => {
      const video = videoRef.current;
      if (!video) {
        pendingPlayRef.current = true;
        return;
      }
      if (video.readyState >= 2) {
        if (video.paused) {
          video.play().then(() => setPlaying(true)).catch(() => {
            // Autoplay can be blocked; the still image remains as the hero.
          });
        } else {
          setPlaying(true);
        }
      } else {
        pendingPlayRef.current = true;
      }
    };
    window.addEventListener("ss:intro-done", play);
    return () => window.removeEventListener("ss:intro-done", play);
  }, []);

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
          quality={50}
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      {src && !reduce ? (
        <video
          key={src}
          ref={videoRef}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out"
          style={{ opacity: playing ? 1 : 0 }}
          src={src}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onCanPlay={() => {
            const video = videoRef.current;
            if (!video) return;
            if (pendingPlayRef.current) {
              pendingPlayRef.current = false;
              video
                .play()
                .then(() => setPlaying(true))
                .catch(() => {
                  // Autoplay can be blocked; the still image remains as the hero.
                });
            }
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
