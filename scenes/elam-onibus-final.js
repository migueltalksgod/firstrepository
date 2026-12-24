// ELAM 15: Final: o Elam tira a mochila do banco
import { onibus } from "./_elam15.js";
export const perfil = { id: "elam-onibus-final", nome: "Final: o Elam tira a mochila do banco", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "comovido" }]; }
export function construir(THREE, kit) { return onibus(THREE, kit, "final"); }
