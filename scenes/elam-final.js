// ELAM 08 "O farol": O Elam feliz na janela; a câmera sobe acima da floresta, lua e estrelas (scenes/_elam-fora.js, modo "final")
import { fora } from "./_elam-fora.js";
export const perfil = { id: "elam-final", nome: "O Elam feliz na janela; a câmera sobe acima da floresta, lua e estrelas", tipo: "acao" };
export function sons(m, c) { return [{ som: "floresta-noite", t: c.inicio, vol: 0.55 }]; }
export function expressoes(m, c) { return [{ t: 0, expr: "comovido" }, { t: c.inicio + 2.2, expr: "sorriso" }]; }
export function construir(THREE, kit) { return fora(THREE, kit, "final"); }
