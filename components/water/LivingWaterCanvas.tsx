"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  configureRenderer,
  createPoolWorld,
  POOL,
} from "./poolWorld";
import { WaterRippleInteraction } from "./WaterRippleInteraction";
import {
  ScrollCameraController,
  type JourneyState,
} from "./ScrollCameraController";

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (t: number) => {
  const c = clamp(t);
  return c * c * (3 - 2 * c);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Eased architectural camera keyframes.
 *
 * The first frame is the important one: an elevated three-quarter view that
 * shows all four coping edges, the basin depth and the submerged tiles. The
 * scroll then eases down to the waterline and under the surface, rises back
 * out, and holds the wide closing composition while the photograph dissolves
 * in underneath — so the journey finishes cleanly instead of being cut off.
 */
const CAMERA_KEYS = [
  { p: 0.0, x: -0.9, y: 5.0, z: 11.2, lookX: -0.3, lookY: -0.5 },
  { p: 0.26, x: 0.15, y: 3.4, z: 9.6, lookX: -0.2, lookY: -0.6 },
  { p: 0.46, x: 0.1, y: 0.55, z: 4.3, lookX: 0.0, lookY: -0.8 },
  { p: 0.6, x: 0.15, y: -0.78, z: 2.1, lookX: 0.0, lookY: -1.12 },
  { p: 0.75, x: -0.2, y: -0.98, z: -0.9, lookX: 0.0, lookY: -1.2 },
  { p: 0.87, x: 0.0, y: 1.9, z: 5.8, lookX: 0.0, lookY: -0.85 },
  { p: 0.94, x: 0.0, y: 4.8, z: 11.0, lookX: 0.0, lookY: -0.7 },
  { p: 1.0, x: 0.0, y: 4.8, z: 11.0, lookX: 0.0, lookY: -0.7 },
];

function sampleCamera(p: number) {
  let i = 0;
  while (i < CAMERA_KEYS.length - 2 && p > CAMERA_KEYS[i + 1].p) i += 1;
  const a = CAMERA_KEYS[i];
  const b = CAMERA_KEYS[i + 1];
  const t = smooth((p - a.p) / (b.p - a.p));
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    z: lerp(a.z, b.z, t),
    lookX: lerp(a.lookX, b.lookX, t),
    lookY: lerp(a.lookY, b.lookY, t),
  };
}

/** The real-time WebGL layer. Mounted only when the section is approached. */
export default function LivingWaterCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const section = container?.closest<HTMLElement>("[data-living-water]");
    if (!canvas || !container || !section) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        stencil: false,
      });
    } catch {
      section.setAttribute("data-webgl-failed", "1");
      section.dispatchEvent(new Event("ss:water-failed"));
      return;
    }

    const quality = "high" as const;
    configureRenderer(renderer, quality);
    renderer.setClearColor(0xd9d2c4, 1);

    const world = createPoolWorld({ renderer, quality, fov: 46 });
    const { camera, waterUniforms } = world;

    const interaction = new WaterRippleInteraction();
    const state: JourneyState = { target: 0, current: 0 };
    const controller = new ScrollCameraController(section, state);

    const heading = section.querySelector<HTMLElement>("[data-water-heading]");
    const caption = section.querySelector<HTMLElement>("[data-water-caption]");
    const finalPhoto = section.querySelector<HTMLElement>("[data-water-final]");
    if (caption) caption.style.opacity = "0";
    if (finalPhoto) finalPhoto.style.opacity = "0";

    const lookTarget = new THREE.Vector3();
    let frame = 0;
    let velocity = 0;
    let visible = false;
    let disposed = false;
    let lastTime = performance.now();
    let lastPointer = 0;
    let qualityLocked = false;
    let sampleTime = 0;
    let sampleFrames = 0;
    const baseDpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let dpr = baseDpr;

    const resize = () => {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const onPointer = (event: PointerEvent, click: boolean) => {
      if (!visible || performance.now() - lastPointer < (click ? 0 : 90)) return;
      lastPointer = performance.now();
      const hit = interaction.project(event.clientX, event.clientY, container, camera);
      if (!hit) return;
      if (Math.abs(hit.x) > POOL.halfX || Math.abs(hit.z) > POOL.halfZ) return;
      if (click) {
        interaction.add(hit.x, -hit.z, waterUniforms.uTime.value, 0.9, 2.5, 2.0);
      } else {
        interaction.add(hit.x, -hit.z, waterUniforms.uTime.value, 0.26, 1.9, 3.4);
      }
    };
    const onPointerMove = (event: PointerEvent) => onPointer(event, false);
    const onPointerDown = (event: PointerEvent) => onPointer(event, true);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerdown", onPointerDown);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { rootMargin: "180px" },
    );
    observer.observe(section);

    // Keep one rAF loop for the lifetime of the scene. Rendering is skipped
    // when the section is offscreen or the tab is hidden, so nothing is drawn
    // (or allocated) while it cannot be seen.
    frame = requestAnimationFrame(render);

    function render(now: number) {
      if (disposed) return;
      if (!visible || document.hidden) {
        frame = requestAnimationFrame(render);
        return;
      }
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Sample once, early, before the visitor reaches the scrub.
      if (!qualityLocked && visible && state.target < 0.01) {
        sampleTime += delta;
        sampleFrames += 1;
        if (sampleTime > 2.1) {
          const average = sampleTime / sampleFrames;
          if (average > 0.026) dpr = Math.max(1, baseDpr - 0.4);
          else if (average > 0.019) dpr = Math.max(1, baseDpr - 0.2);
          resize();
          qualityLocked = true;
        }
      }

      // Critically damped follow: smooth under fast scrolling and fast enough
      // to settle exactly on the final keyframe instead of creeping forever.
      velocity += (state.target - state.current) * 26 * delta;
      velocity *= Math.exp(-10 * delta);
      state.current += velocity * delta;
      if (
        Math.abs(state.target - state.current) < 0.0004 &&
        Math.abs(velocity) < 0.0004
      ) {
        state.current = state.target;
        velocity = 0;
      }
      const p = state.current;
      const time = now / 1000;

      const pose = sampleCamera(p);
      const idle = 1 - clamp(p / 0.2);
      camera.position.set(
        pose.x + Math.sin(time * 0.17) * 0.045 * idle,
        pose.y + Math.sin(time * 0.13 + 1.1) * 0.02 * idle,
        pose.z,
      );
      lookTarget.set(pose.lookX, pose.lookY, 0);
      camera.lookAt(lookTarget);
      camera.rotation.z =
        Math.sin(p * Math.PI * 2) * 0.008 + Math.sin(time * 0.09) * 0.0012;

      const underwater = smooth(clamp((0.05 - camera.position.y) / 0.45));

      interaction.write(waterUniforms, time);
      world.update(time, delta, underwater, camera.position);

      const introFade = 1 - smooth(clamp(p / 0.26));
      const outroFade = smooth(clamp((p - 0.8) / 0.12));
      // Short, deliberate dissolve to the photograph. The final camera keys
      // hold still while it happens, so the ending reads as a clean settle.
      const photoFade = smooth(clamp((p - 0.88) / 0.09));
      if (heading) {
        heading.style.opacity = String(introFade);
        heading.style.transform = `translateY(${-70 * (1 - introFade)}px)`;
      }
      if (caption) {
        caption.style.opacity = String(outroFade);
        caption.style.transform = `translateY(${44 * (1 - outroFade)}px)`;
      }
      if (finalPhoto) finalPhoto.style.opacity = String(photoFade);

      world.render(renderer);

      frame = requestAnimationFrame(render);
    }

    const refresh = () => {
      if (state.target < 0.01) controller.refresh();
    };
    window.addEventListener("load", refresh);
    window.addEventListener("ss:intro-done", refresh);
    document.fonts?.ready.then(refresh);
    const early = window.setTimeout(refresh, 300);
    const late = window.setTimeout(refresh, 2200);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      window.clearTimeout(early);
      window.clearTimeout(late);
      window.removeEventListener("load", refresh);
      window.removeEventListener("ss:intro-done", refresh);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      controller.dispose();
      interaction.clear();
      world.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-x-0 top-0 z-10 h-[100svh]">
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
    </div>
  );
}
