// ELAM 19: A janela (de novo)
import { elam19 } from "./_elam19.js";
export const perfil = { id: "elam-janela2", nome: "A janela (de novo)", tipo: "acao" };
export function sons(m, c) { return c ? [{ som: 'alarme', t: c.inicio, vol: 0.2, dur: Math.max(1, c.fim - c.inicio + 0.2) }] : []; }
export function expressoes(m, c) { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return elam19(THREE, kit, "janela2"); }
