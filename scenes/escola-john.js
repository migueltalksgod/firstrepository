// Lembrança: John empurra um colega no pátio e ri (cena leve: o colega só
// cambaleia e deixa os livros caírem). Miguel não aparece.
import { montarPatio, criar, planosProporcionais, plano } from "./_escola.js";

export const perfil = { id: "escola-john", nome: "Escola: John empurra e ri", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) {
  return [{ som: "queda", t: fr(c, 0.3), vol: 0.3 }];
}
export function expressoes(m, c) {
  return [{ t: c.inicio, expr: "neutro" }];
}

export function construir(THREE, kit) {
  const { box, smooth, clamp01, ease } = kit;
  const P = montarPatio(THREE, kit);
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

  const john = criar(THREE, kit, "john");
  const colega = criar(THREE, kit, "aluno1");
  const lily = criar(THREE, kit, "lily");
  const outro = criar(THREE, kit, "aluno8");
  root.add(john.root, colega.root, lily.root, outro.root);
  // livros que caem
  const livros = [0x3a6ab0, 0xd8564a, 0x4fa05a].map((c) => {
    const b = box(0.42, 0.1, 0.32, c, { radius: 0.03 });
    root.add(b);
    return b;
  });

  let C = { inicio: 0, fim: 6 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const D = Math.max(0.5, C.fim - C.inicio);
    const u = clamp01((t - C.inicio) / D);
    P.atualizarExtras(t);

    // John anda até o colega, empurra (braços retos para frente) e ri
    const anda = ease.inOut(smooth(0.0, 0.2, u));
    const empurra = smooth(0.2, 0.26, u) * (1 - smooth(0.32, 0.4, u));
    const ri = smooth(0.3, 0.38, u);
    const jx = -2.8 + anda * 1.5;
    john.root.position.set(jx, 0, 1.2);
    john.root.rotation.y = 1.4 - ri * 0.9; // vira de frente para a câmera rindo
    const rindo = ri * Math.abs(Math.sin(t * 9));
    john.pose(t, {
      andar: anda < 1 && u < 0.2 ? 1 : 0, fase: u * D * 1.6,
      bracos: ri > 0.5
        ? { lx: 0.1, lz: 0.55, le: 0, rx: -1.25, rz: -0.25, re: 0 } // uma mão na cintura (braço aberto), aponta com a outra
        : { lx: -1.35 * empurra, lz: 0.1, le: 0, rx: -1.35 * empurra, rz: -0.1, re: 0 },
      lean: 0.15 * empurra - 0.08 * rindo,
      cabeca: { yaw: ri * 0.3, pitch: -0.15 * rindo },
      expr: { smile: 0.9 * ri, aberta: 0.6 * ri + 0.25 * rindo, fechados: 0.6 * ri, bravo: 0.3 * (1 - ri) },
    });
    // colega cambaleia para trás, livros caem
    const tomba = ease.out(smooth(0.24, 0.36, u));
    colega.root.position.set(-0.1 + tomba * 0.8, 0, 1.25);
    colega.root.rotation.y = -1.4;
    colega.pose(t, {
      lean: -0.35 * tomba * (1 - smooth(0.45, 0.6, u)),
      bracos: { lx: -0.6 * tomba, lz: 0.5 * tomba, le: 0, rx: -0.6 * tomba, rz: -0.5 * tomba, re: 0 },
      expr: { susto: tomba * (1 - smooth(0.5, 0.6, u)), triste: smooth(0.5, 0.6, u), smile: 0 },
      cabeca: { yaw: 0.4 * smooth(0.45, 0.6, u) },
    });
    livros.forEach((l, i) => {
      const k = smooth(0.25, 0.4, u);
      const x0 = -0.1 + 0.15, y0 = 1.25;
      const xf = 0.4 + i * 0.45, zf = 1.8 + i * 0.2;
      l.position.set(x0 + (xf - x0) * k, y0 * (1 - k) + 0.05 + Math.sin(k * Math.PI) * 0.5, 1.4 + (zf - 1.4) * k);
      l.rotation.set(k * 1.2 * (i - 1), k * (i + 1), k * 2.2 * (i % 2 ? 1 : -1) * (1 - smooth(0.38, 0.4, u)));
    });
    // outros olham, assustados/tristes
    lily.root.position.set(1.8, 0, -0.4);
    lily.root.rotation.y = -0.9;
    lily.pose(t, { expr: { triste: smooth(0.3, 0.4, u) * 0.8, susto: smooth(0.25, 0.32, u) * (1 - smooth(0.45, 0.55, u)) } });
    outro.root.position.set(-3.6, 0, -0.6);
    outro.root.rotation.y = 0.9;
    outro.pose(t, { expr: { triste: smooth(0.3, 0.4, u) * 0.8, susto: smooth(0.25, 0.32, u) * (1 - smooth(0.45, 0.55, u)) } });
    return { miguel: { visivel: false } };
  }

  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // 1. de lado: John vai até o colega e empurra
      { de: 0, fn: plano(THREE, [-0.4, 2.8, 9.6], [-0.2, 2.6, 8.8], [-0.8, 1.5, 1.2], [-0.5, 1.5, 1.2], 40) },
      // 2. baixo, de frente: John rindo, "forte"
      { de: 0.36, fn: plano(THREE, [-0.2, 1.1, 7.0], [-0.3, 1.1, 6.4], [-1.3, 1.95, 1.2], [-1.3, 2.0, 1.2], 40) },
      // 3. aberto: John rindo no meio do pátio, os outros olhando
      { de: 0.68, fn: plano(THREE, [-3.6, 3.4, 8.6], [-2.6, 3.0, 7.6], [-0.4, 1.4, 0.8], [-0.6, 1.5, 0.8], 42) },
    ], inicio, fim);
  }

  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
