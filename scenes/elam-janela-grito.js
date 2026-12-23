// ELAM 13: abertura forte (1º segundo) — o vovô grita da janela, a câmera chega rápido nele
import { janelaVovo } from "./_elam13.js";
export const perfil = { id: "elam-janela-grito", nome: "Abertura: o grito do vovô", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "sorriso" }]; }
export function construir(THREE, kit) { return janelaVovo(THREE, kit, "grito"); }
