// Ep8: a volta. O filho (roupa suja e rasgada) volta pela estrada, cabisbaixo. O pai, na porta,
// o vê de longe, corre até ele [acao: abraco] e o abraça; põe nele uma túnica nova; festa.
import { montarFazenda, criar, plano } from "./_fazenda.js";

export const perfil = { id: "prodigo-volta", nome: "O filho volta: o pai corre", tipo: "acao" };
export function sons(m, c) { return m.abraco ? [{ som: "brilho", t: m.abraco + 0.5, vol: 0.3 }] : []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, box, ease } = kit;
  const F = montarFazenda(THREE, kit, { tarde: true });
  const root = F.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const pai = criar(THREE, kit, "paiVelho"), filho = criar(THREE, kit, "filhoSujo");
  const servos = ["hebreu1", "mae"].map((n, i) => criar(THREE, kit, n, { semente: 880 + i }));
  root.add(pai.root, filho.root, ...servos.map((b) => b.root));
  // túnica nova (manto vermelho) que o pai coloca nele no abraço
  const manto = box(1.15, 1.2, 0.7, 0xb8202a, { radius: 0.08 });
  root.add(manto);
  // manchas de lama na roupa do filho
  const lama = [];
  for (let i = 0; i < 5; i++) { const m = box(0.25, 0.2, 0.05, 0x5a4a30, { radius: 0.04 }); filho.tronco.add(m); m.position.set(-0.35 + i * 0.18, 0.3 + (i % 3) * 0.3, 0.3); lama.push(m); }
  let M = { abraco: null };
  let C = { inicio: 0, fim: 10 };
  function atualizar(t, { marcos, inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const ta = marcos?.abraco ?? M.abraco;
    const fase2 = ta != null && C.inicio >= ta - 0.8;
    // 1º trecho (antes do abraço): o filho vem pela estrada; o pai vê e corre
    const D1 = fase2 ? 1 : clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const vem = ease.inOut(Math.min(1, D1 / 0.8));
    const corre = ease.inOut(smooth(0.35, 0.95, D1));
    const encontro = v3(-0.6, 0, 6.5);
    const fIni = v3(-2.5, 0, 18), pIni = v3(F.casa.x, 0, F.casa.z + 0.5);
    const fp = fIni.clone().lerp(encontro.clone().add(v3(0, 0, 0.6)), fase2 ? 1 : vem * 0.85);
    const pp = pIni.clone().lerp(encontro.clone().add(v3(0, 0, -0.6)), fase2 ? 1 : corre);
    filho.root.position.copy(fp);
    filho.root.rotation.y = Math.PI;
    pai.root.position.copy(pp);
    pai.root.rotation.y = Math.atan2(fp.x - pp.x, fp.z - pp.z);
    const abr = fase2 ? smooth(ta - 0.2, ta + 0.8, t) : 0;
    filho.pose(t, {
      andar: !fase2 && vem < 0.99 ? 0.5 : 0, fase: t * 0.8,
      lean: 0.25 * (1 - abr) + 0.1 * abr,
      bracos: abr > 0 ? { lx: -1.2 * abr, lz: -0.3 * abr, le: 0, rx: -1.2 * abr, rz: 0.3 * abr, re: 0 } : { lx: -0.1, lz: 0.1, le: 0, rx: -0.1, rz: -0.1, re: 0 },
      cabeca: { pitch: 0.4 * (1 - abr) },
      expr: { triste: 1 - abr, smile: abr, fechados: 0.7 * abr, lagrima: 0.6 * abr },
    });
    pai.pose(t, {
      andar: !fase2 && corre > 0.01 && corre < 0.99 ? 1.3 : 0, fase: t * 2.2,
      bracos: abr > 0 || corre > 0.85 ? { lx: -1.25, lz: -0.35, le: 0, rx: -1.25, rz: 0.35, re: 0 } : { lx: -0.4 - 1.6 * smooth(0.25, 0.35, D1), lz: 0.3, le: 0, rx: -0.4 - 1.6 * smooth(0.25, 0.35, D1), rz: -0.3, re: 0 },
      lean: 0.15 * abr,
      expr: { smile: 0.8, aberta: 0.3 * (1 - abr), fechados: 0.6 * abr, lagrima: 0.5 * abr },
    });
    manto.visible = abr > 0.5 && t > (ta ?? 0) + 2.0;
    manto.position.copy(fp).add(v3(0, 2.5, 0.05));
    // servos chegam com alegria no 2º trecho
    servos.forEach((b, i) => {
      const k = fase2 ? smooth(ta + 0.8, ta + 3, t) : 0;
      b.root.position.set(F.casa.x - 1 - i * 1.2 - k * 3, 0, F.casa.z + 1.5 + k * 3.5);
      b.root.rotation.y = -0.6;
      b.pose(t + i, { andar: k > 0.01 && k < 0.99 ? 1 : 0, fase: t * 1.6, bracos: { lx: -0.2 - 2.2 * k, lz: 0.3, le: 0, rx: -0.2 - 2.2 * k, rz: -0.3, re: 0 }, expr: { smile: 0.5 + 0.5 * k, aberta: 0.3 * k } });
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    M = { abraco: marcos?.abraco ?? null };
    const ta = M.abraco;
    const segundo = ta != null && inicio >= ta - 0.8;
    const D = fim - inicio;
    if (!segundo) return [
      // o filho vem pela estrada, sujo e cabisbaixo
      { inicio, fim, fn: plano(THREE, [1.5, 9.5, -7], [1.0, 8.5, -6], [-1.2, 1.5, 11], [-1.0, 1.5, 8], 46) },
    ];
    return [
      // o abraço, de perto
      { inicio, fim: inicio + D * 0.55, fn: plano(THREE, [5.8, 4.2, 11.0], [5.2, 4.0, 10.2], [-0.6, 2.6, 6.5], [-0.6, 2.7, 6.5], 40) },
      // a festa: o manto, os servos chegando
      { inicio: inicio + D * 0.55, fim, fn: plano(THREE, [-6.5, 4.6, 13], [-5.8, 4.3, 12], [0.5, 2.2, 5.5], [0.5, 2.4, 5.5], 44) },
    ];
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
