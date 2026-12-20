// ELAM 07 "A mão no escuro": A mãe ora no escuro; a mão do Elam; a luz de Deus (quarto da mãe em scenes/_elam-casa.js, modo "ora")
import { quartoMae } from "./_elam-casa.js";
export const perfil = { id: "elam-ora", nome: "A mãe ora no escuro; a mão do Elam; a luz de Deus", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: (m.luz ?? c.fim) + 0.1, vol: 0.18 }]; }
export function expressoes(m, c) { return [{ t: 0, expr: "tristeza" }, { t: (m.mao ?? c.inicio) + 0.6, expr: "comovido" }]; }
export function construir(THREE, kit) { return quartoMae(THREE, kit, "ora"); }
