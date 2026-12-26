// ELAM 19: Ele levanta e leva a maca
import { elam19 } from "./_elam19.js";
export const perfil = { id: "elam-maca-levanta", nome: "Ele levanta e leva a maca", tipo: "acao", biblica: true };
export function sons(m, c) { return c ? [] : []; }
export function expressoes(m, c) { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return elam19(THREE, kit, "macaLevanta"); }
