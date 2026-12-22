// ELAM 11: o JARDIM à noite (Mateus 26:36-46 / Lucas 22:43). Liso, com textura, lua e oliveiras.
//   "jesus": Jesus ajoelhado atrás da pedra, triste ("a minha alma está triste até a morte"); três discípulos DORMINDO
//            encostados nas oliveiras ([acao: dormem] = a câmera vai neles); [acao: anjo] = um anjo de luz desce e fica com Ele.
//   "final": o Elam (esq.) e a Lily (dir.) ajoelhados no mesmo lugar onde Jesus estava, tristes; Jesus chega por trás e põe
//            as mãos nos ombros de fora dos dois. Câmera perto, sem o rosto de Jesus (túnica e as marcas nas mãos).
import { pecas } from "./_redondo.js";
import { criar } from "../engine/lib/cenario.js";
import { matTex, vagalumes, ESTILO_NOITE } from "./_elam-mundos.js";
import { particulas } from "./_elam11.js";

export function jardim(THREE, kit, modo) {
  const { rb, bola, cil, em } = pecas(THREE, kit);
  const root = new THREE.Group();
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const r = kit.rng(2626);
  const sm = (a, b, t) => kit.smooth(a, b, t);
  // céu noturno com estrelas, lua
  const ceu = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false,
    vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
    fragmentShader: "varying vec3 vP; float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164)))*43758.5453); } void main(){ float k = clamp(vP.y*1.4+0.1,0.0,1.0); vec3 c = mix(vec3(0.16,0.2,0.36), vec3(0.03,0.05,0.14), k); float s = step(0.997, h(floor(vP*300.0))) * smoothstep(0.05,0.3,vP.y); gl_FragColor = vec4(c + vec3(s), 1.0); }" }));
  ceu.renderOrder = -10; root.add(ceu);
  const lua = new THREE.Mesh(new THREE.SphereGeometry(6, 24, 16), new THREE.MeshBasicMaterial({ color: 0xf4f0dc })); lua.position.set(-60, 70, -150); root.add(lua);
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), matTex(THREE, "grama", [40, 40], { corTex: "#3e5a3a" })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
  // oliveiras (troncos retorcidos + copas cinza-esverdeadas)
  const arvores = [];
  const folhas = []; for (let k = 0; k < (modo === "jesus" ? 10 : 0); k++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.1), new THREE.MeshStandardMaterial({ color: 0x8a9a6a, side: THREE.DoubleSide })); f.visible = false; root.add(f); folhas.push(f); }
  const oliveira = (x, z, e = 1) => { const g = new THREE.Group(); for (let k = 0; k < 3; k++) { const t = em(cil(0.22 * e, 0.32 * e, 2.4 * e, 0x5a4a3a), (k - 1) * 0.18 * e, 1.1 * e, 0); t.rotation.z = (k - 1) * 0.25; g.add(t); }
    for (let k = 0; k < 6; k++) g.add(em(bola((1.1 + r() * 0.5) * e, (0.8 + r() * 0.3) * e, (1.0 + r() * 0.4) * e, [0x6a7a5a, 0x5e6e50, 0x748464][k % 3]), (r() - 0.5) * 2.2 * e, (2.6 + r() * 0.8) * e, (r() - 0.5) * 1.6 * e));
    g.position.set(x, 0, z); root.add(g); arvores.push(g); return g; };
  for (const [x, z, e] of [[-5.2, -3.6, 1.1], [4.8, -4.5, 1.2], [-8.5, -9, 1.3], [7.5, -10, 1.4], [0.5, -12, 1.5], [-2.5, -7, 1.0], [10, -3, 1.2], [-11, -2, 1.2]]) oliveira(x, z, e);
  for (let i = 0; i < 26; i++) root.add(em(bola(0.3 + r() * 0.5, 0.2 + r() * 0.3, 0.3 + r() * 0.5, [0x8a8070, 0x7a7262][i % 2]), (r() - 0.5) * 30, 0.1, -2 - r() * 18));
  // a PEDRA onde Jesus orou
  const pedra = em(rb(2.6, 1.35, 1.3, 0x9a9282, 0.4), 0, 0.62, 0); root.add(pedra);
  const pedraG = [pedra, em(bola(0.9, 0.5, 0.7, 0x8a8272), -1.6, 0.3, 0.2), em(bola(0.7, 0.4, 0.6, 0x8a8272), 1.7, 0.25, 0.3)]; root.add(pedraG[1], pedraG[2]);

  const jesus = criar(THREE, kit, "jesusElam"); root.add(jesus.root);
  // as marcas nas mãos (ponto vermelho-escuro no meio de cada mão, dos dois lados)
  for (const b of jesus.bracos) for (const z of [0.15, -0.15]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.02), new THREE.MeshStandardMaterial({ color: 0x5a0a0a, roughness: 0.8 })); m.position.set(0, 0.05, z); b.segura.add(m); }
  const disc = ["discipuloA", "discipuloB", "discipuloC"].map((n) => { const d = criar(THREE, kit, n); root.add(d.root); return d; });
  const lily = criar(THREE, kit, "lilyElam"); root.add(lily.root);
  // o anjo de luz
  const anjo = new THREE.Group(); root.add(anjo);
  const luzBranca = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4e0, emissiveIntensity: 0.5, roughness: 0.5 });
  const manto = new THREE.Mesh(new THREE.ConeGeometry(0.9, 3.2, 24), luzBranca); manto.position.y = 1.6; anjo.add(manto);
  const cabA = new THREE.Mesh(new THREE.SphereGeometry(0.45, 20, 14), luzBranca); cabA.position.y = 3.5; anjo.add(cabA);
  for (const sx of [-1, 1]) { const asa = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfffaf0, emissiveIntensity: 0.45, transparent: true, opacity: 0.8 })); asa.scale.set(0.22, 1.5, 0.85); asa.position.set(sx * 0.85, 2.7, -0.45); asa.rotation.z = sx * 0.35; anjo.add(asa); }
  const luzAnjo = new THREE.PointLight(0xfff2d8, 0, 9, 1.4); luzAnjo.position.y = 2.4; anjo.add(luzAnjo);
  // (final) a luz do céu onde Jesus aparece + partículas brancas
  const feixeF = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 2.0, 14, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff4d8, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
  feixeF.visible = false; root.add(feixeF);
  const luzCeu = new THREE.PointLight(0xfff0d0, 0, 12, 1.2); root.add(luzCeu);
  const partG = new THREE.Group(); root.add(partG);
  const partF0 = particulas(THREE, kit, partG, { n: 90, centro: [0, 0, 0], raio: [1.6, 2.6, 1.0], tam: 0.13, semente: 77 });
  const partF = { atualizar: (t, f) => partF0.atualizar(t, f), mover: (x, y, z) => partG.position.set(x, y, z) };

  root.add(new THREE.HemisphereLight(0xa8b4e8, 0x3a4a3a, 1.7));
  const luar = new THREE.DirectionalLight(0xc0d0ff, 2.3); luar.position.set(-20, 30, 15); luar.castShadow = true; luar.shadow.mapSize.set(2048, 2048); Object.assign(luar.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 }); root.add(luar);
  const rosto = new THREE.PointLight(0xffe0c0, modo === "final" ? 9 : 6, 16, 1.3); rosto.position.set(1.5, 4.2, 5.0); root.add(rosto);
  const vl = vagalumes(THREE, kit, root, { n: 24, centro: [0, 1.8, -2], raio: [7, 1.4, 5], cor: 0xfff2a0, tam: 0.04, semente: 26 });

  let C0 = { inicio: 0, fim: 10 }, M = {};
  const dentro = (x) => x != null && x > C0.inicio - 0.01 && x < C0.fim;
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    if (marcos) M = { ...M, ...marcos };
    vl.atualizar(t, { forca: 1 });
    // discípulos dormindo, sentados encostados nas oliveiras
    [[-4.6, -3.0, 0.5], [-3.2, -3.9, 0.2], [4.2, -3.8, -0.5]].forEach(([x, z, ry], i) => {
      const d = disc[i]; d.root.position.set(x, 0, z); d.root.rotation.y = ry; d.root.visible = modo === "jesus";
      // dormindo VIVOS: respiram, a cabeça vai caindo devagar e dá um tranco pra cima (cochilando), um se ajeita
      const ciclo = (t * 0.45 + i * 0.37) % 1, cai = ciclo < 0.85 ? ciclo / 0.85 : 1 - (ciclo - 0.85) / 0.15;
      const resp = Math.sin(t * 1.8 + i * 2) * 0.03;
      d.root.scale.set(1, 1 + resp * 0.4, 1 + resp * 0.6);
      d.pose(t + i, { sentado: true, lean: -0.25 + 0.08 * cai, bracos: { lx: -0.4 + resp, lz: 0.2, le: 0.6, rx: -0.4 + (i === 1 ? 0.25 * Math.max(0, Math.sin(t * 0.7)) : 0), rz: -0.2, re: 0.6 }, cabeca: { pitch: 0.15 + 0.5 * cai, yaw: (i - 1) * 0.4 + Math.sin(t * 0.3 + i) * 0.1 }, expr: { fechados: 1, smile: 0.05 } });
    });
    const tAnjo = M.anjo;
    const chega = tAnjo != null ? sm(tAnjo - 0.2, tAnjo + 1.4, t) : 0;
    anjo.visible = modo === "jesus" && tAnjo != null && t > tAnjo - 0.3;
    anjo.position.set(1.5, 3.5 * (1 - chega), -1.3); anjo.rotation.y = -0.6; luzAnjo.intensity = 5 * chega;
    if (modo === "jesus") {
      lily.root.visible = false;
      jesus.root.position.set(0, -0.55, -1.0); jesus.root.rotation.set(0, 0, 0);
      // Jesus orando VIVO: alterna entre a cabeça baixa com as mãos na pedra e o rosto erguido ao céu com um braço estendido,
      // o corpo balança na angústia; quando o anjo chega, Ele olha pra ele e se fortalece
      // (23/dez) coreografia em sequência, acompanhando a narração (nada de repetir o mesmo gesto):
      //  0–3 s cabeça baixa, mãos na pedra · 3–7.4 mão no peito ("my soul is exceeding sorrowful") · 7.4–10.5 vira pros
      //  discípulos e estende o braço ("stay awake with Me") · 10.5–13.9 ergue o rosto ao céu uma vez · depois curva-se
      //  fundo, os ombros tremendo no choro. Com o anjo (outra entrada da cena) Ele olha pro anjo e se fortalece.
      const tt = t - C0.inicio, temAnjo = tAnjo != null && tAnjo > C0.inicio - 0.01 && tAnjo < C0.fim;
      const w = (a, b) => (temAnjo ? 0 : kit.smooth(a - 0.5, a + 0.3, tt) * (1 - kit.smooth(b - 0.3, b + 0.5, tt)));
      const peito = w(3.0, 7.4), olha = w(7.4, 10.5), ceuK = w(10.5, 13.9), fundo = temAnjo ? (1 - chega) : kit.smooth(13.4, 14.4, tt);
      const treme = Math.sin(t * 8) * 0.012 * fundo, resp = Math.sin(t * 1.1) * 0.025;
      jesus.pose(t, { lean: 0.16 - 0.12 * ceuK - 0.06 * olha + 0.14 * fundo + resp + treme,
        bracos: { lx: -1.25 - 0.85 * ceuK * 0 - 0.5 * olha * 0, lz: 0.25 + 0.5 * olha, le: 0.5 - 0.35 * olha, ly: -0.6 * olha,
                  rx: -1.25 + 0.3 * chega - 0.35 * peito, rz: -0.25 + 0.75 * peito, re: 0.5 + 1.2 * peito },
        cabeca: { pitch: 0.05 - 0.1 * peito - 0.6 * ceuK + 0.3 * fundo - 0.25 * chega + Math.sin(t * 0.6) * 0.025, yaw: 0.85 * olha - 0.4 * chega },
        expr: { triste: 0.85 - 0.3 * chega, smile: 0, fechados: 0.45 * fundo * (1 - chega), lagrima: 0.3 + 0.5 * fundo * (1 - chega) } });
      arvores.forEach((g, k) => { g.rotation.z = Math.sin(t * 0.9 + k) * 0.025; g.rotation.x = Math.sin(t * 0.7 + k * 1.7) * 0.015; });
      folhas.forEach((f, k) => { const u = (t * 0.25 + k * 0.137) % 1; f.position.set(-6 + (k * 1.9) % 12 + Math.sin(t + k) * 0.6, 6.5 - u * 6.5, -5 + (k * 2.3) % 6); f.rotation.set(t * 2 + k, t * 1.5, 0); f.visible = true; });
      return { miguel: { visivel: false } };
    }
    // final: Elam e Lily ajoelhados atrás da pedra; Jesus chega por trás e põe as mãos nos ombros de fora
    const tC = M.chega ?? C0.inicio + 0.5, k = sm(tC - 0.4, tC + 1.2, t);
    // os dois AJOELHADOS atrás da pedra, mãos sobre ela (a mesma pose de Jesus), olhos fechados; sorriem quando Ele toca
    const sorri = sm(C0.inicio + 6.3, C0.inicio + 7.1, t);
    pedraG[0].scale.set(1.75, 0.72, 1); pedraG[0].position.y = 0.45;
    const ajoelha = { lx: -1.0, lz: 0.1, le: 0.35, rx: -1.0, rz: -0.1, re: 0.35 };
    lily.root.visible = true;
    lily.root.position.set(1.2, -0.2, -0.95); lily.root.rotation.set(0, 0, 0); lily.root.scale.setScalar(1);
    lily.pose(t, { lean: 0.08, bracos: ajoelha, cabeca: { pitch: -0.05 + Math.sin(t * 0.7) * 0.02, yaw: 0 }, expr: { fechados: 1, smile: 0.05 + 0.6 * sorri } });
    // Jesus: primeiro uma LUZ desce do céu, Ele aparece brilhando, solta partículas brancas, depois ANDA e põe as mãos nos ombros
    const t0 = C0.inicio, tLuz = t0 + 0.3, tAparece = t0 + 1.1, tAnda = t0 + 2.6, tChega = t0 + 6.3;   // (23/dez) chega mais tarde
    const luzK = sm(tLuz, tLuz + 0.7, t) * (1 - sm(tAparece + 0.8, tAnda + 0.9, t)); // a luz do céu some junto com o brilho
    const apar = sm(tAparece, tAparece + 0.5, t), brilhoJ = apar * (1 - sm(tAparece + 0.8, tAnda + 0.9, t)); // brilha só no momento de aparecer e volta devagar às cores normais
    const andaK = sm(tAnda, tChega - 0.5, t), maos = sm(tChega - 0.6, tChega + 0.2, t);
    feixeF.visible = t > tLuz - 0.1; feixeF.material.opacity = 0.16 * luzK; feixeF.position.set(0, 7, -4.35 + 2.15 * andaK);
    luzCeu.intensity = 6 * luzK; luzCeu.position.set(0, 6.5, -3.80 + 2.15 * andaK);
    partF.atualizar(t, apar * (1 - 0.8 * sm(tAparece + 0.9, tAparece + 2.4, t))); // a explosão de partículas mágicas quando Ele aparece
    partF.mover && partF.mover(0, 2.6, -4.20 + 2.15 * andaK);
    jesus.root.scale.setScalar(1.4); if (jesus.cabeca) jesus.cabeca.visible = true;
    jesus.root.visible = t > tAparece - 0.05;
    jesus.root.position.set(0, -0.35, -4.35 + 2.15 * andaK); jesus.root.rotation.set(0, 0, 0);
    jesus.root.traverse((o) => { if (o.isMesh && o.material && o.material.emissive) { if (o.userData.e0 === undefined) { o.userData.e0 = o.material.emissive.getHex(); o.userData.ei0 = o.material.emissiveIntensity || 0; } o.material.emissive.setHex(brilhoJ > 0.02 ? 0xfff4dc : o.userData.e0); o.material.emissiveIntensity = o.userData.ei0 + 0.8 * brilhoJ; } });
    jesus.pose(t, { andar: andaK > 0.02 && andaK < 0.98 ? 1 : 0, fase: (t - tAnda) * 2, lean: 0.06 * maos, bracos: { lx: -0.15 - 0.45 * maos, lz: 0.12 + 0.78 * maos, le: 0.35 * maos, rx: -0.15 - 0.45 * maos, rz: -0.12 - 0.78 * maos, re: 0.35 * maos }, cabeca: { pitch: 0.3 + 0.1 * maos, yaw: -0.35 * sm(t0 + 7.3, t0 + 7.9, t) * (1 - sm(t0 + 9.0, t0 + 9.6, t)) + 0.35 * sm(t0 + 9.0, t0 + 9.6, t) * (1 - sm(t0 + 10.8, t0 + 11.4, t)) }, expr: { smile: 0.55 + 0.2 * maos } });
    return { miguel: { visivel: true, pos: v3(-1.2, -0.1, -0.95), rot: [0, 0, 0], pose: { sentado: false, andar: 0, bracos: ajoelha, lean: 0.08, cabeca: { pitch: -0.05, yaw: 0 }, expr: { fechados: 1, smile: 0.05 + 0.6 * sorri } }, olhar: { yaw: 0, pitch: -0.05 } } };
  }
  function planos(marcos, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(marcos || {}) };
    const D = fim - inicio;
    if (modo === "final") { const a = inicio + 2.4; return [
      { inicio, fim: a, fn: (tt, u) => ({ pos: v3(0.05, 3.0, 13.0 - 0.8 * u), alvo: v3(0, 3.6 + 0.4 * u, -1.8), fov: 44 }) },   // a luz descendo do céu atrás dos dois
      { inicio: a, fim: inicio + 7.8, fn: (tt, u) => ({ pos: v3(0.05, 3.3, 10.6 - 0.9 * u), alvo: v3(0, 2.75, -1.2), fov: 40 }) },   // Jesus andando até eles e tocando
      { inicio: inicio + 7.8, fim, fn: (tt, u) => { const e = u * u * (3 - 2 * u); return { pos: v3(0.05, 3.0 + 3.0 * e, 9.6 + 5.0 * e), alvo: v3(0, 2.8 + 1.6 * e, -1.2), fov: 40 }; } },   // a câmera se afasta e sobe devagar: os três sob o céu
    ]; }
    const tAnjo = [M.anjo].find(dentro), tDorm = [M.dormem].find(dentro);
    if (tAnjo != null) return [
      { inicio, fim: tAnjo + 0.6, fn: (tt, u) => ({ pos: v3(-6.5 + 0.6 * u, 3.2, 7.5 - 0.6 * u), alvo: v3(0.2, 1.6, -1), fov: 42 }) },          // o jardim, Jesus sozinho na pedra
      { inicio: tAnjo + 0.6, fim, fn: (tt, u) => ({ pos: v3(5.0 - 0.3 * u, 3.4, 8.0 - 0.5 * u), alvo: v3(0.7, 2.4, -1.1), fov: 44 }) },          // o anjo chegando e ficando com Ele
    ].filter((p) => p.fim > p.inicio + 0.2);
    const fimJ = tDorm ? tDorm - 0.1 : fim, cs = (a, b) => [inicio + a, Math.min(fimJ, inicio + b)];
    const [a1, b1] = cs(0, 3.0), [a2, b2] = cs(3.0, 7.4), [a3, b3] = cs(7.4, 10.5), [a4, b4] = cs(10.5, 99);
    const L = [
      { inicio: a1, fim: b1, fn: (tt, u) => ({ pos: v3(-7.5 + 1.2 * u, 5.2 - 1.0 * u, 10.5 - 1.4 * u), alvo: v3(0, 1.8, -1.5), fov: 44 }) },   // o jardim à noite: a câmera desce até Jesus na pedra
      { inicio: a2, fim: b2, fn: (tt, u) => ({ pos: v3(2.4 - 0.4 * u, 3.1, 10.4 - 1.0 * u), alvo: v3(0, 2.5, -1.0), fov: 40 }) },               // de frente: a mão no peito, "my soul is exceeding sorrowful"
      { inicio: a3, fim: b3, fn: (tt, u) => ({ pos: v3(5.6 - 0.4 * u, 4.4, 6.4 - 0.4 * u), alvo: v3(-2.2, 1.6, -2.4), fov: 46 }) },            // por trás dEle, olhando os três discípulos
      { inicio: a4, fim: fimJ, fn: (tt, u) => ({ pos: v3(-9.4 + 0.7 * u, 3.3, 3.6 - 0.5 * u), alvo: v3(0, 2.6, -1.0), fov: 40 }) },             // de perfil: o rosto erguido ao céu, depois curvado
    ].filter((p) => p.fim > p.inicio + 0.2);
    if (tDorm) {
      L.push({ inicio: tDorm - 0.1, fim: Math.min(fim, tDorm + D * 0.32), fn: (tt, u) => ({ pos: v3(-0.6 - 0.4 * u, 3.0, 4.6 - 0.4 * u), alvo: v3(-3.2, 1.3, -3.5), fov: 46 }) }); // os três dormindo
      L.push({ inicio: Math.min(fim, tDorm + D * 0.32), fim, fn: (tt, u) => ({ pos: v3(-3.0 + 0.3 * u, 3.2, 7.4 - 0.4 * u), alvo: v3(-0.8, 1.9, -1.6), fov: 44 }) });             // Jesus triste com os três dormindo ao fundo
    }
    return L.filter((p) => p.fim > p.inicio + 0.2);
  }
  return { root, atualizar, planos, estilo: ESTILO_NOITE, nevoa: { cor: 0x24304e, densidade: 0.008 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}
