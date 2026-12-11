// en22 (parte 8): "On the nights your mom can't even pray… she always whispers: 'Father, I can't even get up…'"
// Quarto da mãe à noite (cenário liso): só o abajur aceso e a lua na janela. A mãe sentada na cama, encolhida,
// olha pra cima e sussurra (a boca mexe de leve), depois abaixa a cabeça. A câmera se aproxima devagar.
import { criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { montarQuartoMae } from "./d-quarto-mae.js";
import { criarOrbe } from "./_luz.js";

export const perfil = { id: "d-quarto-noite", nome: "A mãe sussurra à noite", tipo: "acao" };
export function sons(m, c) { return [{ som: "grilos", t: c.inicio, vol: 0.14, dur: Math.max(1, c.fim - c.inicio) }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "tristeza" }]; }

export function construir(THREE, kit) { return construirNoite(THREE, kit, {}); }

// { fica: true } (fala "I don't leave when the sadness comes. I stay."): a bola de luz (Deus) chega e fica ao lado da mãe,
// iluminando o quarto escuro; ela não sussurra, só respira mais leve e levanta um pouco a cabeça.
export function construirNoite(THREE, kit, { fica = false } = {}) {
  const { smooth, clamp01 } = kit;
  const Q = montarQuartoMae(THREE, kit);
  const E = 1.7, root = new THREE.Group(); Q.root.scale.setScalar(E); root.add(Q.root);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  Q.copo.visible = false;
  const mae = criar(THREE, kit, "mae2"); Q.root.add(mae.root); mae.root.scale.setScalar(1.3 / E);
  const orbe = criarOrbe(THREE, kit, { tamanho: 0.9, luz: 7, alcance: 9 }); root.add(orbe.root, orbe.trilha);
  let C = { inicio: 0, fim: 10 }; const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    // sussurra na 2ª metade (o pedido), olhando pra cima; antes, cabeça baixa; no fim, deita a cabeça
    const ora = fica ? 0 : smooth(0.3, 0.42, u) * (1 - smooth(0.8, 0.92, u));
    const chega = fica ? smooth(0.0, 0.3, u) : 0, alivio = fica ? smooth(0.55, 0.8, u) : 0;
    const caminho = (tt) => { const k = fica ? smooth(0, 0.3, clamp01((tt - C.inicio) / Math.max(0.5, C.fim - C.inicio))) : 0; const a = tt * 0.9;
      return v3((-1.0 + 1.1 * k + Math.cos(a) * 0.2 * k) * E, (6.5 - 3.6 * k + Math.sin(a * 1.4) * 0.1) * E, (1.5 - 3.6 * k + Math.sin(a) * 0.2 * k) * E); };
    orbe.mover(caminho, t, { visivel: fica ? smooth(0, 0.05, u) : 0 });
    const fala = ora * (0.5 + 0.5 * Math.sin(t * 9)) * (0.5 + 0.5 * Math.sin(t * 3.1));
    mae.root.position.set(1.6, 1.22, -3.25); mae.root.rotation.y = -0.6;
    mae.pose(t, { sentado: true, vivo: true, lean: 0.28 - 0.18 * ora,
      bracos: { lx: -0.6 - 0.5 * ora, lz: 0.22, le: 1.0 + 0.3 * ora, rx: -0.6 - 0.5 * ora, rz: -0.22, re: 1.0 + 0.3 * ora },
      cabeca: { yaw: -0.2 + 0.15 * chega, pitch: 0.4 - 0.75 * ora - 0.3 * alivio }, expr: { smile: 0.25 * alivio, triste: 1 - 0.5 * alivio, fechados: 0.35 + 0.4 * ora - 0.2 * alivio, aberta: 0.35 * fala, lagrima: 0.5 * ora } });
    Q.cortE.rotation.z = Math.sin(t * 1.3) * 0.04; Q.cortD.rotation.z = -Math.sin(t * 1.1 + 1) * 0.04;
    Q.luzAbajur.intensity = 7 + Math.sin(t * 7) * 0.25;
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    const W = (a) => a.map((v) => v * E);
    // várias cenas (pedido do usuário, 11/dez/2026): nada de ficar só se aproximando
    if (fica) return planosProporcionais([
      // a bola de luz entra no quarto escuro (câmera acompanha)
      { de: 0, fn: plano(THREE, W([-2.6, 2.4, 4.2]), W([-2.2, 2.4, 3.8]), W([-1.0, 5.2, 1.0]), W([0.2, 3.0, -1.8]), 48) },
      // as mãos dela no edredom, a luz chegando perto
      { de: 0.22, fn: plano(THREE, W([-0.7, 2.7, 0.7]), W([-0.4, 2.6, 0.4]), W([1.4, 1.7, -3.0]), W([1.5, 1.7, -3.0]), 44) },
      // o rosto dela iluminado, levantando a cabeça
      { de: 0.45, fn: plano(THREE, W([-1.3, 3.2, 1.6]), W([-1.0, 3.0, 1.1]), W([1.1, 2.0, -3.0]), W([1.2, 2.0, -3.1]), 46) },
      // o quarto inteiro aquecido pela luz que ficou (recuando)
      { de: 0.7, fn: plano(THREE, W([-1.2, 3.4, 3.2]), W([-1.7, 3.8, 4.2]), W([0.8, 2.0, -3.0]), W([0.6, 2.2, -3.0]), 46) },
    ], inicio, fim);
    return planosProporcionais([
      // a lua na janela, cortinas balançando (de baixo)
      { de: 0, fn: plano(THREE, W([-2.6, 1.8, -1.4]), W([-2.3, 2.0, -1.7]), W([1.6, 4.4, -4.9]), W([1.8, 4.6, -4.9]), 44) },
      // o quarto escuro, a mãe encolhida na cama, só o abajur
      { de: 0.16, fn: plano(THREE, W([-1.4, 3.4, 3.2]), W([-1.0, 3.1, 2.6]), W([1.2, 1.8, -3.0]), W([1.3, 1.8, -3.1]), 46) },
      // ela olha pra cima e sussurra
      { de: 0.35, fn: plano(THREE, W([-1.3, 3.2, 1.6]), W([-1.0, 3.0, 1.1]), W([1.1, 2.0, -3.0]), W([1.2, 2.0, -3.1]), 46) },
      // o criado-mudo VAZIO: nenhum copo d'água ("a glass of water")
      { de: 0.58, fn: plano(THREE, W([-0.2, 2.6, -0.4]), W([-0.6, 2.5, -0.7]), W([-1.7, 1.5, -3.3]), W([-1.7, 1.5, -3.3]), 44) },
      // "And I hear her": a câmera sobe da mãe até a janela, pro céu
      { de: 0.78, fn: plano(THREE, W([-0.8, 2.6, 1.2]), W([-1.2, 3.4, 0.8]), W([1.4, 2.0, -3.2]), W([1.9, 4.6, -4.9]), 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, 0, 0], rotY: 0 } }, exposicao: 1.0,
    estilo: { dof: { abertura: 0.004, max: 0.01 }, quente: 0.25 } };
}
