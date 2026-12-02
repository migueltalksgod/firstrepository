// Peças comuns para montar cenários de AÇÃO rapidamente (céu, chão, luzes,
// árvores, planos de câmera proporcionais à duração da cena).
import { boneco } from "./boneco.js";
import { criar } from "./elenco.js";
export { boneco, criar };

// Céu em degradê (esfera por dentro). cores: {topo, horizonte, chao?}; mistura 0..1 com um 2º céu (ex.: mundo em ruínas)
export function ceu(THREE, a, b = null) {
  const u = {
    topoA: { value: new THREE.Color(a.topo) }, horA: { value: new THREE.Color(a.horizonte) },
    topoB: { value: new THREE.Color((b || a).topo) }, horB: { value: new THREE.Color((b || a).horizonte) },
    mistura: { value: 0 },
  };
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(300, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false, uniforms: u,
      vertexShader: `varying vec3 vD; void main(){ vD=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `uniform vec3 topoA, horA, topoB, horB; uniform float mistura; varying vec3 vD;
        void main(){ float y=clamp(vD.y,-0.2,1.); float k=smoothstep(-0.05,0.6,y);
          vec3 a=mix(horA,topoA,k), b=mix(horB,topoB,k); gl_FragColor=vec4(mix(a,b,mistura),1.); }`,
    })
  );
  m.userData.mistura = (v) => (u.mistura.value = v);
  return m;
}

// Chão de ladrilhos voxel. f(i,k) -> cor ou null; s = tamanho do ladrilho
export function chao(kit, { de = -10, ate = 10, deZ = -10, ateZ = 10, s = 1, y = 0, cor = 0x7fbf5a, cor2 = null, semente = 3, alt = 0.0, f = null }) {
  const { Batch, rng, jitter } = kit;
  const r = rng(semente);
  const b = new Batch({ radius: 0.04 * s });
  for (let x = de; x <= ate; x += s)
    for (let z = deZ; z <= ateZ; z += s) {
      const c = f ? f(x, z, r) : (cor2 && (Math.round(x / s) + Math.round(z / s)) % 2 ? cor2 : cor);
      if (c == null) continue;
      const h = s * 0.5 + (alt ? r() * alt : 0);
      b.add(x, y - s * 0.25 + h / 2 - s * 0.25, z, s * 0.98, h, s * 0.98, jitter(c, r, 0.05));
    }
  return b.build();
}

// Luz padrão: céu/chão + sol com sombra. O sol vem da FRENTE do personagem (rosto iluminado).
export function luzes(THREE, root, { ceuCor = 0xdfe8ff, chaoCor = 0x6a7a50, hemi = 1.2, solCor = 0xfff0d8, sol = 2.2, pos = [-5, 9, 8], area = 10 } = {}) {
  const h = new THREE.HemisphereLight(ceuCor, chaoCor, hemi);
  root.add(h);
  const d = new THREE.DirectionalLight(solCor, sol);
  d.position.set(...pos);
  d.castShadow = true;
  d.shadow.mapSize.set(1024, 1024);
  Object.assign(d.shadow.camera, { left: -area, right: area, top: area, bottom: -area, near: 0.5, far: 60 });
  d.shadow.bias = -0.0004;
  root.add(d);
  return { hemi: h, sol: d };
}

// Árvore voxel arredondada
export function arvore(kit, x, z, { esc = 1, tronco = 0x7a4a2a, folhas = [0x4f9a3c, 0x5fae45, 0x438a33], semente = 5, y = 0 } = {}) {
  const { Batch, rng, jitter } = kit;
  const r = rng(semente);
  const b = new Batch({ radius: 0.05 * esc });
  const s = 0.42 * esc;
  for (let k = 0; k < 6; k++) b.add(x, y + k * s + s / 2, z, s * 1.1, s, s * 1.1, jitter(tronco, r, 0.06));
  const cy = y + 6 * s + s;
  for (let i = -3; i <= 3; i++)
    for (let j = -2; j <= 3; j++)
      for (let k = -3; k <= 3; k++) {
        const d = Math.hypot(i, j * 1.2, k);
        if (d > 3.2 || r() < 0.12) continue;
        b.cube(x + i * s, cy + j * s, z + k * s, s * 1.02, jitter(folhas[Math.floor(r() * folhas.length)], r, 0.06));
      }
  return b.build();
}

// Flor pequena
export function flores(kit, n, { x0 = -6, x1 = 6, z0 = -6, z1 = 6, cores = [0xf06a8a, 0xf2c94a, 0xffffff, 0xb89ae0], semente = 9, y = 0, evitar = null } = {}) {
  const { Batch, rng } = kit;
  const r = rng(semente);
  const b = new Batch({ radius: 0.02 });
  for (let i = 0; i < n; i++) {
    const x = x0 + r() * (x1 - x0), z = z0 + r() * (z1 - z0);
    if (evitar && evitar(x, z)) continue;
    b.add(x, y + 0.12, z, 0.05, 0.24, 0.05, 0x3f8a33);
    b.cube(x, y + 0.27, z, 0.13, cores[Math.floor(r() * cores.length)]);
  }
  return b.build();
}

// Planos proporcionais: lista [{de: fração 0..1, fn(t,u)}] -> planos absolutos para o runtime
export function planosProporcionais(lista, inicio, fim) {
  const D = fim - inicio;
  return lista.map((p, i) => ({ inicio: inicio + p.de * D, fim: i + 1 < lista.length ? inicio + lista[i + 1].de * D : fim, fn: p.fn }));
}

// interpolação de vetores em u
export function mover(THREE, a, b, u) {
  return new THREE.Vector3(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u);
}

// plano simples: posição e alvo deslizando de A para B
export function plano(THREE, pos0, pos1, alvo0, alvo1, fov = 40) {
  return (t, u) => ({ pos: mover(THREE, pos0, pos1, u), alvo: mover(THREE, alvo0, alvo1, u), fov });
}
