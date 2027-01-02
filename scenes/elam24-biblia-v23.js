// ELAM 24: A Bíblia: destaque em Mateus 7:23 (scenes/_elam24.js)
import { biblia } from "./_elam24.js";
export const perfil = { id: "elam24-biblia-v23", nome: "A Bíblia: destaque em Mateus 7:23", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return biblia(THREE, kit, "v23"); }
