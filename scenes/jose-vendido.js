// Ep15 (Gn 37:23-28): os irmãos zombam do menino, tiram a túnica e o jogam no poço seco; passa um mercador,
// paga vinte moedas de prata (o saco brilha) e leva o menino.
import { montarDeserto, criar, plano, planosProporcionais, tunicaColorida, sacoMoedas, IRMAOS } from "./_jose.js";
import { textoGlow } from "./_luz.js";

export const perfil = { id: "jose-vendido", nome: "José no poço e vendido", tipo: "acao" };
export function sons(m, c) { const D = c.fim - c.inicio; return [{ som: "brilho", t: c.inicio + D * 0.62, vol: 0.3 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, ease } = kit;
  const D0 = montarDeserto(THREE, kit, { tarde: false });
  const root = D0.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const jose = criar(THREE, kit, "jose"); const listras = tunicaColorida(kit, jose);
  const irmaos = IRMAOS.map((n) => criar(THREE, kit, n));
  const merc = criar(THREE, kit, "mercador");
  const saco = sacoMoedas(THREE, kit);
  const brilho = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(255,255,240,1)", "rgba(220,220,255,0.4)"), transparent: true, depthWrite: false, toneMapped: false }));
  root.add(jose.root, merc.root, saco, brilho, ...irmaos.map((b) => b.root));
  let C = { inicio: 0, fim: 6 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const zomba = smooth(0.0, 0.08, u) * (1 - smooth(0.26, 0.3, u));
    const cai = ease.inOut(smooth(0.3, 0.42, u));
    const vende = smooth(0.52, 0.6, u);
    const sai = smooth(0.78, 0.98, u);
    listras.forEach((s) => (s.visible = u < 0.3));
    // José: no meio dos irmãos -> empurrado para o poço -> sobe com o mercador e vai embora
    let jp;
    if (u < 0.3) jp = v3(0.6, 0, 2.6);
    else if (u < 0.74) jp = v3(0.6 * (1 - cai), -2.6 * cai, 2.6 * (1 - cai));
    else { const s = smooth(0.74, 0.8, u); jp = v3(2.2 * s + 6 * sai, -2.6 * (1 - s), 2.2 * s); }
    jose.root.position.copy(jp);
    jose.root.rotation.y = u < 0.3 ? Math.PI : u < 0.74 ? 0.1 : Math.PI / 2;
    jose.pose(t, {
      andar: sai > 0.01 && sai < 0.99 ? 0.7 : 0, fase: t * 1.4,
      bracos: u < 0.3 ? { lx: -0.9, lz: 0.4, le: 0.2, rx: -0.9, rz: -0.4, re: 0.2 } : u < 0.74 ? { lx: -2.5, lz: 0.3, le: 0, rx: -2.5, rz: -0.3, re: 0 } : { lx: -0.6, lz: -0.1, le: 0.4, rx: -0.6, rz: 0.1, re: 0.4 },
      cabeca: { pitch: u >= 0.3 && u < 0.74 ? -0.5 : 0.2 },
      expr: { triste: 0.9, susto: u < 0.42 ? 0.6 : 0, lagrima: u > 0.3 ? 0.7 : 0.3 },
    });
    const pos = [[-1.6, 3.6], [2.6, 3.2], [-2.6, 1.2], [3.0, 1.0], [-3.4, -1.6]];
    irmaos.forEach((b, i) => {
      b.root.position.set(pos[i][0], 0, pos[i][1]);
      const alvo = u < 0.3 ? v3(0.6, 0, 2.6) : u < 0.74 ? v3(0, 0, 0) : v3(4, 0, 3);
      b.root.rotation.y = Math.atan2(alvo.x - pos[i][0], alvo.z - pos[i][1]);
      const ri = zomba * (0.5 + 0.5 * Math.sin(t * 8 + i));
      b.pose(t + i, {
        bracos: i === 0 && vende > 0 ? { lx: -0.2, lz: 0.1, le: 0, rx: -1.3 * vende, rz: -0.1, re: 0 } : u < 0.3 ? { lx: -0.3, lz: 0.2, le: 0, rx: -1.4 * (i % 2), rz: -0.2, re: 0 } : { lx: -0.6, lz: -0.3, le: 1.2, rx: -0.6, rz: 0.3, re: 1.2 },
        cabeca: { pitch: u >= 0.3 && u < 0.5 ? 0.4 : 0 },
        expr: { smile: 0.8 * ri, aberta: 0.4 * ri, bravo: 0.6 * (1 - ri) },
      });
    });
    // mercador chega, paga, leva o menino
    const chega = smooth(0.42, 0.55, u);
    merc.root.position.set(9 - 6.4 * chega + 6 * sai, 0, 3.0); merc.root.rotation.y = sai > 0 ? Math.PI / 2 : -Math.PI / 2;
    merc.pose(t, { andar: (chega > 0.01 && chega < 0.99) || (sai > 0.01 && sai < 0.99) ? 0.8 : 0, fase: t * 1.4, bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -1.3 * vende * (1 - smooth(0.66, 0.72, u)), rz: -0.1, re: 0 }, expr: { smile: 0.5 } });
    const sp = merc.root.position.clone().lerp(irmaos[0].root.position, smooth(0.6, 0.68, u)).add(v3(0, 2.1, 0));
    saco.visible = vende > 0.1 && sai < 0.1; saco.position.copy(sp);
    brilho.position.copy(sp).add(v3(0, 0.3, 0.3)); const bk = smooth(0.6, 0.66, u) * (1 - smooth(0.7, 0.76, u)); brilho.scale.setScalar(1.6 * bk); brilho.material.opacity = bk;
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // zombaria: o menino no meio dos irmãos
      { de: 0, fn: plano(THREE, [1.2, 3.4, 10.8], [1.0, 3.2, 9.6], [0.4, 2.2, 2.6], [0.4, 2.2, 2.4], 44) },
      // dentro do poço, de cima
      { de: 0.3, fn: plano(THREE, [0.4, 6.4, 6.2], [0.3, 5.0, 4.2], [0, -0.6, 0], [0, -0.5, 0], 46) },
      // o saco de moedas passa de mão
      { de: 0.52, fn: plano(THREE, [0.6, 3.9, 14.2], [0.6, 3.7, 12.8], [0.5, 2.2, 3.2], [0.6, 2.2, 3.2], 52) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
