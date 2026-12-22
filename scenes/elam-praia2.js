// ELAM 12: Jesus e Pedro: você Me ama? Segue-Me
import { praia } from "./_elam12.js";
export const perfil = { id: "elam-praia2", nome: "Jesus e Pedro: você Me ama? Segue-Me", tipo: "acao" };
export function sons(m, c) { return [{ som: "mar-calmo", t: c.inicio, vol: 0.22 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return praia(THREE, kit, "conversa"); }
