// ELAM 15: Final: o Elam tira a mochila do banco
import { onibus } from "./_elam15.js";
export const perfil = { id: "elam-onibus-final", nome: "Final: o Elam tira a mochila do banco", tipo: "acao" };
export function sons() { return []; }
export function expressoes(marcos) { const R = marcos?.rostoDeus; return R ? [{ t: 0, expr: "sorriso" }, { t: R + 0.3, expr: "comovido", transicao: 0.4 }, { t: R + 1.8, expr: "el_fechados_sorri", transicao: 0.4 }] : [{ t: 0, expr: "sorriso" }]; }   // (24/dez) olhos brilham SÓ quando olha pra luz   // (24/dez) olha pra luz 1,8 s e fecha os olhos sorrindo
export function construir(THREE, kit) { return onibus(THREE, kit, "final"); }
