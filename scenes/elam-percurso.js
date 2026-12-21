// ELAM 10 (farol v2): "I see all of it": começa na janela do carro (o Elam lá dentro), a câmera se afasta e sobe até mostrar o
// percurso INTEIRO pela floresta, com o carro andando de farol aceso; a pista inteira vai brilhando amarela (Deus vê tudo).
import { fora } from "./_elam-fora.js";
export const perfil = { id: "elam-percurso", nome: "O percurso inteiro: da janela do Elam até a estrada toda brilhando", tipo: "acao" };
export function sons(m, c) { return [{ som: "floresta-noite", t: c.inicio, vol: 0.4 }]; }
export function expressoes() { return [{ t: 0, expr: "pensativo" }]; }

export function construir(THREE, kit) {
  const base = fora(THREE, kit, "final");
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // a pista brilhando: faixa amarela à frente E atrás do carro, cresce a partir do carro
  const matG = new THREE.MeshBasicMaterial({ color: 0xffd86a, transparent: true, opacity: 0, fog: false, depthWrite: false, blending: THREE.AdditiveBlending });
  const frente = new THREE.Mesh(new THREE.PlaneGeometry(13, 1), matG); frente.rotation.x = -Math.PI / 2; frente.position.y = 0.04; base.root.add(frente);
  const tras = new THREE.Mesh(new THREE.PlaneGeometry(13, 1), matG); tras.rotation.x = -Math.PI / 2; tras.position.y = 0.04; base.root.add(tras);
  const borda = new THREE.MeshBasicMaterial({ color: 0xfff2b0, transparent: true, opacity: 0, fog: false, depthWrite: false, blending: THREE.AdditiveBlending });
  const linhas = [-1, 1].map((s) => { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 1), borda); l.rotation.x = -Math.PI / 2; l.position.set(s * 7, 0.05, 0); base.root.add(l); return l; });
  let C0 = { inicio: 0, fim: 4 };
  function atualizar(t, o = {}) {
    if (o.inicio !== undefined) C0 = { ...C0, inicio: o.inicio };
    const r = base.atualizar(t, o);
    const D = Math.max(1, C0.fim - C0.inicio), u = kit.clamp01((t - C0.inicio) / D);
    const k = kit.smooth(0.25, 0.95, u);                       // a estrada vai acendendo do carro pra longe
    const Lf = 2 + 420 * k, Lt = 2 + 160 * k;
    frente.scale.y = Lf; frente.position.z = 6 + Lf / 2;
    tras.scale.y = Lt; tras.position.z = -6 - Lt / 2;
    linhas.forEach((l) => { l.scale.y = Lf + Lt; l.position.z = (Lf - Lt) / 2; });
    matG.opacity = 0.34 * kit.smooth(0.2, 0.5, u) * (0.9 + 0.1 * Math.sin(t * 3));
    borda.opacity = 0.6 * kit.smooth(0.25, 0.55, u);
    return r;
  }
  function planos(marcos, fim, inicio) {
    C0 = { inicio, fim };
    const k1 = inicio + Math.min(1.6, (fim - inicio) * 0.3);
    return [
      // a janela: o Elam lá dentro, olhando pra fora
      { inicio, fim: k1, fn: (tt, u) => ({ pos: v3(-8.4 + 0.4 * u, 3.5, 1.6 - 0.4 * u), alvo: v3(-1.7, 3.2, -1.6), fov: 38 }) },
      // afasta e sobe: o percurso inteiro pela floresta, o carro de farol aceso e a pista toda brilhando
      { inicio: k1, fim, fn: (tt, u) => { const e = u * u * (3 - 2 * u); return { pos: v3(-8 - 30 * e, 3.6 + 62 * e, 1 - 48 * e), alvo: v3(-1.7 + 1.7 * e, 3.2 - 3.2 * e, -1.6 + 150 * e), fov: 40 + 12 * e }; } },
    ];
  }
  return { ...base, atualizar, planos };
}
