// ELAM 12: Cantina: o "you too"
import { cantina } from "./_elam12.js";
export const perfil = { id: "elam-cantina", nome: "Cantina: o you too", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes(m) { return [{ t: 0, expr: "sorriso" }, { t: (m?.careta ?? 0) + 0.25, expr: "el_careta", transicao: 0.1 }]; }
export function construir(THREE, kit) { return cantina(THREE, kit, "original"); }
