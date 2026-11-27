"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  floorFragmentShader,
  floorVertexShader,
  waterFragmentShader,
  waterVertexShader,
} from "./shaders";
import { WaterRippleInteraction } from "./WaterRippleInteraction";

const HALF_X = 8.8;
const HALF_Z = 4.4;
const DEPTH = 1.8;

/** Compact live-water layer for the swimming pool page's "into the water" scene. */
export default function PoolWaterCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
    } catch {
      container.dispatchEvent(new Event("ss:pool-water-failed", { bubbles: true }));
      return;
    }
    renderer.setClearColor(0xe9e1d5, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xe9e1d5);
    scene.fog = new THREE.FogExp2(0x0d3a3e, 0);

    scene.add(new THREE.HemisphereLight(0xfff7ec, 0x53645f, 1.9));
    const sun = new THREE.DirectionalLight(0xffe6c8, 2.2);
    sun.position.set(6, 12, 8);
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0xbfe6dd, 0.55);
    fill.position.set(-7, 5, -5);
    scene.add(fill);

    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
    camera.position.set(0, 3.2, 7.6);
    camera.lookAt(0, -0.2, 0);

    const uniforms = {
      uTime: { value: 0 },
      uCameraPos: { value: new THREE.Vector3() },
      uUnderwater: { value: 0 },
      uRipples: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, -100, 0)) },
      uRippleSpeed: { value: new Array<number>(8).fill(2.1) },
      uRippleWidth: { value: new Array<number>(8).fill(3.2) },
      uRippleCount: { value: 0 },
      uPoolHalf: { value: new THREE.Vector2(HALF_X, HALF_Z) },
    };
    const floorUniforms = { uTime: { value: 0 }, uUnderwater: { value: 0 } };

    const waterGeometry = new THREE.PlaneGeometry(HALF_X * 2, HALF_Z * 2, 96, 48);
    const waterMaterial = new THREE.ShaderMaterial({
      vertexShader: waterVertexShader,
      fragmentShader: waterFragmentShader,
      uniforms,
      side: THREE.DoubleSide,
      transparent: true,
    });
    const water = new THREE.Mesh(waterGeometry, waterMaterial);
    water.rotation.x = -Math.PI / 2;
    water.frustumCulled = false;
    scene.add(water);

    const floorGeometry = new THREE.PlaneGeometry(HALF_X * 2, HALF_Z * 2);
    const floorMaterial = new THREE.ShaderMaterial({
      vertexShader: floorVertexShader,
      fragmentShader: floorFragmentShader,
      uniforms: floorUniforms,
      side: THREE.DoubleSide,
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -DEPTH;
    scene.add(floor);

    const wallMaterial = new THREE.MeshStandardMaterial({ color: 0x5f8b87, roughness: 0.86 });
    const copingMaterial = new THREE.MeshStandardMaterial({ color: 0xe9e1d5, roughness: 0.92 });
    const deckMaterial = new THREE.MeshStandardMaterial({ color: 0xd8cec0, roughness: 0.96 });
    const structure: THREE.Mesh[] = [];

    for (const sign of [-1, 1]) {
      const sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, DEPTH, HALF_Z * 2 + 0.32), wallMaterial);
      sideWall.position.set(sign * (HALF_X + 0.08), -DEPTH / 2, 0);
      scene.add(sideWall);
      structure.push(sideWall);

      const endWall = new THREE.Mesh(new THREE.BoxGeometry(HALF_X * 2 + 0.32, DEPTH, 0.16), wallMaterial);
      endWall.position.set(0, -DEPTH / 2, sign * (HALF_Z + 0.08));
      scene.add(endWall);
      structure.push(endWall);

      const sideCoping = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.14, HALF_Z * 2 + 1.2), copingMaterial);
      sideCoping.position.set(sign * (HALF_X + 0.26), 0.05, 0);
      scene.add(sideCoping);
      structure.push(sideCoping);

      const endCoping = new THREE.Mesh(new THREE.BoxGeometry(HALF_X * 2 + 1.0, 0.14, 0.52), copingMaterial);
      endCoping.position.set(0, 0.05, sign * (HALF_Z + 0.26));
      scene.add(endCoping);
      structure.push(endCoping);

      const sideDeck = new THREE.Mesh(new THREE.BoxGeometry(9, 0.08, 24), deckMaterial);
      sideDeck.position.set(sign * (HALF_X + 4.8), -0.02, 0);
      scene.add(sideDeck);
      structure.push(sideDeck);

      const endDeck = new THREE.Mesh(new THREE.BoxGeometry(HALF_X * 2 + 1.0, 0.08, 8), deckMaterial);
      endDeck.position.set(0, -0.02, sign * (HALF_Z + 4.0));
      scene.add(endDeck);
      structure.push(endDeck);
    }

    const interaction = new WaterRippleInteraction();
    let frame = 0;
    let visible = false;
    let disposed = false;
    let last = performance.now();
    let lastPointer = 0;
    let dprCap = 1.35;
    let qualityLocked = false;
    let sampleTime = 0;
    let sampleFrames = 0;

    const resize = () => {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const onPointer = (event: PointerEvent, click: boolean) => {
      if (!visible || performance.now() - lastPointer < (click ? 0 : 90)) return;
      lastPointer = performance.now();
      const hit = interaction.project(event.clientX, event.clientY, container, camera);
      if (!hit || Math.abs(hit.x) > HALF_X || Math.abs(hit.z) > HALF_Z) return;
      const z = -hit.z;
      if (click) interaction.add(hit.x, z, uniforms.uTime.value, 1.05, 2.7, 1.7);
      else interaction.add(hit.x, z, uniforms.uTime.value, 0.32, 1.9, 3.4);
    };
    const onPointerMove = (event: PointerEvent) => onPointer(event, false);
    const onPointerDown = (event: PointerEvent) => onPointer(event, true);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerdown", onPointerDown);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !frame && !disposed) {
          last = performance.now();
          frame = requestAnimationFrame(render);
        }
      },
      { rootMargin: "120px" },
    );
    observer.observe(container);

    function render(now: number) {
      if (disposed) return;
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      const time = now / 1000;

      if (!qualityLocked && visible) {
        sampleTime += delta;
        sampleFrames += 1;
        if (sampleTime > 1.5) {
          dprCap = sampleTime / sampleFrames > 0.021 ? 1.1 : 1.35;
          resize();
          qualityLocked = true;
        }
      }

      // Slow architectural drift rather than a game-style camera.
      camera.position.set(Math.sin(time * 0.11) * 0.85, 3.2, 7.6);
      camera.lookAt(0, -0.2, 0);
      camera.rotation.z = Math.sin(time * 0.09) * 0.01;

      uniforms.uTime.value = time;
      uniforms.uCameraPos.value.copy(camera.position);
      floorUniforms.uTime.value = time;
      interaction.write(uniforms, time);

      renderer.render(scene, camera);
      frame = visible ? requestAnimationFrame(render) : 0;
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      interaction.clear();
      waterGeometry.dispose();
      waterMaterial.dispose();
      floorGeometry.dispose();
      floorMaterial.dispose();
      structure.forEach((mesh) => mesh.geometry.dispose());
      wallMaterial.dispose();
      copingMaterial.dispose();
      deckMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 z-10">
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
    </div>
  );
}
