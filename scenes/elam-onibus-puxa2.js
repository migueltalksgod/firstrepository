// ELAM 15 (v8): Imaginação: o Theo sentado emburrado
import { onibus } from "./_elam15.js";
export const perfil = { id: "elam-onibus-puxa2", nome: "Imaginação: o Theo sentado emburrado", tipo: "acao" };
export function sons() { return []; }
export function expressoes(marcos, c0) { return [{ t: 0, expr: "pensativo" }]; }
export function construir(THREE, kit) { return onibus(THREE, kit, "puxa2"); }
