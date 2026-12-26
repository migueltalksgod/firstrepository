// ELAM 15 (v8): quarto do Theo, parte "teto"
import { quartoTheo } from "./_elam15.js";
export const perfil = { id: "elam-quarto-theo-teto", nome: "Quarto do Theo: teto", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return quartoTheo(THREE, kit, "teto"); }
