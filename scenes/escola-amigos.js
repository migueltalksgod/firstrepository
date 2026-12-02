// "Isso é o que eu quero para você, para a Lily e para o John também":
// fim de tarde no pátio, Miguel no banco com Lily e John, os três sorrindo.
import { montarPatio, criar, planosProporcionais, plano } from "./_escola.js";

export const perfil = { id: "escola-amigos", nome: "Escola: Miguel, Lily e John", tipo: "acao" };
export function sons() { return []; }
export function expressoes(m, c) {
  return [{ t: c.inicio, expr: "sorriso" }, { t: c.inicio + (c.fim - c.inicio) * 0.6, expr: "alegria", transicao: 0.5 }];
}

export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const P = montarPatio(THREE, kit, { tarde: true });
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const lily = criar(THREE, kit, "lily");
  const john = criar(THREE, kit, "john");
  lily.root.position.set(1.0, 0.62, -1.05);
  john.root.position.set(-1.05, 0.62, -1.05);
  root.add(lily.root, john.root);

  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const D = Math.max(0.5, C.fim - C.inicio);
    const u = clamp01((t - C.inicio) / D);
    P.atualizarExtras(t);
    const acena = smooth(0.2, 0.3, u) * (1 - smooth(0.6, 0.7, u));
    lily.pose(t, {
      sentado: true,
      bracos: { lx: -0.15, lz: 0.1 + acena * (2.4 + Math.sin(t * 10) * 0.25), le: 0, rx: -0.15, rz: -0.1, re: 0 },
      cabeca: { yaw: -0.25 + 0.25 * smooth(0.6, 0.8, u) },
      expr: { smile: 1, aberta: acena * 0.3 },
    });
    const ri = smooth(0.45, 0.6, u);
    john.pose(t, {
      sentado: true,
      bracos: { lx: -0.15, lz: 0.1, le: 0, rx: -0.15, rz: -0.1, re: 0 },
      cabeca: { yaw: 0.35 * (1 - ri) + 0.1, pitch: -0.05 * ri },
      expr: { smile: 0.6 + 0.4 * ri, aberta: 0.25 * ri, fechados: 0.5 * ri },
    });
    const olhar = { yaw: u < 0.45 ? 0.35 : -0.35, pitch: 0 };
    return { miguel: { pos: v3(0, 0.62, -1.15), rot: [0, 0, 0], pose: { bracos: { lx: -0.15, lz: 0.12, le: 0, rx: -0.15, rz: -0.12, re: 0 } }, olhar } };
  }

  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.4, 2.8, 8.4], [0.2, 2.5, 6.6], [0, 1.65, -1.1], [0, 1.75, -1.1], 40) },
      { de: 0.5, fn: plano(THREE, [-3.6, 2.7, 6.2], [-3.2, 2.6, 5.6], [-0.6, 1.75, -1.1], [-0.5, 1.8, -1.1], 38) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, 0.62, -1.15], rotY: 0 } }, exposicao: 1.0 };
}
