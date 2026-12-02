// "Você quer todo mundo batendo palmas e cantando só para você": pessoas num
// encontro ao ar livre, ao entardecer, cantando e aplaudindo com as mãos para o alto.
import { ceu, chao, luzes, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "louvor", nome: "Pessoas louvando", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { Batch, rng, jitter, clamp01, box } = kit;
  const root = new THREE.Group();
  const r = rng(515);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x4a5aa8, horizonte: 0xffb878 }));
  root.add(chao(kit, { de: -14, ate: 14, deZ: -14, ateZ: 10, f: () => 0x6aa84a }));
  // pequeno palco de madeira com varal de luzinhas
  const p = new Batch({ radius: 0.04 });
  for (let x = -4; x <= 4; x++) for (let z = -9; z <= -7; z++) p.add(x, 0.3, z, 1, 0.6, 1, jitter(0x9a6a42, r, 0.05));
  for (const x of [-4.5, 4.5]) for (let y = 0; y < 5; y++) p.add(x, y + 0.5, -9, 0.3, 1, 0.3, 0x6a4a2a);
  root.add(p.build());
  const luz = new Batch({ radius: 0.02, emissive: 0xffd080, emissiveIntensity: 2 });
  for (let i = 0; i <= 20; i++) { const x = -4.5 + i * 0.45; luz.cube(x, 4.6 - Math.sin((i / 20) * Math.PI) * 0.8, -9, 0.14, 0xfff0b0); }
  // (varal de luzinhas removido: ficava na frente da câmera)
  const pessoas = [];
  const nomes = ["povo1", "povo2", "povo3", "povo4", "aluno2", "aluno7", "pai", "mae2", "aluno4", "povo1", "povo3", "povo2"];
  nomes.forEach((n, i) => {
    const b = criar(THREE, kit, n, { semente: 100 + i });
    const fila = Math.floor(i / 4), col = i % 4;
    b.root.position.set(-3.3 + col * 2.2 + (fila % 2) * 1.1, 0, -4.5 + fila * 2.2);
    b.root.rotation.y = Math.PI + (col - 1.5) * 0.08;
    root.add(b.root);
    pessoas.push(b);
  });
  luzes(THREE, root, { ceuCor: 0xffe2c0, chaoCor: 0x4a6a3a, hemi: 1.15, solCor: 0xffc890, sol: 2.2, pos: [-2, 6, -12], area: 12 });
  // luz de frente para os rostos
  const frente = new THREE.DirectionalLight(0xfff0e0, 1.0);
  frente.position.set(0, 5, 10);
  root.add(frente);

  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    pessoas.forEach((b, i) => {
      const modo = i % 3; // 0 mãos para o alto, 1 palmas, 2 balançando
      const s = Math.abs(Math.sin(t * 11 + i));
      const bracos = modo === 0
        ? { lx: -2.8, lz: 0.35 + Math.sin(t * 2 + i) * 0.15, le: 0, rx: -2.8, rz: -0.35 - Math.sin(t * 2 + i) * 0.15, re: 0 }
        : modo === 1
          ? { lx: -1.3, lz: -0.28 + 0.2 * s, le: 0, rx: -1.3, rz: 0.28 - 0.2 * s, re: 0 }
          : { lx: -2.6, lz: 0.2, le: 0, rx: -0.1, rz: -0.1, re: 0 };
      b.root.position.y = Math.max(0, Math.sin(t * 5 + i)) * 0.05;
      b.pose(t, { bracos, cabeca: { pitch: -0.25, yaw: Math.sin(t * 1.3 + i) * 0.15 }, expr: { smile: 1, aberta: 0.35 + 0.25 * Math.abs(Math.sin(t * 4 + i)), fechados: modo === 0 ? 0.8 : 0 } });
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // de frente para as pessoas (do palco), descendo
      { de: 0, fn: plano(THREE, [1.5, 5.6, -14.5], [1.0, 4.8, -13.2], [0, 2.4, -2], [0, 2.4, -2], 46) },
      // perto: rostos cantando
      { de: 0.5, fn: plano(THREE, [-2.4, 3.5, -10.6], [-2.0, 3.4, -9.9], [-1.0, 2.8, -4.5], [-0.5, 2.8, -4.5], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
