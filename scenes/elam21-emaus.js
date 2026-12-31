// ELAM 21: Emaús: dois amigos tristes na estrada; Jesus anda ao lado (scenes/_elam21.js)
import { emaus } from "./_elam21.js";
export const perfil = { id: "elam21-emaus", nome: "Emaús: dois amigos tristes na estrada; Jesus anda ao lado", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return emaus(THREE, kit, "estrada"); }
