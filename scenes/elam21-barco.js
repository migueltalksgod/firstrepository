// ELAM 21: O barco na tempestade: Jesus dorme e acalma o vento (scenes/_elam21.js)
import { barco } from "./_elam21.js";
export const perfil = { id: "elam21-barco", nome: "O barco na tempestade: Jesus dorme e acalma o vento", tipo: "acao", biblica: true };
export function sons(m, c) { return c ? [{ som: 'tempestade', t: c.inicio, vol: 0.3, dur: Math.max(1, (m.calma ?? c.fim) - c.inicio + 0.8) }].concat(m.calma ? [{ som: 'mar-calmo', t: m.calma + 0.6, vol: 0.35, dur: Math.max(1, c.fim - m.calma - 0.6) }] : []) : []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return barco(THREE, kit, "tempestade"); }
