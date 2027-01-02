// ELAM 24: A mão do pastor na cabeça de cada ovelha (scenes/_elam24.js)
import { pasto } from "./_elam24.js";
export const perfil = { id: "elam24-pasto-mao", nome: "A mão do pastor na cabeça de cada ovelha", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return pasto(THREE, kit, "mao"); }
