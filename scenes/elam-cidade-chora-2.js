// ELAM 15 (v8): Jesus chora sobre a cidade, parte "cidade2"
import { cidadeChora } from "./_elam15.js";
export const perfil = { id: "elam-cidade-chora-2", nome: "Jesus chora pela cidade (cidade2)", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return cidadeChora(THREE, kit, "cidade2"); }
