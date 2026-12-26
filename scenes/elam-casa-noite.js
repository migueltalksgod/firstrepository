// ELAM 19: A casa à noite
import { elam19 } from "./_elam19.js";
export const perfil = { id: "elam-casa-noite", nome: "A casa à noite", tipo: "acao" };
export function sons(m, c) { return c ? [{ som: 'grilos', t: c.inicio, vol: 0.25, dur: Math.max(1, c.fim - c.inicio) }] : []; }
export function expressoes(m, c) { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return elam19(THREE, kit, "casa"); }
