// ELAM 06: "Podia! Mas Eu deixei ele ir. Se Eu obrigasse todo mundo a entrar no céu… Eu partiria o coração de quem
// nunca Me quis." — vila lisa à noite: Jesus bate na porta fechada de uma casinha, espera, a porta não abre; Ele deixa
// uma lamparina acesa no degrau e dá um passo pra trás, sem forçar, com um sorriso paciente.
import { criar, planosProporcionais, plano as plano0 } from "../engine/lib/cenario.js";
import { vilaElam, casinha, palmeira, luzVila, adereçosVila } from "./_elam-vila.js";
import { pecas } from "./_redondo.js";

// (19/dez) os personagens do universo do Elam são grandes: as câmeras ficam mais longe do alvo (K)
const K_CAM = 2.0;
const afasta = (p, a) => p.map((v, i) => a[i] + (v - a[i]) * K_CAM);
const plano = (T, p0, p1, a0, a1, fov) => plano0(T, afasta(p0, a0), afasta(p1, a1), a0, a1, fov);

export const perfil = { id: "elam-porta", nome: "Jesus bate à porta (Elam)", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [...[0.1, 0.15, 0.2].map((f) => ({ som: "queda", t: fr(c, f), vol: 0.12 })), { som: "brilho", t: fr(c, 0.6), vol: 0.18 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, ease } = kit;
  const V = vilaElam(THREE, kit, { noite: true }); const root = V.root; const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { cil, bola, rb, em } = pecas(THREE, kit);
  const casa = casinha(THREE, kit, { cor: 0xd8c09a, porta: 0x7a4a2a, janelaAcesa: true }); casa.g.position.set(0, 0, -3.4); root.add(casa.g);
  root.add(em(rb(2.4, 0.2, 1.1, 0xc8b08a, 0.06), 0, 0.1, -0.15));
  for (const [x, z, ry] of [[-9, -7, 0.6], [9.5, -8, -0.5]]) { const k = casinha(THREE, kit, { cor: 0xd0b890, janelaAcesa: x > 0 }); k.g.position.set(x, 0, z); k.g.rotation.y = ry; root.add(k.g); }
  root.add(palmeira(THREE, kit, -5.0, -5.6, 1.05)); root.add(palmeira(THREE, kit, 5.4, -6.2, 0.95));
  const luzJan = new THREE.PointLight(0xffb860, 3, 6, 1.5); luzJan.position.set(2.0, 3.1, 0.2); root.add(luzJan);
  adereçosVila(THREE, kit, root, [["jarros", -3.6, -0.6, 0.4], ["caixas", 3.8, -1.2, -0.5], ["mureta", -9, 2.5, 0.2]]);
  const jesus = criar(THREE, kit, "jesusElam"); root.add(jesus.root);
  // lamparina de barro com chama
  const lamp = new THREE.Group(); lamp.add(em(bola(0.22, 0.12, 0.16, 0xa8643a), 0, 0.12, 0)); lamp.add(em(cil(0.04, 0.06, 0.1, 0xa8643a), 0.2, 0.18, 0, 0, 0, -0.6));
  const chama = em(bola(0.06, 0.12, 0.06, 0xffd27a, { emissive: 0xffb040, emissiveIntensity: 0.9 }), 0.26, 0.3, 0); lamp.add(chama);
  const luzL = new THREE.PointLight(0xffc070, 0, 4, 1.6); luzL.position.set(0.26, 0.4, 0); lamp.add(luzL);
  jesus.bracos[0].segura.add(lamp); lamp.position.set(0, -0.15, 0.1);
  luzVila(THREE, root, true);
  let C = { inicio: 0, fim: 9 }, solta = false;
  const chao = v3(0.6, 0.2, -0.1);
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    V.atualizar(t);
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    luzJan.intensity = 3 + Math.sin(t * 9) * 0.3 + Math.sin(t * 14) * 0.2;
    const bate = (smooth(0.06, 0.1, u) - smooth(0.2, 0.26, u)) * 1;
    const toc = bate * (0.5 + 0.5 * Math.sin((t - C.inicio) * 22));
    const espera = smooth(0.26, 0.32, u) * (1 - smooth(0.46, 0.52, u));
    const abaixa = smooth(0.48, 0.6, u) * (1 - smooth(0.66, 0.74, u));
    const recua = ease.inOut(smooth(0.7, 0.92, u));
    jesus.root.position.set(0.05, 0, 1.0 + recua * 1.6); jesus.root.rotation.y = Math.PI + 0.1 * recua;
    jesus.pose(t, { andar: recua > 0.02 && recua < 0.98 ? 0.5 : 0, fase: t * 0.9, lean: 0.35 * abaixa,
      bracos: { lx: -0.35 - 1.0 * abaixa, lz: 0.12, le: 0.2, rx: -0.2 - 1.3 * bate - 0.15 * toc, rz: -0.15, re: 0.6 * bate },
      cabeca: { pitch: -0.05 + 0.3 * abaixa + 0.12 * espera, yaw: 0.1 * Math.sin(t * 0.8) * espera }, expr: { smile: 0.45 + 0.25 * recua, triste: 0.15 * espera } });
    // a lamparina sai da mão e fica no degrau
    const acesa = smooth(0.0, 0.05, u);
    luzL.intensity = 1.2 * acesa * (0.9 + 0.1 * Math.sin(t * 13)); chama.scale.set(0.06, 0.12 * (1 + 0.15 * Math.sin(t * 17)), 0.06);
    if (u > 0.62 && !solta) { solta = true; root.attach(lamp); lamp.position.copy(chao); lamp.rotation.set(0, 0.4, 0); }
    if (u <= 0.62 && solta) { solta = false; jesus.bracos[0].segura.attach(lamp); lamp.position.set(0, -0.15, 0.1); lamp.rotation.set(0, 0, 0); }
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [4.0, 2.4, 6.2], [3.4, 2.3, 5.4], [0, 1.7, -0.6], [0, 1.75, -0.6], 42) },
      { de: 0.3, fn: plano(THREE, [-2.0, 2.8, 4.6], [-1.8, 2.7, 4.2], [0.1, 2.4, 0.6], [0.1, 2.4, 0.7], 42) },
      { de: 0.58, fn: plano(THREE, [3.4, 2.4, 4.4], [3.1, 2.3, 4.0], [0.4, 0.9, -0.6], [0.4, 0.8, -0.6], 46) },
      { de: 0.76, fn: plano(THREE, [0.2, 2.6, 7.4], [0.2, 2.8, 8.4], [0, 1.5, -0.8], [0, 1.6, -0.8], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, estilo: V.estilo, nevoa: V.nevoa, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.15 };
}
