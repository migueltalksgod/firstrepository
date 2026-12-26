// ELAM 18: o Elam bebê sendo formado no ventre (coração, mãos, vida)
import { ventre } from "./_elam18.js";
export const perfil = { id: "elam-ventre", nome: "O Elam bebê no ventre", tipo: "acao" };
export function sons(m, c) { return c ? [{ som: "coracao", t: c.inicio, vol: 0.5, dur: Math.max(3, c.fim - c.inicio) }] : []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return ventre(THREE, kit); }
