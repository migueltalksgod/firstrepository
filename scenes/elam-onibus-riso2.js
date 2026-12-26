// ELAM 15 (v8): 1º dia: os dois rindo e virando amigos
import { onibus } from "./_elam15.js";
export const perfil = { id: "elam-onibus-riso2", nome: "1º dia: os dois rindo e virando amigos", tipo: "acao" };
export function sons() { return []; }
export function expressoes(marcos, c0) { if (!c0) return [{ t: 0, expr: "risada" }]; const d = Math.max(2, c0.fim - c0.inicio); return [{ t: 0, expr: "risada" }, { t: c0.inicio + d * 0.5, expr: "alegria" }, { t: c0.inicio + d * 0.8, expr: "sorriso" }]; }
export function construir(THREE, kit) { return onibus(THREE, kit, "riso2"); }
