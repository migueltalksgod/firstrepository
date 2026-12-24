// ELAM 15: O Theo voltando sozinho pra casa
import { theoRua } from "./_elam15.js";
export const perfil = { id: "elam-theo-rua", nome: "O Theo voltando sozinho pra casa", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return theoRua(THREE, kit); }
