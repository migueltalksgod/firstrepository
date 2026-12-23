// ELAM 12: Cantina: os replays (rebobina e mostra outra resposta, rápido, várias versões)
import { cantina } from "./_elam12.js";
export const perfil = { id: "elam-cantina-replay", nome: "Cantina: os replays", tipo: "acao" };
const marcas = (m) => { const o = { ...(m || {}) }; return o; };
export function sons(m, c) { const o = marcas(m); return ["r1","r2","r3","r4"].filter((k) => o[k] != null).map((k) => ({ som: "rebobina", t: o[k] - 0.05, vol: 0.5 })); }
export function expressoes(m) { const o = marcas(m); return [{ t: 0, expr: "sorriso" }, { t: 0, expr: "vergonha" }, { t: o.r1 ?? 0, expr: "alegria" }, { t: o.r2 ?? 0, expr: "sorriso" }, { t: o.r3 ?? 0, expr: "risada" }, { t: o.r4 ?? 0, expr: "alegria" }]; }
export function construir(THREE, kit) { return cantina(THREE, kit, "replay"); }
