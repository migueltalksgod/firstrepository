// ELAM 15: O Theo bebê no colo da mãe
import { theoBebe } from "./_elam15.js";
export const perfil = { id: "elam-theo-bebe", nome: "O Theo bebê no colo da mãe", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return theoBebe(THREE, kit); }
