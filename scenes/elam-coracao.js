// ELAM 06: "…esse aperto que você está sentindo… fui Eu mesmo que coloquei. É o mesmo que Eu sinto pela Ava." —
// na própria ilha do Elam: a bola de luz (Deus) desce do céu, dá uma volta nele e entra no peito; um coração de luz
// acende e fica pulsando. Ele olha pro peito e volta a olhar pra Deus, comovido.
import { construir as construirIlha } from "./ilha-elam.js";
import { planosProporcionais, plano } from "../engine/lib/cenario.js";
import { criarOrbe } from "./_luz.js";
import { coracaoGeo } from "./_elam-mundos.js";

export const perfil = { id: "elam-coracao", nome: "Deus coloca o aperto no coração do Elam", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "brilho", t: fr(c, 0.05), vol: 0.2 }, { som: "brilho", t: fr(c, 0.38), vol: 0.3 }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "surpresa" }, { t: fr(c, 0.4), expr: "brilho", transicao: 0.3 }, { t: fr(c, 0.62), expr: "comovido", transicao: 0.5 }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, ease } = kit;
  const ilha = construirIlha(THREE, kit);
  const root = ilha.root; const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const ELAM = ilha.lugares.principal.pos;
  const peito = v3(ELAM[0], 1.72, ELAM[2] + 0.42);
  const cor = new THREE.Mesh(coracaoGeo(THREE, 0.2, 0.3).geo, new THREE.MeshStandardMaterial({ color: 0xff9aa8, emissive: 0xff5a7a, emissiveIntensity: 1.8, transparent: true, opacity: 0, toneMapped: false }));
  root.add(cor);
  const brilho = new THREE.PointLight(0xffb0b8, 0, 4, 1.4); root.add(brilho);
  const orbe = criarOrbe(THREE, kit, { tamanho: 0.75, luz: 2.0, alcance: 4 }); root.add(orbe.root, orbe.trilha);
  let C = { inicio: 0, fim: 10 };
  const caminho = (t) => {
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const desce = ease.inOut(smooth(0.0, 0.2, u)), volta = smooth(0.2, 0.32, u), entra = ease.inOut(smooth(0.32, 0.4, u));
    const ceu = v3(-3.5, 6.5, 4.5), perto = v3(-1.4, 2.4, 1.4);
    let p = ceu.clone().lerp(perto, desce);
    if (volta > 0) { const a = Math.PI * 0.75 + volta * Math.PI * 1.6; p = v3(Math.cos(a) * 1.7, 2.3 + Math.sin(volta * Math.PI) * 0.4, ELAM[2] + Math.sin(a) * 1.4); }
    if (entra > 0) p = p.lerp(peito, entra);
    return p;
  };
  function atualizar(t, o) {
    if (o.inicio !== undefined && o.inicio !== C.inicio) C = { ...C, inicio: o.inicio };
    ilha.atualizar(t, {});
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    orbe.mover(caminho, t, { visivel: smooth(0.0, 0.05, u) * (1 - smooth(0.38, 0.41, u)) });
    const acende = smooth(0.38, 0.46, u);
    cor.position.copy(peito); cor.material.opacity = acende; cor.scale.setScalar((0.9 + 0.1 * Math.sin(t * 3.2)) * (0.6 + 0.4 * acende));
    brilho.position.copy(peito).add(v3(0, 0.1, 0.5)); brilho.intensity = 3.5 * acende * (0.85 + 0.15 * Math.sin(t * 3.2));
    // olhar: segue a luz; quando o coração acende olha pro peito; depois volta pra Deus (cima-esquerda)
    const op = orbe.root.position;
    const segue = 1 - smooth(0.38, 0.42, u), olhaPeito = smooth(0.4, 0.46, u) * (1 - smooth(0.6, 0.68, u)), volta = smooth(0.6, 0.68, u);
    const yawLuz = Math.atan2(op.x - ELAM[0], op.z - ELAM[2]), pitchLuz = -Math.atan2(op.y - 2.2, Math.hypot(op.x - ELAM[0], op.z - ELAM[2]));
    const olhar = { yaw: segue * Math.max(-0.9, Math.min(0.9, yawLuz)) + volta * -0.45, pitch: segue * Math.max(-0.5, Math.min(0.4, pitchLuz)) + olhaPeito * 0.45 + volta * -0.3 };
    const mao = olhaPeito * 0.9;
    return { miguel: { pos: v3(...ELAM), rot: [0, 0, 0], pose: { bracos: { lx: -0.15, lz: 0.1, le: 0, rx: -0.2 - 0.7 * mao, rz: -0.1 + 0.35 * mao, re: 0 }, lean: 0.03 + 0.05 * olhaPeito }, olhar } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.6, 2.0, 10.5], [0.5, 2.1, 8.6], [-0.4, 2.6, -0.4], [0, 2.1, -0.4], 42) },
      { de: 0.36, fn: plano(THREE, [0.55, 2.3, 6.4], [0.45, 2.2, 5.4], [0, 1.95, -0.4], [0, 1.9, -0.4], 38) },
      { de: 0.66, fn: plano(THREE, [0.8, 0.6, 6.6], [0.7, 0.7, 5.8], [0, 2.3, -0.4], [0, 2.25, -0.4], 42) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, estilo: { ...ilha.estilo, ao: null }, nevoa: ilha.nevoa, ancoras: ilha.ancoras, lugares: ilha.lugares, exposicao: 1.0 };
}
