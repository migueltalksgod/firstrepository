// Ep7: "Um ladrão foi preso e condenado a morrer numa cruz." Dois soldados seguram o ladrão
// pelos braços e o levam pela rua do mercado; o povo olha.
import { montarMercado, criar, plano } from "./_mercado.js";

export const perfil = { id: "ladrao-preso", nome: "O ladrão é preso", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const { root } = montarMercado(THREE, kit);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const ladrao = criar(THREE, kit, "ladrao");
  const s1 = criar(THREE, kit, "soldado"), s2 = criar(THREE, kit, "soldado", { semente: 791 });
  const povo = ["povo3", "mercador", "velha", "hebreu2"].map((n, i) => criar(THREE, kit, n, { semente: 780 + i }));
  root.add(ladrao.root, s1.root, s2.root, ...povo.map((b) => b.root));
  let C = { inicio: 0, fim: 4 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const z = 3 - u * 5;
    ladrao.root.position.set(0, 0, z); ladrao.root.rotation.y = Math.PI;
    ladrao.pose(t, { andar: 0.6, fase: t * 1.1, bracos: { lx: 0.35, lz: 0.25, le: 0, rx: 0.35, rz: -0.25, re: 0 }, lean: 0.2, cabeca: { pitch: 0.35 }, expr: { triste: 1, smile: 0 } });
    for (const [s, x] of [[s1, -0.85], [s2, 0.85]]) {
      s.root.position.set(x, 0, z + 0.1); s.root.rotation.y = Math.PI;
      s.pose(t, { andar: 0.6, fase: t * 1.1 + (x > 0 ? 0.5 : 0), bracos: x < 0 ? { lx: -0.1, lz: 0.1, le: 0, rx: -0.4, rz: 0.5, re: 0 } : { lx: -0.4, lz: -0.5, le: 0, rx: -0.1, rz: -0.1, re: 0 }, expr: { smile: 0, bravo: 0.6 } });
    }
    povo.forEach((b, i) => {
      const lado = i % 2 ? 1 : -1;
      b.root.position.set(lado * (2.4 + i * 0.3), 0, 1 - i * 1.2);
      b.root.rotation.y = -lado * 1.4;
      b.pose(t + i, { expr: { smile: 0, susto: 0.5 } });
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return [{ inicio, fim, fn: plano(THREE, [2.4, 4.6, -10.5], [2.0, 4.4, -9.5], [0, 2.6, 1.5], [0, 2.6, -1.5], 42) }];
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
