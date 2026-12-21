// ELAM 08 "O farol": Abraão e o filho sobem o monte por três dias; o filho pergunta pelo cordeiro; lá em cima o carneiro já
// esperava (scenes/_elam-monte.js, modo "subida"; marcos: pergunta, responde, topo)
import { monte } from "./_elam-monte.js";
export const perfil = { id: "elam-abraao", nome: "Abraão e o filho subindo o monte", tipo: "acao", biblica: true };
export function sons(m, c) { const l = [{ som: "passos", t: c.inicio + 6.5, vol: 0.3 }]; if (m.topo) l.push({ som: "carneiro", t: m.topo + 0.8, vol: 0.55 }); return l; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return monte(THREE, kit, "subida"); }
