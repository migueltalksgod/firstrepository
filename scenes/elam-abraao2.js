// ELAM 08 "O farol": o carneiro já está no topo antes deles começarem a subir; Abraão chega e descansa
// (scenes/_elam-monte.js, modo "topo"; marco: descansa)
import { monte } from "./_elam-monte.js";
export const perfil = { id: "elam-abraao2", nome: "Deus preparou antes; Abraão descansa no topo", tipo: "acao", biblica: true };
export function sons(m, c) { return [{ som: "carneiro", t: c.inicio + 0.6, vol: 0.4 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return monte(THREE, kit, "topo"); }
