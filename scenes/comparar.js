// Ep13: "Às vezes eu olho para outras pessoas e queria ser como elas. Parece que todo mundo tem algo que me falta."
// Pátio da escola: o Miguel sozinho no banco olha os colegas — o atleta quicando a bola, o que ganhou
// uma medalha (os outros aplaudem), o popular rindo com os amigos. Ele olha um por um e suspira.
import { montarPatio, criar, planosProporcionais, plano } from "./_escola.js";

export const perfil = { id: "comparar", nome: "Miguel se compara aos colegas", tipo: "acao" };
export function sons() { return []; }
export function expressoes(m, c) {
  const D = c.fim - c.inicio;
  return [{ t: c.inicio, expr: "curioso" }, { t: c.inicio + D * 0.35, expr: "preocupacao", transicao: 0.5 }, { t: c.inicio + D * 0.7, expr: "tristeza", transicao: 0.6 }];
}
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const P = montarPatio(THREE, kit, { tarde: false });
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const atleta = criar(THREE, kit, "aluno5");
  const campeao = criar(THREE, kit, "aluno3");
  const fas = ["aluno2", "aluno6"].map((n) => criar(THREE, kit, n));
  const popular = criar(THREE, kit, "aluno4");
  const amigos = ["aluno7", "aluno1"].map((n) => criar(THREE, kit, n));
  [atleta, campeao, popular, ...fas, ...amigos].forEach((b) => root.add(b.root));
  const bola = box(0.5, 0.5, 0.5, 0xe0662a, { radius: 0.18 }); root.add(bola);
  const medalha = box(0.3, 0.3, 0.08, 0xf2c230, { radius: 0.06, emissive: 0x6a4a00 }); root.add(medalha);
  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizarExtras(t);
    // atleta: quica a bola e pula
    atleta.root.position.set(-4.2, 0, 3.4); atleta.root.rotation.y = 0.5;
    const q = Math.abs(Math.sin(t * 4));
    atleta.pose(t, { bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.9 + 0.3 * q, rz: -0.15, re: 0 }, expr: { smile: 0.9 }, pulo: 0.1 * Math.max(0, Math.sin(t * 2)) });
    bola.position.set(-4.2 + 0.55, 0.3 + 1.0 * q, 3.4 + 0.55);
    // campeão com medalha; os outros batem palmas
    campeao.root.position.set(1.4, 0, 4.6); campeao.root.rotation.y = -0.2;
    campeao.pose(t, { bracos: { lx: -2.6, lz: 0.3, le: 0, rx: -0.2, rz: -0.1, re: 0 }, expr: { smile: 1, aberta: 0.3 } });
    medalha.position.copy(campeao.ancoras.peito()).add(v3(-0.05, -0.1, 0.33));
    fas.forEach((b, i) => {
      b.root.position.set(0.0 + i * 3.0, 0, 5.8 + i * 0.3); b.root.rotation.y = i ? -2.2 : 2.4;
      const palma = Math.sin(t * 12 + i) * 0.18;
      b.pose(t, { bracos: { lx: -1.2, lz: -0.35 + palma, le: 0, rx: -1.2, rz: 0.35 - palma, re: 0 }, expr: { smile: 0.9, aberta: 0.25 } });
    });
    // popular rindo com os amigos
    popular.root.position.set(4.6, 0, 2.2); popular.root.rotation.y = -0.4;
    popular.pose(t, { bracos: { lx: -0.3, lz: 0.6, le: 0, rx: -0.3, rz: -0.6, re: 0 }, expr: { smile: 1, aberta: 0.4 + 0.2 * Math.sin(t * 9) }, cabeca: { pitch: -0.1 } });
    amigos.forEach((b, i) => {
      b.root.position.set(5.6 + i * 0.4, 0, 3.4 - i * 2.1); b.root.rotation.y = i ? -0.2 : -2.2;
      b.pose(t, { bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.2, rz: -0.1, re: 0 }, expr: { smile: 1, aberta: 0.3 * Math.max(0, Math.sin(t * 8 + i)) } });
    });
    // o Miguel olha um por um (esquerda -> centro -> direita) e depois abaixa a cabeça
    const k = smooth(0, 0.6, u);
    const yaw = k < 0.33 ? -0.55 : k < 0.66 ? 0.0 : 0.5;
    const baixa = smooth(0.68, 0.85, u);
    return { miguel: { pos: v3(0, 0.62, -1.15), rot: [0, 0, 0], pose: { bracos: { lx: -0.1, lz: 0.14, le: 0, rx: -0.1, rz: -0.14, re: 0 }, lean: 0.03 + 0.06 * baixa }, olhar: { yaw: yaw * (1 - baixa), pitch: -0.02 + 0.3 * baixa } } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // por trás do Miguel: ele no banco, os colegas brilhando à frente
      { de: 0, fn: plano(THREE, [3.6, 4.6, -6.0], [3.2, 4.4, -5.4], [-0.6, 1.3, 4], [0.2, 1.3, 4], 50) },
      // o rosto dele, triste, com os colegas desfocados ao fundo
      { de: 0.6, fn: plano(THREE, [-3.6, 2.4, 3.6], [-3.2, 2.35, 3.1], [0, 1.95, -1.1], [0, 2.0, -1.1], 42) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, 0.62, -1.15], rotY: 0 } }, exposicao: 1.0 };
}
