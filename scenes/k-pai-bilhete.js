// "When you went back to bed, your dad got up… and found your note… (close no bilhete ≥ 4 s) … he was still your hero.
//  Ten minutes later, his phone lit up. It was Mr. Carter…"
import { montarCozinha, criar, planosProporcionais, plano } from "./_cozinha.js";
export const perfil = { id: "k-pai-bilhete", nome: "O pai acha o bilhete; o celular acende", tipo: "acao" };
// tempos (fração da fala de 23 s): "found your note" ~0.14 · close do bilhete 0.16–0.40 · "phone lit up" ~0.72
export function sons(m, c) { const d = c.fim - c.inicio; return [{ som: "brilho", t: c.inicio + d * 0.72, vol: 0.35 }]; }
export function expressoes() { return [{ t: 0, expr: "comovido" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const K = montarCozinha(THREE, kit, {}); const root = K.root; const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  K.lista.visible = false; K.bilhete.visible = true;
  const luzG = new THREE.PointLight(0xffe0b0, 7, 9, 1.4); luzG.position.set(6.4, 4.2, -0.6); root.add(luzG);
  const pai = criar(THREE, kit, "pai"); root.add(pai.root);
  let C = { inicio: 0, fim: 23 }; const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    // levanta da mesa e vai até a geladeira (0–0.14); lê o bilhete (0.14–0.62); volta à mesa (0.62–0.7); celular (0.72+)
    const vai = smooth(0.0, 0.14, u), volta = smooth(0.6, 0.7, u), cel = smooth(0.72, 0.76, u), pega = smooth(0.78, 0.86, u);
    const emPe = u < 0.66;
    const k = vai * (1 - volta);
    const px = 1.0 + 3.4 * k, pz = -3.3 + 0.7 * k;
    if (emPe) {
      pai.root.position.set(px, 0, pz);
      pai.root.rotation.y = (vai > 0.02 && vai < 0.98) ? 1.35 : volta > 0.02 ? -1.8 : 2.25 - 1.05 * smooth(0.40, 0.45, u);
      const le = smooth(0.15, 0.2, u);
      pai.pose(t, { andar: vai > 0.02 && vai < 0.98 ? 0.8 : volta > 0.02 ? 0.8 : 0, fase: t * 1.6, lean: 0.12 * le,
        bracos: { lx: -0.3 - 1.4 * le, lz: 0.1, le: 0.6 * le, rx: -0.2 - 1.2 * smooth(0.36, 0.42, u), rz: -0.1, re: 1.5 * smooth(0.36, 0.42, u) },
        cabeca: { pitch: 0.1 }, expr: { smile: 0.2 + 0.5 * smooth(0.3, 0.5, u), triste: 0.6, lagrima: 1, fechados: 0.2 } });
    } else {
      pai.root.position.set(0, 1.0, -3.05); pai.root.rotation.y = 0;
      pai.pose(t, { sentado: true, lean: 0.25 - 0.2 * pega, bracos: { lx: -1.0 - 0.9 * pega, lz: 0.1, le: 0.9 * pega, rx: -1.0, rz: -0.1, re: 0.3 }, cabeca: { pitch: 0.4 - 0.25 * pega, yaw: 0.3 * (1 - pega) },
        expr: { smile: 0.3 + 0.6 * pega, triste: 0.5 * (1 - pega), lagrima: 1, aberta: 0.4 * cel * (1 - pega), susto: 0.4 * cel } });
    }
    K.acenderCel(cel);
    K.cel.position.set(1.2 - 1.0 * pega, 1.97 + 0.35 * pega, -0.7 - 1.2 * pega); K.cel.rotation.set(pega * 1.2, 0.3 * (1 - pega), 0);
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      // o pai levanta e vai até a geladeira
      { de: 0, fn: plano(THREE, [-1.5, 4.6, 6.4], [-0.8, 4.4, 5.6], [2.5, 2.8, -3.0], [4.8, 2.8, -3.6], 50) },
      // CLOSE NO BILHETE (texto legível) — ≥ 4 s
      { de: 0.16, fn: plano(THREE, [6.3, 1.82, -1.55], [6.3, 1.8, -1.75], [6.3, 1.75, -4.15], [6.3, 1.75, -4.15], 40) },
      // o pai lendo, emocionado (plano médio, de lado)
      { de: 0.42, fn: plano(THREE, [7.6, 4.2, 4.4], [7.4, 4.1, 3.9], [4.6, 2.9, -2.6], [4.6, 2.9, -2.6], 46) },
      // de volta à mesa: o celular acende
      { de: 0.68, fn: plano(THREE, [3.2, 4.2, 3.2], [2.8, 4.0, 2.8], [0.6, 2.4, -1.4], [0.4, 2.6, -2.0], 46) },
      // ele lê a mensagem e sorri
      { de: 0.84, fn: plano(THREE, [-2.0, 4.0, 4.8], [-1.6, 3.9, 4.2], [0, 3.0, -2.6], [0, 3.0, -2.6], 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, -2) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
