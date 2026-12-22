// ELAM 12: Pedro nega Jesus perto da fogueira
import { fogueiraNoite } from "./_elam12.js";
export const perfil = { id: "elam-fogueira", nome: "Pedro nega Jesus perto da fogueira", tipo: "acao", biblica: true };
export function sons(m, c) { return [{ som: "floresta-noite", t: c.inicio, vol: 0.12 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return fogueiraNoite(THREE, kit); }
