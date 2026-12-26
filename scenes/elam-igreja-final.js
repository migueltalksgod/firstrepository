// ELAM 18: final no louvor (o Elam tranquilo, de olhos abertos; a câmera sobe até a luz)
import { igreja } from "./_elam18.js";
export const perfil = { id: "elam-igreja-final", nome: "Final no louvor", tipo: "acao" };
export function sons(m, c) { return c ? [{ som: "louvor", t: c.inicio, vol: 0.25, dur: Math.max(2, c.fim - c.inicio + 4) }] : []; }
export function expressoes(m, c) { const t0 = c?.inicio ?? 0; return [{ t: 0, expr: "sorriso" }, { t: t0 + 2.2, expr: "comovido", transicao: 0.5 }]; }
export function construir(THREE, kit) { return igreja(THREE, kit, "final"); }
