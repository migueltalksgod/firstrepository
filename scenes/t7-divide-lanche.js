// Ep7b (novo): "He's already repenting, because he sees Me in you every time you forgive him… And through you,
// I want him to repent and come to Me…" — e, na 2ª parte (t7-luz-james), "…until the light I put in you is in him, too."
// Na mesma calçada onde o James estava sozinho: o Miguel chega, senta no meio-fio perto dele (com vagalumes de luz
// dourada girando em volta dele = a luz de Deus no Miguel), tira um biscoito do bolso e oferece. O James, sem jeito,
// aceita; os dois comem lado a lado e o James dá um sorrisinho. Na 2ª parte, os vagalumes de luz se espalham e
// passam a girar em volta do James também; os postes da rua acendem e os dois ficam envoltos pela mesma luz.
import { criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { textoGlow } from "./_luz.js";
import { montarRua } from "./_rua7.js";

export const perfil = { id: "t7-divide-lanche", nome: "O Miguel divide o lanche com o James", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return []; }
export function expressoes(m, c) {
  return [{ t: c.inicio, expr: "atento" }, { t: fr(c, 0.3), expr: "sorriso", transicao: 0.4 }, { t: fr(c, 0.62), expr: "alegria", transicao: 0.5 }];
}
export function construir(THREE, kit, { fase = 1 } = {}) {
  const { box, smooth, clamp01, Batch } = kit;
  const root = new THREE.Group();
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const L = montarRua(THREE, kit, root);
  // postes de luz (acendem na 2ª parte)
  const lampadas = [];
  const pb = new Batch({ radius: 0.03 });
  for (const x of [-7, 7]) {
    pb.add(x, 2.6, -1.6, 0.2, 5.2, 0.2, 0x3a3a42); pb.add(x + 0.5, 5.2, -1.6, 1.2, 0.15, 0.2, 0x3a3a42);
    const l = box(0.5, 0.25, 0.4, 0xf2ece0, { radius: 0.06, emissive: 0xffd080, emissiveIntensity: 0 }); l.position.set(x + 0.9, 5.05, -1.6); root.add(l);
    const pl = new THREE.PointLight(0xffd090, 0, 10, 1.3); pl.position.set(x + 0.9, 4.6, -1.2); root.add(pl);
    lampadas.push([l, pl]);
  }
  root.add(pb.build());
  const james = criar(THREE, kit, "james"); root.add(james.root);
  const lanche = new THREE.Group();
  lanche.add(box(0.5, 0.36, 0.32, 0x3a8ad8, { radius: 0.06 }));
  root.add(lanche);
  // biscoitos (um para cada)
  const bisc = [0, 1].map(() => { const k = box(0.26, 0.07, 0.26, 0xc8843a, { radius: 0.1 }); root.add(k); return k; });
  // vagalumes de luz: 10 em volta do Miguel; na 2ª parte, metade vai para o James
  const tex = textoGlow(THREE);
  const vag = [];
  for (let i = 0; i < 12; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false })); s.scale.setScalar(0.32); root.add(s); vag.push(s); }
  const auraJ = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(255,248,225,0.8)", "rgba(255,210,130,0.4)"), transparent: true, depthWrite: false, toneMapped: false, opacity: 0 }));
  const auraM = new THREE.Sprite(auraJ.material.clone()); root.add(auraJ, auraM);
  const luzM = new THREE.PointLight(0xffd890, 1.2, 4, 1.5), luzJ = new THREE.PointLight(0xffd890, 0, 4, 1.5); root.add(luzM, luzJ);
  const MIG0 = -3.2, MIG1 = -1.4, JX = 1.0; // ~2,4 de distância: os bonecos nunca se atravessam
  let C = { inicio: 0, fim: 14 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const p2 = fase === 2;
    // 1ª parte
    const chega = p2 ? 1 : smooth(0.08, 0.26, u);
    const oferece = p2 ? 0 : smooth(0.3, 0.38, u) * (1 - smooth(0.46, 0.52, u));
    const aceita = p2 ? 1 : smooth(0.44, 0.52, u);
    const olhaJ = p2 ? 1 : smooth(0.34, 0.42, u);
    const sorri = p2 ? 1 : smooth(0.62, 0.8, u);
    const come = p2 ? 0 : smooth(0.6, 0.66, u) * (1 - smooth(0.74, 0.8, u));
    // 2ª parte
    const espalha = p2 ? smooth(0.05, 0.55, u) : 0;
    const acende = p2 ? smooth(0.45, 0.7, u) : 0;
    const mx = MIG0 + (MIG1 - MIG0) * chega;
    james.root.position.set(JX, 0.24, 0.85); james.root.rotation.y = -0.25 * olhaJ;
    james.pose(t, { sentado: true, lean: 0.28 * (1 - olhaJ) + 0.05,
      bracos: { lx: -0.55 - 0.5 * come, lz: 0.15, le: 0.3 + 0.9 * come, rx: -0.55, rz: -0.15, re: 0.3 },
      cabeca: { pitch: 0.45 * (1 - olhaJ) + 0.05, yaw: -0.75 * olhaJ * (1 - 0.6 * sorri) },
      expr: { triste: 0.8 * (1 - olhaJ) + 0.2 * (1 - sorri), susto: 0.6 * olhaJ * (1 - aceita), smile: 0.75 * sorri, aberta: 0 } });
    // lancheira azul no colo do James (a mesma que ele pegou do Miguel)
    const a = new THREE.Vector3(), b = new THREE.Vector3();
    james.bracos[0].segura.getWorldPosition(a); james.bracos[1].segura.getWorldPosition(b);
    lanche.position.set(JX, 0.62, 1.7); lanche.rotation.set(0, 0, 0);
    // biscoitos: no bolso -> mão do Miguel estendida -> mão do James; o outro fica com o Miguel
    const maoM = v3(mx + 0.6 + 0.9 * oferece, 1.35 + 0.15 * oferece, 1.25 + 0.2 * oferece);
    if (aceita < 0.5) bisc[0].position.copy(maoM); else bisc[0].position.copy(a).add(v3(0, 0.05, 0));
    bisc[0].visible = oferece > 0.05 || aceita > 0.5;
    bisc[1].position.set(mx + 0.25, 1.25, 1.35); bisc[1].visible = aceita > 0.5;
    // vagalumes de luz
    const cM = v3(mx, 2.0, 0.9), cJ = v3(JX + 0.1, 2.0, 0.95);
    vag.forEach((s, i) => {
      const vai = i % 2 === 1 ? smooth(i * 0.03, i * 0.03 + 0.3, espalha) : 0;
      const ang = t * (0.9 + (i % 3) * 0.2) + i * 0.52, rr = 0.9 + (i % 4) * 0.12, h = Math.sin(t * 1.3 + i) * 0.5;
      const centro = cM.clone().lerp(cJ, vai).add(v3(0, Math.sin(vai * Math.PI) * 1.0, 0));
      s.position.copy(centro).add(v3(Math.cos(ang) * rr, h, Math.sin(ang) * rr * 0.7));
      s.material.opacity = 0.85; s.scale.setScalar(0.26 + 0.08 * Math.sin(t * 3 + i));
    });
    auraM.position.copy(cM).add(v3(0, -0.2, -0.3)); auraM.scale.setScalar(3.2); auraM.material.opacity = 0.32;
    const jBrilho = p2 ? smooth(0.35, 0.65, u) : 0;
    auraJ.position.copy(cJ).add(v3(0, -0.2, -0.3)); auraJ.scale.setScalar(3.2 * jBrilho + 0.01); auraJ.material.opacity = 0.32 * jBrilho;
    luzM.position.copy(cM).add(v3(0, 0.4, 1.8)); luzJ.position.copy(cJ).add(v3(0, 0.4, 1.8)); luzJ.intensity = 1.2 * jBrilho;
    for (const [l, pl] of lampadas) { l.material.emissiveIntensity = 2.5 * acende; pl.intensity = 6 * acende; }
    L.sol.intensity = 1.9 - 0.7 * acende;
    const bracos = { lx: -0.45, lz: 0.15, le: 0.2, rx: -0.45 - 0.75 * oferece, rz: -0.15 - 0.35 * oferece, re: 0.2 - 0.2 * oferece };
    const olhar = { yaw: -0.75 * Math.max(oferece, smooth(0.25, 0.32, u) * (1 - sorri * 0.4)) * (p2 ? 0.6 : 1) + (p2 ? -0.45 : 0), pitch: 0.05 };
    return { miguel: { pos: v3(mx, 0.24, 0.85), rot: [0, -0.15 * chega, 0], pose: { bracos, lean: 0.06 }, olhar } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    if (fase === 2)
      return planosProporcionais([
        // os vagalumes passam a girar em volta do James
        { de: 0, fn: plano(THREE, [-0.2, 2.9, 8.6], [0.0, 2.9, 8.0], [-0.2, 2.1, 0.9], [-0.1, 2.1, 0.9], 52) },
        // a rua toda: postes acendendo, os dois na mesma luz
        { de: 0.55, fn: plano(THREE, [1.8, 2.6, 8.6], [2.4, 3.4, 11.0], [-0.2, 1.9, 0.9], [-0.2, 2.4, 0.9], 44) },
      ], inicio, fim);
    return planosProporcionais([
      // aberto: o James sozinho no meio-fio; o Miguel chega com os vagalumes de luz
      { de: 0, fn: plano(THREE, [2.6, 2.4, 9.0], [2.0, 2.3, 8.0], [-1.0, 1.7, 0.8], [-0.6, 1.7, 0.8], 44) },
      // o Miguel oferece o biscoito (por cima do ombro do James)
      { de: 0.28, fn: plano(THREE, [3.0, 3.0, 8.0], [2.8, 2.95, 7.5], [-0.3, 2.0, 0.9], [-0.2, 2.0, 0.9], 50) },
      // o rosto do James aceitando
      { de: 0.46, fn: plano(THREE, [-2.0, 2.8, 8.0], [-1.8, 2.75, 7.5], [0.4, 2.0, 0.9], [0.4, 2.0, 0.9], 50) },
      // os dois comendo lado a lado
      { de: 0.68, fn: plano(THREE, [0.2, 2.8, 8.4], [0.0, 2.75, 7.8], [-0.2, 2.0, 0.9], [-0.2, 2.0, 0.9], 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [MIG1, 0.24, 0.85], rotY: 0 } }, exposicao: 1.0 };
}
