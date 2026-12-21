// ELAM 10 (farol v2): Abraão (Gn 22) — modo "altar" de scenes/_elam-monte.js
import { monte } from "./_elam-monte.js";
export const perfil = { id: "elam-altar", nome: "Abraão (Gn 22): altar", tipo: "acao", biblica: true };
export function sons(m, c) { return [{ som: "carneiro", t: (m.carneiro ?? c.inicio + 2) + 0.3, vol: 0.45 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return monte(THREE, kit, "altar"); }
