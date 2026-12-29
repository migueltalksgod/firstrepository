// ELAM 20: Arca: Noé construindo, a porta aberta, os sete dias
import { arca } from "./_elam20.js";
export const perfil = { id: "elam20-arca-obra", nome: "Arca: Noé construindo, a porta aberta, os sete dias", tipo: "acao", biblica: true };
export function sons(m, c) { if (!c) return []; const tA = (m && m.aberta) || (c.inicio + (c.fim - c.inicio) * 0.4); return [{ som: "martelo", t: c.inicio, vol: 0.4, dur: Math.max(1, tA - c.inicio) }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { const c = arca(THREE, kit, "obra"); const v = (x, y, z) => new THREE.Vector3(x, y, z); c.lugares ??= { principal: { pos: [0, -80, 0], rotY: 0 } }; c.ancoras ??= { assento: () => v(0, -80, 0), ceu: () => v(0, 5, 6), centro: () => v(0, 1, 0), estrela: () => v(0, 3, -3), lanterna: () => v(0, 3, -3) }; return c; }
