// ELAM 11: Jesus triste no jardim; os discípulos dormem; o anjo vem (Mt 26 / Lc 22:43)
import { jardim } from "./_elam-jardim.js";
export const perfil = { id: "elam-jardim", nome: "Jesus triste no jardim, discípulos dormindo, o anjo", tipo: "acao", biblica: true };
export function sons(m, c) { return [{ som: "grilos", t: c.inicio, vol: 0.35 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return jardim(THREE, kit, "jesus"); }
