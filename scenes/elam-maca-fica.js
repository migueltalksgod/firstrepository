// ELAM 19: Quem continua deitado na maca
import { elam19 } from "./_elam19.js";
export const perfil = { id: "elam-maca-fica", nome: "Quem continua deitado na maca", tipo: "acao" };
export function sons(m, c) { return c ? [] : []; }
export function expressoes(m, c) { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return elam19(THREE, kit, "fica"); }
