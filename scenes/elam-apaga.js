// ELAM 11: "When the lights go out, the quiet comes, and the sadness that waited all day shows up"
import { quartoLuz } from "./_elam11.js";
export const perfil = { id: "elam-apaga", nome: "A luz apaga e a tristeza chega", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes(m) { const tS = m?.triste ?? 0; return [{ t: 0, expr: "neutro" }, { t: tS, expr: "el_triste_seco", transicao: 0.6 }, { t: tS + 3.0, expr: "preocupacao", transicao: 0.5 }]; }
export function construir(THREE, kit) { return quartoLuz(THREE, kit, "apaga"); }
