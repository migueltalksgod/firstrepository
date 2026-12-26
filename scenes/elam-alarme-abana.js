// ELAM 19: Abanando o pano embaixo do alarme
import { elam19 } from "./_elam19.js";
export const perfil = { id: "elam-alarme-abana", nome: "Abanando o pano embaixo do alarme", tipo: "acao" };
export function sons(m, c) { return c ? [{ som: 'alarme', t: c.inicio, vol: 0.32, dur: Math.max(1, c.fim - c.inicio + 0.2) }] : []; }
export function expressoes(m, c) { return [{ t: 0, expr: "el_triste_rosto" }]; }
export function construir(THREE, kit) { return elam19(THREE, kit, "abana"); }
