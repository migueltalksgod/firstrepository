// ELAM 18: a visão do Elam (o pastor chorando lá na frente) e os olhos fechando até ficar escuro
import { igreja } from "./_elam18.js";
export const perfil = { id: "elam-igreja-olhos", nome: "Visão do Elam fechando os olhos", tipo: "acao" };
export function sons(m, c) { if (!c) return []; const tf = m?.fecha ?? c.inicio + 2; return [{ som: "louvor", t: c.inicio, vol: 0.22, dur: Math.max(1, tf + 0.4 - c.inicio) }]; }   // no escuro, silêncio
export function expressoes() { return [{ t: 0, expr: "preocupacao" }]; }
export function construir(THREE, kit) { return igreja(THREE, kit, "olhos"); }
