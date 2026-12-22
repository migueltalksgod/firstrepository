// ELAM 12: Cozinha: a moça rindo sozinha
import { cozinha } from "./_elam12.js";
export const perfil = { id: "elam-cozinha", nome: "Cozinha: a moça rindo sozinha", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes(m) { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return cozinha(THREE, kit); }
