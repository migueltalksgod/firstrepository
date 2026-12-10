// Peças ARREDONDADAS para os cenários novos (pedido do usuário, 10/dez/2026: menos quadrado, formas suaves).
// rb = caixa de cantos bem redondos no tamanho REAL (o raio não deforma com a escala);
// bola/capsula/cilindro = formas orgânicas. Todas com o material "massinha" do kit.
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export function pecas(THREE, kit) {
  const m = (cor, o = {}) => kit.mat(cor, o);
  const sombra = (x) => { x.castShadow = true; x.receiveShadow = true; return x; };
  const rb = (w, h, d, cor, r = 0.18, o = {}) =>
    sombra(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 5, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001)), m(cor, o)));
  const bola = (rx, ry, rz, cor, o = {}) => { const b = sombra(new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), m(cor, o))); b.scale.set(rx, ry, rz); return b; };
  const cil = (r1, r2, h, cor, o = {}) => sombra(new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, 32), m(cor, o)));
  const capsula = (r, h, cor, o = {}) => sombra(new THREE.Mesh(new THREE.CapsuleGeometry(r, h, 8, 20), m(cor, o)));
  const anel = (R, r, cor, o = {}) => sombra(new THREE.Mesh(new THREE.TorusGeometry(R, r, 14, 40), m(cor, o)));
  const em = (obj, x, y, z, rx = 0, ry = 0, rz = 0) => { obj.position.set(x, y, z); obj.rotation.set(rx, ry, rz); return obj; };
  return { rb, bola, cil, capsula, anel, em };
}

// "Respiração" elástica (squash & stretch) para dar vida a qualquer objeto/personagem.
export function elastico(obj, s) { obj.scale.set(1 - s * 0.5, 1 + s, 1 - s * 0.5); }
