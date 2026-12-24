// ELAM 14: O que o cego viu primeiro: Jesus
import { estradaCego } from "./_elam14.js";
export const perfil = { id: "elam14-cego-rosto", nome: "O que o cego viu primeiro: Jesus", tipo: "acao", biblica: true };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return estradaCego(THREE, kit, "rosto"); }
