// ELAM 24: O monte com a cruz, céu escuro (scenes/_elam24.js)
import { evangelho } from "./_elam24.js";
export const perfil = { id: "elam24-evangelho-cruz", nome: "O monte com a cruz, céu escuro", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return evangelho(THREE, kit, "cruz"); }
