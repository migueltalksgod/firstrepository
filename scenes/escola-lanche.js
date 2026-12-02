// "É igual ao meu amigo que não divide o lanche com ninguém": no pátio, um
// menino abraça a lancheira e vira de costas quando os colegas pedem.
import { montarPatio, criar, planosProporcionais, plano } from "./_escola.js";

export const perfil = { id: "escola-lanche", nome: "Escola: o amigo que não divide", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const P = montarPatio(THREE, kit);
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const amigo = criar(THREE, kit, "aluno5");
  const a = criar(THREE, kit, "lily");
  const b = criar(THREE, kit, "aluno9");
  root.add(amigo.root, a.root, b.root);
  const lanche = new THREE.Group();
  const cx = box(0.6, 0.3, 0.4, 0x3a8ad8, { radius: 0.06 });
  const cook = box(0.3, 0.06, 0.3, 0xc8843a, { radius: 0.05 });
  cook.position.y = 0.2;
  lanche.add(cx, cook);
  root.add(lanche);
  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizarExtras(t);
    const vira = smooth(0.35, 0.5, u);
    amigo.root.position.set(0.6, 0, 1.0);
    amigo.root.rotation.y = -0.9 + vira * 2.2;
    amigo.pose(t, {
      bracos: { lx: -1.05, lz: -0.32, le: 0, rx: -1.05, rz: 0.32, re: 0 },
      cabeca: { yaw: -0.5 * vira, pitch: 0.1 },
      expr: { smile: 0.4 + 0.3 * vira, bravo: 0.4 * (1 - vira), fechados: 0.5 * vira },
    });
    const m = amigo.root;
    const ang = m.rotation.y;
    lanche.position.set(m.position.x + Math.sin(ang) * 0.55, 1.25, m.position.z + Math.cos(ang) * 0.55);
    lanche.rotation.y = ang;
    const pede = (bo, x, z, ry, fase) => {
      bo.root.position.set(x, 0, z);
      bo.root.rotation.y = ry;
      const p = smooth(0.1, 0.25, u) * (1 - smooth(0.5, 0.6, u));
      bo.pose(t, { bracos: { lx: -0.15, lz: 0.1, le: 0, rx: -0.2 - 1.2 * p, rz: -0.1, re: 0 }, expr: { smile: 0.6 * (1 - vira), triste: vira }, cabeca: { pitch: 0.05 } });
    };
    pede(a, -0.9, 1.9, 2.3, 0);
    pede(b, -1.1, 0.2, 1.4, 1);
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [3.2, 3.1, 9.0], [2.8, 3.0, 8.2], [-0.2, 1.4, 1.0], [-0.1, 1.5, 1.0], 40) },
      { de: 0.5, fn: plano(THREE, [3.6, 2.4, 4.4], [3.2, 2.4, 3.9], [0.6, 2.0, 1.0], [0.6, 2.1, 1.0], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
