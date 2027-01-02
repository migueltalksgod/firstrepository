// ELAM 24: A Bíblia: volta a folha e destaca Mateus 7:13 (scenes/_elam24.js)
import { biblia } from "./_elam24.js";
export const perfil = { id: "elam24-biblia-v13", nome: "A Bíblia: volta a folha e destaca Mateus 7:13", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return biblia(THREE, kit, "v13"); }
