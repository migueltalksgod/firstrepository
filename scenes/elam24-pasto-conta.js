// ELAM 24: O pastor e as cem ovelhas; uma se afasta (scenes/_elam24.js)
import { pasto } from "./_elam24.js";
export const perfil = { id: "elam24-pasto-conta", nome: "O pastor e as cem ovelhas; uma se afasta", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return pasto(THREE, kit, "conta"); }
