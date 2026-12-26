// ELAM 18 (v3): O servo doente, curado
import { servo } from "./_elam18.js";
export const perfil = { id: "elam-servo", nome: "O servo doente, curado", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "sorriso" }]; }
export function construir(THREE, kit) { return servo(THREE, kit); }
