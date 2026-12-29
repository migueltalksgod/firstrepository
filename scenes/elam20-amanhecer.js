// ELAM 20: O amanhecer final
import { amanhecer } from "./_elam20.js";
export const perfil = { id: "elam20-amanhecer", nome: "O amanhecer final", tipo: "acao" };
export function sons(m, c) { return c ? [{ som: "passaro", t: c.inicio + 1.5, vol: 0.25 }] : []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { const c = amanhecer(THREE, kit); const v = (x, y, z) => new THREE.Vector3(x, y, z); c.lugares ??= { principal: { pos: [0, -80, 0], rotY: 0 } }; c.ancoras ??= { assento: () => v(0, -80, 0), ceu: () => v(0, 5, 6), centro: () => v(0, 1, 0), estrela: () => v(0, 3, -3), lanterna: () => v(0, 3, -3) }; return c; }
