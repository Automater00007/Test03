import * as THREE from "three";
import {
  overlayVertexShader,
  skyFragmentShader,
  skyVertexShader,
  tileFragmentShader,
  tileVertexShader,
  underwaterOverlayShader,
  waterFragmentShader,
  waterVertexShader,
} from "./shaders";

/**
 * The physical Still Season pool, shared by the homepage section and the
 * swimming-pool page.
 *
 * Built once per canvas and reused for the lifetime of the scene:
 *  - a real basin with tiled floor + interior walls and a dark waterline course
 *  - a bevelled stone coping ring with rounded corners
 *  - an open sandstone deck, low parapet and a hazy mountain horizon
 *  - a baked procedural sky used for both the dome and the water reflections
 *  - one shadow-casting sun, a soft sky fill and moving caustics
 */

export const POOL = {
  halfX: 7,
  halfZ: 3.6,
  depth: 1.55,
  waterY: 0,
  copingTop: 0.1,
  copingDepth: 0.06,
  copingWidth: 0.45,
  copingOverhang: 0.025,
  wallThickness: 0.3,
  deckY: 0.05,
  deckOuterX: 24,
  deckOuterZBack: -14,
  deckOuterZFront: 18,
} as const;

export type PoolQuality = "high" | "low";

export type PoolWorldOptions = {
  renderer: THREE.WebGLRenderer;
  quality?: PoolQuality;
  fov?: number;
};

export type RippleUniforms = {
  uRipples: { value: THREE.Vector4[] };
  uRippleSpeed: { value: number[] };
  uRippleWidth: { value: number[] };
  uRippleCount: { value: number };
};

export type WaterUniforms = RippleUniforms & {
  uTime: { value: number };
  uCameraPos: { value: THREE.Vector3 };
  uUnderwater: { value: number };
  uPoolHalf: { value: THREE.Vector2 };
  uSky: { value: THREE.Texture };
};

export type PoolWorld = {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  waterUniforms: WaterUniforms;
  update: (
    time: number,
    delta: number,
    underwater: number,
    cameraPos: THREE.Vector3,
  ) => void;
  render: (renderer: THREE.WebGLRenderer) => void;
  dispose: () => void;
};

export function configureRenderer(
  renderer: THREE.WebGLRenderer,
  quality: PoolQuality,
) {
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = quality === "high";
  renderer.shadowMap.type = THREE.PCFShadowMap;
}

/* --------------------------------------------------------------------------
 * Procedural textures
 * ------------------------------------------------------------------------ */

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeSkyTexture() {
  const width = 1024;
  const height = 512;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();

  const rand = mulberry32(41);

  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0.0, "#4b7089");
  sky.addColorStop(0.22, "#708f9f");
  sky.addColorStop(0.42, "#a9b8ba");
  sky.addColorStop(0.535, "#dfdacd");
  sky.addColorStop(0.6, "#ddd5c6");
  sky.addColorStop(0.78, "#d6cebe");
  sky.addColorStop(1.0, "#cbc2b2");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  // Sun — same bearing as the directional light (0.41, 0.76, 0.47).
  const sunX = width * 0.656;
  const sunY = height * 0.207;
  const glow = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 210);
  glow.addColorStop(0.0, "rgba(255, 249, 236, 0.92)");
  glow.addColorStop(0.08, "rgba(255, 245, 224, 0.62)");
  glow.addColorStop(0.3, "rgba(255, 238, 210, 0.2)");
  glow.addColorStop(1.0, "rgba(255, 236, 208, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  const core = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 26);
  core.addColorStop(0.0, "rgba(255, 253, 246, 1)");
  core.addColorStop(0.45, "rgba(255, 250, 238, 0.65)");
  core.addColorStop(1.0, "rgba(255, 250, 238, 0)");
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 26, 0, Math.PI * 2);
  ctx.fill();

  // Soft, high cloud — wide and low-contrast, never a hard band.
  for (let i = 0; i < 30; i++) {
    const x = rand() * width;
    const y = 26 + rand() * 196;
    const radius = 46 + rand() * 150;
    const squash = 0.22 + rand() * 0.22;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, squash);
    const cloud = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    cloud.addColorStop(0.0, `rgba(255, 250, 242, ${0.04 + rand() * 0.075})`);
    cloud.addColorStop(0.55, `rgba(255, 247, 237, ${0.015 + rand() * 0.03})`);
    cloud.addColorStop(1.0, "rgba(255, 247, 237, 0)");
    ctx.fillStyle = cloud;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Warm haze streaks near the horizon.
  for (let i = 0; i < 8; i++) {
    const y = height * (0.5 + rand() * 0.08);
    const radius = 130 + rand() * 180;
    ctx.save();
    ctx.translate(rand() * width, y);
    ctx.scale(1, 0.1);
    const haze = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    haze.addColorStop(0.0, `rgba(255, 246, 231, ${0.05 + rand() * 0.04})`);
    haze.addColorStop(1.0, "rgba(255, 246, 231, 0)");
    ctx.fillStyle = haze;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

function paintStone(
  ctx: CanvasRenderingContext2D,
  size: number,
  rand: () => number,
  withJoints: boolean,
) {
  ctx.fillStyle = "#e3d8c5";
  ctx.fillRect(0, 0, size, size);

  if (withJoints) {
    // Four 1 m pavers per repeat, each with a subtly different tone.
    const tones = [
      "rgba(255, 250, 238, 0.05)",
      "rgba(166, 143, 112, 0.05)",
      "rgba(255, 248, 232, 0.03)",
      "rgba(150, 128, 100, 0.04)",
    ];
    for (let i = 0; i < 4; i++) {
      const x = (i % 2) * (size / 2);
      const y = Math.floor(i / 2) * (size / 2);
      ctx.fillStyle = tones[i];
      ctx.fillRect(x, y, size / 2, size / 2);
    }
  }

  // Broad mottling.
  for (let i = 0; i < 260; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const radius = 6 + rand() * 48;
    const light = rand() > 0.46;
    const alpha = 0.018 + rand() * 0.05;
    const blob = ctx.createRadialGradient(x, y, 0, x, y, radius);
    blob.addColorStop(
      0.0,
      light
        ? `rgba(255, 251, 240, ${alpha})`
        : `rgba(142, 121, 94, ${alpha})`,
    );
    blob.addColorStop(1.0, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = blob;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  // Faint mineral veins.
  ctx.lineWidth = 1;
  for (let i = 0; i < 10; i++) {
    ctx.strokeStyle = `rgba(150, 129, 102, ${0.03 + rand() * 0.035})`;
    ctx.beginPath();
    const y = rand() * size;
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(
      size * 0.3,
      y + (rand() - 0.5) * 30,
      size * 0.66,
      y + (rand() - 0.5) * 36,
      size,
      y + (rand() - 0.5) * 20,
    );
    ctx.stroke();
  }

  // Fine grain.
  const image = ctx.getImageData(0, 0, size, size);
  const data = image.data;
  for (let i = 0; i < data.length; i += 4) {
    const n = (rand() - 0.5) * 9;
    data[i] = Math.max(0, Math.min(255, data[i] + n));
    data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + n));
    data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + n * 0.8));
  }
  ctx.putImageData(image, 0, 0);

  if (withJoints) {
    ctx.strokeStyle = "rgba(118, 101, 80, 0.4)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(size / 2, 0);
    ctx.lineTo(size / 2, size);
    ctx.moveTo(0, size / 2);
    ctx.lineTo(size, size / 2);
    ctx.stroke();
  }
}

function makeStoneTexture(
  renderer: THREE.WebGLRenderer,
  seed: number,
  withJoints = false,
) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();

  paintStone(ctx, size, mulberry32(seed), withJoints);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  texture.needsUpdate = true;
  return texture;
}

function makeBumpTexture(renderer: THREE.WebGLRenderer, seed: number) {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();

  const rand = mulberry32(seed);
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 420; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const radius = 2 + rand() * 16;
    const light = rand() > 0.5;
    const blob = ctx.createRadialGradient(x, y, 0, x, y, radius);
    blob.addColorStop(
      0.0,
      light ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.14)",
    );
    blob.addColorStop(1.0, "rgba(128,128,128,0)");
    ctx.fillStyle = blob;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  texture.needsUpdate = true;
  return texture;
}

/* --------------------------------------------------------------------------
 * Geometry helpers
 * ------------------------------------------------------------------------ */

function roundedRect<T extends THREE.Shape | THREE.Path>(
  target: T,
  halfW: number,
  halfH: number,
  radius: number,
): T {
  const x = -halfW;
  const y = -halfH;
  const w = halfW * 2;
  const h = halfH * 2;
  const r = Math.min(radius, Math.min(halfW, halfH) * 0.9);
  target.moveTo(x + r, y);
  target.lineTo(x + w - r, y);
  target.quadraticCurveTo(x + w, y, x + w, y + r);
  target.lineTo(x + w, y + h - r);
  target.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  target.lineTo(x + r, y + h);
  target.quadraticCurveTo(x, y + h, x, y + h - r);
  target.lineTo(x, y + r);
  target.quadraticCurveTo(x, y, x + r, y);
  return target;
}

function makeCopingGeometry() {
  const outerX = POOL.halfX + POOL.copingWidth;
  const outerZ = POOL.halfZ + POOL.copingWidth;
  const innerX = POOL.halfX - POOL.copingOverhang;
  const innerZ = POOL.halfZ - POOL.copingOverhang;

  const shape = roundedRect(new THREE.Shape(), outerX, outerZ, 0.14);
  const hole = roundedRect(new THREE.Path(), innerX, innerZ, 0.08);
  shape.holes.push(hole);

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: POOL.copingDepth,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.009,
    bevelSegments: 2,
    curveSegments: 10,
    steps: 1,
  });
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, POOL.copingTop - POOL.copingDepth, 0);
  return geometry;
}

function makeDeckGeometry() {
  const shape = new THREE.Shape();
  const minX = -POOL.deckOuterX;
  const maxX = POOL.deckOuterX;
  const minZ = POOL.deckOuterZBack;
  const maxZ = POOL.deckOuterZFront;
  shape.moveTo(minX, minZ);
  shape.lineTo(maxX, minZ);
  shape.lineTo(maxX, maxZ);
  shape.lineTo(minX, maxZ);
  shape.closePath();

  const holeX = POOL.halfX + POOL.copingWidth - 0.012;
  const holeZ = POOL.halfZ + POOL.copingWidth - 0.012;
  shape.holes.push(roundedRect(new THREE.Path(), holeX, holeZ, 0.14));

  const geometry = new THREE.ShapeGeometry(shape, 4);
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, POOL.deckY, 0);
  return geometry;
}

function ridgeHeight(x: number, seed: number, scale: number) {
  return (
    scale *
    (0.54 +
      0.24 * Math.sin(x * 0.043 + seed) +
      0.13 * Math.sin(x * 0.105 + seed * 2.3) +
      0.055 * Math.sin(x * 0.245 + seed * 4.1))
  );
}

function makeRidgeGeometry(
  seed: number,
  scale: number,
  baseY: number,
  z: number,
  colorHex: number,
) {
  const segments = 128;
  const width = 360;
  const positions: number[] = [];
  const colors: number[] = [];
  const base = new THREE.Color(colorHex);
  const bottom = base.clone().multiplyScalar(0.74);
  const top = base.clone().multiplyScalar(1.12);

  const push = (x: number, y: number, c: THREE.Color) => {
    positions.push(x, y, z);
    colors.push(c.r, c.g, c.b);
  };

  for (let i = 0; i < segments; i++) {
    const x0 = -width / 2 + (width * i) / segments;
    const x1 = -width / 2 + (width * (i + 1)) / segments;
    const y0 = baseY + ridgeHeight(x0, seed, scale);
    const y1 = baseY + ridgeHeight(x1, seed, scale);

    push(x0, baseY, bottom);
    push(x1, baseY, bottom);
    push(x1, y1, top);

    push(x0, baseY, bottom);
    push(x1, y1, top);
    push(x0, y0, top);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  return geometry;
}

function makeTerrainGeometry() {
  const geometry = new THREE.PlaneGeometry(380, 380, 56, 56);
  const position = geometry.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i);
    const y = position.getY(i);
    const worldX = x;
    const worldZ = -y - 70;
    const distance = Math.hypot(worldX, worldZ);
    const mask = THREE.MathUtils.smoothstep(distance, 60, 120);
    const height =
      Math.sin(x * 0.032) * 0.34 +
      Math.sin(y * 0.045 + 1.3) * 0.28 +
      Math.sin((x + y) * 0.09) * 0.12;
    position.setZ(i, height * mask);
  }
  geometry.computeVertexNormals();
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, -2.6, -70);
  return geometry;
}

/* --------------------------------------------------------------------------
 * World
 * ------------------------------------------------------------------------ */

export function createPoolWorld({
  renderer,
  quality = "high",
  fov = 46,
}: PoolWorldOptions): PoolWorld {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.06, 420);

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];
  const track = <T extends THREE.BufferGeometry>(geometry: T) => {
    geometries.push(geometry);
    return geometry;
  };
  const trackMat = <T extends THREE.Material>(material: T) => {
    materials.push(material);
    return material;
  };
  const trackTex = <T extends THREE.Texture>(texture: T) => {
    textures.push(texture);
    return texture;
  };

  // Sky + image-based lighting ------------------------------------------------
  const skyTexture = trackTex(makeSkyTexture());
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromEquirectangular(skyTexture);
  pmrem.dispose();

  const skyGeometry = track(new THREE.SphereGeometry(150, 32, 20));
  const skyMaterial = trackMat(
    new THREE.ShaderMaterial({
      uniforms: { uSky: { value: skyTexture } },
      vertexShader: skyVertexShader,
      fragmentShader: skyFragmentShader,
      side: THREE.BackSide,
      depthTest: false,
      depthWrite: false,
      fog: false,
      toneMapped: false,
    }),
  );
  const sky = new THREE.Mesh(skyGeometry, skyMaterial);
  sky.frustumCulled = false;
  sky.renderOrder = -1000;
  scene.add(sky);

  scene.environment = environment.texture;
  scene.environmentIntensity = 0.5;

  const fog = new THREE.FogExp2(0xd9d2c4, 0.013);
  scene.fog = fog;
  const warmFog = new THREE.Color(0xd9d2c4);
  const waterFog = new THREE.Color(0x1c4548);

  // Lighting -----------------------------------------------------------------
  scene.add(new THREE.HemisphereLight(0xd6e6ef, 0x8b7a60, 1.05));
  scene.add(new THREE.AmbientLight(0xffffff, 0.1));

  const sun = new THREE.DirectionalLight(0xfff1da, 2.9);
  sun.position.set(7, 13, 8);
  sun.target.position.set(0, -0.4, 0);
  scene.add(sun);
  scene.add(sun.target);

  if (quality === "high") {
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -17;
    sun.shadow.camera.right = 17;
    sun.shadow.camera.top = 17;
    sun.shadow.camera.bottom = -17;
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 46;
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.025;
  }

  // Materials ----------------------------------------------------------------
  const copingTex = trackTex(makeStoneTexture(renderer, 11));
  copingTex.repeat.set(0.5, 0.5);
  const bumpTex = trackTex(makeBumpTexture(renderer, 21));
  bumpTex.repeat.set(0.7, 0.7);

  const copingMaterial = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfff8ec,
      map: copingTex,
      bumpMap: bumpTex,
      bumpScale: 0.006,
      roughness: 0.78,
      metalness: 0,
      envMapIntensity: 0.45,
    }),
  );

  const deckTex = trackTex(makeStoneTexture(renderer, 37, true));
  deckTex.repeat.set(0.5, 0.5);
  const deckMaterial = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd6cab6,
      map: deckTex,
      bumpMap: bumpTex,
      bumpScale: 0.004,
      roughness: 0.9,
      metalness: 0,
      envMapIntensity: 0.3,
    }),
  );

  const parapetTex = trackTex(makeStoneTexture(renderer, 53));
  parapetTex.repeat.set(12, 0.6);
  const parapetMaterial = trackMat(
    new THREE.MeshStandardMaterial({
      map: parapetTex,
      roughness: 0.86,
      metalness: 0,
      envMapIntensity: 0.3,
    }),
  );

  const tileUniforms = {
    uTime: { value: 0 },
    uUnderwater: { value: 0 },
    uPoolHalf: { value: new THREE.Vector2(POOL.halfX, POOL.halfZ) },
    uPoolDepth: { value: POOL.depth },
  };
  const tileMaterial = trackMat(
    new THREE.ShaderMaterial({
      uniforms: tileUniforms,
      vertexShader: tileVertexShader,
      fragmentShader: tileFragmentShader,
      side: THREE.FrontSide,
      toneMapped: false,
    }),
  );

  // Pool basin ---------------------------------------------------------------
  const floorGeometry = track(
    new THREE.PlaneGeometry(POOL.halfX * 2, POOL.halfZ * 2),
  );
  floorGeometry.rotateX(-Math.PI / 2);
  floorGeometry.translate(0, -POOL.depth, 0);
  const floor = new THREE.Mesh(floorGeometry, tileMaterial);
  scene.add(floor);

  const wallTop = POOL.copingTop - 0.01;
  const wallHeight = POOL.depth + wallTop;
  const wallCenterY = (wallTop - POOL.depth) / 2;
  const sideWallGeo = track(
    new THREE.BoxGeometry(
      POOL.wallThickness,
      wallHeight,
      POOL.halfZ * 2 + POOL.wallThickness * 2,
    ),
  );
  const endWallGeo = track(
    new THREE.BoxGeometry(
      POOL.halfX * 2,
      wallHeight,
      POOL.wallThickness,
    ),
  );
  for (const sign of [-1, 1]) {
    const side = new THREE.Mesh(sideWallGeo, tileMaterial);
    side.position.set(
      sign * (POOL.halfX + POOL.wallThickness / 2),
      wallCenterY,
      0,
    );
    scene.add(side);

    const end = new THREE.Mesh(endWallGeo, tileMaterial);
    end.position.set(0, wallCenterY, sign * (POOL.halfZ + POOL.wallThickness / 2));
    scene.add(end);
  }

  // Coping ring --------------------------------------------------------------
  const copingGeometry = track(makeCopingGeometry());
  const coping = new THREE.Mesh(copingGeometry, copingMaterial);
  coping.castShadow = quality === "high";
  coping.receiveShadow = true;
  scene.add(coping);

  // Deck ---------------------------------------------------------------------
  const deckGeometry = track(makeDeckGeometry());
  const deck = new THREE.Mesh(deckGeometry, deckMaterial);
  deck.receiveShadow = true;
  scene.add(deck);

  // Low parapet on the far side of the deck.
  const parapetGeo = track(new THREE.BoxGeometry(30, 0.72, 0.42));
  const parapet = new THREE.Mesh(parapetGeo, parapetMaterial);
  parapet.position.set(0, 0.36, -10.6);
  parapet.castShadow = quality === "high";
  parapet.receiveShadow = true;
  scene.add(parapet);

  const parapetCapGeo = track(new THREE.BoxGeometry(30.4, 0.09, 0.56));
  const parapetCap = new THREE.Mesh(parapetCapGeo, copingMaterial);
  parapetCap.position.set(0, 0.765, -10.6);
  parapetCap.castShadow = quality === "high";
  parapetCap.receiveShadow = true;
  scene.add(parapetCap);

  // Distant valley + mountain horizon ---------------------------------------
  const terrainGeo = track(makeTerrainGeometry());
  const terrainMaterial = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x8a8b7d,
      roughness: 1,
      metalness: 0,
    }),
  );
  const terrain = new THREE.Mesh(terrainGeo, terrainMaterial);
  terrain.receiveShadow = false;
  scene.add(terrain);

  const farRidgeGeo = track(makeRidgeGeometry(7.3, 22, -2.4, -118, 0x8f9da1));
  const farRidgeMat = trackMat(
    new THREE.MeshBasicMaterial({
      vertexColors: true,
      fog: true,
      side: THREE.DoubleSide,
    }),
  );
  const farRidge = new THREE.Mesh(farRidgeGeo, farRidgeMat);
  scene.add(farRidge);

  const nearRidgeGeo = track(makeRidgeGeometry(2.1, 15, -2.4, -84, 0x6f8084));
  const nearRidgeMat = trackMat(
    new THREE.MeshBasicMaterial({
      vertexColors: true,
      fog: true,
      side: THREE.DoubleSide,
    }),
  );
  const nearRidge = new THREE.Mesh(nearRidgeGeo, nearRidgeMat);
  scene.add(nearRidge);

  // Water --------------------------------------------------------------------
  const rippleUniforms: RippleUniforms = {
    uRipples: {
      value: Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, -100, 0)),
    },
    uRippleSpeed: { value: new Array<number>(8).fill(2.1) },
    uRippleWidth: { value: new Array<number>(8).fill(3.2) },
    uRippleCount: { value: 0 },
  };
  const waterUniforms: WaterUniforms = {
    uTime: { value: 0 },
    uCameraPos: { value: new THREE.Vector3() },
    uUnderwater: { value: 0 },
    uPoolHalf: { value: new THREE.Vector2(POOL.halfX, POOL.halfZ) },
    uSky: { value: skyTexture },
    ...rippleUniforms,
  };

  const segmentsX = quality === "high" ? 104 : 72;
  const segmentsZ = quality === "high" ? 54 : 38;
  const waterGeometry = track(
    new THREE.PlaneGeometry(
      POOL.halfX * 2,
      POOL.halfZ * 2,
      segmentsX,
      segmentsZ,
    ),
  );
  const waterMaterial = trackMat(
    new THREE.ShaderMaterial({
      uniforms: waterUniforms,
      vertexShader: waterVertexShader,
      fragmentShader: waterFragmentShader,
      side: THREE.DoubleSide,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  const water = new THREE.Mesh(waterGeometry, waterMaterial);
  water.rotation.x = -Math.PI / 2;
  water.position.y = POOL.waterY;
  water.frustumCulled = false;
  water.renderOrder = 2;
  scene.add(water);

  // Underwater overlay -------------------------------------------------------
  const overlayUniforms = {
    uTime: { value: 0 },
    uStrength: { value: 0 },
  };
  const overlayScene = new THREE.Scene();
  const overlayCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const overlayGeometry = track(new THREE.PlaneGeometry(2, 2));
  const overlayMaterial = trackMat(
    new THREE.ShaderMaterial({
      uniforms: overlayUniforms,
      vertexShader: overlayVertexShader,
      fragmentShader: underwaterOverlayShader,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  const overlay = new THREE.Mesh(overlayGeometry, overlayMaterial);
  overlay.frustumCulled = false;
  overlayScene.add(overlay);

  // Update + render ----------------------------------------------------------
  const update: PoolWorld["update"] = (time, _delta, underwater, cameraPos) => {
    waterUniforms.uTime.value = time;
    waterUniforms.uCameraPos.value.copy(cameraPos);
    waterUniforms.uUnderwater.value = underwater;

    tileUniforms.uTime.value = time;
    tileUniforms.uUnderwater.value = underwater;

    overlayUniforms.uTime.value = time;
    overlayUniforms.uStrength.value = underwater;

    fog.color.copy(warmFog).lerp(waterFog, underwater);
    fog.density = 0.011 + underwater * 0.075;

    sky.position.copy(cameraPos);
  };

  const render = (target: THREE.WebGLRenderer) => {
    target.render(scene, camera);
    if (overlayUniforms.uStrength.value > 0.02) {
      target.autoClear = false;
      target.render(overlayScene, overlayCamera);
      target.autoClear = true;
    }
  };

  const dispose = () => {
    for (const geometry of geometries) geometry.dispose();
    for (const material of materials) material.dispose();
    for (const texture of textures) texture.dispose();
    environment.dispose();
    scene.environment = null;
  };

  return {
    scene,
    camera,
    waterUniforms,
    update,
    render,
    dispose,
  };
}
