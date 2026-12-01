// Cena de AÇÃO: "você chora toda noite".
// Quarto do Miguel à noite: ele deitado na cama, de lado para a câmera,
// chorando baixinho; luz azul da lua entra pela janela.

export const perfil = { id: "quarto-noite", nome: "Quarto à noite", tipo: "acao" };

export function sons(m, c) {
  return [{ som: "grilos", t: c.inicio, vol: 0.3, dur: Math.max(1, c.fim - c.inicio + 0.4) }];
}

export function expressoes(m, c) {
  return [{ t: c.inicio, expr: "tristeza" }, { t: c.inicio + 0.8, expr: "choro", transicao: 0.9 }];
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

  let C = { inicio: 0, fim: 4 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined) C = { ...C, inicio };
    const resp = Math.sin((t - C.inicio) * 2.2) * 0.008; // soluço/respiração
    return {
      miguel: {
        // sentado na cama, encostado no travesseiro, pernas esticadas sob o cobertor
        pos: v3(0, 0.69, -1.04),
        rot: [0, 0, 0],
        pose: {
          pernas: [{ coxa: 0, joelho: -Math.PI / 2 }, { coxa: 0, joelho: -Math.PI / 2 }],
          bracos: { lx: -0.55, lz: 0.15, le: 0.6, rx: -0.55, rz: -0.15, re: 0.6 },
          lean: 0.12 + resp * 4,
        },
        // cabeça baixa, olhando para as mãos
        olhar: { yaw: 0.1, pitch: 0.3 },
      },
    };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return [{ inicio, fim, fn: (t, u) => ({ pos: v3(2.4 - u * 0.5, 2.6 - u * 0.15, 3.6 - u * 0.7), alvo: v3(0, 1.45, -0.9), fov: 42 - u * 3 }) }];
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 0.8, -0.8) }, lugares: { principal: { pos: [0, 0.69, -1.04], rotY: 0 } }, nevoa: { cor: 0x0c1022, densidade: 0.02 }, exposicao: 1.2 };
}
