// ELAM 18: o centurião pede só uma palavra (bíblica)
import { centuriao } from "./_elam18.js";
export const perfil = { id: "elam-centuriao", nome: "O centurião: só diz uma palavra", tipo: "acao", biblica: true };
export function sons(m, c) { return c ? [{ som: "passos", t: c.inicio + 0.6, vol: 0.35 }] : []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return centuriao(THREE, kit); }
