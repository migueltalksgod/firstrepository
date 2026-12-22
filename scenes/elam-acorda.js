// ELAM 11: Luz dourada desce sobre o Elam
import { quartoLuz } from "./_elam11.js";
export const perfil = { id: "elam-acorda", nome: "Luz dourada desce sobre o Elam", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "surpresa" }]; }
export function construir(THREE, kit) { return quartoLuz(THREE, kit, "acorda"); }
