// Kit voxel compartilhado por personagens e cenários.
// Tudo aqui é determinístico: nada de Math.random() nem relógio.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

// ---------- aleatoriedade com semente ----------
export function rng(seed = 1) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ruído suave 1D (para respirar, flutuar, piscar estrelas)
export function noise1(x, seed = 0) {
  const h = (n) => {
    const s = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return h(i) * (1 - u) + h(i + 1) * u;
}

// ---------- cores ----------
const _c = new THREE.Color();
export function jitter(hex, r, amount = 0.06) {
  _c.set(hex);
  const hsl = {};
  _c.getHSL(hsl);
  _c.setHSL(hsl.h + (r() - 0.5) * amount * 0.25, hsl.s, THREE.MathUtils.clamp(hsl.l + (r() - 0.5) * amount, 0, 1));
  return _c.getHex();
}

// ---------- geometria base ----------
const geoCache = new Map();
export function roundedBox(radius = 0.06, segs = 2) {
  const k = radius + ":" + segs;
  if (!geoCache.has(k)) geoCache.set(k, new RoundedBoxGeometry(1, 1, 1, segs, radius));
  return geoCache.get(k);
}

// Material "massinha" fosco, como nas referências (toy-like, macio).
export function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.82,
    metalness: 0,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 1,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1,
    vertexColors: false,
    ...(opts.extra || {}),
  });
}

// Caixa simples (um Mesh) — para peças que se movem sozinhas.
export function box(sx, sy, sz, color, opts = {}) {
  const m = new THREE.Mesh(roundedBox(opts.radius ?? 0.04), opts.material || mat(color, opts));
  m.scale.set(sx, sy, sz);
  m.castShadow = opts.castShadow ?? true;
  m.receiveShadow = opts.receiveShadow ?? true;
  return m;
}

// Lote de voxels: junta centenas de cubos num único InstancedMesh (rápido de renderizar).
export class Batch {
  constructor(opts = {}) {
    this.items = [];
    this.opts = opts;
  }
  add(x, y, z, sx, sy, sz, color, rotY = 0) {
    this.items.push({ x, y, z, sx, sy, sz, color, rotY });
    return this;
  }
  cube(x, y, z, s, color) {
    return this.add(x, y, z, s, s, s, color);
  }
  build() {
    const o = this.opts;
    const material = new THREE.MeshStandardMaterial({
      roughness: o.roughness ?? 0.85,
      metalness: 0,
      emissive: o.emissive ?? 0x000000,
      emissiveIntensity: o.emissiveIntensity ?? 1,
    });
    const mesh = new THREE.InstancedMesh(roundedBox(o.radius ?? 0.05), material, Math.max(1, this.items.length));
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    const p = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color();
    this.items.forEach((it, i) => {
      e.set(0, it.rotY, 0);
      q.setFromEuler(e);
      m.compose(p.set(it.x, it.y, it.z), q, s.set(it.sx, it.sy, it.sz));
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, c.set(it.color));
    });
    mesh.count = this.items.length;
    mesh.castShadow = o.castShadow ?? true;
    mesh.receiveShadow = o.receiveShadow ?? true;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    return mesh;
  }
}

// Esfera de voxels (planetas)
export function voxelSphere(radius, step, colorFn, opts = {}) {
  const b = new Batch({ radius: 0.12 * step, ...opts });
  const n = Math.ceil(radius / step);
  for (let x = -n; x <= n; x++)
    for (let y = -n; y <= n; y++)
      for (let z = -n; z <= n; z++) {
        const d = Math.hypot(x, y, z) * step;
        if (d <= radius && d > radius - step * 1.8) b.cube(x * step, y * step, z * step, step, colorFn(x, y, z));
      }
  return b.build();
}

// Mini ilha flutuante (fundo): topo de grama + "cone" de terra em degraus.
export function miniIsland(r, size, seed, palette) {
  const b = new Batch({ radius: 0.1 * r });
  const rr = rng(seed);
  const s = r; // tamanho do voxel
  for (let x = -size; x <= size; x++)
    for (let z = -size; z <= size; z++) {
      const d = Math.hypot(x, z);
      if (d > size + 0.3) continue;
      b.cube(x * s, 0, z * s, s, jitter(palette.grass, rr, 0.12));
      const depth = Math.max(1, Math.round((size - d) * 1.3 + rr() * 2));
      for (let y = 1; y <= depth; y++) b.cube(x * s, -y * s, z * s, s, jitter(y % 3 === 0 ? palette.dirt2 : palette.dirt, rr, 0.1));
    }
  return b.build();
}

export const ease = {
  linear: (t) => t,
  inOut: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
  out: (t) => 1 - Math.pow(1 - t, 3),
  in: (t) => t * t * t,
  outBack: (t) => {
    const c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  },
};
export const clamp01 = (v) => Math.min(1, Math.max(0, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (e0, e1, x) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
