// Ep5: "Cada palavra Minha que você leu na Bíblia… era Eu. Cada alívio depois que você chorou… era Eu.
// Cada momento em que você achou força sem saber de onde vinha… era o Meu cuidado."
// Quarto do Miguel: lendo a Bíblia à luz do abajur (páginas brilhando) -> [acao: alivio] chorou,
// e o choro vira alívio -> [acao: forca] amanhece, ele se endireita, cheio de força.
export const perfil = { id: "quarto-biblia", nome: "Quarto: Bíblia, alívio, força", tipo: "acao" };

export function sons(m, c) {
  const s = [{ som: "grilos", t: c.inicio, vol: 0.2, dur: Math.max(1, (m.forca ?? c.fim) - c.inicio) }];
  if (m.forca) s.push({ som: "brilho", t: m.forca + 0.3, vol: 0.3 });
  return s;
}

export function expressoes(m, c) {
  const ta = m.alivio ?? c.inicio + (c.fim - c.inicio) * 0.45, tf = m.forca ?? c.inicio + (c.fim - c.inicio) * 0.7;
  return [
    { t: c.inicio, expr: "atento" },
    { t: c.inicio + (ta - c.inicio) * 0.55, expr: "brilho", transicao: 0.6 },
    { t: ta, expr: "choro", transicao: 0.5 },
    { t: ta + (tf - ta) * 0.5, expr: "paz", transicao: 0.9 },
    { t: tf + 0.3, expr: "determinacao", transicao: 0.6 },
    { t: tf + (c.fim - tf) * 0.55, expr: "sorriso", transicao: 0.6 },
  ];
}

export function construir(THREE, kit) {
  const { Batch, rng, jitter, box, mat } = kit;
  const root = new THREE.Group();
  const r = rng(31);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

  // chão de madeira, paredes
  const casa = new Batch({ radius: 0.02, roughness: 0.9 });
  for (let x = -3; x <= 3; x += 0.5) for (let z = -3; z <= 3; z += 0.5) casa.add(x, -0.05, z, 0.5, 0.1, 0.5, jitter(0x6b4a32, r, 0.05));
  for (let x = -3; x <= 3; x += 0.5) for (let y = 0; y <= 3.5; y += 0.5) {
    const janela = x > -0.6 && x < 1.1 && y > 1.2 && y < 2.6;
    if (!janela) casa.add(x, y + 0.25, -3, 0.5, 0.5, 0.1, jitter(0x2c3b6e, r, 0.04));
  }
  for (let z = -3; z <= 3; z += 0.5) for (let y = 0; y <= 3.5; y += 0.5) casa.add(-3, y + 0.25, z, 0.1, 0.5, 0.5, jitter(0x26335f, r, 0.04));
  root.add(casa.build());
  // janela: moldura + vidro escuro + lua
  const moldura = new Batch({ radius: 0.01 });
  for (const [x, y, sx, sy] of [[0.25, 1.15, 1.8, 0.1], [0.25, 2.65, 1.8, 0.1], [-0.6, 1.9, 0.1, 1.6], [1.1, 1.9, 0.1, 1.6], [0.25, 1.9, 0.08, 1.5]])
    moldura.add(x, y, -2.98, sx, sy, 0.12, 0xe8e2d6);
  root.add(moldura.build());
  const ceu = box(1.7, 1.5, 0.02, 0, { material: new THREE.MeshBasicMaterial({ color: 0x0f1a3d }), castShadow: false });
  ceu.position.set(0.25, 1.9, -3.08);
  const lua = box(0.32, 0.32, 0.02, 0, { material: new THREE.MeshBasicMaterial({ color: 0xf4f1d6 }), castShadow: false });
  lua.position.set(0.7, 2.3, -3.06);
  root.add(ceu, lua);
  const ceuCor0 = new THREE.Color(0x0f1a3d), ceuCor1 = new THREE.Color(0xffc88a);
  // Bíblia aberta nas mãos (capa marrom, páginas que brilham)
  const biblia = new THREE.Group();
  const capa = box(0.62, 0.05, 0.44, 0x6a2e1e, { radius: 0.02 }); biblia.add(capa);
  for (const s of [-1, 1]) { const pg = box(0.29, 0.04, 0.4, 0xe2d6b8, { radius: 0.01 }); pg.position.set(s * 0.15, 0.04, 0); pg.rotation.z = s * -0.12; biblia.add(pg); }
  const cruz1 = box(0.03, 0.01, 0.12, 0xe8b84a); cruz1.position.set(0, -0.03, 0); biblia.add(cruz1);
  biblia.position.set(0, 1.32, -0.42); biblia.rotation.x = 0.9;
  root.add(biblia);
  const luzLivro = new THREE.PointLight(0xffd890, 0.4, 2.0, 1.5);
  luzLivro.position.set(0, 1.5, -0.25);
  root.add(luzLivro);

  // cama: estrutura, colchão, travesseiro, cobertor
  const cama = new Batch({ radius: 0.04 });
  cama.add(0, 0.25, -0.2, 1.5, 0.5, 2.9, 0x8a5a2e);
  cama.add(0, 0.6, -1.7, 1.6, 1.2, 0.15, 0x7a4b22); // cabeceira
  cama.add(0, 0.58, -0.2, 1.4, 0.18, 2.8, 0xf1ece2); // colchão
  cama.add(0, 1.0, -1.52, 1.0, 0.6, 0.22, 0xffffff); // travesseiro (em pé, nas costas dele)
  root.add(cama.build());
  const cobertor = box(1.46, 0.55, 1.45, 0x3c6fd1, { radius: 0.1 });
  cobertor.position.set(0, 0.93, 0.05);
  root.add(cobertor);
  // criado-mudo + abajur apagado + ursinho
  const mov = new Batch({ radius: 0.03 });
  mov.add(1.35, 0.35, -1.35, 0.6, 0.7, 0.6, 0x8a5a2e);
  mov.add(1.35, 0.78, -1.35, 0.14, 0.16, 0.14, 0x555566);
  mov.add(1.35, 0.98, -1.35, 0.3, 0.24, 0.3, 0xd9d2c0);
  mov.add(-1.25, 0.2, 1.6, 0.4, 0.4, 0.3, 0xa0703f); // ursinho no chão
  mov.add(-1.25, 0.52, 1.6, 0.3, 0.28, 0.26, 0xa0703f);
  root.add(mov.build());

  // luzes: lua (azul) + ambiente bem baixo
  root.add(new THREE.HemisphereLight(0x7a8fd0, 0x2a2a3c, 1.2));
  const luzLua = new THREE.DirectionalLight(0x9fb6ff, 1.9);
  luzLua.position.set(1.2, 4, -6);
  luzLua.target.position.set(0, 0.8, -0.8);
  luzLua.castShadow = true;
  luzLua.shadow.mapSize.set(1024, 1024);
  Object.assign(luzLua.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3 });
  root.add(luzLua, luzLua.target);
  const preench = new THREE.PointLight(0x9fb2ff, 9, 8, 1.4);
  preench.position.set(1.4, 2.6, 1.2);
  root.add(preench);

  const abajur = new THREE.PointLight(0xffc070, 6, 5, 1.5);
  abajur.position.set(1.35, 1.2, -1.1);
  root.add(abajur);
  const sol = new THREE.DirectionalLight(0xffc88a, 0);
  sol.position.set(0.4, 3, -6); sol.target.position.set(0, 1, -0.6);
  root.add(sol, sol.target);
  let M = { alivio: null, forca: null };
  let C = { inicio: 0, fim: 4 };
  function atualizar(t, { marcos, inicio }) {
    if (inicio !== undefined) C = { ...C, inicio };
    const ta = marcos?.alivio ?? M.alivio ?? C.inicio + (C.fim - C.inicio) * 0.45;
    const tf = marcos?.forca ?? M.forca ?? C.inicio + (C.fim - C.inicio) * 0.7;
    const lendo = 1 - kit.smooth(ta - 0.3, ta + 0.3, t);
    const dia = kit.smooth(tf - 0.3, tf + 1.2, t);
    ceu.material.color.copy(ceuCor0).lerp(ceuCor1, dia);
    lua.visible = dia < 0.5;
    sol.intensity = 2.6 * dia;
    preench.color.setHex(0x9fb2ff).lerp(new THREE.Color(0xffd0a0), dia);
    biblia.visible = lendo > 0.02 || dia > 0.5;
    luzLivro.intensity = 0.4 * lendo;
    biblia.position.set(dia > 0.5 ? 0.95 : 0, dia > 0.5 ? 0.62 : 1.32, dia > 0.5 ? 0.6 : -0.42);
    biblia.rotation.set(dia > 0.5 ? 0 : 0.9, 0, 0);
    const resp = Math.sin((t - C.inicio) * 2.2) * 0.008 * (1 - lendo) * (1 - dia); // soluço do choro
    return {
      miguel: {
        // sentado na cama, encostado no travesseiro, pernas esticadas sob o cobertor
        pos: v3(0, 0.69, -1.04),
        rot: [0, 0, 0],
        pose: {
          pernas: [{ coxa: 0, joelho: -Math.PI / 2 }, { coxa: 0, joelho: -Math.PI / 2 }],
          // lendo: segura a Bíblia; chorando: mãos no colo; de manhã: braços abertos e firmes
          bracos: dia > 0.01
            ? { lx: -0.55 - 1.6 * dia, lz: 0.15 + 0.45 * dia, le: 0.6 * (1 - dia), rx: -0.55 - 1.6 * dia, rz: -0.15 - 0.45 * dia, re: 0.6 * (1 - dia) }
            : { lx: -0.85 * lendo - 0.35, lz: 0.2, le: 0.9 * lendo + 0.3, rx: -0.85 * lendo - 0.35, rz: -0.2, re: 0.9 * lendo + 0.3 },
          lean: 0.12 * (1 - dia) - 0.05 * dia + resp * 4,
        },
        // lendo: olha para o livro; chorando: cabeça baixa; de manhã: olha para a janela (o sol)
        olhar: { yaw: 0.1 - 0.15 * dia, pitch: 0.42 * lendo + 0.3 * (1 - lendo) * (1 - dia) - 0.25 * dia },
      },
    };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    M = { alivio: marcos?.alivio ?? null, forca: marcos?.forca ?? null };
    const ta = M.alivio ?? inicio + (fim - inicio) * 0.45, tf = M.forca ?? inicio + (fim - inicio) * 0.7;
    return [
      // a Bíblia brilhando nas mãos (de cima, por trás do ombro)
      { inicio, fim: inicio + (ta - inicio) * 0.5, fn: (t, u) => ({ pos: v3(1.3, 2.25 - u * 0.05, 1.3 - u * 0.15), alvo: v3(-0.05, 1.5, -0.6), fov: 40 }) },
      // o rosto do Miguel lendo
      { inicio: inicio + (ta - inicio) * 0.5, fim: ta, fn: (t, u) => ({ pos: v3(-0.9 + u * 0.2, 1.9, 1.8 - u * 0.3), alvo: v3(0, 1.7, -0.9), fov: 38 }) },
      // o choro que vira alívio
      { inicio: ta, fim: tf, fn: (t, u) => ({ pos: v3(2.4 - u * 0.5, 2.6 - u * 0.15, 3.6 - u * 0.7), alvo: v3(0, 1.45, -0.9), fov: 42 - u * 3 }) },
      // amanhece: força
      { inicio: tf, fim, fn: (t, u) => ({ pos: v3(-1.6 + u * 0.3, 1.6, 2.6 - u * 0.3), alvo: v3(0, 1.8, -1.0), fov: 40 }) },
    ];
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 0.8, -0.8) }, lugares: { principal: { pos: [0, 0.69, -1.04], rotY: 0 } }, nevoa: { cor: 0x0c1022, densidade: 0.02 }, exposicao: 1.2 };
}
