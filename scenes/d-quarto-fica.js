// en22: "…and I don't leave when the sadness comes. I stay." — a bola de luz (Deus) fica ao lado da mãe no quarto escuro.
import { construirNoite } from "./d-quarto-noite.js";
export const perfil = { id: "d-quarto-fica", nome: "Deus fica ao lado da mãe", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + 0.6, vol: 0.3 }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "paz" }]; }
export function construir(THREE, kit) { return construirNoite(THREE, kit, { fica: true }); }
