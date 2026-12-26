// ELAM 19: Cozinha à noite (diálogo)
import { elam19 } from "./_elam19.js";
export const perfil = { id: "elam-cozinha19", nome: "Cozinha à noite (diálogo)" };
export function sons(m, c) { return c ? [{ som: 'alarme', t: c.inicio, vol: 0.06, dur: Math.max(1, c.fim - c.inicio) }] : []; }
export function construir(THREE, kit) { return elam19(THREE, kit, "dialogo"); }
