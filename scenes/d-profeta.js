// en22: "…he sat under a tree and asked Me to let him die." (1 Reis 19:4) — o profeta cansado debaixo da árvore, no deserto liso.
import { construirDeserto } from "./_deserto-liso.js";
export const perfil = { id: "d-profeta", nome: "O profeta debaixo da árvore", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "tristeza" }]; }
export function construir(THREE, kit) { return construirDeserto(THREE, kit, { pao: false }); }
