// ELAM 07 "A mão no escuro" (20/dez/2026): "before your mom ever asked Me, I had already WOKEN you up to go into that room."
// No quarto do Elam (mesmo cenário da conversa, scenes/elam-quarto.js): ele dorme sentado, encostado no travesseiro;
// a luz de Deus entra pela janela e chega até ele; em [acao: acorda] ele abre os olhos, levanta a cabeça e olha pra porta;
// em [acao: levanta] ele se inclina pra frente para sair da cama.
import { construir as quartoElam } from "./elam-quarto.js";
import { plano } from "../engine/lib/cenario.js";
import { criarOrbe } from "./_luz.js";

export const perfil = { id: "elam-acorda", nome: "Deus acorda o Elam", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: (m.acorda ?? c.inicio + 2) - 0.2, vol: 0.16 }]; }
export function expressoes(m, c) {
  const a = m.acorda ?? c.inicio + 2;
  return [{ t: 0, expr: "paz" }, { t: a + 0.15, expr: "curioso" }, { t: (m.levanta ?? a + 1) + 0.1, expr: "determinacao" }];
}

export function construir(THREE, kit) {
  const q = quartoElam(THREE, kit);
  const { smooth } = kit;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const orbe = criarOrbe(THREE, kit, { tamanho: 0.45, luz: 2.0, alcance: 3.2 }); q.root.add(orbe.root, orbe.trilha);
  let C = { inicio: 0, fim: 5 }, M = {};
  const tA = () => M.acorda ?? C.inicio + (C.fim - C.inicio) * 0.55;
  const tLv = () => M.levanta ?? tA() + 1.0;

  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C = { ...C, inicio };
    if (marcos) M = { ...M, ...marcos };
    q.atualizar(t, { deusFala: 1 });
    const a = tA(), lv = tLv();
    const acorda = smooth(a, a + 0.35, t), olhaPorta = smooth(a + 0.5, a + 0.9, t), sai = smooth(lv, lv + 0.8, t);
    // a luz: entra pela janela, atravessa o quarto devagar e para perto do rosto dele; some depois que ele acorda
    const k = smooth(C.inicio, a, t);
    const de = v3(-4.6, 3.6, 0.8), ate = v3(-0.55, 2.35, 0.1);
    orbe.mover((tt) => de.clone().lerp(ate, smooth(C.inicio, a, tt)).add(v3(Math.sin(tt * 1.7) * 0.08, Math.sin(tt * 2.3) * 0.06, 0)), t,
      { visivel: Math.min(1, (t - C.inicio) / 0.6) * (1 - smooth(a + 1.2, a + 2.2, t)) });
    void k;
    const resp = Math.sin(t * 1.3) * 0.03 * (1 - acorda); // respiração de sono
    return { miguel: {
      visivel: true, pos: v3(0, 0.62 + 0.06 * sai, -0.42 + 0.2 * sai), rot: [0, 0, 0],
      pose: { bracos: { lx: -0.35 - 0.35 * sai, lz: 0.18 + 0.2 * sai, le: 0.5 - 0.3 * sai, rx: -0.35 - 0.35 * sai, rz: -0.18 - 0.2 * sai, re: 0.5 - 0.3 * sai, soUm: 1 },
        lean: -0.08 + resp + 0.1 * acorda + 0.22 * sai },
      olhar: { yaw: 0.5 * olhaPorta, pitch: 0.5 * (1 - acorda) + 0.05 * acorda },
      fechaOlhos: 1 - acorda,
    } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; if (marcos) M = { ...marcos };
    const a = tA();
    const lista = [
      { inicio, fn: plano(THREE, [-2.8, 2.9, 6.6], [-2.3, 2.8, 5.8], [-0.8, 2.0, -0.3], [-0.4, 1.95, -0.4], 42) },  // ele dormindo + a luz chegando
      { inicio: Math.max(inicio + 0.6, a - 0.3), fn: plano(THREE, [0.9, 2.4, 5.6], [0.7, 2.35, 4.9], [0, 1.95, -0.45], [0, 2.0, -0.45], 40) }, // abre os olhos
    ].filter((p, i) => i === 0 || p.inicio < fim - 0.3);
    return lista.map((p, i) => ({ ...p, fim: i + 1 < lista.length ? lista[i + 1].inicio : fim }));
  }
  return { root: q.root, atualizar, planos, estilo: q.estilo, nevoa: q.nevoa, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}
