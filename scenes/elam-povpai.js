// ELAM 10 (farol v2): a visão do PAI dirigindo — o farol ilumina só um pedaço da estrada, lá na frente não dá pra ver
import * as P from "./elam-pov.js";
export const perfil = { ...P.perfil, id: "elam-povpai", nome: "Visão do pai no volante: o farol mostra só um pedaço" };
export const sons = P.sons;
export function expressoes() { return [{ t: 0, expr: "pensativo" }]; }
export function construir(THREE, kit) { globalThis.POV_PAI = true; const r = P.construir(THREE, kit); globalThis.POV_PAI = false; return r; }
