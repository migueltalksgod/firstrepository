// Ep13: "Lembre-se de que você foi criado de um modo especial e admirável. Você não precisa se comparar
// com ninguém para reconhecer o seu valor." (Sl 139:14)
// No espaço estrelado, o Miguel sentado numa pedrinha voxel flutuante. A bola de luz (Deus) desenha no
// céu um grande coração dourado; depois faíscas douradas descem sobre o Miguel, que olha admirado e sorri.
import { textoGlow, criarOrbe } from "./_luz.js";
import { planosProporcionais, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "criado", nome: "Criado de modo admirável", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + 0.5, vol: 0.25 }, { som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.6, vol: 0.3 }]; }
export function expressoes(m, c) {
  const D = c.fim - c.inicio;
  return [{ t: c.inicio, expr: "curioso" }, { t: c.inicio + D * 0.25, expr: "admirado", transicao: 0.5 }, { t: c.inicio + D * 0.62, expr: "comovido", transicao: 0.6 }];
}
export function construir(THREE, kit) {
  const { Batch, box, rng, jitter, smooth, clamp01, voxelSphere } = kit;
  const root = new THREE.Group();
  const r = rng(1339);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // fundo: céu escuro azul-violeta (esfera invertida)
  const fundo = new THREE.Mesh(new THREE.SphereGeometry(120, 24, 16), new THREE.MeshBasicMaterial({ color: 0x1a1640, side: THREE.BackSide }));
  root.add(fundo);
  const est = new Batch({ radius: 0 });
  for (let i = 0; i < 260; i++) {
    const a = r() * Math.PI * 2, b = (r() - 0.3) * 1.3, R = 60 + r() * 40;
    est.add(Math.cos(a) * Math.cos(b) * R, Math.sin(b) * R + 10, Math.sin(a) * Math.cos(b) * R, 0.35, 0.35, 0.35, r() < 0.8 ? 0xffffff : 0xffe7a0);
  }
  const estM = est.build(); estM.traverse((m) => { if (m.isMesh) m.material = new THREE.MeshBasicMaterial({ color: 0xffffff, vertexColors: m.material.vertexColors }); }); root.add(estM);
  // planetas
  for (const [x, y, z, raio, cor] of [[-26, 14, -50, 6, 0x6a8ad8], [30, 22, -60, 9, 0xd88a5a], [18, -6, -40, 3, 0x8ad8a8]]) {
    const p = new THREE.Mesh(new THREE.SphereGeometry(raio, 20, 14), new THREE.MeshStandardMaterial({ color: cor, roughness: 0.8 }));
    p.position.set(x, y, z); root.add(p);
  }
  // pedrinha flutuante com grama
  const ped = new Batch({ radius: 0.08 });
  for (let x = -3; x <= 3; x++) for (let z = -3; z <= 3; z++) {
    const d = Math.hypot(x, z); if (d > 3.2) continue;
    ped.add(x * 0.5, 0.25, z * 0.5, 0.5, 0.5, 0.5, jitter(0x6ab04a, r, 0.06));
    for (let y = 1; y <= 3 - d * 0.8; y++) ped.add(x * 0.5, 0.25 - y * 0.5, z * 0.5, 0.5, 0.5, 0.5, jitter(0x8a6a4a, r, 0.08));
  }
  const pedG = ped.build(); pedG.position.y = -0.5; root.add(pedG);
  const assento = box(0.9, 0.62, 0.9, 0x9a948a, { radius: 0.12 }); assento.position.set(0, 0.31, 0); root.add(assento);
  // o coração desenhado pela luz
  const tex = textoGlow(THREE, "rgba(255,250,220,1)", "rgba(255,190,80,0.55)");
  const N = 70, HC = v3(0, 6.2, -7), ESC = 0.2;
  const ponto = (s) => v3(HC.x + 16 * Math.pow(Math.sin(s), 3) * ESC, HC.y + (13 * Math.cos(s) - 5 * Math.cos(2 * s) - 2 * Math.cos(3 * s) - Math.cos(4 * s)) * ESC, HC.z);
  const marcas = [];
  for (let i = 0; i < N; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false })); s.position.copy(ponto((i / N) * Math.PI * 2)); root.add(s); marcas.push(s); }
  const orbe = criarOrbe(THREE, kit, { tamanho: 1.6, luz: 5, alcance: 10 });
  root.add(orbe.root, orbe.trilha);
  const chuva = [];
  for (let i = 0; i < 26; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false })); root.add(s); chuva.push({ s, x: (r() - 0.5) * 3, z: (r() - 0.5) * 2, v: 0.5 + r() * 0.5, f: r() }); }
  const aura = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false })); root.add(aura);
  root.add(new THREE.HemisphereLight(0x9aa0e0, 0x2a2440, 0.9));
  const key = new THREE.DirectionalLight(0xffe2b0, 1.6); key.position.set(-4, 8, 6); root.add(key);
  const ouro = new THREE.PointLight(0xffd080, 0, 10, 1.4); ouro.position.set(0, 4, 1.5); root.add(ouro);
  let C = { inicio: 0, fim: 5 };
  const caminho = (t) => {
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const k = smooth(0.04, 0.5, u);
    if (u < 0.04) return v3(-6, 9, -9).lerp(ponto(0), u / 0.04);
    if (u > 0.5) return ponto(0).add(v3(0, Math.sin(t * 2) * 0.1, 0));
    return ponto(k * Math.PI * 2);
  };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const k = smooth(0.04, 0.5, u);
    orbe.mover(caminho, t, { visivel: 1 - smooth(0.55, 0.65, u) });
    const pulso = 1 + 0.08 * Math.sin(t * 4) * smooth(0.5, 0.6, u);
    marcas.forEach((s, i) => { const on = (i / N) <= k ? 1 : 0; s.scale.setScalar(0.55 * on * pulso); s.material.opacity = on; s.position.copy(ponto((i / N) * Math.PI * 2)).sub(HC).multiplyScalar(pulso).add(HC); });
    const desce = smooth(0.55, 0.7, u);
    chuva.forEach((c, i) => {
      const q = (t * c.v + c.f) % 1;
      c.s.position.set(c.x, 5.2 - q * 4.6, c.z + 0.3); c.s.scale.setScalar(0.22 * desce); c.s.material.opacity = desce * (1 - q * 0.6);
    });
    const brilho = smooth(0.62, 0.85, u);
    aura.position.set(0, 1.9, 0.2); aura.scale.setScalar(4.2 * brilho); aura.material.opacity = 0.45 * brilho;
    ouro.intensity = 6 * brilho;
    return {
      miguel: {
        pos: v3(0, 0.62, 0), rot: [0, Math.PI, 0],
        pose: { bracos: { lx: -0.2 - 0.3 * brilho, lz: 0.2 + 0.35 * brilho, le: 0, rx: -0.2 - 0.3 * brilho, rz: -0.2 - 0.35 * brilho, re: 0 }, lean: -0.05 },
        olhar: { yaw: 0, pitch: -0.42 + 0.1 * brilho },
      },
    };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // por trás do Miguel: o coração sendo desenhado no céu
      { de: 0, fn: plano(THREE, [3.2, 2.2, 7.5], [2.6, 2.4, 6.6], [0, 4.6, -6], [0, 4.9, -6], 50) },
      // de frente: o rosto dele iluminado de dourado
      { de: 0.58, fn: plano(THREE, [-2.4, 1.9, -5.0], [-2.1, 1.95, -4.4], [0, 2.3, 0], [0, 2.35, 0], 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, 0.62, 0], rotY: Math.PI } }, exposicao: 1.0 };
}
