// ELAM 07 "A mão no escuro": Jesus e os discípulos no barco durante a tempestade (Marcos 4).
// Noite, lago com ondas grandes (água lisa, animada), chuva, relâmpagos, o barco de pesca balançando, três discípulos
// tirando água com baldes, Jesus DORMINDO numa almofada lá atrás. [acao: calma] (na palavra "spoke"): Jesus já está de pé,
// estende a mão pro vento -> a chuva para, as nuvens abrem, a lua aparece e o lago vira um ESPELHO com as estrelas.
import { criar, planosProporcionais, plano as plano0 } from "../engine/lib/cenario.js";
import { pecas } from "./_redondo.js";
import { ESTILO_NOITE } from "./_elam-mundos.js";

const K_CAM = 1.2;
const afasta = (p, a) => p.map((v, i) => a[i] + (v - a[i]) * K_CAM);
const plano = (T, p0, p1, a0, a1, fov) => plano0(T, afasta(p0, a0), afasta(p1, a1), a0, a1, fov);

export const perfil = { id: "elam-barco", nome: "Jesus no barco na tempestade", tipo: "acao", biblica: true };
export function sons(m, c) {
  const fim = m.calma ?? c.fim;
  const s = [];
  for (let t = c.inicio - 0.3; t < fim - 1; t += 11) s.push({ som: "tempestade", t, vol: 0.32 });
  if (m.calma) s.push({ som: "mar-calmo", t: m.calma + 0.4, vol: 0.4 });
  return s;
}
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const { rb, bola, cil, capsula, em } = pecas(THREE, kit);
  const root = new THREE.Group();
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const r = kit.rng(4242);

  // ---- céu: esfera com degradê (tempestade -> noite limpa) ----
  const ceuU = { calma: { value: 0 } };
  const ceu = new THREE.Mesh(new THREE.SphereGeometry(200, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: ceuU,
    vertexShader: `varying vec3 vD; void main(){ vD=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform float calma; varying vec3 vD;
      void main(){ float y=clamp(vD.y,-0.1,1.); float k=smoothstep(-0.02,0.7,y);
        vec3 tA=mix(vec3(0.16,0.18,0.24), vec3(0.05,0.07,0.13), k);   // tempestade: cinza-chumbo
        vec3 tB=mix(vec3(0.16,0.22,0.42), vec3(0.03,0.05,0.16), k);   // calma: azul-noite
        gl_FragColor=vec4(mix(tA,tB,calma),1.); }`,
  }));
  ceu.renderOrder = -10; root.add(ceu);
  // estrelas e lua (aparecem na calma)
  const estrelas = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(Array.from({ length: 900 * 3 }, (_, i) => { const a = r() * 6.28, b = 0.08 + r() * 1.3; return i % 3 === 0 ? Math.cos(a) * Math.cos(b) * 180 : i % 3 === 1 ? Math.sin(b) * 180 : Math.sin(a) * Math.cos(b) * 180; }), 3)),
    new THREE.PointsMaterial({ color: 0xffffff, size: 0.9, sizeAttenuation: true, transparent: true, opacity: 0, fog: false, depthWrite: false }));
  root.add(estrelas);
  const lua = em(bola(4, 4, 4, 0xf4f2e0, { emissive: 0xfff6d8, emissiveIntensity: 1.6, transparent: true, opacity: 0 }), -38, 34, -120); root.add(lua);
  // nuvens escuras baixas (abrem na calma)
  const nuvens = [];
  for (let i = 0; i < 16; i++) {
    const g = new THREE.Group();
    for (let k = 0; k < 4; k++) g.add(em(bola(6 + r() * 5, 2.5 + r() * 1.5, 4 + r() * 3, 0x2a2e3a, { transparent: true, opacity: 0.95 }), k * 7 - 10, r() * 1.5, r() * 3));
    g.position.set(-60 + r() * 120, 22 + r() * 10, -40 - r() * 70); root.add(g); nuvens.push(g);
  }

  // ---- lago: malha lisa com ondas na CPU ----
  const N = globalThis.BARCO_V2 ? 150 : 90, TAM = globalThis.BARCO_V2 ? 230 : 120;
  const geo = new THREE.PlaneGeometry(TAM, TAM, N, N); geo.rotateX(-Math.PI / 2);
  const agua = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x1e3a52, roughness: 0.25, metalness: 0.35, flatShading: false }));
  agua.position.z = -30; agua.receiveShadow = true; root.add(agua);
  const base = geo.attributes.position.array.slice();
  const onda = (x, z, t, a) => a * (Math.sin(x * 0.28 + t * 1.6) * 0.9 + Math.sin(z * 0.35 - t * 1.25) * 0.7 + Math.sin((x + z) * 0.6 + t * 2.3) * 0.35);
  // espuma (bolinhas brancas nas cristas)
  const espuma = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshStandardMaterial({ color: 0xe8f0f4, roughness: 0.8, transparent: true, opacity: 0.85 }), 70);
  const espS = Array.from({ length: 70 }, () => [-18 + r() * 36, -26 + r() * 34, r() * 6.28]); root.add(espuma);

  // ---- o barco ----
  const barco = new THREE.Group(); root.add(barco);
  const madeira = 0x7a4e2e, clara = 0x9a6a42;
  barco.add(em(rb(2.6, 0.9, 7.0, madeira, 0.4), 0, 0.0, 0));         // casco
  barco.add(em(rb(2.2, 0.2, 6.4, 0x5a3820, 0.2), 0, 0.42, 0));       // fundo interno (escuro)
  for (const s of [-1, 1]) barco.add(em(rb(0.16, 0.22, 7.0, clara, 0.06), s * 1.25, 0.5, 0)); // bordas
  barco.add(em(bola(1.3, 0.55, 1.2, madeira), 0, 0.1, 3.4));          // proa arredondada
  barco.add(em(bola(1.3, 0.55, 1.0, madeira), 0, 0.1, -3.4));         // popa
  for (const z of [-1.2, 1.0]) barco.add(em(rb(2.3, 0.12, 0.45, clara, 0.04), 0, 0.62, z)); // bancos
  barco.add(em(cil(0.08, 0.1, 5.2, 0x6a4428), 0, 2.9, 1.6));           // mastro
  // rede de pesca e remos
  barco.add(em(bola(0.6, 0.18, 0.5, 0x8a7a5a), 0.7, 0.62, 2.4));
  for (const s of [-1, 1]) barco.add(em(cil(0.05, 0.05, 3.2, clara), s * 1.5, 0.75, 0.2, 0, 0, s * 1.2));
  // água acumulada no fundo do barco
  const aguaDentro = em(rb(2.0, 0.08, 5.6, 0x3a6a8a, 0.04, { transparent: true, opacity: 0.75, roughness: 0.2 }), 0, 0.55, 0); barco.add(aguaDentro);
  // almofada de Jesus lá atrás
  barco.add(em(rb(0.9, 0.35, 0.6, 0xa84a3a, 0.16), 0, 0.85, -2.95, -0.5, 0, 0));
  // lamparina no mastro (balança)
  const lamp = em(bola(0.14, 0.18, 0.14, 0xffd27a, { emissive: 0xffb040, emissiveIntensity: 2.2 }), 0.18, 2.2, 1.6); barco.add(lamp);
  const luzLamp = new THREE.PointLight(0xffb868, 4, 7, 1.5); luzLamp.position.set(0.2, 2.3, 1.6); barco.add(luzLamp);

  // ---- personagens ----
  // (22/dez) barco maior quando pedido (elam-barco2): só o casco cresce, as pessoas ficam do mesmo tamanho
  const ESB = globalThis.BARCO_ESCALA || 1;
  // (23/dez, Elam 10 v3) BARCO_V2: diferente do Elam 07 — ondas grandes vistas de LONGE, o barco subindo e descendo nelas,
  // os discípulos SENTADOS agarrados nas bordas (sem ficar se abaixando), e a câmera vai no Jesus quando a fala fala dEle
  const V2 = !!globalThis.BARCO_V2;
  if (ESB !== 1) { const cg = new THREE.Group(); [...barco.children].forEach((c) => cg.add(c)); cg.scale.set(ESB, 1 + (ESB - 1) * 0.45, ESB); barco.add(cg); }
  if (V2) barco.add(em(cil(0.08, 0.1, 4.6, 0x6a4428), 0, 2.6, -0.4));  // 2º mastro (V2), para o outro discípulo se agarrar
  const jesus = criar(THREE, kit, "jesusElam"); barco.add(jesus.root);
  const disc = ["discipuloA", "discipuloB", "discipuloC"].map((n) => { const d = criar(THREE, kit, n); barco.add(d.root); return d; });
  const baldes = disc.map((d) => { const b = em(cil(0.2, 0.15, 0.32, 0x8a6a4a), 0, -0.05, 0.12); d.bracos.find((x) => x.lado === -1).segura.add(b); return b; });
  // borrifos de água jogados pra fora do barco
  const borrifo = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 6, 5), new THREE.MeshStandardMaterial({ color: 0xbfe0f0, transparent: true, opacity: 0.7, roughness: 0.3 }), 36);
  root.add(borrifo);

  // ---- chuva ----
  const NCH = 700;
  const chuva = new THREE.InstancedMesh(new THREE.BoxGeometry(0.02, 0.9, 0.02), new THREE.MeshBasicMaterial({ color: 0xaab8d0, transparent: true, opacity: 0.45 }), NCH);
  chuva.frustumCulled = false; root.add(chuva);
  const chS = Array.from({ length: NCH }, () => [-14 + r() * 28, r() * 16, -14 + r() * 26, 0.7 + r() * 0.6]);

  // ---- luzes ----
  const hemi = new THREE.HemisphereLight(0x8a9ac8, 0x2a3040, 1.1); root.add(hemi);
  const chave = new THREE.DirectionalLight(0xa8b8e0, 1.1); chave.position.set(-6, 10, 9); chave.castShadow = true; chave.shadow.mapSize.set(2048, 2048);
  Object.assign(chave.shadow.camera, { left: -8, right: 8, top: 8, bottom: -6 }); root.add(chave);
  const relampago = new THREE.DirectionalLight(0xe0e8ff, 0); relampago.position.set(10, 20, -10); root.add(relampago);
  const luar = new THREE.DirectionalLight(0x9ab4ff, 0); luar.position.set(-10, 12, -8); root.add(luar);
  const frente = new THREE.PointLight(0xffd8b0, 7, 18, 1.4); frente.position.set(3, 6.5, 6);
  const lado = new THREE.PointLight(0xffe0c0, 5, 14, 1.4); lado.position.set(6, 5, -2); root.add(lado); root.add(frente);

  let C = { inicio: 0, fim: 30 }, tCalma = null;
  const M4 = new THREE.Matrix4(), P = new THREE.Vector3(), Q = new THREE.Quaternion(), S3 = new THREE.Vector3(), E = new THREE.Euler();

  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    if (marcos && marcos.calma != null) tCalma = marcos.calma;
    const tc = tCalma ?? (V2 ? 1e9 : C.inicio + (C.fim - C.inicio) * 0.8);
    const calma = smooth(tc - 0.2, tc + 2.2, t);         // 0 = tempestade, 1 = espelho
    const acorda = smooth(tc - 2.6, tc - 1.4, t);          // Jesus acorda e levanta um pouco antes de "spoke"
    const forca = 1 - calma;
    ceuU.calma.value = calma;
    estrelas.material.opacity = calma * 0.9; lua.material.opacity = calma;
    nuvens.forEach((g, i) => { g.position.x += 0; g.children.forEach((b) => (b.material.opacity = 0.95 * (1 - calma))); g.position.y = 22 + (i % 5) + calma * 18; });

    // ondas
    const a = (V2 ? 1.5 : 0.85) * forca + 0.02;
    const p = geo.attributes.position.array;
    for (let i = 0; i < p.length; i += 3) p[i + 1] = onda(base[i], base[i + 2] - 30, t, a);
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals();
    agua.material.color.setRGB(0.12 + 0.02 * calma, 0.22 + 0.06 * calma, 0.32 + 0.16 * calma);
    agua.material.roughness = 0.25 - 0.2 * calma; agua.material.metalness = 0.35 + 0.45 * calma;
    espS.forEach(([x, z, f], i) => { const h = onda(x, z, t, a); const vis = forca * Math.max(0, Math.sin(t * 1.4 + f)); P.set(x, h + 0.1, z); M4.compose(P, Q, S3.setScalar(0.25 * vis + 0.0001)); espuma.setMatrixAt(i, M4); });
    espuma.instanceMatrix.needsUpdate = true;

    // barco balançando
    const yB = onda(0, 0, t, a) * 0.8 + 0.25;
    barco.position.set(0, yB, 0);
    barco.rotation.set(Math.sin(t * 1.25) * 0.16 * forca + 0.01 * Math.sin(t), 0.25, Math.sin(t * 1.6 + 1) * 0.12 * forca);
    if (V2) {
      // sobe e desce na onda e inclina seguindo a encosta da onda (proa sobe, popa desce)
      const dz = (onda(0, 3, t, a) - onda(0, -3, t, a)) / 6, dx = (onda(1.5, 0, t, a) - onda(-1.5, 0, t, a)) / 3;
      barco.position.y = onda(0, 0, t, a) * 0.95 + 0.3;
      barco.rotation.set(-Math.atan(dz) * 0.9, 0.25, Math.atan(dx) * 0.8);
    }
    aguaDentro.position.y = 0.5 + 0.08 * forca; aguaDentro.material.opacity = 0.75 * (0.3 + 0.7 * forca);
    lamp.position.x = 0.18 + Math.sin(t * 2.4) * 0.12 * (0.2 + forca); luzLamp.intensity = 4 + Math.sin(t * 9) * 0.4;

    // discípulos tirando água (agachados, baldes subindo e descendo) -> na calma ficam parados olhando Jesus, de boca aberta
    const posD = [[-0.75, 0.55, 2.5, -1.2], [0.75, 0.55, 1.5, 1.3], [-0.7, 0.55, 0.5, -1.4]];
    disc.forEach((d, i) => {
      const [x, y, z, ry] = posD[i];
      d.root.position.set(x, y, z);
      const ciclo = Math.sin(t * 3.4 + i * 1.9);
      const olhaJesus = calma;
      d.root.rotation.y = ry * (1 - olhaJesus) + Math.atan2(0 - x, -2.6 - z) * olhaJesus;
      if (V2) {
        // (23/dez) DESESPERADOS tentando se equilibrar: dois agarrados nos MASTROS (braços pra cima segurando), um com as
        // MÃOS NA CABEÇA no meio do barco; todos de pé, o corpo inclinando contra o balanço e os pés trocando de apoio
        const P2 = [[-0.62, 0.62, 2.24, Math.PI / 2], [0.62, 0.62, -0.4, -Math.PI / 2], [-0.1, 0.62, 0.95, 0.5]][i];
        d.root.position.set(P2[0] + Math.sin(t * 2.1 + i) * 0.06 * forca, P2[1], P2[2]);
        const contra = -barco.rotation.z * 0.9 + Math.sin(t * 2.7 + i * 2) * 0.07 * forca;
        d.root.rotation.set(0, P2[3] * (1 - olhaJesus) + Math.atan2(0 - P2[0], -2.6 - P2[2]) * olhaJesus, contra * (1 - olhaJesus));
        const treme = Math.sin(t * 7 + i * 3) * 0.06 * forca;
        const br = forca < 0.05 ? { lx: 0.1, lz: 0.12, le: 0, rx: 0.1, rz: -0.12, re: 0 }
          : i < 2 ? { lx: -1.75 + treme, lz: 0.32, le: 0.55, rx: -2.15 - treme, rz: -0.32, re: 0.45 }     // agarrado no mastro
          : { lx: -2.55 + treme, lz: 0.55, le: 1.9, rx: -2.55 - treme, rz: -0.55, re: 1.9 };               // mãos na cabeça
        d.pose(t + i, { andar: 0.35 * forca, fase: t * 1.4 + i * 0.4, lean: (i < 2 ? 0.18 : -0.06) * forca + Math.sin(t * 1.9 + i) * 0.05 * forca, bracos: br,
          cabeca: { pitch: (i === 2 ? -0.25 : 0.05) * forca - 0.12 * olhaJesus, yaw: Math.sin(t * 1.1 + i * 2) * 0.45 * forca }, expr: { smile: 0, triste: 0.5 * forca, susto: 0.95 * forca + 0.6 * calma, aberta: 0.6 * forca + 0.5 * calma } });
        baldes[i].visible = false;
        for (let k = 0; k < 12; k++) { M4.compose(P.set(0, -50, 0), Q, S3.setScalar(0.0001)); borrifo.setMatrixAt(i * 12 + k, M4); }
        return;
      }
      d.pose(t + i, { lean: (0.45 + 0.25 * ciclo) * forca + 0.05,
        bracos: forca > 0.05 ? { lx: -1.2 - 0.6 * ciclo, lz: 0.2, le: 0.4, rx: -1.0 - 0.9 * ciclo, rz: -0.2, re: 0.5 } : { lx: 0.1, lz: 0.12, le: 0, rx: 0.1, rz: -0.12, re: 0 },
        cabeca: { pitch: 0.2 * forca - 0.12 * olhaJesus, yaw: 0 }, expr: { smile: 0, triste: 0.5 * forca, susto: 0.7 * forca + 0.6 * calma, aberta: 0.5 * calma } });
      baldes[i].visible = forca > 0.3;
      // borrifo saindo do balde no alto do ciclo
      for (let k = 0; k < 12; k++) {
        const fase = ((t * 1.1 + i * 0.37 + k * 0.083) % 1);
        const vis = forca * (ciclo > 0.3 ? 1 : 0);
        P.set(x + (x > 0 ? 1 : -1) * (0.6 + fase * 2.2), yB + 2.0 + fase * 1.2 - fase * fase * 3.2, z + Math.sin(k) * 0.3);
        M4.compose(P, Q, S3.setScalar(0.06 * vis * (1 - fase) + 0.0001)); borrifo.setMatrixAt(i * 12 + k, M4);
      }
    });
    borrifo.instanceMatrix.needsUpdate = true;

    // Jesus: dormindo encostado na almofada -> acorda, levanta e estende a mão pro vento
    if (acorda < 0.5) {
      jesus.root.position.set(0, 0.62, -2.6); jesus.root.rotation.y = 0;
      jesus.pose(t, { sentado: true, lean: -0.55, bracos: { lx: -0.2, lz: 0.35, le: 0.3, rx: -0.2, rz: -0.35, re: 0.3 }, cabeca: { pitch: -0.05 + Math.sin(t * 0.9) * 0.03, yaw: 0.35 }, expr: { smile: 0.35, fechados: 1 } });
    } else {
      jesus.root.position.set(0, 0.48, -2.3); jesus.root.rotation.y = 0.9;
      const mao = smooth(tc - 0.6, tc + 0.4, t);
      jesus.pose(t, { lean: 0.02, bracos: { lx: 0.05, lz: 0.12, le: 0, rx: -1.6 * mao - 0.1, rz: -0.25 * mao - 0.1, re: 0 }, cabeca: { pitch: -0.15 * mao, yaw: -0.1 }, expr: { smile: 0.4 + 0.3 * calma, fechados: 0 } });
    }

    // chuva
    chS.forEach(([x, y0, z, v], i) => {
      const y = 16 - ((y0 + t * 18 * v) % 16);
      P.set(x + y * 0.12, y, z); E.set(0, 0, 0.12); Q.setFromEuler(E);
      M4.compose(P, Q, S3.set(1, forca > 0.02 ? 1 : 0.0001, 1)); chuva.setMatrixAt(i, M4);
    });
    chuva.instanceMatrix.needsUpdate = true; chuva.material.opacity = 0.45 * forca;
    Q.identity();

    // relâmpagos (só na tempestade)
    const ciclo = (t * 0.23) % 1;
    const flash = forca * (ciclo < 0.03 ? 1 : ciclo > 0.05 && ciclo < 0.07 ? 0.6 : 0);
    relampago.intensity = flash * 2.2; hemi.intensity = 1.1 + flash * 0.5 + calma * 0.15;
    chave.intensity = 1.1 * (1 - calma * 0.4); luar.intensity = calma * 1.4;
    return { miguel: { visivel: false } };
  }

  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; tCalma = marcos?.calma ?? null;
    const D = Math.max(0.5, fim - inicio);
    const fc = tCalma != null ? clamp01((tCalma - inicio) / D) : 0.8;
    const s = (f) => f * fc; // frações da parte da tempestade
    // coordenadas do barco (local) -> mundo (o barco gira 0.25 em y)
    const W = ([x, y, z]) => [x * Math.cos(0.25) + z * Math.sin(0.25), y, -x * Math.sin(0.25) + z * Math.cos(0.25)];
    const pl = (p0, p1, a0, a1, fov) => plano(THREE, W(p0), W(p1), W(a0), W(a1), fov);
    if (V2) {
      // segue a ALTURA do barco (sem girar junto, pra não enjoar)
      const pb = (p0, p1, a0, a1, fov) => (tt, u) => { atualizar(tt); const dy = barco.position.y; const f = plano(THREE, W(p0), W(p1), W(a0), W(a1), fov)(tt, u); f.pos.y += dy * 0.7; f.alvo.y += dy; return f; };
      const fr = (t) => clamp01((t - inicio) / D);
      // os marcos são globais: usa o "jesus"/"jesus2" que cai DENTRO deste trecho, e a calma só se for neste trecho
      const dentro = (x) => x != null && x > inicio && x < fim;
      const mj = [marcos?.jesus, marcos?.jesus2].find(dentro);
      const tJ = mj != null ? fr(mj - 0.15) : null;
      const temCalma = dentro(tCalma);
      const L = [
        { de: 0, fn: temCalma ? pl([-30, 6, 18], [-24, 5, 14], [0, 2.5, -4], [0, 2.2, -2], 40) : pl([34, 13, 40], [27, 10.5, 32], [0, 1.5, 0], [0, 1.8, 0], 42) },                        // de LONGE: o barco nas ondas grandes
      ];
      if (tJ != null && tJ < 0.9) L.push({ de: tJ, fn: pb([7.4, 6.2, 2.0], [6.6, 5.8, 1.4], [0, 1.5, -2.6], [0, 1.5, -2.6], 40) }); // Jesus no barco (dormindo na almofada)
      if (temCalma) {
        L.push({ de: Math.max((tJ ?? 0) + 0.12, fc - 0.1), fn: pb([9.0, 6.6, 5.6], [8.0, 6.2, 4.8], [0, 2.4, -1.6], [0, 2.5, -1.6], 42) }); // Jesus levanta e acalma o vento
        L.push({ de: fc + 0.14, fn: pl([-24, 9, 30], [-30, 12, 38], [0, 2, -2], [0, 3, -8], 44) });                           // o lago vira espelho, de longe
      }
      return planosProporcionais(L.filter((p, i, A) => i === 0 || p.de > A[i - 1].de + 0.04), inicio, fim);
    }
    return planosProporcionais([
      { de: 0, fn: pl([10, 6.5, 16], [8.5, 6, 13.5], [0, 2.0, 0], [0, 2.2, 0], 46) },                          // o barco na tempestade
      { de: s(0.3), fn: pl([-7, 4.8, 7.5], [-6, 4.4, 6.5], [-0.3, 2.5, 1.5], [-0.3, 2.5, 1.4], 44) },            // discípulos tirando água
      { de: s(0.58), fn: pl([7.2, 4.6, -0.6], [6.4, 4.3, -1.0], [0, 2.4, -2.9], [0, 2.4, -2.9], 40) },            // Jesus dormindo na almofada (de lado)
      { de: s(0.74), fn: pl([7.5, 6, 6.5], [6.5, 5.5, 5.5], [0, 2.4, -0.4], [0, 2.4, -0.6], 44) },               // discípulos + Jesus
      { de: Math.max(s(0.9), fc - 0.12), fn: pl([6.2, 4.2, -0.4], [5.4, 4.0, -0.9], [0, 3.1, -2.3], [0, 3.2, -2.3], 42) }, // Jesus levanta e fala com o vento
      { de: fc + 0.12, fn: pl([-10, 5, 16], [-13, 7, 20], [0, 2, -2], [0, 3, -8], 46) },                       // o lago vira espelho, lua e estrelas
    ], inicio, fim);
  }

  return { root, atualizar, planos, estilo: ESTILO_NOITE, nevoa: { cor: 0x1a2030, densidade: 0.012 }, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.05 };
}
