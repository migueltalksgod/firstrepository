// ELAM 14: O cego grita e Jesus para
import { estradaCego } from "./_elam14.js";
export const perfil = { id: "elam14-cego", nome: "O cego grita e Jesus para", tipo: "acao", biblica: true };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return estradaCego(THREE, kit, "grita"); }
