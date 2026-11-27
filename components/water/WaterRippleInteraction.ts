import * as THREE from "three";

type Ripple = {
  x: number;
  z: number;
  start: number;
  amplitude: number;
  speed: number;
  width: number;
};

/** Maps pointer positions onto the water plane and manages decaying ripples. */
export class WaterRippleInteraction {
  private ripples: Ripple[] = [];
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private hit = new THREE.Vector3();

  constructor(private max = 8) {}

  /** Returns the world-space point under the cursor, or null if off-plane. */
  project(clientX: number, clientY: number, element: HTMLElement, camera: THREE.Camera) {
    const rect = element.getBoundingClientRect();
    this.pointer.set(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1,
    );
    this.raycaster.setFromCamera(this.pointer, camera);
    return this.raycaster.ray.intersectPlane(this.plane, this.hit) ? this.hit : null;
  }

  /** A gentle hover disturbance or a stronger, wider click impulse. */
  add(
    x: number,
    z: number,
    time: number,
    amplitude = 0.42,
    speed = 2.1,
    width = 3.2,
  ) {
    this.ripples.push({ x, z, start: time, amplitude, speed, width });
    if (this.ripples.length > this.max) this.ripples.shift();
  }

  /** Removes spent ripples and writes the live set into shader uniforms. */
  write(uniforms: {
    uRipples: { value: THREE.Vector4[] };
    uRippleSpeed: { value: number[] };
    uRippleWidth: { value: number[] };
    uRippleCount: { value: number };
  }, time: number) {
    this.ripples = this.ripples.filter((r) => time - r.start < 4.2);
    for (let i = 0; i < this.ripples.length; i++) {
      const r = this.ripples[i];
      uniforms.uRipples.value[i].set(r.x, r.z, r.start, r.amplitude);
      uniforms.uRippleSpeed.value[i] = r.speed;
      uniforms.uRippleWidth.value[i] = r.width;
    }
    uniforms.uRippleCount.value = this.ripples.length;
  }

  clear() {
    this.ripples = [];
  }
}
