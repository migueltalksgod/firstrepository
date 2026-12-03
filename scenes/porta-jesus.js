// Ep6: "Eu poderia! Mas Eu o deixei ir. Se Eu forçasse todos a entrar no céu, Eu partiria o coração
// de quem nunca Me quis." -> Jesus bate à porta de uma casa fechada (Ap 3:20), espera com carinho;
// a porta não abre; Ele encosta a mão na porta, deixa uma luzinha no batente e dá um passo atrás — sem forçar.
import { montarFazenda, criar, plano } from "./_fazenda.js";
import { planosProporcionais } from "../engine/lib/cenario.js";
import { criarOrbe } from "./_luz.js";

export const perfil = { id: "porta-jesus", nome: "Jesus bate à porta", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [0.1, 0.16, 0.22].map((f) => ({ som: "queda", t: fr(c, f), vol: 0.12 })); }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, ease } = kit;
  const F = montarFazenda(THREE, kit, { tarde: true });
  const root = F.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const jesus = criar(THREE, kit, "jesus");
  root.add(jesus.root);
  const DX = F.casa.x, DZ = F.casa.z;                 // frente da porta
  const orbe = criarOrbe(THREE, kit, { tamanho: 0.35, luz: 1.2, alcance: 2.5 });
  root.add(orbe.root, orbe.trilha);
  let C = { inicio: 0, fim: 9 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const bate = smooth(0.05, 0.1, u) * (1 - smooth(0.28, 0.33, u));
    const toc = bate * Math.max(0, Math.sin((t - C.inicio) * 14));
    const mao = smooth(0.5, 0.58, u) * (1 - smooth(0.72, 0.78, u));
    const recua = ease.inOut(smooth(0.78, 0.95, u));
    jesus.root.position.set(DX, 0, DZ + 0.55 + 2.2 * recua);
    const vira = ease.inOut(smooth(0.7, 0.82, u));
    jesus.root.rotation.y = Math.PI + 0.2 - (Math.PI - 0.1) * vira;
    jesus.pose(t, {
      andar: recua > 0.02 && recua < 0.98 ? 0.6 : 0, fase: t * 1.5,
      bracos: { lx: -0.15 - 1.3 * mao, lz: 0.12, le: 0, rx: -0.2 - 1.5 * bate - 0.25 * toc, rz: -0.1, re: 0 },
      cabeca: { pitch: 0.25 * smooth(0.35, 0.45, u) * (1 - smooth(0.8, 0.9, u)), yaw: 0.35 * smooth(0.88, 0.98, u) },
      expr: { smile: 0.55, triste: 0.35 * smooth(0.35, 0.5, u) },
    });
    const luzU = smooth(0.62, 0.7, u);
    orbe.mover(() => v3(DX + 0.75, 1.9 + Math.sin(t * 2) * 0.05, DZ - 0.7), t, { visivel: luzU });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // de lado: Jesus diante da porta fechada, batendo
      { de: 0, fn: plano(THREE, [DX - 6.5, 3.4, DZ + 9.5], [DX - 5.8, 3.2, DZ + 8.7], [DX, 2.0, DZ], [DX, 2.0, DZ + 0.3], 40) },
      // por trás do ombro: a mão na porta, a luzinha; Ele recua sem forçar
      { de: 0.45, fn: plano(THREE, [DX - 2.6, 2.9, DZ + 8.6], [DX - 2.4, 2.8, DZ + 8.0], [DX, 2.3, DZ + 0.8], [DX, 2.3, DZ + 2.2], 42) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(DX, 1, DZ) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
