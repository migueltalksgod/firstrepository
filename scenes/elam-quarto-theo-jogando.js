// ELAM 15 (v8): quarto do Theo, parte "jogando"
import { quartoTheo } from "./_elam15.js";
export const perfil = { id: "elam-quarto-theo-jogando", nome: "Quarto do Theo: jogando", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return quartoTheo(THREE, kit, "jogando"); }
