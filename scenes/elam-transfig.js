// ELAM 13: a transfiguração — Jesus brilhando no monte com Moisés e Elias (Lucas 9:30-31)
import { transfig } from "./_elam13.js";
export const perfil = { id: "elam-transfig", nome: "O monte da transfiguração", tipo: "acao", biblica: true };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return transfig(THREE, kit); }
