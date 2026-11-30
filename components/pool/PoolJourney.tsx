"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Cinematic Scroll Journey for the dedicated Swimming Pool page.
 *
 * Four pinned, scrubbed scenes: arrival → into the water → the details →
 * poolside atmosphere. The page markup stays intact; this component only
 * reaches into it by `data-scene` / `data-*` hooks. Reduced-motion and small
 * screens keep the same content in a normal vertical layout.
 */
export default function PoolJourney({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    if (reduce) return;

    const find = (selector: string) => root.querySelector<HTMLElement>(selector);
    const arrival = find('[data-scene="arrival"]');
    const water = find('[data-scene="water"]');
    const details = find('[data-scene="details"]');
    const atmosphere = find('[data-scene="atmosphere"]');

    let ripple: gsap.core.Tween | null = null;

    const ctx = gsap.context(() => {
      // Scene 1 — the arrival: pinned push-in on desktop only. The mobile hero
      // is already composed correctly and stays still.
      if (arrival && desktop) {
        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: arrival,
            start: "top top",
            end: "+=700",
            pin: true,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
          },
        })
          .to(arrival.querySelector("img"), {
            scale: 1.18,
            yPercent: -4,
            rotateX: 3,
            transformPerspective: 1200,
            duration: 1,
          }, 0)
          .to(arrival.querySelector("h1"), {
            y: -120,
            opacity: 0,
            duration: 0.55,
          }, 0.08)
          .to(arrival.querySelectorAll(".eyebrow, .shell > div > p"), {
            y: -36,
            opacity: 0,
            duration: 0.4,
          }, 0.14)
          .to(arrival.querySelector(".shell"), {
            opacity: 0,
            duration: 0.3,
          }, 0.62);
      }

      // Scene 2 — into the water: a bottom-to-top waterline reveal, a 3D
      // photograph that straightens, and masked editorial type.
      if (water) {
        const image = find('[data-water-image]');
        const reflection = find('[data-water-reflection]');
        const line = find('[data-water-line]');

        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: water,
            start: desktop ? "top top" : "top 78%",
            end: desktop ? "+=1400" : "+=600",
            pin: desktop,
            pinSpacing: desktop,
            scrub: 1,
            anticipatePin: desktop ? 1 : 0,
          },
        })
          .fromTo(image,
            { clipPath: "inset(100% 0% 0% 0%)", scale: 1.16, rotateX: 14 },
            { clipPath: "inset(0% 0% 0% 0%)", scale: 1, rotateX: 0, transformPerspective: 1200, duration: 0.72 },
            0,
          )
          .fromTo(reflection, { opacity: 0, y: 12 }, { opacity: 0.16, y: 0, duration: 0.42 }, 0.48)
          .fromTo(line, { yPercent: 110 }, { yPercent: 0, duration: 0.34, ease: "power2.out" }, 0.5)
          .to(image, { scale: 1.07, yPercent: -2, duration: 0.28 }, 0.72);

        if (desktop) {
          ripple = gsap.to(reflection, {
            y: -8,
            scaleY: 1.025,
            duration: 2.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }
      }

      // Scene 3 — the details: copy and photography arrive from opposite
      // sides while oversized decorative type drifts behind them.
      if (details) {
        const copy = find('[data-details-copy]');
        const image = find('[data-details-image]');
        const deco = find('[data-details-deco]');

        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: details,
            start: "top top",
            end: "+=1000",
            pin: true,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
          },
        })
          .fromTo(deco, { xPercent: 10, opacity: 0 }, { xPercent: -8, opacity: 1, duration: 0.85 }, 0)
          .fromTo(copy, { x: -90, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45 }, 0.08)
          .fromTo(image, { x: 90, scale: 1.08, opacity: 0 }, { x: 0, scale: 1, opacity: 1, duration: 0.45 }, 0.18)
          .to(deco, { yPercent: -14, duration: 0.4 }, 0.6);
      }

      // Final scene — a restrained, staggered reveal of the pool gallery.
      // The photographs stay still and legible rather than moving in depth.
      if (atmosphere) {
        const images = Array.from(atmosphere.querySelectorAll<HTMLElement>("[data-atmo-img]"));

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: atmosphere,
            // Begin as the gallery enters the viewport on every screen size.
            start: desktop ? "top 75%" : "top 85%",
            end: desktop ? "+=700" : "+=500",
            scrub: 1,
          },
        });

        images.forEach((image, i) => {
          tl.fromTo(
            image,
            { clipPath: "inset(100% 0% 0% 0%)", y: 28 },
            { clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: 0.5 },
            i * 0.14,
          );
        });
      }
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    window.addEventListener("ss:intro-done", refresh);
    document.fonts?.ready.then(refresh);
    const early = window.setTimeout(refresh, 300);
    const late = window.setTimeout(refresh, 2200);
    const raf = requestAnimationFrame(refresh);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(early);
      window.clearTimeout(late);
      window.removeEventListener("load", refresh);
      window.removeEventListener("ss:intro-done", refresh);
      ripple?.kill();
      ctx.revert();
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
