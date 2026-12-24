// ELAM 15: refeitório
import { refeitorio } from "./_elam15.js";
export const perfil = { id: "elam-refeitorio", nome: "Refeitório: o Theo ri", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "paz" }, { t: 1.5, expr: "vergonha" }]; }
export function construir(THREE, kit) { return refeitorio(THREE, kit); }
