// ELAM 18: O louvor na igreja (diálogo)
import { igreja } from "./_elam18.js";
export const perfil = { id: "elam-igreja", nome: "O louvor na igreja (diálogo)" };
export function sons(m, c) { return c ? [{ som: "louvor", t: c.inicio, vol: 0.22, dur: Math.max(2, c.fim - c.inicio + 0.3) }] : []; }
export function construir(THREE, kit) { return igreja(THREE, kit, "dialogo"); }
