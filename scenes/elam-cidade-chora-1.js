// ELAM 15 (v8): Jesus chora sobre a cidade, parte "cidade1"
import { cidadeChora } from "./_elam15.js";
export const perfil = { id: "elam-cidade-chora-1", nome: "Jesus chora pela cidade (cidade1)", tipo: "acao", biblica: true };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return cidadeChora(THREE, kit, "cidade1"); }
