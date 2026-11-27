"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { configureRenderer, createPoolWorld, POOL } from "./poolWorld";
import { WaterRippleInteraction } from "./WaterRippleInteraction";

/**
 * Live architectural pool for the swimming-pool page.
 *
 * A slightly raised three-quarter camera keeps all four coping edges, the
 * basin depth and the submerged mosaic in view, with only a whisper of
 * drift so the composition stays calm and readable.
 */
export default function PoolWaterCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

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
      container.dispatchEvent(new Event("ss:pool-water-failed", { bubbles: true }));
      return;
    }

    const mobile = window.matchMedia("(max-width: 640px)").matches;
    const quality = mobile ? "low" : "high";
    configureRenderer(renderer, quality);
    renderer.setClearColor(0xd9d2c4, 1);

    const world = createPoolWorld({ renderer, quality, fov: 42 });
    const { camera, waterUniforms } = world;

    const interaction = new WaterRippleInteraction();
    const lookTarget = new THREE.Vector3();
    let frame = 0;
    let visible = false;
    let disposed = false;
    let last = performance.now();
    let lastPointer = 0;
    let qualityLocked = false;
    let sampleTime = 0;
    let sampleFrames = 0;
    const baseDpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5);
    let dpr = baseDpr;

    const resize = () => {
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;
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
      if (!hit || Math.abs(hit.x) > POOL.halfX || Math.abs(hit.z) > POOL.halfZ) return;
      const z = -hit.z;
      if (click) interaction.add(hit.x, z, waterUniforms.uTime.value, 0.9, 2.5, 2.0);
      else interaction.add(hit.x, z, waterUniforms.uTime.value, 0.26, 1.9, 3.4);
    };
    const onPointerMove = (event: PointerEvent) => onPointer(event, false);
    const onPointerDown = (event: PointerEvent) => onPointer(event, true);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerdown", onPointerDown);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { rootMargin: "160px" },
    );
    observer.observe(container);

    frame = requestAnimationFrame(render);

    function render(now: number) {
      if (disposed) return;
      if (!visible || document.hidden) {
        frame = requestAnimationFrame(render);
        return;
      }
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      const time = now / 1000;

      if (!qualityLocked && visible) {
        sampleTime += delta;
        sampleFrames += 1;
        if (sampleTime > 2.0) {
          const average = sampleTime / sampleFrames;
          if (average > 0.026) dpr = Math.max(1, baseDpr - 0.35);
          else if (average > 0.019) dpr = Math.max(1, baseDpr - 0.15);
          resize();
          qualityLocked = true;
        }
      }

      // Slow architectural drift — no game-style orbit.
      camera.position.set(
        2.4 + Math.sin(time * 0.075) * 0.2,
        5.2 + Math.sin(time * 0.062 + 1.4) * 0.07,
        12.5 + Math.cos(time * 0.055) * 0.16,
      );
      lookTarget.set(0.2 + Math.sin(time * 0.048) * 0.05, -0.5, 0);
      camera.lookAt(lookTarget);
      camera.rotation.z = Math.sin(time * 0.058) * 0.004;

      interaction.write(waterUniforms, time);
      world.update(time, delta, 0, camera.position);
      world.render(renderer);

      frame = requestAnimationFrame(render);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      interaction.clear();
      world.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 z-10">
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
    </div>
  );
}
