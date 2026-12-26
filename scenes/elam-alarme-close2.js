// ELAM 19: O alarme apitando (lado)
import { elam19 } from "./_elam19.js";
export const perfil = { id: "elam-alarme-close2", nome: "O alarme apitando (lado)", tipo: "acao" };
export function sons(m, c) { return c ? [{ som: 'alarme', t: c.inicio, vol: 0.26, dur: Math.max(1, c.fim - c.inicio + 0.2) }] : []; }
export function expressoes(m, c) { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return elam19(THREE, kit, "close2"); }
