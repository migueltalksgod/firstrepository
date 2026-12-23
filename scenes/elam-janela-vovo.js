// ELAM 13: lembrança — o vovô na janela de binóculo grita "I've got my eye on you, grandson!"; o Elam acena escondido
import { janelaVovo } from "./_elam13.js";
export const perfil = { id: "elam-janela-vovo", nome: "A janela do vovô (lembrança)", tipo: "acao" };
export function sons() { return []; }
export function expressoes(m) { return [{ t: 0, expr: "sorriso" }, { t: m?.acena ?? 0, expr: "alegria" }]; }
export function construir(THREE, kit) { return janelaVovo(THREE, kit); }
