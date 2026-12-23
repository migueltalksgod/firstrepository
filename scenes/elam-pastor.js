// ELAM 13: o pastor deixa as 99 e vai atrás da ovelha perdida (Lucas 15:4)
import { pastor } from "./_elam13.js";
export const perfil = { id: "elam-pastor", nome: "O pastor e a ovelha perdida", tipo: "acao", biblica: true };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return pastor(THREE, kit); }
