// ELAM 11: Presentes de luz em volta do Elam
import { quartoLuz } from "./_elam11.js";
export const perfil = { id: "elam-recebe", nome: "Presentes de luz em volta do Elam", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "el_triste_seco" }]; }
export function construir(THREE, kit) { return quartoLuz(THREE, kit, "recebe"); }
