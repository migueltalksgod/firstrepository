// ELAM 14: A porta da frente: I'm home!
import { portaCasa } from "./_elam14.js";
export const perfil = { id: "elam14-porta", nome: "A porta da frente: I'm home!", tipo: "acao" };
export function sons(m, c) { return [{ som: "porta", t: (m.abre ?? c.inicio + 1) - 0.05, vol: 0.6 }, { som: "passos", t: (m.abre ?? c.inicio + 1) + 0.4, vol: 0.45 }]; }
export function expressoes() { return [{ t: 0, expr: "alegria" }]; }
export function construir(THREE, kit) { return portaCasa(THREE, kit); }
