// ELAM 20: Arca: Deus fecha a porta
import { arca } from "./_elam20.js";
export const perfil = { id: "elam20-arca-porta", nome: "Arca: Deus fecha a porta", tipo: "acao", biblica: true };
export function sons(m, c) { if (!c) return []; const tF = (m && m.fecha) || (c.inicio + (c.fim - c.inicio) * 0.45); return [{ som: "tempestade", t: c.inicio + 0.5, vol: 0.22, dur: Math.max(2, c.fim - c.inicio) }, { som: "porta-arca", t: tF - 1.4, vol: 0.7 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { const c = arca(THREE, kit, "porta"); const v = (x, y, z) => new THREE.Vector3(x, y, z); c.lugares ??= { principal: { pos: [0, -80, 0], rotY: 0 } }; c.ancoras ??= { assento: () => v(0, -80, 0), ceu: () => v(0, 5, 6), centro: () => v(0, 1, 0), estrela: () => v(0, 3, -3), lanterna: () => v(0, 3, -3) }; return c; }
