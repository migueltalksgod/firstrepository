// Ep7b: "I mean… taking Jake's pencil pouch without asking… doesn't count, right?"
// Pátio: o Jake está de costas conversando com um colega; o estojo amarelo dele está no banco, ao lado
// do Miguel. O Miguel olha para os lados, pega o estojo e esconde no colo.
import { montarPatio, criar, planosProporcionais, plano } from "./_escola.js";

export const perfil = { id: "escola-estojo", nome: "Escola: o estojo do Jake", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons() { return []; }
export function expressoes(m, c) {
  return [{ t: c.inicio, expr: "desconfiado" }, { t: fr(c, 0.45), expr: "esperto", transicao: 0.3 }, { t: fr(c, 0.75), expr: "vergonha", transicao: 0.4 }];
}
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const P = montarPatio(THREE, kit);
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const jake = criar(THREE, kit, "aluno7"), amigo = criar(THREE, kit, "aluno3");
  root.add(jake.root, amigo.root);
  // mochila do Jake no banco e o estojo amarelo (com zíper)
  const mochila = box(0.6, 0.7, 0.35, 0xc83a3a, { radius: 0.08 }); mochila.position.set(1.0, 0.98, -1.15); root.add(mochila);
  const estojo = new THREE.Group();
  const ec = box(0.55, 0.2, 0.22, 0xf2c230, { radius: 0.07 }); estojo.add(ec);
  const zip = box(0.5, 0.04, 0.04, 0x6b4a10, { radius: 0.01 }); zip.position.set(0, 0.1, 0.06); estojo.add(zip);
  root.add(estojo);
  let C = { inicio: 0, fim: 4 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizarExtras(t);
    const olhaLados = u < 0.4 ? Math.sin(u / 0.4 * Math.PI * 2) : 0;
    const estica = smooth(0.4, 0.52, u) * (1 - smooth(0.58, 0.68, u));
    const pegou = smooth(0.55, 0.68, u);
    // Jake e o amigo conversando, de costas para o banco
    jake.root.position.set(2.4, 0, 1.6); jake.root.rotation.y = 2.4;
    jake.pose(t, { bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.4 - 0.3 * Math.max(0, Math.sin(t * 3)), rz: -0.1, re: 0 }, expr: { smile: 0.6, aberta: 0.3 * Math.max(0, Math.sin(t * 6)) } });
    amigo.root.position.set(3.2, 0, 0.6); amigo.root.rotation.y = -0.8;
    amigo.pose(t + 1, { bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.2, rz: -0.1, re: 0 }, expr: { smile: 0.7, aberta: 0.3 * Math.max(0, Math.sin(t * 5 + 1)) } });
    // estojo: no banco -> na mão -> no colo do Miguel
    const pBanco = v3(0.35, 0.72, -1.0), pColo = v3(-0.55, 1.0, -0.6);
    estojo.position.copy(pBanco.clone().lerp(pColo, pegou)); estojo.position.y += 0.25 * Math.sin(pegou * Math.PI);
    estojo.rotation.set(0, 0.3 * pegou, 0);
    const olhar = { yaw: 0.5 * olhaLados + (u >= 0.4 && u < 0.7 ? 0.45 : 0) - 0.2 * smooth(0.7, 0.8, u), pitch: u >= 0.4 && u < 0.7 ? 0.35 : 0.15 * smooth(0.7, 0.85, u) };
    const bracos = { lx: -0.2, lz: 0.1, le: 0, rx: -0.2 - 0.9 * estica - 0.5 * pegou, rz: -0.1 - 0.5 * estica, re: 0 };
    return { miguel: { pos: v3(-0.6, 0.62, -1.15), rot: [0, 0.15 + 0.25 * estica, 0], pose: { bracos, lean: 0.05 * estica }, olhar } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-3.6, 2.8, 5.8], [-3.2, 2.6, 5.2], [0.4, 1.4, -0.6], [0.3, 1.3, -0.8], 44) },
      { de: 0.42, fn: plano(THREE, [-1.0, 2.2, 3.2], [-0.9, 2.1, 2.9], [0.0, 1.1, -0.9], [-0.2, 1.2, -0.9], 40) },
      { de: 0.72, fn: plano(THREE, [-2.6, 2.1, 2.8], [-2.4, 2.05, 2.5], [-0.6, 1.75, -1.15], [-0.6, 1.7, -1.15], 38) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [-0.6, 0.62, -1.15], rotY: 0 } }, exposicao: 1.0 };
}
