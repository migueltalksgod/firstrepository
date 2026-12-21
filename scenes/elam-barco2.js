// ELAM 10 (farol v2): os discípulos na tempestade, num barco MAIOR que o do Elam 07 (scenes/elam-barco.js com BARCO_ESCALA)
import * as B from "./elam-barco.js";
export const perfil = { ...B.perfil, id: "elam-barco2", nome: "Os discípulos com medo na tempestade (barco maior), Jesus no barco o tempo todo" };
export const sons = B.sons;
export const expressoes = B.expressoes;
export function construir(THREE, kit) { globalThis.BARCO_ESCALA = 1.4; const r = B.construir(THREE, kit); globalThis.BARCO_ESCALA = 1; return r; }
