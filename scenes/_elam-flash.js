// ELAM 08 "O farol": imagens rápidas que mostram o que Deus diz.
//   "cruz"  : "on the cross, two thousand years before you were born" — um monte ao pôr do sol com uma cruz de madeira vazia,
//             raios de luz atrás e pássaros passando (sem nenhuma imagem forte)
//   "cosmos": "before the world existed" — o espaço escuro; estrelas acendendo uma a uma, nebulosas, e um planeta azul
//             se formando de uma nuvem de luz
//   "onibus": "the seat next to you already has a name" — o ônibus escolar amanhã de manhã; dois lugares com plaquinhas
//             "ELAM" e "KAI"
import { pecas } from "./_redondo.js";
import { matTex, ESTILO_DIA, ESTILO_NOITE, passaros } from "./_elam-mundos.js";
import { textoGlow } from "./_luz.js";

function placa(THREE, texto, cor = "#2a3a6a") {
  const c = document.createElement("canvas"); c.width = 256; c.height = 128; const g = c.getContext("2d");
  g.fillStyle = "#fffaf0"; g.fillRect(0, 0, 256, 128); g.strokeStyle = "#e8c84a"; g.lineWidth = 10; g.strokeRect(5, 5, 246, 118);
  g.fillStyle = cor; g.font = "bold 72px 'Comic Sans MS', 'Chalkboard SE', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(texto, 128, 68);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.5), new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }));
}

export function flash(THREE, kit, modo) {
  const { rb, bola, cil, em } = pecas(THREE, kit);
  const root = new THREE.Group();
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const r = kit.rng(modo.length * 97);
  let upd = () => {}, planosFn = null, estilo = ESTILO_DIA, nevoa = { cor: 0xffd8a8, densidade: 0.006 };

  if (modo === "cruz") {
    const U = { a: { value: new THREE.Color(0xffc878) }, b: { value: new THREE.Color(0x6a5aa8) } };
    const ceu = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: U,
      vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
      fragmentShader: "uniform vec3 a; uniform vec3 b; varying vec3 vP; void main(){ float k = clamp(vP.y*1.6+0.05,0.0,1.0); vec3 c = mix(a, b, k); float s = pow(max(0.0, dot(vP, normalize(vec3(0.0,0.08,-1.0)))), 40.0); gl_FragColor = vec4(c + vec3(1.0,0.85,0.55)*s*1.2, 1.0); }" }));
    ceu.renderOrder = -10; root.add(ceu);
    const sol = new THREE.Mesh(new THREE.SphereGeometry(14, 24, 16), new THREE.MeshBasicMaterial({ color: 0xfff0c0, fog: false })); sol.position.set(0, 16, -260); root.add(sol);
    const raios = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(255,230,170,1)", "rgba(255,190,110,0.35)"), transparent: true, depthWrite: false, fog: false })); raios.scale.setScalar(160); raios.position.set(0, 16, -250); root.add(raios);
    const grama = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshStandardMaterial({ color: 0x5a6a3a, roughness: 1 })); grama.rotation.x = -Math.PI / 2; root.add(grama);
    const morro = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.MeshStandardMaterial({ color: 0x4a5a32, roughness: 1 })); morro.scale.set(40, 12, 30); morro.position.set(0, -4, -20); root.add(morro);
    for (const [x, z, s] of [[-70, -80, 30], [80, -90, 36], [0, -130, 50]]) { const m = morro.clone(); m.material = new THREE.MeshStandardMaterial({ color: 0x6a6a7a, roughness: 1 }); m.scale.set(s, s * 0.35, s * 0.7); m.position.set(x, -3, z); root.add(m); }
    const madeira = 0x4a3220;
    const cruz = new THREE.Group(); cruz.add(em(rb(0.7, 11, 0.6, madeira, 0.06), 0, 5.5, 0)); cruz.add(em(rb(6.2, 0.65, 0.6, madeira, 0.06), 0, 8.2, 0)); cruz.position.set(0, 7.6, -20); root.add(cruz);
    root.add(new THREE.HemisphereLight(0xffd8a8, 0x4a3a2a, 0.9));
    const sun = new THREE.DirectionalLight(0xffc888, 2.0); sun.position.set(0, 20, -100); root.add(sun);
    const pas = passaros(THREE, kit, root, { n: 6, y: 24, z: -40, de: -40, ate: 40, dur: 9, cor: 0x2a2028 });
    upd = (t) => { pas.atualizar ? pas.atualizar(t) : null; raios.material.rotation = t * 0.03; };
    planosFn = (inicio, fim) => [{ inicio, fim, fn: (tt, u) => ({ pos: v3(6 - 4 * u, 6 + 1.5 * u, 30 - 8 * u), alvo: v3(0, 13, -20), fov: 42 }) }];
  }

  if (modo === "cosmos") {
    estilo = ESTILO_NOITE; nevoa = { cor: 0x05040c, densidade: 0.0005 };
    const ceu = new THREE.Mesh(new THREE.SphereGeometry(500, 24, 12), new THREE.MeshBasicMaterial({ color: 0x04030a, side: THREE.BackSide, fog: false })); root.add(ceu);
    // nebulosas (sprites coloridos)
    for (const [x, y, z, s, c0, c1] of [[-70, 40, -260, 150, "rgba(150,90,255,0.55)", "rgba(80,40,160,0.0)"], [90, -50, -300, 170, "rgba(60,140,255,0.5)", "rgba(20,60,140,0.0)"], [10, 90, -320, 140, "rgba(255,120,200,0.35)", "rgba(120,40,120,0.0)"]]) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, c0, c1), transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })); sp.scale.setScalar(s); sp.position.set(x, y, z); root.add(sp);
    }
    // estrelas que acendem uma a uma
    const n = 1800, pos = new Float32Array(n * 3), ord = new Float32Array(n);
    for (let i = 0; i < n; i++) { const th = r() * Math.PI * 2, ph = Math.acos(2 * r() - 1), d = 150 + r() * 250; pos.set([Math.sin(ph) * Math.cos(th) * d, Math.cos(ph) * d, Math.sin(ph) * Math.sin(th) * d - 60], i * 3); ord[i] = r(); }
    const eg = new THREE.BufferGeometry(); eg.setAttribute("position", new THREE.BufferAttribute(pos, 3)); eg.setAttribute("ord", new THREE.BufferAttribute(ord, 1));
    const UE = { k: { value: 0 } };
    const estrelas = new THREE.Points(eg, new THREE.ShaderMaterial({ uniforms: UE, transparent: true, depthWrite: false,
      vertexShader: "attribute float ord; uniform float k; varying float vA; void main(){ vA = smoothstep(ord, ord+0.08, k); gl_PointSize = 2.6*vA+0.0; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
      fragmentShader: "varying float vA; void main(){ vec2 c = gl_PointCoord-0.5; float d = length(c); gl_FragColor = vec4(vec3(1.0,0.97,0.9), vA*smoothstep(0.5,0.0,d)); }" }));
    root.add(estrelas);
    // nuvem de luz que vira um planeta azul
    const nuvem = []; const nMat = new THREE.MeshBasicMaterial({ color: 0xbfe0ff, transparent: true, opacity: 0.8, fog: false, blending: THREE.AdditiveBlending, depthWrite: false });
    for (let i = 0; i < 160; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 4), nMat); m.userData = { a: r() * Math.PI * 2, rr: 4 + r() * 10, h: (r() - 0.5) * 3, v: 0.5 + r() }; root.add(m); nuvem.push(m); }
    // (v2) a TERRA de verdade: oceano azul com CONTINENTES verdes (alguns desertos), calotas polares e nuvens
    const ct = document.createElement("canvas"); ct.width = 1024; ct.height = 512; const gx = ct.getContext("2d");
    const oc = gx.createLinearGradient(0, 0, 0, 512); oc.addColorStop(0, "#2a5fb8"); oc.addColorStop(0.5, "#2f78d8"); oc.addColorStop(1, "#2a5fb8");
    gx.fillStyle = oc; gx.fillRect(0, 0, 1024, 512);
    const blob = (cx, cy, raio, n, cor) => { gx.fillStyle = cor; for (let i = 0; i < n; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * raio; for (const dx of [0, -1024, 1024]) { gx.beginPath(); gx.arc(cx + Math.cos(a) * d * 1.3 + dx, cy + Math.sin(a) * d * 0.8, raio * (0.25 + r() * 0.35), 0, 6.283); gx.fill(); } } };
    for (const [cx, cy, rr] of [[180, 170, 70], [250, 330, 55], [520, 160, 60], [560, 300, 75], [760, 180, 95], [860, 360, 45], [430, 120, 30]]) { blob(cx, cy, rr, 38, "#3f9a48"); blob(cx + 8, cy - 6, rr * 0.55, 18, "#5ab85a"); }
    blob(560, 260, 30, 14, "#c8b070"); blob(760, 220, 28, 12, "#c8b070");
    gx.fillStyle = "#f4f8ff"; gx.fillRect(0, 0, 1024, 22); gx.fillRect(0, 490, 1024, 22);
    gx.globalAlpha = 0.5; gx.strokeStyle = "#ffffff"; gx.lineCap = "round";
    for (let i = 0; i < 26; i++) { gx.lineWidth = 6 + r() * 10; const x = r() * 1024, y = 60 + r() * 390; gx.beginPath(); gx.moveTo(x, y); gx.bezierCurveTo(x + 40, y - 12, x + 90, y + 14, x + 140 + r() * 60, y); gx.stroke(); }
    gx.globalAlpha = 1;
    const terraTex = new THREE.CanvasTexture(ct); terraTex.colorSpace = THREE.SRGBColorSpace; terraTex.anisotropy = 8;
    const planeta = new THREE.Mesh(new THREE.SphereGeometry(3, 64, 40), new THREE.MeshStandardMaterial({ map: terraTex, emissive: 0x0a1a3a, emissiveIntensity: 0.35, roughness: 0.65 })); root.add(planeta);
    const cont = { material: {} }; // (antigo: casca verde transparente)
    const luz = new THREE.DirectionalLight(0xfff2d8, 2.6); luz.position.set(-14, 8, 10); root.add(luz);
    const brilho = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE), transparent: true, depthWrite: false, fog: false })); brilho.scale.setScalar(18); root.add(brilho);
    root.add(new THREE.AmbientLight(0x404060, 0.6));
    let ini = 0, dur = 3;
    upd = (t) => {
      const u = kit.clamp01((t - ini) / dur);
      UE.k.value = 0.05 + u * 1.0;
      nuvem.forEach((m) => { const d = m.userData; const rr = d.rr * (1 - 0.75 * u); m.position.set(Math.cos(d.a + t * d.v) * rr, d.h * (1 - u), Math.sin(d.a + t * d.v) * rr); m.material.opacity = 0.8 * (1 - u * 0.7); });
      const pk = kit.smooth(0.35, 0.9, u); planeta.scale.setScalar(0.05 + pk); planeta.rotation.y = t * 0.3; cont.material.opacity = 0.8 * pk;
      brilho.material.opacity = 0.55 * (1 - pk); brilho.scale.setScalar(10 - 6 * pk);
    };
    planosFn = (inicio, fim) => { ini = inicio; dur = Math.max(1, fim - inicio); return [{ inicio, fim, fn: (tt, u) => ({ pos: v3(4 - 3 * u, 2 + u, 26 - 9 * u), alvo: v3(0, 0, 0), fov: 44 }) }]; };
  }

  if (modo === "onibus") {
    nevoa = { cor: 0xf8f0d8, densidade: 0.004 };
    const sky = new THREE.Mesh(new THREE.SphereGeometry(200, 24, 12), new THREE.MeshBasicMaterial({ color: 0xbfe0ff, side: THREE.BackSide, fog: false })); root.add(sky);
    const piso = new THREE.Mesh(new THREE.PlaneGeometry(8, 30), new THREE.MeshStandardMaterial({ color: 0x3a3a42, roughness: 0.9 })); piso.rotation.x = -Math.PI / 2; root.add(piso);
    const amarelo = 0xf2b82a;
    root.add(em(rb(0.3, 4, 30, amarelo, 0.05), -4, 2, 0)); root.add(em(rb(0.3, 4, 30, amarelo, 0.05), 4, 2, 0));
    root.add(em(rb(8.3, 0.3, 30, 0xf4f0e6, 0.1), 0, 4.6, 0));
    for (let z = -12; z <= 12; z += 3.2) for (const s of [-1, 1]) {
      const g = new THREE.Group();
      g.add(em(rb(2.8, 0.5, 1.3, 0x2f6a4a, 0.2), 0, 1.0, 0)); g.add(em(rb(2.8, 1.9, 0.35, 0x2f6a4a, 0.2), 0, 1.9, -0.65));
      g.position.set(s * 2.0, 0, z); root.add(g);
      // janelas de luz do sol
      const jan = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.4), new THREE.MeshBasicMaterial({ color: 0xfff6d8, fog: false })); jan.position.set(s * 3.84, 3.0, z); jan.rotation.y = -s * Math.PI / 2; root.add(jan);
    }
    // os dois lugares: plaquinhas "ELAM" e "KAI" coladas no encosto (fila do meio, lado direito)
    const pE = placa(THREE, "ELAM", "#5a3aa8"); pE.position.set(2.0 - 0.7, 2.25, 0.6 - 0.47); root.add(pE);
    const pK = placa(THREE, "KAI", "#1a7a5a"); pK.position.set(2.0 + 0.7, 2.25, 0.6 - 0.47); root.add(pK);
    // ...ajuste: as plaquinhas ficam no encosto do banco da fila z = 0.6? usamos a fila mais próxima de z = 0
    pE.position.set(1.3, 2.35, 0.35); pK.position.set(2.7, 2.35, 0.35); // na frente do encosto da fila z = 0.8
    root.add(new THREE.HemisphereLight(0xfff6e0, 0x8a7a6a, 1.3));
    const sun = new THREE.DirectionalLight(0xfff0d0, 2.4); sun.position.set(20, 15, 8); root.add(sun);
    const brilho = new THREE.PointLight(0xffe2a8, 0, 5, 1.5); brilho.position.set(2.7, 3, 1.2); root.add(brilho);
    upd = (t) => { brilho.intensity = 2 + Math.sin(t * 3) * 0.5; };
    planosFn = (inicio, fim) => [{ inicio, fim, fn: (tt, u) => ({ pos: v3(-0.3 + 0.3 * u, 3.9 - 0.2 * u, 4.6 - 1.2 * u), alvo: v3(1.95, 2.3, 0.35), fov: 46 }) }];
  }

  function atualizar(t) { upd(t); return { miguel: { visivel: false } }; }
  function planos(marcos, fim, inicio) { return planosFn(inicio, fim); }
  return { root, atualizar, planos, estilo, nevoa, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}
