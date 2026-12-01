// Objeto de cena: carro voxel. Frente aponta para +x. Largura ~1.9 (eixo z).
export function construir(THREE, kit, { cor = 0xc8322d } = {}) {
  const { box, mat } = kit;
  const root = new THREE.Group();
  const corpo = box(4.0, 0.75, 1.9, cor, { radius: 0.08, roughness: 0.45 });
  corpo.position.y = 0.75;
  const cabine = box(2.1, 0.7, 1.7, cor, { radius: 0.08, roughness: 0.45 });
  cabine.position.set(-0.25, 1.45, 0);
  root.add(corpo, cabine);
  const vidroM = mat(0x22304a, { roughness: 0.15 });
  const vf = box(0.06, 0.55, 1.5, 0, { material: vidroM, radius: 0.01 });
  vf.position.set(0.82, 1.45, 0);
  vf.rotation.z = -0.25;
  const vt = vf.clone();
  vt.position.x = -1.32;
  vt.rotation.z = 0.25;
  root.add(vf, vt);
  for (const z of [0.86, -0.86]) {
    for (const x of [0.25, -0.75]) {
      const j = box(0.85, 0.48, 0.04, 0, { material: vidroM, radius: 0.01 });
      j.position.set(x, 1.47, z);
      root.add(j);
    }
    const mac = box(0.1, 0.1, 0.12, 0x333333, { radius: 0.02 });
    mac.position.set(0.55, 1.12, z * 1.07);
    root.add(mac);
  }
  // faróis (emissivos) e lanternas
  const farolM = mat(0xfff4cc, { emissive: 0xfff0b0, emissiveIntensity: 3 });
  const lantM = mat(0xff3a2a, { emissive: 0xff2010, emissiveIntensity: 1.5 });
  for (const z of [0.65, -0.65]) {
    const f = box(0.06, 0.2, 0.38, 0, { material: farolM, radius: 0.02, castShadow: false });
    f.position.set(2.01, 0.85, z);
    const l = box(0.06, 0.18, 0.3, 0, { material: lantM, radius: 0.02, castShadow: false });
    l.position.set(-2.01, 0.88, z);
    root.add(f, l);
  }
  const grade = box(0.06, 0.2, 0.7, 0x2a2a2a, { radius: 0.02 });
  grade.position.set(2.02, 0.68, 0);
  const parach = box(0.2, 0.18, 1.95, 0x3a3a40, { radius: 0.04 });
  parach.position.set(2.0, 0.42, 0);
  const parach2 = parach.clone();
  parach2.position.x = -2.0;
  const placa = box(0.03, 0.14, 0.42, 0xf2f2f2, { radius: 0.01 });
  placa.position.set(2.12, 0.45, 0);
  root.add(grade, parach, parach2, placa);
  const rodas = [];
  for (const x of [1.3, -1.3])
    for (const z of [0.88, -0.88]) {
      const r = new THREE.Group();
      r.position.set(x, 0.38, z);
      const pneu = box(0.76, 0.76, 0.3, 0x1c1c22, { radius: 0.12 });
      const cal = box(0.36, 0.36, 0.32, 0xb7b7c2, { radius: 0.04 });
      r.add(pneu, cal);
      root.add(r);
      rodas.push(r);
    }
  const luzFarol = new THREE.SpotLight(0xfff0c8, 0, 30, 0.5, 0.6, 1.5);
  luzFarol.position.set(2.1, 0.9, 0);
  luzFarol.target.position.set(10, 0, 0);
  root.add(luzFarol, luzFarol.target);
  root.traverse((o) => o.isMesh && (o.castShadow = true));
  return {
    root,
    girar(dist) {
      for (const r of rodas) r.rotation.z = -dist / 0.38;
    },
    farol: luzFarol,
  };
}
