// Ep7b (novo): "Jesus knew He'd have to go to that cross for you before you were even born, son."
// Acima das nuvens, à noite: a luz (Jesus) está parada no alto, olhando para baixo. Lá embaixo, por uma
// abertura nas nuvens, uma cidadezinha com as janelas acesas; num morro ao lado, uma cruz pequena.
// A câmera passa pela luz e desce pelas nuvens até a cidade (a casa onde o Miguel ainda vai nascer).
import { ceu, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { criarOrbe } from "./_luz.js";

export const perfil = { id: "t7-ceu-observa", nome: "Jesus observa do céu", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "brilho", t: fr(c, 0.05), vol: 0.2 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { Batch, rng, jitter, clamp01 } = kit;
  const root = new THREE.Group();
  const r = rng(7505);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x0a0a26, horizonte: 0x3a3a78 }));
  const est = new Batch({ radius: 0.0, emissive: 0xffffff, emissiveIntensity: 1.6 });
  for (let i = 0; i < 260; i++) { const a = r() * Math.PI * 2, e = 0.05 + r() * 1.3, d = 150; est.add(Math.cos(a) * Math.cos(e) * d, Math.sin(e) * d, Math.sin(a) * Math.cos(e) * d, 0.5, 0.5, 0.5, 0xffffff); }
  root.add(est.build());
  // camada de nuvens (y≈0) com um buraco no meio
  const nuv = new Batch({ radius: 0.35, roughness: 1 });
  for (let x = -30; x <= 30; x += 1.6) for (let z = -30; z <= 20; z += 1.6) {
    const d = Math.hypot(x, z + 2);
    if (d < 5.5 + r() * 1.5 || r() < 0.18) continue;
    const s = 1.8 + r() * 1.6;
    nuv.add(x + r(), (r() - 0.5) * 0.8, z + r(), s, 0.9 + r() * 0.8, s, jitter(0x9aa0d8, r, 0.08));
  }
  root.add(nuv.build());
  // a cidade lá embaixo (y≈-22)
  const Y = -22;
  const cid = new Batch({ radius: 0.05 });
  for (let x = -14; x <= 14; x++) for (let z = -16; z <= 10; z++) cid.add(x, Y, z, 1, 0.5, 1, jitter(0x26402e, r, 0.1));
  const janelas = new Batch({ radius: 0.02, emissive: 0xffc860, emissiveIntensity: 2.2 });
  for (let i = 0; i < 28; i++) {
    const x = -8 + (i % 7) * 2.6 + (r() - 0.5), z = -10 + Math.floor(i / 7) * 4 + (r() - 0.5), h = 1 + r() * 1.2;
    cid.add(x, Y + 0.25 + h / 2, z, 1.4, h, 1.4, jitter(0x7a7ab0, r, 0.1)); cid.add(x, Y + 0.3 + h, z, 1.6, 0.4, 1.6, 0x8a3a3a);
    janelas.add(x, Y + 0.25 + h * 0.55, z + 0.72, 0.4, 0.35, 0.05, 0xffd880);
  }
  // morro com uma cruz pequena
  for (let k = 0; k < 4; k++) cid.add(9, Y + 0.5 + k * 0.5, -6, 6 - k * 1.4, 0.5, 6 - k * 1.4, jitter(0x3a4a34, r, 0.06));
  cid.add(9, Y + 3.6, -6, 0.3, 2.2, 0.3, 0x5a3a22); cid.add(9, Y + 4.1, -6, 1.3, 0.28, 0.3, 0x5a3a22);
  root.add(cid.build(), janelas.build());
  const h = new THREE.HemisphereLight(0x8a90d8, 0x2a2a40, 1.0); root.add(h);
  const lua = new THREE.DirectionalLight(0xc8d0ff, 1.2); lua.position.set(-10, 20, 10); root.add(lua);
  const cidL = new THREE.PointLight(0xffc870, 30, 30, 1.2); cidL.position.set(0, Y + 6, -2); root.add(cidL);
  const orbe = criarOrbe(THREE, kit, { tamanho: 1.4, luz: 6, alcance: 10 });
  root.add(orbe.root, orbe.trilha);
  let C = { inicio: 0, fim: 6 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    orbe.mover((tt) => v3(0, 4.5 + Math.sin(tt * 1.2) * 0.12, -2), t, { visivel: 1, pulso: true });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      // a luz no alto, acima das nuvens
      { de: 0, fn: plano(THREE, [4.5, 6.0, 9.0], [3.2, 5.6, 6.8], [0, 4.4, -2], [0, 4.0, -2], 46) },
      // passando pela luz e olhando para baixo, pela abertura: a cidade e a cruz no morro
      { de: 0.5, fn: plano(THREE, [1.2, 3.0, 2.0], [0.6, -6.0, 0.5], [0.5, Y, -3.5], [1.5, Y, -4.5], 50) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -80, 0], rotY: 0 } }, exposicao: 1.0 };
}
