// ELAM 21: A tempestade de novo: Jesus sentado no meio deles no barco (scenes/_elam21.js)
import { barco } from "./_elam21.js";
export const perfil = { id: "elam21-barco-junto", nome: "A tempestade de novo: Jesus sentado no meio deles no barco", tipo: "acao", biblica: true };
export function sons(m, c) { return c ? [{ som: 'tempestade', t: c.inicio, vol: 0.28, dur: Math.max(1, c.fim - c.inicio) }] : []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return barco(THREE, kit, "junto"); }
