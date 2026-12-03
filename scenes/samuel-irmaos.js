// Ep13 (1 Sm 16): "Uma vez, um servo Meu precisava escolher um dos filhos de um homem para ser rei.
// Quando olhou para eles, quis escolher o mais forte, o que mais parecia um rei, porque as pessoas veem o exterior…"
// Na frente da casa de Jessé: três irmãos enfileirados (Eliabe, o mais alto e forte, de túnica vermelha).
// Samuel (profeta de barba branca, com o chifre de óleo) passa pela fila, para diante de Eliabe,
// olha para cima admirado e levanta o chifre… mas hesita e abaixa, balançando a cabeça.
import { montarFazenda, criar, plano } from "./_fazenda.js";
import { planosProporcionais } from "../engine/lib/cenario.js";

export const perfil = { id: "samuel-irmaos", nome: "Samuel e os filhos de Jessé", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function chifre(THREE, kit) {
  const g = new THREE.Group();
  [[0, 0, 0, 0.16], [0.05, 0.14, 0, 0.13], [0.12, 0.26, 0, 0.1], [0.21, 0.34, 0, 0.07]].forEach(([x, y, z, s], i) => {
    const b = kit.box(s, 0.16, s, i === 0 ? 0x8a5a34 : 0xe8dcc0, { radius: 0.03 }); b.position.set(x, y, z); g.add(b);
  });
  return g;
}
export function construir(THREE, kit) {
  const { smooth, clamp01, ease } = kit;
  const F = montarFazenda(THREE, kit, { tarde: false });
  const root = F.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const samuel = criar(THREE, kit, "elias");
  const jesse = criar(THREE, kit, "paiVelho");
  const irmaos = ["eliabe", "irmao2", "irmao3"].map((n) => criar(THREE, kit, n));
  root.add(samuel.root, jesse.root, ...irmaos.map((b) => b.root));
  const horn = chifre(THREE, kit); root.add(horn);
  const X = [0, 1.9, 3.7], Z = 4.2;
  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    // Samuel anda da direita (perto do último irmão) até a frente de Eliabe
    const anda = ease.inOut(smooth(0.05, 0.42, u));
    const sx = 5.3 - anda * 7.1, sz = Z + 1.9 - anda * 1.4;
    samuel.root.position.set(sx, 0, sz);
    samuel.root.rotation.y = anda < 0.98 && anda > 0.02 ? -Math.PI / 2 - 0.4 : Math.PI / 2;
    const ergue = smooth(0.5, 0.62, u) * (1 - smooth(0.8, 0.9, u));
    const nao = smooth(0.82, 0.88, u);
    samuel.pose(t, {
      andar: anda > 0.02 && anda < 0.98 ? 1 : 0, fase: anda * 5,
      bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.4 - 2.2 * ergue, rz: -0.15, re: 0.3 * (1 - ergue) },
      cabeca: { pitch: -0.45 * smooth(0.42, 0.5, u) * (1 - nao * 0.6), yaw: nao * Math.sin(t * 7) * 0.35 },
      expr: { smile: 0.6 * (1 - nao), triste: 0.3 * nao },
    });
    // chifre na mão direita de Samuel
    const mao = samuel.root.position.clone().add(v3(-0.55, 1.9 + 1.2 * ergue, -0.35 - 0.3 * ergue));
    horn.position.copy(mao); horn.rotation.z = -0.5 - 1.2 * ergue;
    irmaos.forEach((b, i) => {
      b.root.position.set(X[i], 0, Z); b.root.rotation.y = 0.15;
      b.pose(t, { bracos: { lx: 0.05, lz: 0.12, le: 0, rx: 0.05, rz: -0.12, re: 0 }, cabeca: { pitch: i === 0 ? -0.08 : 0 }, expr: { smile: i === 0 ? 0.7 : 0.4 }, lean: i === 0 ? -0.06 : 0 });
    });
    jesse.root.position.set(-2.2, 0, Z - 0.6); jesse.root.rotation.y = 0.6;
    jesse.pose(t, { bracos: { lx: -0.3, lz: 0.15, le: 0, rx: -0.3, rz: -0.15, re: 0 }, expr: { smile: 0.6 } });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // a fila dos irmãos e Samuel chegando
      { de: 0, fn: plano(THREE, [1.2, 4.6, 19.5], [1.6, 4.2, 17], [3.0, 2.6, 4.8], [1.4, 2.6, 4.8], 44) },
      // contra-plongée: Eliabe alto e forte, Samuel olhando para cima
      { de: 0.45, fn: plano(THREE, [0.9, 2.0, 12.5], [0.7, 2.1, 11.6], [-0.8, 3.1, 4.4], [-0.8, 3.2, 4.4], 40) },
      // Samuel hesita: "as pessoas veem o exterior"
      { de: 0.78, fn: plano(THREE, [-3.6, 2.8, 11.5], [-3.2, 2.8, 10.8], [-1.0, 2.9, 4.5], [-1.0, 2.9, 4.5], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
