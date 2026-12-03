// Ep7: "Quando Eu amo alguém, não quer dizer que Eu aprovo as coisas erradas de quem Eu amo."
// Sala de casa: o menino rabiscou a parede inteira com giz de cera. O pai chega, põe as mãos na
// cintura e balança a cabeça (não aprova)… depois abraça o filho. O rabisco continua lá.
import { criar, planosProporcionais, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "amor-nao-aprova", nome: "A mãe e o rabisco na parede", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, ease, box } = kit;
  const root = new THREE.Group();
  const r = rng(717);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const casa = new Batch({ radius: 0.02, roughness: 0.9 });
  for (let x = -4; x <= 4; x += 0.5) for (let z = -3; z <= 4; z += 0.5) casa.add(x, -0.05, z, 0.5, 0.1, 0.5, jitter(0xb08a5a, r, 0.05));
  for (let x = -4; x <= 4; x += 0.5) for (let y = 0; y <= 4.5; y += 0.5) casa.add(x, y + 0.25, -3, 0.5, 0.5, 0.1, jitter(y < 1 ? 0x8ab0c8 : 0xf0e6cc, r, 0.02));
  for (let z = -3; z <= 4; z += 0.5) for (let y = 0; y <= 4.5; y += 0.5) casa.add(-4, y + 0.25, z, 0.1, 0.5, 0.5, jitter(0xe6dcc0, r, 0.02));
  for (let x = -4; x <= 4; x += 0.5) for (let z = -3; z <= 4; z += 0.5) casa.add(x, 4.95, z, 0.5, 0.1, 0.5, 0xf6f0e0);
  // sofá, quadro, planta
  casa.add(2.6, 0.45, -2.4, 2.2, 0.6, 0.9, 0x6a8a4a); casa.add(2.6, 1.0, -2.8, 2.2, 0.7, 0.3, 0x5a7a3a);
  casa.add(2.6, 2.7, -2.92, 1.2, 0.9, 0.06, 0x8a5a34); casa.add(2.6, 2.7, -2.88, 1.0, 0.7, 0.04, 0x7ab0e0);
  casa.add(-3.4, 0.35, -2.4, 0.5, 0.7, 0.5, 0xc86a3a); casa.cube(-3.4, 1.0, -2.4, 0.7, 0x4a9a3a);
  root.add(casa.build());
  // rabiscos coloridos na parede (aparecem antes da cena — já estão lá)
  const rab = new Batch({ radius: 0.005 });
  const cores = [0xe83a3a, 0x3a6ae8, 0xf2c030, 0x3ab85a, 0xc84ae0];
  for (let k = 0; k < 9; k++) {
    const c = cores[k % 5]; let x = -2.4 + r() * 3.2, y = 0.5 + r() * 1.3;
    for (let i = 0; i < 14; i++) { x += 0.09; y += Math.sin(i * 0.9 + k) * 0.07; rab.add(x, y, -2.93, 0.1, 0.06, 0.02, c); }
  }
  // sol amarelo e casinha rabiscados
  for (let a = 0; a < 6.28; a += 0.35) rab.add(-1.6 + Math.cos(a) * 0.3, 1.8 + Math.sin(a) * 0.3, -2.93, 0.08, 0.08, 0.02, 0xf2c030);
  root.add(rab.build());
  const giz = box(0.06, 0.06, 0.22, 0xe83a3a, { radius: 0.01 }); root.add(giz);
  const mae = criar(THREE, kit, "pai"); const filho = criar(THREE, kit, "joao", { semente: 77, mochila: null });
  root.add(mae.root, filho.root);
  root.add(new THREE.HemisphereLight(0xfff4e0, 0x8a7a6a, 1.25));
  const sol = new THREE.DirectionalLight(0xfff0d8, 1.8); sol.position.set(3, 6, 6); root.add(sol);
  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const chega = ease.inOut(smooth(0.0, 0.2, u));
    const nega = smooth(0.2, 0.25, u) * (1 - smooth(0.5, 0.55, u));
    const abaixa = smooth(0.55, 0.68, u);
    const abraca = smooth(0.62, 0.75, u);
    filho.root.position.set(-0.6, 0, -1.9); filho.root.rotation.y = Math.PI + smooth(0.12, 0.2, u) * (Math.PI / 2 - 0.55 - Math.PI);
    filho.pose(t, { bracos: { lx: -0.2 - 1.0 * abraca, lz: 0.2 + 0.4 * abraca, le: 0, rx: -1.4 * (1 - smooth(0.1, 0.2, u)) - 0.2 - 1.0 * abraca, rz: -0.2 - 0.4 * abraca, re: 0 }, cabeca: { pitch: 0.35 * smooth(0.2, 0.3, u) * (1 - abaixa) }, expr: { smile: 0.2 + 0.6 * abraca, triste: 0.7 * smooth(0.2, 0.3, u) * (1 - abraca) } });
    giz.position.copy(filho.root.position).add(v3(0.4, 1.0 + 0.3 * (1 - smooth(0.1, 0.2, u)), -0.5 + 0.5 * smooth(0.1, 0.2, u)));
    mae.root.position.set(1.0 + 2.2 * (1 - chega) - 0.55 * abraca, 0, -1.7 + 1.2 * (1 - chega));
    mae.root.rotation.y = -Math.PI / 2 + 0.55 - (1 - chega) * 0.9;
    mae.pose(t, {
      andar: chega > 0.02 && chega < 0.98 ? 1 : 0, fase: t * 2, lean: 0.12 * abaixa,
      bracos: { lx: -0.2 - 1.2 * abraca, lz: 0.9 * nega + 0.3 * abraca, le: 0, rx: -0.2 - 1.2 * abraca, rz: -0.9 * nega - 0.3 * abraca, re: 0 },
      cabeca: { yaw: Math.sin(t * 8) * 0.3 * nega, pitch: 0.35 * (1 - abraca) * smooth(0.18, 0.25, u) },
      expr: { smile: 0.1 + 0.8 * abraca, bravo: 0.5 * nega },
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-1.0, 2.6, 7.6], [-0.8, 2.5, 6.8], [0.1, 1.6, -1.8], [0.1, 1.6, -1.7], 44) },
      { de: 0.58, fn: plano(THREE, [-0.6, 2.5, 6.4], [-0.5, 2.4, 5.6], [0.0, 1.6, -1.8], [0.0, 1.6, -1.8], 42) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
