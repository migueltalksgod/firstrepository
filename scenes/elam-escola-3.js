// ELAM 06 (final): "Então deixa ela Me ver… e Me conhecer… através de você." — no banco, fim de tarde, o coração do
// Elam brilha; uma luzinha sai dele e chega até a Ava, que sorri e brilha de leve.
import { planosProporcionais, plano as plano0 } from "../engine/lib/cenario.js";
import { patioElam, ELAM_POS, AVA_POS } from "./_elam-escola.js";
import { coracaoGeo } from "./_elam-mundos.js";
import { criarOrbe } from "./_luz.js";

// (19/dez) os personagens do universo do Elam são grandes: as câmeras ficam mais longe do alvo (K)
const K_CAM = 1.3;
const afasta = (p, a) => p.map((v, i) => a[i] + (v - a[i]) * K_CAM);
const plano = (T, p0, p1, a0, a1, fov) => plano0(T, afasta(p0, a0), afasta(p1, a1), a0, a1, fov);

export const perfil = { id: "elam-escola-3", nome: "Escola: a luz passa do Elam para a Ava", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { const bola = []; for (let k = Math.ceil(c.inicio * 3.2 / Math.PI); k * Math.PI / 3.2 < c.fim; k++) bola.push({ som: "bola", t: k * Math.PI / 3.2, vol: 0.12, dur: 0.35 }); return [...[{ som: "brilho", t: fr(c, 0.15), vol: 0.22 }, { som: "brilho", t: fr(c, 0.62), vol: 0.2 }], ...bola]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "comovido" }, { t: fr(c, 0.55), expr: "sorriso", transicao: 0.4 }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, ease } = kit;
  const P = patioElam(THREE, kit, { tarde: true });
  const { root, ava } = P;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  ava.root.position.set(...AVA_POS); ava.root.rotation.y = -0.4;
  const cor = new THREE.Mesh(coracaoGeo(THREE, 0.2, 0.3).geo, new THREE.MeshStandardMaterial({ color: 0xff9aa8, emissive: 0xff6a8a, emissiveIntensity: 1.6, transparent: true, opacity: 0, toneMapped: false }));
  root.add(cor);
  const brilhoAva = new THREE.PointLight(0xffe2a0, 0, 3.5, 1.4); root.add(brilhoAva);
  const orbe = criarOrbe(THREE, kit, { tamanho: 0.7, luz: 3, alcance: 4 }); root.add(orbe.root, orbe.trilha);
  let C = { inicio: 0, fim: 6 };
  const peito = v3(ELAM_POS[0] + 0.08, 1.75, ELAM_POS[2] + 0.58), peitoAva = v3(AVA_POS[0] - 0.05, 1.55, AVA_POS[2] + 0.45);
  const caminho = (t) => { const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio)); const k = ease.inOut(smooth(0.35, 0.7, u));
    return peito.clone().lerp(peitoAva, k).add(v3(0, Math.sin(k * Math.PI) * 0.9, 0.25 * Math.sin(k * Math.PI))); };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizar(t);
    const acende = smooth(0.02, 0.2, u), chega = smooth(0.66, 0.78, u);
    cor.position.copy(peito); cor.material.opacity = acende * (0.85 + 0.15 * Math.sin(t * 4)); cor.scale.setScalar(0.9 + 0.08 * Math.sin(t * 4));
    orbe.mover(caminho, t, { visivel: smooth(0.3, 0.36, u) * (1 - smooth(0.74, 0.8, u)) });
    brilhoAva.position.copy(peitoAva).add(v3(0, 0.4, 0.4)); brilhoAva.intensity = 3 * chega;
    ava.pose(t, { sentado: true, bracos: { lx: -0.2 - 0.3 * chega, lz: 0.12, le: 0, rx: -0.2, rz: -0.12, re: 0 },
      cabeca: { yaw: -0.5 + 0.15 * chega, pitch: -0.05 - 0.1 * chega }, expr: { smile: 0.55 + 0.45 * chega, brilho: chega } });
    const olhar = { yaw: 0.5, pitch: -0.05 };
    return { miguel: { pos: v3(...ELAM_POS), rot: [0, 0.3, 0], pose: { bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.2, rz: -0.1, re: 0 }, lean: 0.03 }, olhar } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-1.4, 2.5, 6.6], [-1.1, 2.4, 5.8], [-0.6, 1.95, -0.9], [-0.5, 1.95, -0.9], 38) },
      { de: 0.32, fn: plano(THREE, [0.2, 2.7, 8.6], [0.2, 2.6, 7.6], [0.1, 1.95, -1.0], [0.1, 2.0, -1.0], 40) },
      { de: 0.68, fn: plano(THREE, [3.4, 2.5, 5.6], [3.0, 2.45, 5.0], [0.9, 2.05, -1.0], [0.9, 2.1, -1.0], 38) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, estilo: P.estilo, nevoa: P.nevoa, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: ELAM_POS, rotY: 0 } }, exposicao: 1.0 };
}
