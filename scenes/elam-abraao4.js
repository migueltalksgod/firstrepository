// ELAM 10 (farol v3): Abraão e o filho a caminho do monte (Gn 22), refeito do zero — modo "jornada" de scenes/_elam-monte.js.
// Passada NORMAL (≈1,8 passo/s, o pé acompanha a distância andada), lado a lado (o filho do lado do pai, mesmo nas curvas),
// os três dias passando no céu, o filho pergunta do cordeiro, o pai põe a mão no ombro dele e responde.
import { monte } from "./_elam-monte.js";
export const perfil = { id: "elam-abraao4", nome: "Abraão (Gn 22): a caminhada, refeita", tipo: "acao", biblica: true };
export function sons(m, c) { return [{ som: "passos", t: c.inicio + 0.3, vol: 0.25 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return monte(THREE, kit, "jornada"); }
