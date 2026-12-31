// ELAM 21: O carro entra no túnel escuro (scenes/_elam21.js)
import { tunel } from "./_elam21.js";
export const perfil = { id: "elam21-tunel", nome: "O carro entra no túnel escuro", tipo: "acao" };
export function sons(m, c) { return c ? [{ som: 'carro-dentro', t: c.inicio, vol: 0.25, dur: Math.max(1, c.fim - c.inicio) }] : []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return tunel(THREE, kit, "entra"); }
