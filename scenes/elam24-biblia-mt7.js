// ELAM 24: A Bíblia aberta na ilha: a folha vira e chega em Mateus 7 (scenes/_elam24.js)
import { biblia } from "./_elam24.js";
export const perfil = { id: "elam24-biblia-mt7", nome: "A Bíblia aberta na ilha: a folha vira e chega em Mateus 7", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return biblia(THREE, kit, "mt7"); }
