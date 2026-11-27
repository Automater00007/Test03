import * as THREE from "three";
import {
  overlayVertexShader,
  underwaterOverlayShader,
} from "./shaders";

/** Floating particles, light shafts and caustics for the underwater phase. */
export class UnderwaterEnvironment {
  readonly group = new THREE.Group();
  private particles: THREE.Points;
  private positions: Float32Array;
  private overlay: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  readonly overlayUniforms: {
    uTime: { value: number };
    uStrength: { value: number };
  };

  constructor() {
    // A quiet field of suspended particles, contained inside the basin.
    const count = 320;
    this.positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      this.positions[i * 3] = (Math.random() - 0.5) * 16;
      this.positions[i * 3 + 1] = -Math.random() * 1.8 + 0.2;
      this.positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(this.positions, 3));
    const material = new THREE.PointsMaterial({
      color: 0xbfe6dd,
      size: 0.045,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    this.particles = new THREE.Points(geometry, material);
    this.group.add(this.particles);

    this.overlayUniforms = {
      uTime: { value: 0 },
      uStrength: { value: 0 },
    };
    this.overlay = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        vertexShader: overlayVertexShader,
        fragmentShader: underwaterOverlayShader,
        uniforms: this.overlayUniforms,
        transparent: true,
        depthTest: false,
        depthWrite: false,
      }),
    );
    this.overlay.frustumCulled = false;
    this.overlay.renderOrder = 999;
  }

  update(time: number, delta: number, strength: number) {
    this.overlayUniforms.uTime.value = time;
    this.overlayUniforms.uStrength.value = strength;

    const material = this.particles.material as THREE.PointsMaterial;
    material.opacity = strength * 0.55;
    if (strength < 0.01) return;

    for (let i = 0; i < this.positions.length; i += 3) {
      this.positions[i + 1] += delta * 0.12;
      if (this.positions[i + 1] > 0.15) this.positions[i + 1] = -1.8;
    }
    (this.particles.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }

  /** The overlay is drawn in a separate orthographic pass. */
  get fullscreenMesh() {
    return this.overlay;
  }

  dispose() {
    this.particles.geometry.dispose();
    (this.particles.material as THREE.Material).dispose();
    this.overlay.geometry.dispose();
    this.overlay.material.dispose();
  }
}
