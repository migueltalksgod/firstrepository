// en22: "I didn't send him a sermon. I sent him bread and water." — a bola de luz (Deus) traz pão e jarra d'água.
import { construirDeserto } from "./_deserto-liso.js";
export const perfil = { id: "d-profeta-pao", nome: "Pão e água pro profeta", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + 0.3 * (c.fim - c.inicio), vol: 0.35 }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "paz" }]; }
export function construir(THREE, kit) { return construirDeserto(THREE, kit, { pao: true }); }
