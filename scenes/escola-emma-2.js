// Ep6: "Eu sabia! Mas eu gosto dela, ela é tão legal." Os livros caem do colo do Miguel;
// a Emma corre, junta os livros, entrega para ele e os dois riem.
import { montarPatio, criar, planosProporcionais, plano } from "./_escola.js";

export const perfil = { id: "escola-emma-2", nome: "Escola: Emma ajuda o Miguel", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "queda", t: fr(c, 0.08), vol: 0.15 }]; }
export function expressoes(m, c) {
  return [{ t: c.inicio, expr: "surpresa" }, { t: fr(c, 0.3), expr: "vergonha", transicao: 0.4 }, { t: fr(c, 0.6), expr: "risada", transicao: 0.3 }, { t: fr(c, 0.85), expr: "alegria", transicao: 0.4 }];
}
export function construir(THREE, kit) {
  const { smooth, clamp01, box, ease } = kit;
  const P = montarPatio(THREE, kit);
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const emma = criar(THREE, kit, "emma");
  root.add(emma.root);
  const cores = [0xd8453a, 0x3a7ad8, 0x4aa85a];
  const livros = cores.map((c, i) => { const b = box(0.45, 0.1, 0.34, c, { radius: 0.02 }); root.add(b); return b; });
  let C = { inicio: 0, fim: 4 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizarExtras(t);
    const cai = ease.in(smooth(0.0, 0.12, u));
    const vem = ease.inOut(smooth(0.1, 0.35, u));
    const junta = smooth(0.35, 0.5, u);
    const entrega = ease.inOut(smooth(0.5, 0.62, u));
    const ri = smooth(0.6, 0.7, u);
    // Emma: vem andando, abaixa, junta, entrega e ri
    emma.root.position.set(2.6 - 1.7 * vem, 0, 0.9 - 0.6 * vem);
    emma.root.rotation.y = vem < 0.99 ? -1.3 : -2.3;
    emma.pose(t, {
      andar: vem > 0.01 && vem < 0.99 ? 1.1 : 0, fase: t * 2,
      lean: 0.55 * junta * (1 - entrega) + Math.max(0, Math.sin(t * 14)) * 0.05 * ri,
      bracos: { lx: -0.2 - 1.0 * junta, lz: 0.1, le: 0, rx: -0.2 - 1.0 * junta, rz: -0.1, re: 0 },
      cabeca: { pitch: 0.3 * junta * (1 - entrega), yaw: 0 },
      expr: { smile: 0.8 + 0.2 * ri, aberta: 0.45 * ri },
    });
    // livros: do colo para o chão; depois nas mãos da Emma; depois de volta ao colo do Miguel
    livros.forEach((b, i) => {
      const colo = v3(-0.6 + 0.05 * i, 1.0 + i * 0.11, -0.45);
      const chao = v3(-0.1 + i * 0.35, 0.06, 0.2 + (i % 2) * 0.3);
      const maos = emma.root.position.clone().add(v3(-0.35, 1.15 + i * 0.11, -0.35));
      const p = colo.clone().lerp(chao, cai);
      if (junta > 0) p.lerp(maos, junta);
      if (entrega > 0) p.lerp(colo, entrega);
      b.position.copy(p);
      b.rotation.set(0, (1 - entrega) * cai * (i - 1) * 0.8, cai * (1 - junta) * 0.2 * (i - 1));
    });
    const olhar = { yaw: 0.55 * vem + 0.1, pitch: 0.4 * cai * (1 - entrega) - 0.05 };
    const bracos = { lx: -0.25 - 0.6 * cai * (1 - entrega), lz: 0.15, le: 0, rx: -0.25 - 0.6 * cai * (1 - entrega), rz: -0.15, re: 0 };
    return { miguel: { pos: v3(-0.6, 0.62, -1.15), rot: [0, 0.2, 0], pose: { bracos, lean: 0.06 + 0.05 * ri }, olhar } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-3.6, 2.6, 5.4], [-3.0, 2.4, 4.8], [0.3, 1.1, -0.4], [0.3, 1.2, -0.3], 42) },
      { de: 0.55, fn: plano(THREE, [0.6, 2.2, 4.6], [0.5, 2.2, 4.1], [-0.2, 1.7, -0.8], [-0.2, 1.75, -0.8], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [-0.6, 0.62, -1.15], rotY: 0 } }, exposicao: 1.0 };
}
