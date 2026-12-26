// ELAM 19: Ele volta e bate na porta
import { elam19 } from "./_elam19.js";
export const perfil = { id: "elam-volta", nome: "Ele volta e bate na porta", tipo: "acao" };
export function sons(m, c) { return c ? [{ som: 'toctoc', t: c.inicio + 0.1, vol: 0.6 }] : []; }
export function expressoes(m, c) { return [{ t: 0, expr: "el_triste_rosto" }, { t: c ? c.inicio + 2.4 : 0, expr: "comovido" }]; }
export function construir(THREE, kit) { return elam19(THREE, kit, "volta"); }
