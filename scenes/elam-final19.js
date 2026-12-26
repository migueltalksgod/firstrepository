// ELAM 19: Abre a janela, o alarme para
import { elam19 } from "./_elam19.js";
export const perfil = { id: "elam-final19", nome: "Abre a janela, o alarme para", tipo: "acao" };
export function sons(m, c) { return c ? [{ som: 'alarme', t: c.inicio, vol: 0.3, dur: Math.max(0.5, ((m && m.janela) || c.inicio + 0.6) + 2.1 - c.inicio) }, { som: 'porta', t: ((m && m.janela) || c.inicio + 0.6) + 1.0, vol: 0.35 }] : []; }
export function expressoes(m, c) { return [{ t: 0, expr: "el_triste_rosto" }, { t: c ? ((m && m.janela) || c.inicio + 0.6) + 2.2 : 0, expr: "sorriso" }, { t: c ? ((m && m.janela) || c.inicio + 0.6) + 3.6 : 0, expr: "comovido" }]; }
export function construir(THREE, kit) { return elam19(THREE, kit, "final"); }
