// ELAM 18 (v3): A moça chorando
import { igreja } from "./_elam18.js";
export const perfil = { id: "elam-igreja-moca", nome: "A moça chorando", tipo: "acao" };
export function sons(m, c) { return c ? [{ som: "louvor", t: c.inicio, vol: 0.22, dur: Math.max(2, c.fim - c.inicio + 0.3) }] : []; }
export function expressoes() { return [{ t: 0, expr: "sorriso" }]; }
export function construir(THREE, kit) { return igreja(THREE, kit, "moca"); }
