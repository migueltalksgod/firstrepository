// Objeto de cena: bicicleta voxel. Frente aponta para +x.
// construir() -> { root, rodas:[frente, tras], pedal, guidao(pos), banco(pos), girar(dist) }
export function construir(THREE, kit, { cor = 0x2f9be0 } = {}) {
  const { box, Batch } = kit;
  const root = new THREE.Group();
  const R = 0.42; // raio da roda
  const rodas = [];
  for (const x of [0.78, -0.78]) {
    const roda = new THREE.Group();
    roda.position.set(x, R, 0);
    const pneu = new Batch({ radius: 0.02 });
    const n = 18;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      pneu.add(Math.cos(a) * R, Math.sin(a) * R, 0, 0.16, 0.16, 0.1, 0x22222a);
    }
    const p = pneu.build();
    roda.add(p);
    for (let i = 0; i < 3; i++) {
      const raio = box(R * 1.9, 0.025, 0.025, 0xc9c9d2, { radius: 0.005 });
      raio.rotation.z = (i / 3) * Math.PI;
      roda.add(raio);
    }
    const cubo = box(0.08, 0.08, 0.12, 0x9a9aa5, { radius: 0.01 });
    roda.add(cubo);
    root.add(roda);
    rodas.push(roda);
  }
  const tubo = (x1, y1, x2, y2, esp = 0.07, c = cor) => {
    const dx = x2 - x1, dy = y2 - y1;
    const m = box(Math.hypot(dx, dy), esp, esp, c, { radius: 0.01 });
    m.position.set((x1 + x2) / 2, (y1 + y2) / 2, 0);
    m.rotation.z = Math.atan2(dy, dx);
    root.add(m);
    return m;
  };
  // quadro
  const pedalC = [0.05, R];
  const banco = [-0.28, 1.02];
  const guidao = [0.62, 1.12];
  tubo(pedalC[0], pedalC[1], -0.25, 0.95);
  tubo(pedalC[0], pedalC[1], 0.55, 0.95);
  tubo(-0.25, 0.92, 0.55, 0.95);
  tubo(-0.78, R, pedalC[0], pedalC[1]);
  tubo(-0.78, R, -0.25, 0.92);
  tubo(0.78, R, guidao[0], guidao[1], 0.07);
  const assento = box(0.36, 0.08, 0.2, 0x2a2a30, { radius: 0.03 });
  assento.position.set(banco[0], banco[1], 0);
  root.add(assento);
  const haste = box(0.06, 0.08, 0.6, 0x2a2a30, { radius: 0.01 });
  haste.position.set(guidao[0] - 0.02, guidao[1] + 0.04, 0);
  root.add(haste);
  for (const z of [0.3, -0.3]) {
    const punho = box(0.1, 0.08, 0.1, 0x2a2a30, { radius: 0.02 });
    punho.position.set(guidao[0] - 0.02, guidao[1] + 0.04, z);
    root.add(punho);
  }
  // pedivela
  const pedal = new THREE.Group();
  pedal.position.set(pedalC[0], pedalC[1], 0);
  const coroa = box(0.18, 0.18, 0.04, 0x9a9aa5, { radius: 0.02 });
  pedal.add(coroa);
  for (const s of [1, -1]) {
    const braco = box(0.04, 0.22, 0.03, 0x55555f, { radius: 0.005 });
    braco.position.set(0, -0.11 * s, 0.1 * s);
    pedal.add(braco);
    const pe = box(0.14, 0.04, 0.1, 0x22222a, { radius: 0.01 });
    pe.position.set(0, -0.22 * s, 0.14 * s);
    pedal.add(pe);
  }
  root.add(pedal);
  root.traverse((o) => o.isMesh && (o.castShadow = true));

  function girar(dist) {
    for (const r of rodas) r.rotation.z = -dist / R;
    pedal.rotation.z = -dist / R * 0.55;
    return pedal.rotation.z;
  }
  return { root, rodas, pedal, girar, R, banco, guidao };
}
