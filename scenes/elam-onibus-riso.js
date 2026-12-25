// ELAM 15 v4: o primeiro dia no ônibus, os dois rindo lado a lado
import { onibus } from "./_elam15.js";
export const perfil = { id: "elam-onibus-riso", nome: "Primeiro dia: os dois rindo no ônibus", tipo: "acao" };
export function sons() { return []; }
// (24/dez) olhando o Theo chegar (sorriso, olhos abertos) → ouve que ele não acredita → os dois riem (olhos fechados) → amigos
export function expressoes(marcos, c0) { if (!c0) return [{ t: 0, expr: "sorriso" }]; const d = Math.max(2, c0.fim - c0.inicio - 0.3), T = (u) => c0.inicio + d * u;
  return [{ t: 0, expr: "sorriso" }, { t: T(0.37), expr: "curioso" }, { t: T(0.55), expr: "risada" }, { t: T(0.76), expr: "alegria" }, { t: T(0.9), expr: "sorriso" }]; }
export function construir(THREE, kit) { return onibus(THREE, kit, "riso"); }
