// Elias e a criança que voltou à vida (1 Reis 17): quarto simples de pedra,
// luz pela janela; a menina deitada se levanta sorrindo, Elias ora, a mãe se alegra.
import { ceu, luzes, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "elias", nome: "Elias e a menina", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "brilho", t: fr(c, 0.45), vol: 0.35 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, ease, box } = kit;
  const root = new THREE.Group();
  const r = rng(91);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x8ab4e0, horizonte: 0xffe0b0 }));

  // quarto: chão de madeira, paredes de pedra clara, janela com luz
  const q = new Batch({ radius: 0.04 });
  for (let x = -5; x <= 5; x++) for (let z = -4; z <= 5; z++) q.add(x, -0.25, z, 1, 0.5, 1, jitter(0x9a6a42, r, 0.06));
  for (let x = -5; x <= 5; x++)
    for (let y = 0; y < 6; y++) {
      const janela = x >= -3 && x <= -2 && y >= 2 && y <= 3;
      if (!janela) q.add(x, y + 0.5, -4.5, 1, 1, 1, jitter(0xe6d6b8, r, 0.05));
    }
  for (let z = -4; z <= 5; z++) for (let y = 0; y < 6; y++) {
    if (!(z >= 1 && z <= 2 && y < 3)) q.add(-5.5, y + 0.5, z, 1, 1, 1, jitter(0xe0cfae, r, 0.05)); // porta à esquerda
    q.add(5.5, y + 0.5, z, 1, 1, 1, jitter(0xe0cfae, r, 0.05));
  }
  // cama de madeira com colchão e travesseiro
  q.add(0.2, 0.3, -1.2, 3.4, 0.6, 1.5, 0x7a4a2a);
  q.add(0.2, 0.7, -1.2, 3.2, 0.25, 1.4, 0xe8e0cc);
  q.add(-1.2, 0.9, -1.2, 0.7, 0.2, 1.0, 0xf6f0e0);
  // jarro e mesinha
  q.add(3.6, 0.5, -3.2, 1, 1, 1, 0x7a4a2a);
  q.add(3.6, 1.25, -3.2, 0.4, 0.5, 0.4, 0xc8743a);
  root.add(q.build());
  // cobertor (abaixa quando ela senta)
  const cob = box(1.9, 0.12, 1.5, 0x5a7ab0, { radius: 0.04 });
  cob.position.set(0.9, 0.9, -1.2);
  root.add(cob);
  // raio de luz da janela
  const raio = new THREE.Mesh(new THREE.BoxGeometry(2, 7, 2), new THREE.MeshBasicMaterial({ color: 0xfff0c0, transparent: true, opacity: 0.12, depthWrite: false }));
  raio.position.set(-1.8, 2.2, -2.2);
  raio.rotation.set(0.55, 0, -0.25);
  // (feixe de luz desligado: aparecia como bloco transparente)

  const elias = criar(THREE, kit, "elias");
  const menina = criar(THREE, kit, "menina");
  const mae = criar(THREE, kit, "mae");
  root.add(elias.root, menina.root, mae.root);

  const L = luzes(THREE, root, { ceuCor: 0xfff0d8, chaoCor: 0x7a5a3a, hemi: 1.0, solCor: 0xffe0b0, sol: 2.6, pos: [-6, 8, 6], area: 8 });
  const quente = new THREE.PointLight(0xffd8a0, 0, 9, 1.5);
  quente.position.set(0, 2.5, 0);
  root.add(quente);

  let C = { inicio: 0, fim: 7 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const D = Math.max(0.5, C.fim - C.inicio);
    const u = clamp01((t - C.inicio) / D);
    const ora = smooth(0.05, 0.15, u) * (1 - smooth(0.4, 0.5, u));
    const levanta = ease.inOut(smooth(0.42, 0.62, u));
    const festa = smooth(0.6, 0.72, u);
    quente.intensity = 3 * smooth(0.38, 0.5, u) * (1 - smooth(0.85, 1, u) * 0.5);

    // menina: deitada (de costas) -> senta sorrindo
    menina.root.position.set(-0.9, 0.82, -1.2);
    menina.root.rotation.y = Math.PI / 2;
    menina.pose(t, {
      sentado: true, lean: -1.45 * (1 - levanta),
      bracos: { lx: -0.1 - festa * 0.9, lz: 0.1 + festa * 0.4, le: 0, rx: -0.1 - festa * 0.9, rz: -0.1 - festa * 0.4, re: 0 },
      cabeca: { yaw: 0.6 * levanta },
      expr: { fechados: 1 - smooth(0.45, 0.55, u), smile: levanta },
    });
    cob.position.set(0.7 + levanta * 0.2, 0.9 + (1 - levanta) * 0.08, -1.2);

    // Elias: ora com os braços erguidos, depois estende a mão para ela
    elias.root.position.set(0.3, 0, -2.75);
    elias.root.rotation.y = -0.2;
    const estende = smooth(0.45, 0.55, u) * (1 - smooth(0.75, 0.85, u));
    elias.pose(t, {
      bracos: { lx: -2.7 * ora - 1.1 * estende - 0.05, lz: 0.25 * ora + 0.1, le: 0, rx: -2.7 * ora - 0.05, rz: -0.25 * ora - 0.1, re: 0 },
      cabeca: { pitch: -0.4 * ora + 0.2 * estende },
      expr: { fechados: ora, smile: 0.3 + 0.6 * festa },
    });

    // mãe: na porta, aflita -> corre e se alegra
    const entra = ease.inOut(smooth(0.55, 0.75, u));
    mae.root.position.set(-4.4 + entra * 2.0, 0, 1.6 - entra * 0.6);
    mae.root.rotation.y = 1.4 + entra * 1.0;
    mae.pose(t, {
      andar: entra > 0.01 && entra < 0.99 ? 1 : 0, fase: t * 1.6,
      bracos: { lx: -0.1 - 2.5 * festa, lz: 0.2 + 0.3 * festa, le: 0, rx: -0.1 - 2.5 * festa, rz: -0.2 - 0.3 * festa, re: 0 },
      expr: { triste: 1 - festa, smile: festa, aberta: 0.3 * festa },
    });
    return { miguel: { visivel: false } };
  }

  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // 1. o quarto: a menina deitada, Elias orando
      { de: 0, fn: plano(THREE, [3.6, 4.6, 7.6], [2.9, 4.2, 6.7], [0, 1.9, -1.6], [0, 2.0, -1.6], 42) },
      // 2. Elias orando de perto (de frente)
      { de: 0.24, fn: plano(THREE, [1.5, 3.7, 2.8], [1.3, 3.6, 2.3], [0.3, 3.0, -2.75], [0.3, 3.1, -2.75], 40) },
      // 3. ela se levanta sorrindo
      { de: 0.44, fn: plano(THREE, [3.2, 2.4, 1.4], [2.9, 2.4, 1.0], [-0.8, 1.5, -1.2], [-0.7, 1.9, -1.2], 40) },
      // 4. a mãe chega feliz
      { de: 0.68, fn: plano(THREE, [1.6, 4.4, 7.8], [1.2, 4.1, 6.9], [-1.0, 2.0, -0.8], [-1.0, 2.1, -0.8], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
