// Ep7b (novo): "…every lie you'd tell… even taking Jake's pencil pouch."
// Sala de casa: o vaso azul está quebrado no chão. A mãe aponta os cacos e pergunta; o Miguel, no sofá,
// balança a cabeça dizendo que não foi ele. Quando ela sai, ele tira de trás da almofada o estojo amarelo
// do Jake e fica olhando para ele. Pela janela atrás do sofá, a luz (Jesus) está lá fora, observando.
import { montarSala, vasoAzul, criar, planosProporcionais, plano } from "./_casa.js";
import { criarOrbe } from "./_luz.js";

export const perfil = { id: "t7-miguel-mente", nome: "A mentira e o estojo", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons() { return []; }
export function expressoes(m, c) {
  return [{ t: c.inicio, expr: "desconfiado" }, { t: fr(c, 0.18), expr: "esperto", transicao: 0.2 }, { t: fr(c, 0.55), expr: "pensativo", transicao: 0.4 }, { t: fr(c, 0.8), expr: "tristeza", transicao: 0.5 }];
}
export function construir(THREE, kit) {
  const { box, smooth, clamp01 } = kit;
  const S = montarSala(THREE, kit, { parede: 0xc8d8c0, sofa: 0x4a7ab8 });
  const root = S.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // vaso quebrado no chão, perto do aparador
  const vaso = vasoAzul(THREE, kit);
  vaso.cacos.forEach((k, i) => { k.visible = true; k.position.set(3.4 + Math.cos(i * 1.7) * (0.3 + i * 0.07), 0.05, -2.6 + Math.sin(i * 1.7) * (0.3 + i * 0.06)); k.rotation.y = i; root.add(k); });
  const mae = criar(THREE, kit, "mae2"); root.add(mae.root);
  // estojo amarelo do Jake (com zíper)
  const estojo = new THREE.Group();
  const ec = box(0.62, 0.2, 0.26, 0xf2c230, { radius: 0.08 }); estojo.add(ec);
  const zip = box(0.56, 0.03, 0.04, 0x3a3a3a); zip.position.y = 0.11; estojo.add(zip);
  root.add(estojo);
  // a luz lá fora, na janela atrás do sofá
  const orbe = criarOrbe(THREE, kit, { tamanho: 0.9, luz: 2.5, alcance: 6 });
  root.add(orbe.root, orbe.trilha);
  const MIG = v3(-1.6, 0.8, -3.55);
  let C = { inicio: 0, fim: 3.5 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const nega = smooth(0.15, 0.2, u) * (1 - smooth(0.4, 0.46, u));
    const sai = smooth(0.42, 0.62, u), tira = smooth(0.62, 0.74, u);
    // a mãe aponta os cacos e olha para o Miguel; depois sai andando
    mae.root.position.set(1.8 + 3.5 * sai, 0, -1.2 + 1.5 * sai);
    mae.root.rotation.y = sai > 0.02 ? 1.5 : -2.3;
    mae.pose(t, { andar: sai > 0.02 && sai < 0.98 ? 1 : 0, fase: t * 1.8, bracos: { lx: -0.15, lz: 0.1, le: 0, rx: -1.1 * (1 - sai), rz: 0.4 * (1 - sai), re: 0 },
      cabeca: { yaw: sai > 0.02 ? 0 : 0.1, pitch: 0.05 }, expr: { smile: 0, triste: 0.3, bravo: 0.25 * (1 - sai), susto: 0 } });
    orbe.mover((tt) => v3(-3.4 + Math.sin(tt * 0.9) * 0.2, 4.6 + Math.sin(tt * 1.4) * 0.1, -5.6), t, { visivel: 1 });
    // estojo: escondido atrás da almofada -> nas mãos do Miguel
    estojo.position.set(-1.6, 0.95 + 0.85 * tira, -4.3 + 1.95 * tira); estojo.rotation.set(0, 0, 0); estojo.visible = tira > 0.02;
    const bracos = { lx: -0.25 - 0.55 * tira, lz: 0.12 - 0.12 * tira, le: 0, rx: -0.25 - 0.55 * tira, rz: -0.12 + 0.12 * tira, re: 0 };
    const olhar = { yaw: -0.35 * (1 - sai) + Math.sin(t * 9) * 0.35 * nega, pitch: -0.05 + 0.35 * tira };
    return { miguel: { pos: MIG, rot: [0, 0.35 * (1 - sai), 0], pose: { bracos, lean: 0.03 + 0.1 * tira }, olhar } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      // a mãe aponta o vaso quebrado; o Miguel nega; a luz na janela atrás dele
      { de: 0, fn: plano(THREE, [3.2, 4.0, 7.4], [2.8, 3.9, 6.8], [0.2, 2.6, -3.4], [0.0, 2.6, -3.4], 52) },
      // ele tira o estojo do Jake de trás da almofada (a luz continua lá fora)
      { de: 0.56, fn: plano(THREE, [1.2, 3.2, 3.8], [0.9, 3.15, 3.4], [-1.8, 2.4, -4.0], [-1.8, 2.3, -4.0], 50) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [MIG.x, MIG.y, MIG.z], rotY: 0 } }, exposicao: 1.0 };
}
