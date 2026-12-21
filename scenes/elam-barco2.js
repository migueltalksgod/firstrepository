// ELAM 10 (farol v3): os discípulos na tempestade, num barco MAIOR, visto de LONGE nas ondas grandes (BARCO_V2 em
// scenes/elam-barco.js): discípulos sentados agarrados nas bordas; [acao: jesus @palavra] = a câmera vai no Jesus no barco.
import * as B from "./elam-barco.js";
export const perfil = { ...B.perfil, id: "elam-barco2", nome: "Os discípulos com medo na tempestade (barco maior, de longe), Jesus no barco o tempo todo" };
export const sons = B.sons;
export const expressoes = B.expressoes;
export function construir(THREE, kit) {
  globalThis.BARCO_ESCALA = 1.4; globalThis.BARCO_V2 = true;
  const r = B.construir(THREE, kit);
  globalThis.BARCO_ESCALA = 1; globalThis.BARCO_V2 = false;
  return { ...r, nevoa: { cor: 0x1a2030, densidade: 0.006 } };
}
