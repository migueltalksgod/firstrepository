// Boneco voxel genérico (em pé), no mesmo estilo "massinha" do Miguel.
// Usado pelas cenas de ação para Jesus, Lázaro, Elias, crianças da escola,
// médicos, figurantes… Tudo é configurável por um objeto simples (ver FIGURINOS
// em engine/lib/elenco.js).
//
//   const b = boneco(THREE, kit, cfg);   // b.root: origem nos pés, olhando para +z
//   b.pose(t, { andar, bracos, cabeca, expr, pulo })   // a cada quadro
//
// Braços seguem a regra do canal: RETOS por padrão (cotovelo esticado); só
// dobram quando a cena pede (ex.: segurar algo).

const PELE = { clara: 0xf2b88c, media: 0xd99a6c, morena: 0xb97a4e, escura: 0x8a5634 };

export function boneco(THREE, kit, cfg = {}) {
  const { Batch, rng, jitter } = kit;
  // (19/dez) universo do ELAM: personagens mais ARREDONDADOS (cfg.arred multiplica o raio dos cantos, como o Elam)
  const box = cfg.arred ? (sx, sy, sz, c, o = {}) => kit.box(sx, sy, sz, c, { ...o, radius: Math.min(0.4, (o.radius ?? 0.04) * cfg.arred) }) : kit.box;
  const adulto = cfg.adulto ?? false;
  const S = cfg.escala ?? 1;
  const pele = PELE[cfg.pele] ?? cfg.pele ?? PELE.clara;
  const r = rng(cfg.semente ?? 7);

  // proporções (criança ≈ Miguel; adulto mais alto e de pernas longas)
  // cfg.teen: adolescente mais crescido (pedido do usuário, 10/dez/2026: o Miguel em pé mais alto, quase do tamanho da mãe)
  const P = adulto
    ? { perna: 1.25, corpoH: 1.3, corpoW: 1.0, corpoD: 0.58, cab: 0.98, braco: 1.15, ombroY: 1.18 }
    : cfg.teen
    ? { perna: 1.1, corpoH: 1.12, corpoW: 0.94, corpoD: 0.54, cab: 1.0, braco: 1.02, ombroY: 1.01 }
    : { perna: 0.82, corpoH: 0.86, corpoW: 0.9, corpoD: 0.52, cab: 1.0, braco: 0.82, ombroY: 0.76 };

  const root = new THREE.Group();
  const corpoG = new THREE.Group(); // tudo acima dos pés (sobe/desce ao andar)
  corpoG.scale.setScalar(S);
  root.add(corpoG);

  const roupa = cfg.roupa || {};
  const corTronco = roupa.tronco ?? 0x4a7bd0;
  const corTroncoEsc = roupa.troncoEscuro ?? shade(corTronco, -0.12);
  const corManga = roupa.manga ?? corTronco;
  const corCalca = roupa.calca ?? 0x2c3f9c;
  const corSapato = roupa.sapato ?? 0xece4ec;
  const tunica = roupa.tunica ?? false; // túnica/manto longo até o tornozelo

  // ---------- pernas ----------
  const quadril = new THREE.Group();
  quadril.position.y = P.perna;
  corpoG.add(quadril);
  const pernas = [];
  for (const lado of [1, -1]) {
    const coxa = new THREE.Group();
    coxa.position.set(0.22 * lado, 0, 0);
    quadril.add(coxa);
    const curta = roupa.shorts ? P.perna * 0.42 : P.perna;
    const perna = box(0.36, curta, 0.38, tunica ? shade(pele, -0.05) : corCalca, { radius: 0.06 });
    perna.position.y = -curta / 2;
    coxa.add(perna);
    if (roupa.shorts) {
      const canela = box(0.3, P.perna - curta, 0.32, pele, { radius: 0.05 });
      canela.position.y = -curta - (P.perna - curta) / 2;
      coxa.add(canela);
      if (roupa.meia) {
        const meia = box(0.32, 0.12, 0.34, roupa.meia, { radius: 0.03 });
        meia.position.y = -P.perna + 0.2;
        coxa.add(meia);
      }
    }
    if (roupa.sandalia) {
      const pe = box(0.34, 0.12, 0.5, pele, { radius: 0.04 });
      pe.position.set(0, -P.perna + 0.02, 0.08);
      coxa.add(pe);
      const sola = box(0.38, 0.06, 0.54, roupa.sandalia, { radius: 0.02 });
      sola.position.set(0, -P.perna - 0.05, 0.08);
      coxa.add(sola);
      const tira = box(0.38, 0.05, 0.08, roupa.sandalia, { radius: 0.02 });
      tira.position.set(0, -P.perna + 0.06, 0.18);
      coxa.add(tira);
    } else {
      const tenis = box(0.4, 0.2, 0.52, corSapato, { radius: 0.06 });
      tenis.position.set(0, -P.perna + 0.02, 0.07);
      coxa.add(tenis);
      const sola = box(0.42, 0.06, 0.54, shade(corSapato, -0.25), { radius: 0.02 });
      sola.position.set(0, -P.perna - 0.08, 0.07);
      coxa.add(sola);
    }
    pernas.push({ coxa, lado });
  }

  // ---------- tronco ----------
  const tronco = new THREE.Group();
  quadril.add(tronco);
  const corpo = box(P.corpoW, P.corpoH, P.corpoD, corTronco, { radius: 0.08 });
  corpo.position.y = P.corpoH / 2;
  tronco.add(corpo);
  if (tunica) {
    // saia da túnica: cobre as pernas até perto do tornozelo
    const saia = box(P.corpoW * 0.98, P.perna * 0.86, P.corpoD * 1.04, corTronco, { radius: 0.08 });
    saia.position.y = -P.perna * 0.43 + 0.02;
    tronco.add(saia);
    if (roupa.barra) {
      const barra = box(P.corpoW, 0.1, P.corpoD * 1.06, roupa.barra, { radius: 0.03 });
      barra.position.y = -P.perna * 0.84;
      tronco.add(barra);
    }
  } else {
    const barra = box(P.corpoW + 0.02, 0.1, P.corpoD + 0.02, corTroncoEsc, { radius: 0.04 });
    barra.position.y = 0.05;
    tronco.add(barra);
  }
  if (roupa.colete) {
    // colete/manto aberto por cima (Lázaro, Elias)
    for (const lado of [1, -1]) {
      const aba = box(P.corpoW * 0.32, P.corpoH + (tunica ? P.perna * 0.7 : 0), P.corpoD + 0.06, roupa.colete, { radius: 0.06 });
      aba.position.set(lado * P.corpoW * 0.36, P.corpoH / 2 - (tunica ? P.perna * 0.35 : 0), 0);
      tronco.add(aba);
    }
  }
  if (roupa.cinto) {
    const cinto = box(P.corpoW + 0.04, 0.1, P.corpoD + 0.04, roupa.cinto, { radius: 0.03 });
    cinto.position.y = P.corpoH * 0.36;
    tronco.add(cinto);
  }
  if (roupa.faixa) {
    // faixa diagonal (manto vermelho de Jesus), do ombro esquerdo ao quadril direito
    const faixa = box(0.24, P.corpoH * 1.35, P.corpoD + 0.06, roupa.faixa, { radius: 0.05 });
    faixa.position.set(0, P.corpoH * 0.52, 0);
    faixa.rotation.z = 0.62;
    tronco.add(faixa);
  }
  if (roupa.capuz) {
    const capuz = box(P.corpoW * 0.78, 0.24, 0.28, corTronco, { radius: 0.08 });
    capuz.position.set(0, P.corpoH - 0.02, -P.corpoD / 2 + 0.06);
    tronco.add(capuz);
    for (const lado of [1, -1]) {
      const cordao = box(0.05, 0.28, 0.04, roupa.cordao ?? 0xf7f2ea, { radius: 0.015 });
      cordao.position.set(0.1 * lado, P.corpoH - 0.24, P.corpoD / 2 + 0.01);
      tronco.add(cordao);
    }
    const bolso = box(P.corpoW * 0.56, 0.2, 0.04, corTroncoEsc, { radius: 0.03 });
    bolso.position.set(0, P.corpoH * 0.3, P.corpoD / 2);
    tronco.add(bolso);
  }
  if (roupa.estampa) {
    // estampa simples no peito (coração, flor, listra)
    const e = roupa.estampa;
    const est = box(e.w ?? 0.3, e.h ?? 0.24, 0.03, e.cor, { radius: 0.03 });
    est.position.set(0, P.corpoH * (e.y ?? 0.6), P.corpoD / 2 + 0.005);
    tronco.add(est);
  }
  if (roupa.jaleco) {
    // jaleco de médico (aberto, comprido)
    for (const lado of [1, -1]) {
      const aba = box(P.corpoW * 0.38, P.corpoH + P.perna * 0.55, P.corpoD + 0.06, roupa.jaleco, { radius: 0.06 });
      aba.position.set(lado * P.corpoW * 0.32, P.corpoH / 2 - P.perna * 0.27, 0);
      tronco.add(aba);
    }
  }
  if (cfg.mochila) {
    const mo = box(P.corpoW * 0.7, P.corpoH * 0.7, 0.3, cfg.mochila, { radius: 0.08 });
    mo.position.set(0, P.corpoH * 0.5, -P.corpoD / 2 - 0.14);
    tronco.add(mo);
    for (const lado of [1, -1]) {
      const alca = box(0.08, P.corpoH * 0.8, 0.06, shade(cfg.mochila, -0.1), { radius: 0.02 });
      alca.position.set(0.28 * lado, P.corpoH * 0.55, P.corpoD / 2 + 0.01);
      tronco.add(alca);
    }
  }
  const pescoco = box(0.3, 0.12, 0.26, shade(pele, -0.08), { radius: 0.04 });
  pescoco.position.y = P.corpoH + 0.04;
  tronco.add(pescoco);

  // ---------- braços (retos por padrão) ----------
  const bracos = [];
  for (const lado of [1, -1]) {
    const ombro = new THREE.Group();
    ombro.position.set((P.corpoW / 2 + 0.15) * lado, P.ombroY * (adulto ? 1 : 1), 0);
    tronco.add(ombro);
    const sup = P.braco * 0.5;
    const manga = box(0.3, sup + 0.06, 0.32, corManga, { radius: 0.07 });
    manga.position.y = -sup / 2;
    ombro.add(manga);
    const cotovelo = new THREE.Group();
    cotovelo.position.y = -sup;
    ombro.add(cotovelo);
    const curta = roupa.mangaCurta;
    const ante = box(0.28, sup * 0.75, 0.3, curta ? pele : corManga, { radius: 0.07 });
    ante.position.y = -sup * 0.37;
    cotovelo.add(ante);
    const mao = box(0.27, 0.24, 0.27, pele, { radius: 0.06 });
    mao.position.y = -sup * 0.75 - 0.1;
    cotovelo.add(mao);
    const segura = new THREE.Group(); // ponto para pendurar objetos na mão
    segura.position.y = -sup * 0.75 - 0.14;
    cotovelo.add(segura);
    bracos.push({ ombro, cotovelo, lado, segura });
  }

  // ---------- cabeça ----------
  const pescocoPivo = new THREE.Group();
  pescocoPivo.position.y = P.corpoH + 0.08;
  tronco.add(pescocoPivo);
  const cabeca = new THREE.Group();
  cabeca.rotation.order = "YXZ";
  pescocoPivo.add(cabeca);
  const HW = P.cab, HH = P.cab * 1.02, HD = P.cab * 0.95;
  const cranio = box(HW, HH, HD, pele, { radius: 0.07 });
  cranio.position.y = HH / 2;
  cabeca.add(cranio);
  for (const lado of [1, -1]) {
    const orelha = box(0.07, 0.17, 0.13, shade(pele, -0.08), { radius: 0.02 });
    orelha.position.set((HW / 2 + 0.02) * lado, HH * 0.47, -0.02);
    cabeca.add(orelha);
  }

  // rosto
  const rosto = new THREE.Group();
  rosto.position.set(0, HH * 0.43, HD / 2 + 0.005);
  cabeca.add(rosto);
  const matOlho = new THREE.MeshBasicMaterial({ color: 0x0b0a0e });
  const olhos = [];
  for (const lado of [1, -1]) {
    const g = new THREE.Group();
    g.position.set(0.19 * lado, 0, 0);
    rosto.add(g);
    const olho = box(0.16, 0.2, 0.03, 0, { material: matOlho, radius: 0.012, castShadow: false });
    g.add(olho);
    const brilho = box(0.055, 0.055, 0.02, 0xffffff, { radius: 0.01, castShadow: false, emissive: 0x777777 });
    brilho.position.set(0.03, 0.045, 0.02);
    g.add(brilho);
    // 2º brilho (olhos brilhando, expr.brilho)
    const brilho2 = box(0.035, 0.035, 0.02, 0xffffff, { radius: 0.008, castShadow: false, emissive: 0x999999 });
    brilho2.position.set(-0.035, -0.05, 0.02); brilho2.visible = false;
    g.add(brilho2);
    const fechado = box(0.17, 0.035, 0.03, 0, { material: matOlho, radius: 0.01, castShadow: false });
    fechado.position.y = -0.02;
    g.add(fechado);
    const sob = box(0.22, 0.06, 0.04, cfg.sobrancelha ?? shade(cfg.cabelo?.cor?.[0] ?? 0x3a2414, -0.1), { radius: 0.015, castShadow: false });
    sob.position.set(0.2 * lado, 0.19, 0.012); // uma sobrancelha sobre cada olho
    rosto.add(sob);
    olhos.push({ g, olho, brilho, brilho2, fechado, sob, lado });
  }
  if (cfg.oculos) {
    for (const lado of [1, -1]) {
      const aro = new THREE.Group();
      const c = cfg.oculos;
      const t = 0.035;
      for (const [x, y, w, h] of [[0, 0.13, 0.3, t], [0, -0.13, 0.3, t], [0.15, 0, t, 0.29], [-0.15, 0, t, 0.29]]) {
        const p = box(w, h, 0.03, c, { radius: 0.01, castShadow: false });
        p.position.set(x, y, 0);
        aro.add(p);
      }
      aro.position.set(0.19 * lado, 0, 0.04);
      rosto.add(aro);
    }
    const ponte = box(0.1, 0.035, 0.03, cfg.oculos, { radius: 0.01, castShadow: false });
    ponte.position.set(0, 0.05, 0.04);
    rosto.add(ponte);
  }
  const boca = new THREE.Group();
  boca.position.set(0, -0.2, 0.01);
  rosto.add(boca);
  const corBoca = 0x8a3524;
  const bocaMeio = box(1, 1, 1, corBoca, { radius: 0.01, castShadow: false });
  boca.add(bocaMeio);
  const cantos = [1, -1].map((lado) => {
    const c = box(0.05, 0.035, 0.03, corBoca, { radius: 0.01, castShadow: false });
    boca.add(c);
    return { c, lado };
  });
  const bocaDentro = box(1, 1, 1, 0x5a1b14, { radius: 0.01, castShadow: false });
  bocaDentro.position.z = 0.002;
  boca.add(bocaDentro);
  const lagrimas = [1, -1].map((lado) => {
    const l = box(0.05, 0.2, 0.02, 0x6fc3ff, { radius: 0.01, castShadow: false, emissive: 0x1d5fa8, emissiveIntensity: 0.6 });
    l.position.set(0.21 * lado, -0.2, 0.016);
    l.visible = false;
    rosto.add(l);
    return l;
  });

  // ---------- cabelo / barba / acessórios de cabeça ----------
  const cab = cfg.cabelo || { estilo: "curto", cor: [0x4a2c17, 0x5a3520, 0x3e2412] };
  const cores = cab.cor || [0x4a2c17];
  const cor = () => cores[Math.floor(r() * cores.length)];
  const cabelo = new Batch({ radius: 0.035, roughness: 0.9 });
  const v = 0.17;
  const topo = HH;
  const est = cab.estilo;
  if (est !== "careca" && est !== "veu") {
    const comBone = !!cfg.bone; // com boné: só o cabelo que aparece por baixo
    const volume = est === "cacheado" || est === "volumoso" ? 2.4 : est === "longo" || est === "rabo" ? 1.4 : 0.8;
    for (let x = -HW / 2 - 0.04; x <= HW / 2 + 0.05; x += v * 0.82)
      for (let z = -HD / 2 - 0.06; z <= HD / 2 + 0.02; z += v * 0.82) {
        const alt = comBone ? 0 : 1 + Math.floor(r() * volume) + (est === "volumoso" ? 1 : 0);
        for (let k = 0; k < alt; k++) {
          const s = v * (0.95 + r() * 0.4);
          cabelo.cube(x + (r() - 0.5) * 0.05, topo + 0.02 + k * v * 0.7, z + (r() - 0.5) * 0.05, s, cor());
        }
      }
    // nuca e laterais (até onde o estilo desce)
    const desce = est === "volumoso" ? -0.35 : est === "longo" ? -0.9 : est === "cacheado" ? HH * 0.3 : HH * 0.45;
    for (let y = topo; y > desce; y -= v * 0.8)
      for (let x = -HW / 2 - (est === "volumoso" || est === "longo" ? 0.12 : 0); x <= HW / 2 + 0.13; x += v * 0.8) {
        const s = v * (0.95 + r() * 0.4);
        cabelo.cube(x + (r() - 0.5) * 0.04, y, -HD / 2 - 0.05 - r() * 0.06 - (est === "volumoso" ? 0.08 : 0), s, cor());
      }
    const desceLado = est === "volumoso" ? -0.3 : est === "longo" ? -0.85 : est === "cacheado" ? HH * 0.55 : HH * 0.62;
    for (const lado of [1, -1])
      for (let y = topo; y > desceLado; y -= v * 0.8)
        for (let z = -HD / 2; z <= HD / 2 - (y < HH * 0.6 ? 0.42 : 0.16); z += v * 0.8) {
          const s = v * (0.95 + r() * 0.4);
          const fora = est === "volumoso" || est === "longo" ? 0.1 : 0.05;
          cabelo.cube((HW / 2 + fora + r() * 0.05) * lado, y, z + (r() - 0.5) * 0.04, s, cor());
        }
    // franja
    if (cab.franja !== false)
      for (let x = -HW / 2 + 0.04; x <= HW / 2 - 0.04; x += v * 0.75) {
        const comp = est === "longo" ? 1 : 1 + Math.floor(r() * 2);
        for (let k = 0; k < comp; k++) cabelo.cube(x, topo - 0.02 - k * v * 0.6, HD / 2 + 0.03, v * (0.9 + r() * 0.3), cor());
      }
    if (est === "rabo") {
      for (let k = 0; k < 6; k++) cabelo.cube((r() - 0.5) * 0.12, topo - 0.1 - k * v * 0.75, -HD / 2 - 0.25 - k * 0.03, v * 1.2, cor());
    }
  }
  if (cfg.barba) {
    const cb = cfg.barba;
    const corB = () => (Array.isArray(cb) ? cb[Math.floor(r() * cb.length)] : cb);
    for (let x = -HW / 2 + 0.02; x <= HW / 2 - 0.02; x += v * 0.8)
      for (let y = 0.02; y < HH * 0.34; y += v * 0.8) {
        const centro = Math.abs(x) < 0.2 && y > 0.12 && y < 0.3; // espaço da boca
        if (centro) continue;
        cabelo.cube(x, y, HD / 2 + 0.02, v * (0.95 + r() * 0.3), corB());
      }
    // queixo um pouco mais comprido
    for (let x = -0.25; x <= 0.25; x += v * 0.8) cabelo.cube(x, -0.08, HD / 2 - 0.04, v, corB());
    // bigode
    for (let x = -0.2; x <= 0.2; x += v * 0.7) cabelo.cube(x, 0.3, HD / 2 + 0.035, v * 0.7, corB());
    // costeletas
    for (const lado of [1, -1]) for (let y = 0.05; y < HH * 0.6; y += v * 0.8) cabelo.cube((HW / 2 + 0.03) * lado, y, HD / 2 - 0.1, v, corB());
  }
  const malhaCabelo = cabelo.build();
  cabeca.add(malhaCabelo);

  if (cab.estilo === "veu" || cfg.veu) {
    // pano na cabeça (Lázaro, Elias): cobre topo, laterais e nuca, rosto livre
    const cv = cfg.veu ?? cab.cor?.[0] ?? 0xe6d3b0;
    const g = new Batch({ radius: 0.05, roughness: 0.95 });
    for (let x = -HW / 2 - 0.12; x <= HW / 2 + 0.13; x += 0.2)
      for (let z = -HD / 2 - 0.12; z <= HD / 2 + 0.1; z += 0.2) g.add(x, topo + 0.08, z, 0.22, 0.2, 0.22, jitter(cv, r, 0.05));
    for (const lado of [1, -1])
      for (let y = topo; y > -0.3; y -= 0.2)
        for (let z = -HD / 2 - 0.1; z <= HD / 2 + 0.06; z += 0.2) g.add((HW / 2 + 0.11) * lado, y, z, 0.18, 0.22, 0.22, jitter(cv, r, 0.05));
    for (let y = topo; y > -0.4; y -= 0.2) for (let x = -HW / 2 - 0.1; x <= HW / 2 + 0.11; x += 0.2) g.add(x, y, -HD / 2 - 0.12, 0.22, 0.22, 0.18, jitter(cv, r, 0.05));
    // faixa na testa
    const faixaCor = cfg.faixaVeu ?? shade(cv, -0.15);
    for (let x = -HW / 2 - 0.1; x <= HW / 2 + 0.11; x += 0.2) g.add(x, topo - 0.05, HD / 2 + 0.06, 0.22, 0.12, 0.08, faixaCor);
    cabeca.add(g.build());
  }
  if (cfg.bone) {
    const b = cfg.bone;
    const copa = box(HW + 0.14, 0.34, HD + 0.14, b.cor, { radius: 0.1 });
    copa.position.y = topo + 0.1;
    cabeca.add(copa);
    const aba = box(HW * 0.8, 0.07, 0.5, b.aba ?? shade(b.cor, -0.08), { radius: 0.03 });
    aba.position.set(0, topo - 0.02, b.virado ? -HD / 2 - 0.28 : HD / 2 + 0.28);
    cabeca.add(aba);
    const fecho = box(0.3, 0.12, 0.05, 0x222222, { radius: 0.02 });
    fecho.position.set(0, topo + 0.0, b.virado ? HD / 2 + 0.08 : -HD / 2 - 0.08);
    if (b.virado) cabeca.add(fecho);
  }
  if (cfg.laco) {
    const l = new Batch({ radius: 0.03 });
    for (const [x, y] of [[-0.12, 0], [0.12, 0], [-0.2, 0.06], [0.2, 0.06], [-0.2, -0.06], [0.2, -0.06], [0, 0]]) l.cube(x, y, 0, 0.12, cfg.laco);
    const m = l.build();
    m.position.set(-HW / 2 + 0.05, topo - 0.02, 0.18);
    m.rotation.z = 0.3;
    cabeca.add(m);
  }
  if (cfg.tiara) {
    const t = box(HW + 0.16, 0.08, 0.1, cfg.tiara, { radius: 0.03 });
    t.position.set(0, topo - 0.02, 0.15);
    cabeca.add(t);
  }
  if (cfg.gorro) {
    const gr = box(HW + 0.1, 0.42, HD + 0.1, cfg.gorro, { radius: 0.14 });
    gr.position.y = topo + 0.08;
    cabeca.add(gr);
    const dob = box(HW + 0.16, 0.14, HD + 0.16, shade(cfg.gorro, -0.1), { radius: 0.05 });
    dob.position.y = topo - 0.08;
    cabeca.add(dob);
  }

  root.traverse((o) => o.isMesh && (o.castShadow = true));

  // ---------- pose por quadro ----------
  // andar: fase em ciclos (avança com a distância) e amplitude 0..1
  // bracos: {lx,lz,le, rx,rz,re} (como os gestos do Miguel); padrão: retos ao lado do corpo
  // cabeca: {yaw, pitch}; expr: {smile, fechados, triste, bravo, aberta, lagrima, susto}
  const BR0 = { lx: 0.05, lz: 0.1, le: 0, rx: 0.05, rz: -0.1, re: 0 };
  function pose(t, o = {}) {
    const fase = o.fase ?? 0, amp = o.andar ?? 0;
    const passo = Math.sin(fase * Math.PI * 2);
    const resp = Math.sin(t * 1.9 + (cfg.semente ?? 0)) * 0.012;
    // sentado: pernas ESTICADAS para frente (regra do canal); o quadril fica na altura do assento
    // (24/dez) sentado pode ser um número 0..1: sentar/levantar fica GRADUAL (nada de perna "pulando" de posição)
    const sent = typeof o.sentado === "number" ? Math.max(0, Math.min(1, o.sentado)) : o.sentado ? 1 : 0;
    quadril.position.y = 0.17 * sent + P.perna * (1 - sent);
    pernas.forEach((p) => (p.coxa.rotation.x = (-Math.PI / 2 + 0.1) * sent + passo * 0.55 * amp * p.lado * (1 - sent)));
    corpoG.position.y = Math.abs(Math.cos(fase * Math.PI * 2)) * 0.06 * amp * S + (o.pulo ?? 0);
    // squash & stretch (pedido do usuário, 10/dez/2026): o.squash > 0 estica, < 0 achata; o.vivo liga a "respiração" elástica
    // 11/dez/2026: sem respiração constante — só estica em gestos pontuais (mão no rosto, ir pro lado), via o.squash
    const sq = (o.squash ?? 0) + (o.vivo ? Math.abs(Math.sin(fase * Math.PI * 2)) * 0.012 * amp : 0);
    corpoG.scale.set(1 - sq * 0.5, 1 + sq, 1 - sq * 0.5);
    // (24/dez) VIDA: parado, o corpo nunca congela — balança o peso de leve e a cabeça olha em volta devagar
    const vivo = typeof window !== "undefined" && window.ELAM_VIVO ? 1 - Math.min(1, amp) : 0, sd = cfg.semente ?? 0;
    tronco.rotation.x = (o.lean ?? 0) + resp + vivo * Math.sin(t * 1.1 + sd) * 0.02;
    tronco.rotation.y = (o.giro ?? 0) + vivo * Math.sin(t * 0.55 + sd * 0.7) * 0.05;
    tronco.rotation.z = vivo * Math.sin(t * 0.8 + sd * 1.3) * 0.03;
    const b = { ...BR0, ...(o.bracos || {}) };
    for (const br of bracos) {
      const L = br.lado === 1;
      const balanco = -passo * 0.45 * amp * br.lado;
      br.ombro.rotation.set((L ? b.lx : b.rx) + balanco, 0, L ? b.lz : b.rz);
      br.cotovelo.rotation.set(-(L ? b.le : b.re), 0, 0);
    }
    const c = o.cabeca || {};
    cabeca.rotation.set((c.pitch ?? 0) + Math.sin(t * 0.8 + 2) * 0.015 + vivo * Math.sin(t * 0.7 + sd) * 0.035, Math.max(-1.13, Math.min(1.13, c.yaw ?? 0)) + Math.sin(t * 0.6) * 0.02 + vivo * Math.sin(t * 0.45 + sd * 0.4) * 0.09, vivo * Math.sin(t * 0.6 + sd * 2) * 0.04); // pescoço nunca gira 360°
    // rosto
    const e = { smile: 0.3, fechados: 0, triste: 0, bravo: 0, aberta: 0, lagrima: 0, susto: 0, ...(o.expr || cfg.expr || {}) };
    const piscar = ((t + (cfg.semente ?? 0) * 0.37) % 3.7) < 0.12 ? 1 : 0;
    const fech = Math.min(1, e.fechados + piscar);
    for (const ol of olhos) {
      const abre = (1 - fech) * (1 + e.susto * 0.25);
      ol.olho.scale.set(0.16 * (1 + e.susto * 0.15), Math.max(0.0001, 0.2 * abre), 0.03);
      ol.brilho.visible = abre > 0.5;
      const bri = e.brilho ?? 0;
      ol.brilho.scale.set(0.055 * (1 + 0.7 * bri), 0.055 * (1 + 0.7 * bri), 0.02);
      ol.brilho2.visible = abre > 0.5 && bri > 0.05;
      ol.fechado.visible = abre <= 0.5;
      const inc = e.triste * 0.3 - e.bravo * 0.35;
      ol.sob.rotation.z = -inc * ol.lado;
      ol.sob.position.y = 0.19 + e.susto * 0.06 + e.triste * 0.02 - e.bravo * 0.03;
    }
    const sm = e.smile - e.triste * 0.8 - e.bravo * 0.4;
    const ab = Math.min(1, e.aberta + e.susto * 0.4);
    bocaMeio.scale.set(0.1, 0.035 + ab * 0.09, 0.03);
    bocaMeio.position.y = -ab * 0.04 - Math.max(0, sm) * 0.01;
    bocaDentro.scale.set(0.075, 0.0001 + ab * 0.07, 0.031);
    bocaDentro.position.y = bocaMeio.position.y;
    for (const k of cantos) {
      k.c.position.set(0.07 * k.lado, sm * 0.035 - ab * 0.04, 0);
      k.c.rotation.z = sm * 0.6 * k.lado;
    }
    lagrimas.forEach((l, i) => {
      l.visible = e.lagrima > 0.05;
      const comp = 0.08 + 0.14 * e.lagrima + 0.03 * Math.sin(t * 2.3 + i);
      l.scale.set(0.05, comp, 0.02);
      l.position.y = -0.11 - comp / 2;
    });
  }
  pose(0, {});

  const tmp = new THREE.Vector3();
  const ancoras = {
    rosto: () => rosto.getWorldPosition(tmp).clone(),
    cabeca: () => cabeca.localToWorld(tmp.set(0, HH / 2, 0)).clone(),
    peito: () => tronco.localToWorld(tmp.set(0, P.corpoH * 0.6, 0)).clone(),
  };
  return { root, pose, ancoras, bracos, cabeca, tronco, altura: (P.perna + P.corpoH + HH) * S };
}

function shade(hex, amt) {
  const r = Math.min(255, Math.max(0, ((hex >> 16) & 255) * (1 + amt)));
  const g = Math.min(255, Math.max(0, ((hex >> 8) & 255) * (1 + amt)));
  const b = Math.min(255, Math.max(0, (hex & 255) * (1 + amt)));
  return (Math.round(r) << 16) | (Math.round(g) << 8) | Math.round(b);
}
