// ELAM 19: Jesus perdoa o homem da maca
import { elam19 } from "./_elam19.js";
export const perfil = { id: "elam-maca-jesus", nome: "Jesus perdoa o homem da maca", tipo: "acao" };
export function sons(m, c) { return c ? [] : []; }
export function expressoes(m, c) { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return elam19(THREE, kit, "macaJesus"); }
