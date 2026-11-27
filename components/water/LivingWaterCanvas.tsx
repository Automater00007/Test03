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
import { UnderwaterEnvironment } from "./UnderwaterEnvironment";
import { ScrollCameraController, type JourneyState } from "./ScrollCameraController";

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (t: number) => {
  const c = clamp(t);
  return c * c * (3 - 2 * c);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const POOL_HALF_X = 8.8;
const POOL_HALF_Z = 4.4;
const POOL_DEPTH = 1.8;

/** Continuous, eased camera keyframes for the physical pool. */
const CAMERA_KEYS = [
  { p: 0, y: 5.4, z: 10.5, look: -0.2, under: 0 },
  { p: 0.28, y: 2.6, z: 5.4, look: 0, under: 0 },
  { p: 0.52, y: -0.8, z: 1.8, look: -0.8, under: 1 },
  { p: 0.76, y: -1.0, z: -1.2, look: -1.2, under: 1 },
  { p: 1, y: 5.0, z: 8.0, look: -0.2, under: 0 },
];

function sampleCamera(p: number) {
  let i = 0;
  while (i < CAMERA_KEYS.length - 2 && p > CAMERA_KEYS[i + 1].p) i += 1;
  const a = CAMERA_KEYS[i];
  const b = CAMERA_KEYS[i + 1];
  const t = smooth((p - a.p) / (b.p - a.p));
  return {
    y: lerp(a.y, b.y, t),
    z: lerp(a.z, b.z, t),
    look: lerp(a.look, b.look, t),
    under: lerp(a.under, b.under, t),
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
        antialias: false,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      section.setAttribute("data-webgl-failed", "1");
      section.dispatchEvent(new Event("ss:water-failed"));
      return;
    }

    renderer.setClearColor(0xe9e1d5, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xe9e1d5);
    scene.fog = new THREE.FogExp2(0x0d3a3e, 0);

    // Natural daylight: warm sky, cool bounce from the water.
    scene.add(new THREE.HemisphereLight(0xfff7ec, 0x53645f, 1.9));
    const sun = new THREE.DirectionalLight(0xffe6c8, 2.2);
    sun.position.set(6, 12, 8);
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0xbfe6dd, 0.55);
    fill.position.set(-7, 5, -5);
    scene.add(fill);

    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 120);
    camera.position.set(0, 5.4, 10.5);
    camera.lookAt(0, -0.2, 0);

    const rippleUniforms = {
      uRipples: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, -100, 0)) },
      uRippleSpeed: { value: new Array<number>(8).fill(2.1) },
      uRippleWidth: { value: new Array<number>(8).fill(3.2) },
      uRippleCount: { value: 0 },
    };
    const waterUniforms = {
      uTime: { value: 0 },
      uCameraPos: { value: new THREE.Vector3() },
      uUnderwater: { value: 0 },
      uPoolHalf: { value: new THREE.Vector2(POOL_HALF_X, POOL_HALF_Z) },
      ...rippleUniforms,
    };
    const floorUniforms = {
      uTime: { value: 0 },
      uUnderwater: { value: 0 },
    };

    // A contained basin, not an infinite plane.
    const waterGeometry = new THREE.PlaneGeometry(POOL_HALF_X * 2, POOL_HALF_Z * 2, 112, 56);
    const waterMaterial = new THREE.ShaderMaterial({
      vertexShader: waterVertexShader,
      fragmentShader: waterFragmentShader,
      uniforms: waterUniforms,
      side: THREE.DoubleSide,
      transparent: true,
    });
    const water = new THREE.Mesh(waterGeometry, waterMaterial);
    water.rotation.x = -Math.PI / 2;
    water.frustumCulled = false;
    scene.add(water);

    const floorGeometry = new THREE.PlaneGeometry(POOL_HALF_X * 2, POOL_HALF_Z * 2);
    const floorMaterial = new THREE.ShaderMaterial({
      vertexShader: floorVertexShader,
      fragmentShader: floorFragmentShader,
      uniforms: floorUniforms,
      side: THREE.DoubleSide,
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -POOL_DEPTH;
    scene.add(floor);

    const wallMaterial = new THREE.MeshStandardMaterial({ color: 0x5f8b87, roughness: 0.86 });
    const copingMaterial = new THREE.MeshStandardMaterial({ color: 0xe9e1d5, roughness: 0.92 });
    const deckMaterial = new THREE.MeshStandardMaterial({ color: 0xd8cec0, roughness: 0.96 });
    const meshes: THREE.Mesh[] = [];

    // Interior walls.
    for (const sign of [-1, 1]) {
      const sideWall = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, POOL_DEPTH, POOL_HALF_Z * 2 + 0.32), wallMaterial,
      );
      sideWall.position.set(sign * (POOL_HALF_X + 0.08), -POOL_DEPTH / 2, 0);
      scene.add(sideWall);
      meshes.push(sideWall);

      const endWall = new THREE.Mesh(
        new THREE.BoxGeometry(POOL_HALF_X * 2 + 0.32, POOL_DEPTH, 0.16), wallMaterial,
      );
      endWall.position.set(0, -POOL_DEPTH / 2, sign * (POOL_HALF_Z + 0.08));
      scene.add(endWall);
      meshes.push(endWall);
    }

    // Stone coping around the rim.
    for (const sign of [-1, 1]) {
      const sideCoping = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.14, POOL_HALF_Z * 2 + 1.2), copingMaterial);
      sideCoping.position.set(sign * (POOL_HALF_X + 0.26), 0.05, 0);
      scene.add(sideCoping);
      meshes.push(sideCoping);

      const endCoping = new THREE.Mesh(new THREE.BoxGeometry(POOL_HALF_X * 2 + 1.0, 0.14, 0.52), copingMaterial);
      endCoping.position.set(0, 0.05, sign * (POOL_HALF_Z + 0.26));
      scene.add(endCoping);
      meshes.push(endCoping);
    }

    // Surrounding sandstone deck strips.
    for (const sign of [-1, 1]) {
      const sideDeck = new THREE.Mesh(new THREE.BoxGeometry(9, 0.08, 24), deckMaterial);
      sideDeck.position.set(sign * (POOL_HALF_X + 4.8), -0.02, 0);
      scene.add(sideDeck);
      meshes.push(sideDeck);

      const endDeck = new THREE.Mesh(new THREE.BoxGeometry(POOL_HALF_X * 2 + 1.0, 0.08, 8), deckMaterial);
      endDeck.position.set(0, -0.02, sign * (POOL_HALF_Z + 4.0));
      scene.add(endDeck);
      meshes.push(endDeck);
    }

    const underwater = new UnderwaterEnvironment();
    scene.add(underwater.group);

    const overlayScene = new THREE.Scene();
    const overlayCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    overlayScene.add(underwater.fullscreenMesh);

    const interaction = new WaterRippleInteraction();
    const state: JourneyState = { target: 0, current: 0 };
    const controller = new ScrollCameraController(section, state);

    const heading = section.querySelector<HTMLElement>("[data-water-heading]");
    const caption = section.querySelector<HTMLElement>("[data-water-caption]");
    const finalPhoto = section.querySelector<HTMLElement>("[data-water-final]");
    if (caption) caption.style.opacity = "0";
    if (finalPhoto) finalPhoto.style.opacity = "0";

    let frame = 0;
    let visible = false;
    let disposed = false;
    let lastTime = performance.now();
    let lastPointer = 0;
    let qualityLocked = false;
    let sampleTime = 0;
    let sampleFrames = 0;
    let dprCap = 1.35;

    const resize = () => {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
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
      if (Math.abs(hit.x) > POOL_HALF_X || Math.abs(hit.z) > POOL_HALF_Z) return;
      if (click) {
        interaction.add(hit.x, -hit.z, waterUniforms.uTime.value, 1.05, 2.7, 1.7);
      } else {
        interaction.add(hit.x, -hit.z, waterUniforms.uTime.value, 0.32, 1.9, 3.4);
      }
    };
    const onPointerMove = (event: PointerEvent) => onPointer(event, false);
    const onPointerDown = (event: PointerEvent) => onPointer(event, true);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerdown", onPointerDown);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !frame && !disposed) {
          lastTime = performance.now();
          frame = requestAnimationFrame(render);
        }
      },
      { rootMargin: "160px" },
    );
    observer.observe(section);

    function render(now: number) {
      if (disposed) return;
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Choose quality once, before the visitor reaches the scrub.
      if (!qualityLocked && visible && state.target < 0.01) {
        sampleTime += delta;
        sampleFrames += 1;
        if (sampleTime > 1.5) {
          const average = sampleTime / sampleFrames;
          dprCap = average > 0.021 ? 1.1 : 1.35;
          resize();
          qualityLocked = true;
        }
      }

      state.current += (state.target - state.current) * (1 - Math.exp(-delta * 7));
      const p = state.current;
      const time = now / 1000;

      waterUniforms.uTime.value = time;
      floorUniforms.uTime.value = time;

      const pose = sampleCamera(p);
      camera.position.set(Math.sin(p * Math.PI * 2) * 0.18, pose.y, pose.z);
      camera.lookAt(0, pose.look, 0);
      camera.rotation.z = Math.sin(p * Math.PI * 2) * 0.012;
      waterUniforms.uCameraPos.value.copy(camera.position);
      waterUniforms.uUnderwater.value = pose.under;
      floorUniforms.uUnderwater.value = pose.under;
      (scene.fog as THREE.FogExp2).density = pose.under * 0.06;
      underwater.update(time, delta, pose.under);
      interaction.write(rippleUniforms, time);

      const introFade = 1 - clamp(p / 0.26);
      const outroFade = clamp((p - 0.8) / 0.16);
      if (heading) {
        heading.style.opacity = String(introFade);
        heading.style.transform = `translateY(${-70 * (1 - introFade)}px)`;
      }
      if (caption) {
        caption.style.opacity = String(outroFade);
        caption.style.transform = `translateY(${44 * (1 - outroFade)}px)`;
      }
      if (finalPhoto) finalPhoto.style.opacity = String(clamp((p - 0.86) / 0.14));

      renderer.render(scene, camera);
      renderer.autoClear = false;
      renderer.render(overlayScene, overlayCamera);
      renderer.autoClear = true;

      frame = visible ? requestAnimationFrame(render) : 0;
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
      underwater.dispose();
      waterGeometry.dispose();
      waterMaterial.dispose();
      floorGeometry.dispose();
      floorMaterial.dispose();
      meshes.forEach((mesh) => mesh.geometry.dispose());
      wallMaterial.dispose();
      copingMaterial.dispose();
      deckMaterial.dispose();
      underwater.fullscreenMesh.geometry.dispose();
      underwater.fullscreenMesh.material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 z-10">
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
    </div>
  );
}
