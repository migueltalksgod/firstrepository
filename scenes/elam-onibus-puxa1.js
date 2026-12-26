// ELAM 15 (v8): Imaginação: puxa o Theo pelo braço
import { onibus } from "./_elam15.js";
export const perfil = { id: "elam-onibus-puxa1", nome: "Imaginação: puxa o Theo pelo braço", tipo: "acao" };
export function sons() { return []; }
export function expressoes(marcos, c0) { return [{ t: 0, expr: "el_bravo" }]; }
export function construir(THREE, kit) { return onibus(THREE, kit, "puxa1"); }
