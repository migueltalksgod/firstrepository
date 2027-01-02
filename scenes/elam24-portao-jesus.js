// ELAM 24: A porta estreita: a luz cresce e Jesus aparece (scenes/_elam24.js)
import { portao } from "./_elam24.js";
export const perfil = { id: "elam24-portao-jesus", nome: "A porta estreita: a luz cresce e Jesus aparece", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return portao(THREE, kit, "jesus"); }
