// ELAM 15: Jesus chora sobre a cidade; a galinha junta os pintinhos (Lucas 13:34)
import { cidadeChora } from "./_elam15.js";
export const perfil = { id: "elam-cidade-chora", nome: "Jesus chora sobre a cidade", tipo: "acao", biblica: true };
export function sons() { return []; }
export function expressoes() { return []; }
export function construir(THREE, kit) { return cidadeChora(THREE, kit); }
