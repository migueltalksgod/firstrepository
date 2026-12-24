// ELAM 15: Ônibus de manhã
import { onibus } from "./_elam15.js";
export const perfil = { id: "elam-onibus-manha2", nome: "Ônibus de manhã", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: " o Elam tira a mochila pro Theo:preocupacao" }]; }
export function construir(THREE, kit) { return onibus(THREE, kit, "manha2"); }
