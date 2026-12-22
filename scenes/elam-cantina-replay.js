// ELAM 12: Cantina: os replays
import { cantina } from "./_elam12.js";
export const perfil = { id: "elam-cantina-replay", nome: "Cantina: os replays", tipo: "acao" };
export function sons(m, c) { return ["r1","r2","r3"].filter((k) => m?.[k] != null).map((k) => ({ som: "rebobina", t: m[k] - 0.05, vol: 0.5 })); }
export function expressoes(m) { return [{ t: 0, expr: "sorriso" }, { t: m?.r1 ?? 0, expr: "alegria" }, { t: m?.r2 ?? 0, expr: "risada" }, { t: m?.r3 ?? 0, expr: "esperto" }]; }
export function construir(THREE, kit) { return cantina(THREE, kit, "replay"); }
