// Ep13: "Você não pode passar a vida tentando ser o que os outros aprovam."
// Pátio da escola: três colegas de boné vermelho riem juntos, de costas para o banco. O Miguel, com um
// boné vermelho igual ao deles (tentando se encaixar), acena — ninguém percebe; ele abaixa o braço, sem graça.
import { montarPatio, criar, planosProporcionais, plano } from "./_escola.js";

export const perfil = { id: "aprovacao", nome: "Tentando ser aprovado", tipo: "acao" };
export function sons() { return []; }
export function expressoes(m, c) {
  const D = c.fim - c.inicio;
  return [{ t: c.inicio, expr: "sorriso" }, { t: c.inicio + D * 0.55, expr: "timido", transicao: 0.4 }, { t: c.inicio + D * 0.8, expr: "tristeza", transicao: 0.4 }];
}
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const P = montarPatio(THREE, kit, { tarde: true });
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const BONE = { bone: { cor: 0xc8302a, virado: false } };
  const turma = [criar(THREE, kit, "aluno5", { bone: { cor: 0xc8302a, virado: false } }), criar(THREE, kit, "aluno9", BONE), criar(THREE, kit, "aluno3", BONE)];
  turma.forEach((b) => root.add(b.root));
  // boné vermelho do Miguel (copiando a turma)
  const bone = new THREE.Group();
  const copa = box(1.5, 0.42, 1.45, 0xc8302a, { radius: 0.12 }); bone.add(copa);
  const aba = box(1.3, 0.08, 0.7, 0xa82420, { radius: 0.03 }); aba.position.set(0, -0.16, 0.95); bone.add(aba);
  root.add(bone);
  const MZ = -1.15;
  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizarExtras(t);
    // a roda de colegas (de costas para o Miguel), rindo entre si
    const roda = [[3.4, 0.9, 1.57], [4.6, 0.1, -0.46], [4.7, 1.6, -2.52]];
    turma.forEach((b, i) => {
      b.root.position.set(roda[i][0], 0, roda[i][1]); b.root.rotation.y = roda[i][2];
      b.pose(t, { bracos: { lx: -0.3, lz: 0.3, le: 0, rx: -0.3, rz: -0.3, re: 0 }, expr: { smile: 1, aberta: 0.3 * Math.max(0, Math.sin(t * 8 + i * 2)) }, cabeca: { pitch: -0.08 } });
    });
    const acena = smooth(0.08, 0.18, u) * (1 - smooth(0.55, 0.68, u));
    const balanco = Math.sin(t * 9) * 0.25 * acena;
    bone.position.set(0, 0.62 + 2.47, MZ + 0.05);
    bone.rotation.set(0.05 + 0.25 * smooth(0.7, 0.9, u), 0.45 * (1 - smooth(0.65, 0.85, u)), 0);
    return {
      miguel: {
        pos: v3(0, 0.62, MZ), rot: [0, 0, 0],
        pose: { bracos: { lx: -0.1, lz: 0.14, le: 0, rx: -0.1 - 2.55 * acena, rz: -0.14 - 0.3 * acena + balanco, re: 0 }, lean: 0.06 * smooth(0.7, 0.9, u) },
        olhar: { yaw: 0.45 * (1 - smooth(0.65, 0.85, u)), pitch: 0.25 * smooth(0.7, 0.9, u) },
      },
    };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([{ de: 0, fn: plano(THREE, [-2.6, 3.3, 10.0], [-2.2, 3.1, 9.0], [2.2, 1.9, 0.0], [2.0, 1.9, -0.2], 50) }], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, 0.62, MZ], rotY: 0 } }, exposicao: 1.0 };
}
