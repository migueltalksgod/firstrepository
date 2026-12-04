// Ep15: "O técnico escolheu ele como capitão no meu lugar, e hoje o time dele perdeu, e eu fiquei feliz."
// Pátio: o técnico põe a braçadeira no Lucas e o time comemora; o Miguel no banco olha. Depois o time do
// Lucas volta de cabeça baixa (perderam) — o Miguel dá um sorrisinho de canto e logo fica sem graça.
import { montarPatio, criar, planosProporcionais, plano } from "./_escola.js";

export const perfil = { id: "escola-capitao", nome: "Lucas vira capitão; depois perde", tipo: "acao" };
export function sons() { return []; }
export function expressoes(m, c) {
  const D = c.fim - c.inicio;
  return [{ t: c.inicio, expr: "tristeza" }, { t: c.inicio + D * 0.55, expr: "ironico", transicao: 0.4 }, { t: c.inicio + D * 0.8, expr: "vergonha", transicao: 0.4 }];
}
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const P = montarPatio(THREE, kit, { tarde: false });
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const lucas = criar(THREE, kit, "lucas"), tec = criar(THREE, kit, "tecnico");
  const time = ["colega1", "colega2", "aluno7"].map((n) => criar(THREE, kit, n));
  root.add(lucas.root, tec.root, ...time.map((b) => b.root));
  const faixa = box(0.34, 0.16, 0.34, 0xf2c230, { radius: 0.03 }); root.add(faixa);
  const bola = box(0.5, 0.5, 0.5, 0xffffff, { radius: 0.2 }); bola.position.set(4.4, 0.25, 4.4); root.add(bola);
  let C = { inicio: 0, fim: 6 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizarExtras(t);
    const perdeu = smooth(0.48, 0.56, u);
    const festa = smooth(0.1, 0.2, u) * (1 - perdeu);
    lucas.root.position.set(2.2, 0, 4.0); lucas.root.rotation.y = -2.6 * (1 - perdeu) + Math.PI * 0.85 * perdeu;
    lucas.pose(t, { pulo: 0.25 * festa * Math.max(0, Math.sin(t * 7)), bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.2 - 2.6 * festa, rz: -0.1, re: 0 }, cabeca: { pitch: 0.35 * perdeu }, expr: { smile: 1 - perdeu, aberta: 0.4 * festa, triste: 0.8 * perdeu } });
    faixa.position.copy(lucas.root.position).add(v3(0.55, 2.0, 0));
    tec.root.position.set(3.6, 0, 5.2); tec.root.rotation.y = -2.3;
    tec.pose(t, { bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -1.2 * (1 - perdeu), rz: -0.2, re: 0 }, expr: { smile: 0.8 * (1 - perdeu), triste: 0.4 * perdeu } });
    time.forEach((b, i) => {
      b.root.position.set(0.6 + i * 1.6, 0, 5.4 + (i % 2) * 0.8); b.root.rotation.y = Math.PI + 0.3 - i * 0.3;
      b.pose(t + i, { pulo: 0.3 * festa * Math.max(0, Math.sin(t * 8 + i)), bracos: { lx: -0.3 - 2.3 * festa, lz: 0.3, le: 0, rx: -0.3 - 2.3 * festa, rz: -0.3, re: 0 }, cabeca: { pitch: 0.35 * perdeu }, expr: { smile: 1 - perdeu, aberta: 0.4 * festa, triste: 0.8 * perdeu } });
    });
    const yaw = 0.35 * (1 - smooth(0.82, 0.92, u));
    return { miguel: { pos: v3(0, 0.62, -1.15), rot: [0, 0, 0], pose: { bracos: { lx: -0.12, lz: 0.14, le: 0, rx: -0.12, rz: -0.14, re: 0 }, lean: 0.05 * smooth(0.8, 0.95, u) }, olhar: { yaw, pitch: 0.25 * smooth(0.82, 0.92, u) } } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // por trás do Miguel: o time comemorando o novo capitão
      { de: 0, fn: plano(THREE, [-3.0, 4.2, -6.4], [-2.6, 4.0, -5.8], [1.8, 1.6, 4.2], [2.0, 1.6, 4.4], 48) },
      // o rosto do Miguel: o sorrisinho e a vergonha
      { de: 0.5, fn: plano(THREE, [-3.4, 2.4, 3.8], [-3.0, 2.35, 3.2], [0, 1.95, -1.1], [0, 2.0, -1.1], 42) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, 0.62, -1.15], rotY: 0 } }, exposicao: 1.0 };
}
