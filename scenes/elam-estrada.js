// ELAM 08 "O farol": O carro na estrada escura: o farol ilumina só um pedaço (scenes/_elam-fora.js, modo "estrada")
import { fora } from "./_elam-fora.js";
export const perfil = { id: "elam-estrada", nome: "O carro na estrada escura: o farol ilumina só um pedaço", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes(m, c) { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return fora(THREE, kit, "estrada"); }
