// ELAM 18 (v3): O ventre, com a luz da vida
import { ventre } from "./_elam18.js";
export const perfil = { id: "elam-ventre2", nome: "O ventre, com a luz da vida", tipo: "acao" };
export function sons(m, c) { return c ? [{ som: "coracao", t: c.inicio, vol: 0.45, dur: Math.max(3, c.fim - c.inicio) }] : []; }
export function expressoes() { return [{ t: 0, expr: "sorriso" }]; }
export function construir(THREE, kit) { return ventre(THREE, kit, "2"); }
