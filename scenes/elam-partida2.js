// ELAM 10 (farol v2): o escapamento soltando fumaça, com OUTRO ronco de motor (motor-suv)
import { fora } from "./_elam-fora.js";
export const perfil = { id: "elam-partida2", nome: "Partida do carro novo: escapamento e fumaça (ronco novo)", tipo: "acao" };
export function sons(m, c) { return [{ som: "motor-rapido", t: Math.max(0, c.inicio - 0.05), vol: 0.85 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return fora(THREE, kit, "partida"); }
