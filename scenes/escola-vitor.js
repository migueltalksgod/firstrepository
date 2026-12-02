// Lembrança: no recreio, Vitor divide o lanche com o Miguel no banco do pátio.
// Coreografia proporcional à duração da fala.
import { montarPatio, criar, planosProporcionais, plano } from "./_escola.js";

export const perfil = { id: "escola-vitor", nome: "Escola: Vitor divide o lanche", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;

export function sons(m, c) {
  return [{ som: "brilho", t: fr(c, 0.5), vol: 0.25 }];
}
export function expressoes(m, c) {
  return [
    { t: c.inicio, expr: "atento" },
    { t: fr(c, 0.42), expr: "surpresa", transicao: 0.3 },
    { t: fr(c, 0.55), expr: "alegria", transicao: 0.4 },
    { t: fr(c, 0.85), expr: "sorriso", transicao: 0.5 },
  ];
}

export function construir(THREE, kit) {
  const { box, smooth, clamp01, ease } = kit;
  const P = montarPatio(THREE, kit);
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

  const vitor = criar(THREE, kit, "vitor");
  vitor.root.position.set(0.8, 0.62, -1.05);
  root.add(vitor.root);

  // lancheira vermelha no colo do Vitor
  const lanch = new THREE.Group();
  const caixa = box(0.6, 0.26, 0.4, 0xd8413a, { radius: 0.06 });
  lanch.add(caixa);
  const tampa = box(0.62, 0.06, 0.42, 0xb8302a, { radius: 0.03 });
  tampa.position.y = 0.15;
  lanch.add(tampa);
  lanch.position.set(0.8, 1.02, -0.3);
  root.add(lanch);
  // sanduíche: duas metades
  const metade = () => {
    const g = new THREE.Group();
    const pao = 0xe8b46a;
    for (const [y, c, h] of [[-0.06, pao, 0.07], [0, 0x6ab04a, 0.03], [0.03, 0xd8564a, 0.03], [0.08, pao, 0.07]]) {
      const b = box(0.26, h, 0.3, c, { radius: 0.025 });
      b.position.y = y;
      g.add(b);
    }
    root.add(g);
    return g;
  };
  const sandA = metade(), sandB = metade();

  let C = { inicio: 0, fim: 6 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const D = Math.max(0.5, C.fim - C.inicio);
    const u = clamp01((t - C.inicio) / D);
    P.atualizarExtras(t);

    // tampa abre, sanduíche sobe, se divide e metade vai para o Miguel
    const abre = smooth(0.05, 0.18, u);
    tampa.rotation.x = -abre * 1.6;
    tampa.position.set(0, 0.15 + abre * 0.12, -abre * 0.18);
    const sobe = ease.inOut(smooth(0.15, 0.32, u));
    const divide = ease.inOut(smooth(0.32, 0.44, u));
    const entrega = ease.inOut(smooth(0.46, 0.66, u));
    const base = v3(0.8, 1.05 + sobe * 0.55, -0.3 + sobe * 0.05);
    sandB.position.copy(base).add(v3(0.16 * divide, 0, 0));
    const aPos = base.clone().add(v3(-0.16 * divide, 0, 0));
    const mao = v3(-0.12, 1.62, -0.15);
    sandA.position.copy(aPos.lerp(mao, entrega));
    sandA.rotation.y = entrega * 0.6;
    sandB.rotation.z = divide * 0.15;

    // Vitor: olha a lancheira, depois oferece olhando para o Miguel
    const olhaMiguel = smooth(0.4, 0.5, u);
    vitor.pose(t, {
      sentado: true,
      bracos: {
        lx: -0.9 * sobe - 0.1, lz: 0.05, le: 0,
        rx: -0.9 * sobe - 0.35 * entrega * (1 - smooth(0.7, 0.85, u)), rz: -0.05 - 0.55 * entrega * (1 - smooth(0.7, 0.85, u)), re: 0,
      },
      cabeca: { yaw: -0.75 * olhaMiguel, pitch: 0.35 * (1 - olhaMiguel) },
      expr: { smile: 0.8, aberta: u > 0.5 ? 0.2 : 0 },
    });

    // Miguel: recebe com o braço esquerdo (reto) e fica feliz
    const pega = smooth(0.48, 0.62, u);
    const bracos = { lx: -0.2 - 0.95 * pega, lz: 0.12 + 0.35 * pega, le: 0, rx: -0.2, rz: -0.12, re: 0 };
    const olhar = { yaw: 0.55 + 0.15 * smooth(0.6, 0.8, u), pitch: 0.15 * (1 - pega) };
    return { miguel: { pos: v3(-0.6, 0.62, -1.15), rot: [0, 0, 0], pose: { bracos, lean: 0.02 }, olhar } };
  }

  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // 1. aberto: o pátio da escola, os dois no banco
      { de: 0, fn: plano(THREE, [-4.2, 3.4, 7.5], [-3.2, 2.9, 6.2], [0.1, 1.4, -1.2], [0.1, 1.6, -1.0], 42) },
      // 2. dois-planos de frente: Vitor abre a lancheira
      { de: 0.28, fn: plano(THREE, [2.3, 2.7, 6.6], [1.9, 2.6, 6.0], [0.15, 1.6, -0.9], [0.1, 1.65, -0.9], 40) },
      // 3. perto: a metade do sanduíche passando para o Miguel
      { de: 0.46, fn: plano(THREE, [3.2, 2.5, 4.6], [2.8, 2.4, 4.1], [-0.1, 1.6, -0.6], [-0.3, 1.7, -0.7], 38) },
      // 4. o sorriso do Miguel (lado direito do rosto, como na conversa)
      { de: 0.72, fn: plano(THREE, [-3.4, 2.6, 4.9], [-3.0, 2.5, 4.4], [-0.3, 1.75, -1.1], [-0.3, 1.8, -1.1], 38) },
    ], inicio, fim);
  }

  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [-0.6, 0.62, -1.15], rotY: 0 } }, exposicao: 1.0 };
}
