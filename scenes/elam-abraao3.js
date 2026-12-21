// ELAM 10 (farol v2): Abraão (Gn 22) — modo "caminho3" de scenes/_elam-monte.js
import { monte } from "./_elam-monte.js";
export const perfil = { id: "elam-abraao3", nome: "Abraão (Gn 22): caminho3", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return monte(THREE, kit, "caminho3"); }
