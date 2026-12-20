// ELAM 08 "O farol": O carro do pai liga à noite (fumaça do escapamento) (scenes/_elam-fora.js, modo "partida")
import { fora } from "./_elam-fora.js";
export const perfil = { id: "elam-partida", nome: "O carro do pai liga à noite (fumaça do escapamento)", tipo: "acao" };
export function sons(m, c) { return [{ som: "motor-rapido", t: Math.max(0, c.inicio - 0.05), vol: 0.85 }]; }
export function expressoes(m, c) { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return fora(THREE, kit, "partida"); }
