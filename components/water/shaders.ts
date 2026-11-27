/**
 * GLSL for the Still Season pool scenes.
 *
 * The water is a contained, low-amplitude height field with slow broad swells,
 * medium ripples and fine micro-normals. Reflections come from the same baked
 * sky used by the sky dome, so the surface and the horizon always agree.
 *
 * Colours are authored in sRGB and converted to linear before a compact ACES
 * tonemap, matching the renderer's tone mapping for the PBR stone materials.
 */

const colorUtils = /* glsl */ `
  vec3 toLinear(vec3 c) {
    return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
  }

  vec3 toSRGB(vec3 c) {
    return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  }

  vec3 aces(vec3 x) {
    const float a = 2.51;
    const float b = 0.03;
    const float c = 2.43;
    const float d = 0.59;
    const float e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }

  vec3 finish(vec3 linearColor) {
    return toSRGB(aces(linearColor));
  }
`;

const skyUtils = /* glsl */ `
  vec2 equirectUv(vec3 dir) {
    float u = atan(dir.z, dir.x) * 0.15915494309 + 0.5;
    float v = asin(clamp(dir.y, -1.0, 1.0)) * 0.31830988618 + 0.5;
    return vec2(u, v);
  }
`;

/* --------------------------------------------------------------------------
 * Sky dome
 * ------------------------------------------------------------------------ */

export const skyVertexShader = /* glsl */ `
  varying vec3 vDir;

  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const skyFragmentShader = /* glsl */ `
  uniform sampler2D uSky;
  varying vec3 vDir;

  ${colorUtils}
  ${skyUtils}

  void main() {
    vec3 dir = normalize(vDir);
    vec3 color = texture2D(uSky, equirectUv(dir)).rgb;
    gl_FragColor = vec4(finish(color), 1.0);
  }
`;

/* --------------------------------------------------------------------------
 * Water surface
 * ------------------------------------------------------------------------ */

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

  float wave(vec2 p, vec2 dir, float freq, float amp, float speed, float phase, inout vec2 grad) {
    vec2 d = normalize(dir);
    float x = dot(p, d) * freq + uTime * speed + phase;
    grad += d * (amp * freq * cos(x));
    return amp * sin(x);
  }

  void main() {
    vec2 p = position.xy;
    vec2 grad = vec2(0.0);
    float h = 0.0;

    // Broad, slow architectural undulation.
    h += wave(p, vec2(0.86, 0.51), 0.55, 0.0120, 0.42, 0.0, grad);
    // Medium ripple.
    h += wave(p, vec2(-0.38, 0.93), 0.94, 0.0075, 0.56, 1.9, grad);
    // Fine surface texture.
    h += wave(p, vec2(0.66, -0.75), 1.65, 0.0042, 0.78, 3.2, grad);
    h += wave(p, vec2(-0.95, -0.31), 2.70, 0.0024, 1.02, 0.7, grad);

    // Decaying pointer ripples.
    for (int i = 0; i < 8; i++) {
      if (i >= uRippleCount) break;
      vec4 r = uRipples[i];
      float age = max(uTime - r.z, 0.0);
      vec2 delta = p - r.xy;
      float dist = max(length(delta), 0.0001);
      float front = age * uRippleSpeed[i];
      float width = uRippleWidth[i];
      float envelope = exp(-abs(dist - front) * width) * exp(-age * 1.15) * r.w;
      float phase = (dist - front) * 6.0;
      h += sin(phase) * envelope * 0.085;
      grad += (delta / dist) * cos(phase) * 6.0 * envelope * 0.085;
    }

    // Flatten the surface at the pool rim so it never lifts into the coping.
    float edge = min(uPoolHalf.x - abs(p.x), uPoolHalf.y - abs(p.y));
    float edgeFade = smoothstep(0.0, 0.55, edge);
    h *= edgeFade;
    grad *= edgeFade;

    vec3 pos = vec3(position.xy, h);
    vec3 n = normalize(vec3(-grad.x, -grad.y, 1.0));

    vec4 world = modelMatrix * vec4(pos, 1.0);
    vWorldPos = world.xyz;
    vNormal = normalize(mat3(modelMatrix) * n);
    vHeight = h;
    vEdge = min(uPoolHalf.x - abs(world.x), uPoolHalf.y - abs(world.z));

    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

export const waterFragmentShader = /* glsl */ `
  uniform sampler2D uSky;
  uniform vec3 uCameraPos;
  uniform float uTime;
  uniform float uUnderwater;

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vHeight;
  varying float vEdge;

  ${colorUtils}
  ${skyUtils}

  float waterHash(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  void main() {
    vec3 N = normalize(vNormal);
    vec2 mp = vWorldPos.xz;

    // Layered micro-normals: broad undulation from the vertex stage, then
    // smaller wind ripples and a fine, non-repeating glitter normal.
    vec2 g = vec2(0.0);
    g += vec2(0.94, 0.34) * cos(dot(mp, vec2(0.94, 0.34)) * 4.6 + uTime * 1.25) * 0.0070;
    g += vec2(-0.42, 0.90) * cos(dot(mp, vec2(-0.42, 0.90)) * 7.3 + uTime * 1.65 + 1.7) * 0.0050;
    g += vec2(0.68, -0.73) * cos(dot(mp, vec2(0.68, -0.73)) * 11.5 + uTime * 2.10 + 3.1) * 0.0030;
    g += vec2(-0.86, -0.50) * cos(dot(mp, vec2(-0.86, -0.50)) * 17.0 + uTime * 2.60 + 0.6) * 0.0016;
    float grain = waterHash(floor(mp * 22.0 + uTime * 0.55)) - 0.5;
    g += vec2(grain, waterHash(floor(mp * 19.0 - uTime * 0.42) + 7.1) - 0.5) * 0.0045;
    N = normalize(vec3(N.x - g.x, N.y, N.z - g.y));

    vec3 V = normalize(uCameraPos - vWorldPos);
    float ndv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float fresnel = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);

    // Sky reflection, softly distorted by the surface.
    vec3 R = reflect(-V, N);
    R.y = abs(R.y);
    R = normalize(R + vec3(N.x, 0.0, N.z) * 0.28);
    vec3 sky = texture2D(uSky, equirectUv(R)).rgb;

    // Water body: pale turquoise in the shallows, deep teal under the centre,
    // with a faint refracted shimmer so the submerged tiles read as *under*
    // water rather than as a printed pattern.
    float shore = 1.0 - smoothstep(0.0, 1.5, vEdge);
    float depthMix = clamp(0.55 + (1.0 - ndv) * 0.36 - shore * 0.25, 0.0, 1.0);
    vec3 shallow = toLinear(vec3(0.16, 0.48, 0.48));
    vec3 deep = toLinear(vec3(0.025, 0.16, 0.21));
    vec3 body = mix(shallow, deep, depthMix);
    vec2 refr = mp + N.xz * 0.24;
    float shimmer = sin(refr.x * 8.0 + sin(refr.y * 5.0 + uTime * 0.6) * 1.1 + uTime * 0.8)
                  * sin(refr.y * 6.5 - uTime * 0.55);
    body *= 0.96 + 0.06 * shimmer;

    // Restrained sun highlights: a tight glitter broken up by micro-normals,
    // plus a broad, very soft sheen. No hard repeating sparkle grid.
    vec3 sunDir = normalize(vec3(0.41, 0.76, 0.47));
    vec3 H = normalize(sunDir + V);
    float nh = max(dot(N, H), 0.0);
    float glitter = 0.55 + 0.45 * waterHash(floor(mp * 12.0) + 3.7);
    float specular = pow(nh, 420.0) * 1.05 * glitter
                   + pow(nh, 80.0) * 0.08
                   + pow(nh, 14.0) * 0.02;
    vec3 sunColor = toLinear(vec3(1.0, 0.94, 0.82));

    vec3 color = mix(body, sky, 0.24 + 0.70 * fresnel);
    color += sunColor * specular;

    // Thin meniscus where the surface meets the stone — no bright foam.
    float meniscus = exp(-vEdge * 26.0) * (1.0 - uUnderwater);
    color += toLinear(vec3(0.85, 0.92, 0.88)) * meniscus * 0.09;

    // Seen from below, the surface becomes a bright, diffuse ceiling.
    vec3 underColor = mix(toLinear(vec3(0.34, 0.68, 0.65)), sky, 0.32);
    color = mix(color, underColor, uUnderwater * 0.58);

    float alpha = mix(0.46, 0.94, fresnel);
    alpha = clamp(alpha + 0.03, 0.0, 0.95);
    alpha = mix(alpha, 0.72, uUnderwater);

    gl_FragColor = vec4(finish(color), alpha);
  }
`;

/* --------------------------------------------------------------------------
 * Pool tiles (floor and interior walls)
 * ------------------------------------------------------------------------ */

export const tileVertexShader = /* glsl */ `
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorldPos = world.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

export const tileFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uUnderwater;
  uniform vec2 uPoolHalf;
  uniform float uPoolDepth;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  ${colorUtils}

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  // Soft, warped caustic web — deliberately not a regular dot grid.
  float caustic(vec2 p, float t) {
    vec2 q = p * 0.85;
    float a = sin(q.x * 1.6 + sin(q.y * 1.1 + t * 0.35) * 1.3 + t * 0.42);
    float b = sin(q.y * 1.35 + sin(q.x * 1.25 - t * 0.31) * 1.45 - t * 0.36);
    float c = sin((q.x + q.y) * 0.95 + t * 0.28);
    float v = (a + b + c) * 0.3333;
    float web = pow(1.0 - abs(v), 4.0);
    float blob = pow(max(v, 0.0), 3.0);
    return web * 0.6 + blob * 0.4;
  }

  void main() {
    vec3 n = normalize(vWorldNormal);

    // World-space tiling keeps every face at a consistent, real-world scale.
    vec2 uv;
    if (abs(n.y) > 0.55) {
      uv = vWorldPos.xz;
    } else if (abs(n.x) > 0.55) {
      uv = vec2(vWorldPos.z, vWorldPos.y);
    } else {
      uv = vec2(vWorldPos.x, vWorldPos.y);
    }

    float tileSize = 0.09;
    vec2 tuv = uv / tileSize;
    vec2 id = floor(tuv);
    vec2 f = fract(tuv);
    vec2 w = fwidth(tuv);
    float aa = max(w.x, w.y);

    float groutWidth = 0.045;
    float ex = smoothstep(groutWidth, groutWidth + max(w.x, 0.008), min(f.x, 1.0 - f.x));
    float ey = smoothstep(groutWidth, groutWidth + max(w.y, 0.008), min(f.y, 1.0 - f.y));
    float tileMask = ex * ey;
    float detail = 1.0 - smoothstep(0.16, 0.55, aa);
    tileMask = mix(1.0, tileMask, detail);

    float rnd = hash21(id);
    vec3 base = mix(
      toLinear(vec3(0.32, 0.62, 0.64)),
      toLinear(vec3(0.45, 0.74, 0.74)),
      rnd
    );
    if (rnd > 0.92) {
      base = mix(base, toLinear(vec3(0.64, 0.83, 0.81)), 0.65);
    } else if (rnd < 0.07) {
      base = mix(base, toLinear(vec3(0.16, 0.38, 0.42)), 0.5);
    }
    base *= 0.92 + 0.16 * hash21(id + 17.3);
    vec3 groutColor = toLinear(vec3(0.20, 0.30, 0.31));
    vec3 color = mix(groutColor, base, tileMask);

    // A single darker waterline tile course around the basin.
    float wall = 1.0 - step(0.55, abs(n.y));
    float band = wall
      * smoothstep(-0.22, -0.15, vWorldPos.y)
      * (1.0 - smoothstep(0.005, 0.05, vWorldPos.y));
    color = mix(color, toLinear(vec3(0.045, 0.17, 0.21)), band * 0.85);

    // Underwater light: ambient bounce plus moving caustics.
    vec3 sunDir = normalize(vec3(0.41, 0.76, 0.47));
    float up = max(n.y, 0.0);
    float sun = max(dot(n, sunDir), 0.0);
    vec3 lit = color * (0.78 + 0.28 * up + 0.22 * sun);
    lit += toLinear(vec3(0.40, 0.62, 0.62)) * 0.08;

    float caus = caustic(vWorldPos.xz, uTime) * 0.7
      + caustic(vWorldPos.zx * 1.37 + 4.2, uTime * 0.73 + 1.6) * 0.3;
    lit += toLinear(vec3(0.62, 0.90, 0.83))
      * caus
      * (0.55 + 0.18 * up)
      * up
      * (1.0 - uUnderwater * 0.35);

    // Depth darkening: the basin reads deeper than the shelf.
    float depth01 = clamp((vWorldPos.y + uPoolDepth) / max(uPoolDepth, 0.001), 0.0, 1.0);
    lit *= mix(0.88, 1.0, depth01);

    // Contact darkening where the floor meets the walls.
    float edge = min(uPoolHalf.x - abs(vWorldPos.x), uPoolHalf.y - abs(vWorldPos.z));
    float edgeAO = smoothstep(0.0, 0.32, edge);
    float floorAO = mix(0.74, 1.0, edgeAO);
    float wallAO = smoothstep(0.0, 0.26, vWorldPos.y + uPoolDepth);
    float ao = mix(floorAO, mix(0.74, 1.0, wallAO), 1.0 - up);
    lit *= ao;

    lit = mix(lit, toLinear(vec3(0.05, 0.28, 0.30)), uUnderwater * 0.22);

    gl_FragColor = vec4(finish(lit), 1.0);
  }
`;

/* --------------------------------------------------------------------------
 * Underwater full-screen overlay (subtle shafts + caustic tint)
 * ------------------------------------------------------------------------ */

export const overlayVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const underwaterOverlayShader = /* glsl */ `
  uniform float uTime;
  uniform float uStrength;
  varying vec2 vUv;

  ${colorUtils}

  void main() {
    float y = vUv.y;
    float t = uTime;

    float shaftA = pow(max(sin(vUv.x * 6.0 + sin(y * 2.0 + t * 0.15) * 0.8), 0.0), 8.0);
    float shaftB = pow(max(sin(vUv.x * 9.0 + 1.7 + sin(y * 1.6 - t * 0.12) * 1.1), 0.0), 10.0) * 0.6;
    float shafts = (shaftA + shaftB) * smoothstep(0.02, 0.8, y);

    float caus = pow(max(sin(vUv.x * 8.0 + t * 0.2) * sin(y * 6.0 - t * 0.16), 0.0), 4.0);

    vec3 tint = toLinear(vec3(0.03, 0.18, 0.20));
    tint += toLinear(vec3(0.10, 0.35, 0.34)) * caus;

    float alpha = uStrength * (0.18 + caus * 0.08 + shafts * 0.06);
    gl_FragColor = vec4(finish(tint), alpha);
  }
`;
