/**
 * GLSL for the "Living Water" pool scene.
 *
 * The surface is a low-amplitude Gerstner-style height field with fine
 * irregular ripples and up to eight decaying interaction rings. Lighting is a
 * restrained procedural sky/sun environment with fresnel reflections and
 * physically plausible speculars — no glowing dot grid.
 */

export const waterVertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec4 uRipples[8];
  uniform float uRippleSpeed[8];
  uniform float uRippleWidth[8];
  uniform int uRippleCount;
  uniform vec2 uPoolHalf;

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vHeight;
  varying float vEdge;

  float wave(vec2 p, vec2 dir, float freq, float amp, float speed, float phase) {
    return amp * sin(dot(p, normalize(dir)) * freq + uTime * speed + phase);
  }

  float rippleHeight(vec2 p) {
    float h = 0.0;
    for (int i = 0; i < 8; i++) {
      if (i >= uRippleCount) break;
      vec4 r = uRipples[i];
      float age = max(uTime - r.z, 0.0);
      float d = distance(p, r.xy);
      float front = age * uRippleSpeed[i];
      float width = uRippleWidth[i];
      float envelope = exp(-abs(d - front) * width) * exp(-age * 0.8) * r.w;
      h += sin((d - front) * 7.5) * envelope * 0.12;
    }
    return h;
  }

  float heightAt(vec2 p) {
    // Large, slow architectural undulations.
    float h = wave(p, vec2(1.0, 0.18), 0.62, 0.052, 0.72, 0.0);
    h += wave(p, vec2(-0.35, 1.0), 1.05, 0.031, 1.02, 1.7);
    h += wave(p, vec2(0.62, -0.78), 1.9, 0.016, 1.44, 3.1);
    // Fine, irregular surface texture — not a repeating grid.
    h += 0.005 * sin(p.x * 5.1 + sin(p.y * 2.7 + uTime * 0.28))
                * sin(p.y * 4.3 - uTime * 0.42);
    h += rippleHeight(p);
    return h;
  }

  void main() {
    vec3 pos = position;
    vec2 p = pos.xy;
    float h = heightAt(p);
    pos.z += h;

    float e = 0.07;
    float hx = heightAt(p + vec2(e, 0.0));
    float hy = heightAt(p + vec2(0.0, e));
    vec3 n = normalize(vec3(-(hx - h) / e, -(hy - h) / e, 1.0));

    vec4 world = modelMatrix * vec4(pos, 1.0);
    vWorldPos = world.xyz;
    vNormal = normalize(mat3(modelMatrix) * n);
    vHeight = h;
    vEdge = min(uPoolHalf.x - abs(world.x), uPoolHalf.y - abs(world.z));
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

export const waterFragmentShader = /* glsl */ `
  uniform vec3 uCameraPos;
  uniform float uTime;
  uniform float uUnderwater;

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vHeight;
  varying float vEdge;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  // Soft sky with a restrained architectural band near the horizon.
  vec3 environment(vec3 dir) {
    float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 horizon = vec3(0.66, 0.61, 0.54);
    vec3 stone = vec3(0.90, 0.87, 0.82);
    vec3 zenith = vec3(0.44, 0.55, 0.58);
    vec3 sky = mix(horizon, stone, smoothstep(0.30, 0.58, h));
    sky = mix(sky, zenith, smoothstep(0.62, 1.0, h));

    // Very soft cloud variation — no hard bands.
    float cloud = noise(dir.xz * 3.0 + uTime * 0.006);
    sky += vec3(0.06, 0.055, 0.05) * (cloud - 0.5) * smoothstep(0.45, 0.9, h);

    // A pale horizontal parapet reflection just above the waterline.
    float parapet = smoothstep(0.02, 0.06, dir.y) * (1.0 - smoothstep(0.10, 0.19, dir.y));
    sky = mix(sky, vec3(0.52, 0.49, 0.44), parapet * 0.28);

    vec3 sunDir = normalize(vec3(0.35, 0.78, 0.42));
    float glow = pow(max(dot(normalize(dir), sunDir), 0.0), 22.0);
    sky += vec3(1.0, 0.88, 0.7) * glow * 0.35;
    return sky;
  }

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(uCameraPos - vWorldPos);
    float facing = max(dot(N, V), 0.0);
    float fresnel = 0.02 + 0.98 * pow(1.0 - facing, 5.0);

    vec3 R = reflect(-V, N);
    vec3 reflection = environment(R);

    float distanceFade = clamp(length(uCameraPos.xz - vWorldPos.xz) / 24.0, 0.0, 1.0);
    float depthMix = clamp(0.30 + distanceFade * 0.35 + max(-N.z, 0.0) * 0.2, 0.0, 1.0);
    vec3 shallow = vec3(0.09, 0.34, 0.34);
    vec3 deep = vec3(0.025, 0.16, 0.18);
    vec3 base = mix(shallow, deep, depthMix);

    // Subtle refraction of the tiled floor, displaced by the surface normal.
    vec2 floorUv = (vWorldPos.xz + N.xz * 0.22) * 3.6;
    vec2 tile = fract(floorUv);
    float grout = 1.0 - smoothstep(0.0, 0.045, min(min(tile.x, tile.y), min(1.0 - tile.x, 1.0 - tile.y)));
    base = mix(base, base * vec3(1.12, 1.1, 1.04), (1.0 - grout) * 0.18);

    vec3 sun = normalize(vec3(0.35, 0.78, 0.42));
    vec3 fill = normalize(vec3(-0.55, 0.42, -0.6));
    vec3 H = normalize(sun + V);
    float diffuse = 0.78 + 0.22 * max(dot(N, sun), 0.0);
    float broad = pow(max(dot(H, N), 0.0), 70.0) * 0.38;
    float tight = pow(max(dot(H, N), 0.0), 320.0) * 0.16;
    float fillSpec = pow(max(dot(reflect(-fill, N), V), 0.0), 90.0) * 0.1;

    vec3 color = base * diffuse;
    color = mix(color, reflection, 0.12 + 0.55 * fresnel);
    color += vec3(1.0, 0.9, 0.74) * (broad + tight);
    color += vec3(0.62, 0.8, 0.86) * fillSpec;

    // A thin, irregular foam line where the water meets the coping.
    float foamNoise = noise(vWorldPos.xz * 6.0 + uTime * 0.12);
    float foam = (1.0 - smoothstep(0.0, 0.34, vEdge)) * (0.55 + 0.45 * foamNoise);
    color += vec3(0.86, 0.91, 0.87) * foam * 0.22;

    color += vec3(0.02, 0.055, 0.055) * clamp(vHeight, 0.0, 1.0);

    color = mix(color, color * vec3(0.46, 0.82, 0.88) + vec3(0.0, 0.03, 0.035), uUnderwater * 0.85);
    color *= 1.0 - 0.13 * uUnderwater;

    gl_FragColor = vec4(color, mix(0.88, 0.96, uUnderwater));
  }
`;

export const floorVertexShader = /* glsl */ `
  varying vec3 vWorldPos;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorldPos = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

export const floorFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uUnderwater;
  varying vec3 vWorldPos;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  // Warped, irregular caustic web — deliberately not a regular dot grid.
  float caustic(vec2 p, float t) {
    vec2 q = p * 1.25;
    float w1 = sin(q.y * 1.7 + t * 0.42);
    float w2 = sin(q.x * 1.9 - t * 0.36);
    float a = sin(q.x * 2.3 + w1 + t * 0.5);
    float b = sin(q.y * 2.6 + w2 - t * 0.44);
    float c = pow(max(a * b, 0.0), 3.2);
    float d = pow(max(sin(q.x * 4.1 - w2 * 0.6 - t * 0.63)
                    * sin(q.y * 3.7 + w1 * 0.5 + t * 0.51), 0.0), 4.0);
    return c * 0.7 + d * 0.3;
  }

  void main() {
    // Small ceramic tiles with fine grout and gentle per-tile variation.
    vec2 uv = vWorldPos.xz * 3.8;
    vec2 id = floor(uv);
    vec2 f = fract(uv);
    float edge = min(min(f.x, f.y), min(1.0 - f.x, 1.0 - f.y));
    float grout = 1.0 - smoothstep(0.0, 0.04, edge);

    float variation = hash(id) * 0.12 - 0.06;
    vec3 tile = vec3(0.62, 0.72, 0.70) + variation;
    vec3 groutColor = vec3(0.36, 0.43, 0.42);
    vec3 color = mix(tile, groutColor, grout * 0.85);

    float light = caustic(vWorldPos.xz, uTime) * mix(0.12, 0.42, uUnderwater);
    color += vec3(0.55, 0.78, 0.74) * light;

    // The deeper the water, the more the floor takes on the water colour.
    color = mix(color, vec3(0.07, 0.28, 0.30), 0.24 + uUnderwater * 0.4);
    gl_FragColor = vec4(color, 1.0);
  }
`;

export const underwaterOverlayShader = /* glsl */ `
  uniform float uTime;
  uniform float uStrength;
  varying vec2 vUv;

  void main() {
    // Soft shafts rather than a hard striped pattern.
    float shaftWave = sin(vUv.x * 7.0 + sin(vUv.y * 2.4 + uTime * 0.16) * 0.9);
    float shafts = pow(max(shaftWave, 0.0), 12.0) * smoothstep(0.98, 0.08, vUv.y);

    float caustics = pow(max(sin(vUv.x * 11.0 + uTime * 0.28)
                           * sin(vUv.y * 8.0 - uTime * 0.22), 0.0), 4.0);

    vec3 tint = mix(vec3(0.025, 0.15, 0.17), vec3(0.09, 0.36, 0.37), caustics);
    float alpha = uStrength * (0.36 + caustics * 0.14 + shafts * 0.12);
    gl_FragColor = vec4(tint + vec3(0.55, 0.68, 0.6) * shafts * 0.1, alpha);
  }
`;

export const overlayVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;
