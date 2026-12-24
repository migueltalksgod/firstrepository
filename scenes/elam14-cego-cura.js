// ELAM 14: Jesus cura o cego
import { estradaCego } from "./_elam14.js";
export const perfil = { id: "elam14-cego-cura", nome: "Jesus cura o cego", tipo: "acao", biblica: true };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return estradaCego(THREE, kit, "cura"); }
