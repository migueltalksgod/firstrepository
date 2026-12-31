// ELAM 21: A prova com F, os pais discutindo, a caixa do trabalho (scenes/_elam21.js)
import { vida } from "./_elam21.js";
export const perfil = { id: "elam21-vida", nome: "A prova com F, os pais discutindo, a caixa do trabalho", tipo: "acao" };
export function sons(m, c) { return c ? [{ som: 'tempestade', t: c.inicio, vol: 0.12, dur: Math.max(1, c.fim - c.inicio) }] : []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return vida(THREE, kit); }
