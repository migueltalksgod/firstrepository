// ELAM 15: Imaginação
import { onibus } from "./_elam15.js";
export const perfil = { id: "elam-onibus-puxa", nome: "Imaginação: puxar o Theo pelo braço", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "el_bravo" }]; }
export function construir(THREE, kit) { return onibus(THREE, kit, "puxa"); }
