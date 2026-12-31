// ELAM 21: Dentro do túnel: a saída de luz lá na frente (scenes/_elam21.js)
import { tunel } from "./_elam21.js";
export const perfil = { id: "elam21-tunel-dentro", nome: "Dentro do túnel: a saída de luz lá na frente", tipo: "acao" };
export function sons(m, c) { return c ? [{ som: 'carro-dentro', t: c.inicio, vol: 0.22, dur: Math.max(1, c.fim - c.inicio) }] : []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return tunel(THREE, kit, "dentro"); }
