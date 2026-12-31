// ELAM 21: Emaús: os três na estrada ao pôr do sol, de cima (scenes/_elam21.js)
import { emaus } from "./_elam21.js";
export const perfil = { id: "elam21-emaus-longe", nome: "Emaús: os três na estrada ao pôr do sol, de cima", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return emaus(THREE, kit, "longe"); }
