// ELAM 13: o Elam parado na calçada olhando a janela vazia do vovô
import { janelaVazia } from "./_elam13.js";
export const perfil = { id: "elam-janela-vazia", nome: "A janela vazia", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "tristeza" }]; }
export function construir(THREE, kit) { return janelaVazia(THREE, kit); }
