// ELAM 24: A porta estreita: os de fora, cansados, as coisas no chão (scenes/_elam24.js)
import { portao } from "./_elam24.js";
export const perfil = { id: "elam24-portao-fora", nome: "A porta estreita: os de fora, cansados, as coisas no chão", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return portao(THREE, kit, "fora"); }
