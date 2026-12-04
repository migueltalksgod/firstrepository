// Ep17: "After He rose, Jesus went back to that same lake, and while Peter was out in the boat, He lit a fire on the beach,
// cooked fish for breakfast, and called him to come and eat." (Jo 21:9)
// Amanhecer: Jesus na praia ao lado da fogueira com peixes, acenando; Pedro no barco olha e levanta os braços.
import { montarLago, criar, planosProporcionais, plano } from "./_lago.js";
export const perfil = { id: "pedro-chamado", nome: "Jesus chama Pedro da praia", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.6, vol: 0.2 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const L = montarLago(THREE, kit, { noite: false, fogo: true });
  const root = L.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  L.barco.position.set(-1.5, 0, -10); L.barco.rotation.y = -0.2;
  L.fogueira.position.set(1.2, 0, 2.0);
  const pedro = criar(THREE, kit, "pedro"); L.barco.add(pedro.root); pedro.root.position.set(0.3, 0.8, 0.1); pedro.root.rotation.y = 0.2;
  const jesus = criar(THREE, kit, "jesus"); root.add(jesus.root);
  let C = { inicio: 0, fim: 8 };
  const SEGS = []; // a mesma cena pode aparecer em mais de um trecho (teaser + história)
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    L.mexer(t);
    const acena = smooth(0.45, 0.55, u), ve = smooth(0.6, 0.75, u);
    jesus.root.position.set(2.4, 0, 1.4); jesus.root.rotation.y = Math.PI - 0.35 + 0.0 * acena;
    jesus.pose(t, { bracos: { lx: -0.3, lz: 0.1, le: 0, rx: -2.6 * acena + Math.sin(t * 6) * 0.25 * acena, rz: -0.2, re: 0 }, cabeca: { pitch: -0.05 }, expr: { smile: 0.85 } });
    pedro.pose(t, { bracos: { lx: -0.3, lz: -0.15, le: 0, rx: -0.4 - 2.2 * ve, rz: 0.3, re: 0 }, cabeca: { pitch: 0.3 * (1 - ve) - 0.05 * ve }, expr: { triste: 0.6 * (1 - ve), susto: 0.3 * ve, smile: 0.7 * ve } });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      // fogueira e Jesus em primeiro plano, o barco ao fundo
      { de: 0, fn: plano(THREE, [-0.8, 3.0, -4.2], [-0.4, 2.9, -3.6], [2.0, 2.0, 1.4], [1.9, 2.0, 1.5], 46) },
      // Pedro no barco vendo Jesus
      { de: 0.55, fn: plano(THREE, [1.6, 3.0, -3.0], [1.2, 3.0, -3.8], [-1.2, 2.6, -10], [-1.2, 2.7, -10], 38) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
