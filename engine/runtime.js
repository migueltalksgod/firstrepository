// Runtime da engine (navegador). Lê o episódio compilado (window.__EPISODIO),
// monta cada cenário usado, os personagens e as câmeras, e desenha qualquer
// instante t. render(t) é uma função pura do tempo: o HyperFrames pode pedir
// os quadros em qualquer ordem e o resultado é sempre o mesmo.
//
// Dois tipos de cenário:
//  - "dialogo" (padrão): personagem no lugar fixo, expressões vêm das falas,
//    câmeras do diretor automático (cameras/cameras.js).
//  - "acao": o próprio cenário coreografa atores e câmeras a partir dos
//    "marcos" do roteiro (ex.: flashback da bicicleta).
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { passesEstilo } from "./lib/estilo.js";
import * as kit from "./lib/kit.js";
import { expressao, gesto, nomeExpressao, GESTO_DA_EXPRESSAO, ELAM_GESTO, ELAM_GESTO_EXPR, amostrar, piscar, amplitude, trilhaOlhar, respeitarCortes } from "./lib/acting.js";
import { PLANOS, dirigir, tremor } from "../cameras/cameras.js";

export async function iniciar(ep, canvas, base) {
  const W = ep.largura, H = ep.altura;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(1);
  renderer.setSize(W, H, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 1000);
  if (typeof window !== "undefined") window.__CAMERA = camera;   // (25/dez) cenas podem pôr elementos de tela (ex.: balões de comentário) presos à câmera

  const falas = ep.falas;
  const marcos = ep.marcos || {};
  const modsPersonagem = {};
  for (const p of ep.personagens) modsPersonagem[p.id] = await import(`${base}characters/${p.id}.js`);
  const corpos = ep.personagens.filter((p) => p.tipo === "corpo").map((p) => p.id);
  const presencas = ep.personagens.filter((p) => p.tipo === "presenca").map((p) => p.id);
  // quem fala sem corpo em cena (presença ou só voz, ex.: Deus)
  const semCorpo = ep.personagens.filter((p) => p.tipo !== "corpo").map((p) => p.id);

  const falaDe = (id, t) => {
    for (const f of falas) if (f.personagem === id && t >= f.inicio && t <= f.fim) return amplitude(f, t);
    return 0;
  };

  // (14/dez) reação humana do Elam ao que Deus diz: procura a palavra que "pede" uma reação e reage NELA
  function reacoesAuto(f, ultimaDeDeus) {
    const tx = (f.texto || "").toLowerCase(), dur = f.fim - f.inicio, out = [];
    const em = (re) => { const m = tx.match(re); return m ? f.inicio + 0.2 + (m.index / Math.max(1, tx.length)) * dur * 0.95 : null; };
    let t;
    if (/^\s*\(risos\)/.test(tx) || /haha|chuckle/.test(tx)) out.push({ t: f.inicio + 0.3, e: "sorriso" });
    else out.push({ t: f.inicio + 0.3, e: "el_normal" });
    if ((t = em(/\b(di(e|ed|es)|death|dead|cr(y|ied)|alone|hurt|pain|sick|lost|afraid|scared|tears?|morr|chor|sozinh|d[oó]i|doen|medo|l[aá]grima)/)) !== null) out.push({ t, e: "preocupacao" });
    else if ((t = em(/\?/)) !== null) out.push({ t: Math.max(f.inicio + 0.6, t - 0.8), e: "pensativo" });
    else if (dur > 4) out.push({ t: f.inicio + dur * 0.5, e: "pensativo" });
    const bom = tx.search(/\b(love[sd]?|proud|forg[ia]ve|always|never leave|with you|amo|amor|orgulho|perdo|sempre|com voc)/);
    if (bom >= 0) {
      const tb = f.inicio + 0.2 + (bom / Math.max(1, tx.length)) * dur * 0.95;
      out.push({ t: Math.max(tb, (out[out.length - 1]?.t ?? 0) + 1.2), e: ultimaDeDeus ? "comovido" : "sorriso" });
    }
    return out.filter((r) => r.t < f.fim + 0.3).sort((a, b) => a.t - b.t);
  }

  // ---------- trilhas de atuação vindas das falas (cenas de diálogo) ----------
  const trilhasDialogo = {};
  for (const id of corpos) {
    const te = [{ t: 0, v: expressao(nomeExpressao(ep.expressaoInicial || "atento")) }];
    const tg = [{ t: 0, v: gesto("repouso") }];
    const risos = [];
    const ELAMB = ((window.ELAM_BONECO || "c") !== "miguel" && window.ELAM_COMO_MIGUEL === false); // (14/dez) jeito próprio do Elam DESLIGADO: ele atua exatamente como o Miguel
    // (14/dez) Elam: nunca os dois braços lá em cima — espanto/uau = um braço + corpo pra trás
    const gestoE = (nomeG, expr) => gesto(ELAMB ? ELAM_GESTO_EXPR[expr] || ELAM_GESTO[nomeG] || nomeG : nomeG);
    let nPerg = 0;
    falas.forEach((f, i) => {
      const prox = falas[i + 1];
      if (f.personagem === id) {
        const elam = ((window.ELAM_BONECO || "c") !== "miguel" && window.ELAM_COMO_MIGUEL === false);
        let e = nomeExpressao(f.emocao) || (elam ? null : "neutro");
        // (14/dez) PERGUNTA do Elam: olha pra frente "pensando" (brilho no canto esquerdo de cima, boca retângulo em pé,
        // sobrancelhas / \). Pergunta séria/preocupada: traço reto e sobrancelhas retas (el_serio).
        if (elam && /\?/.test(f.texto || "")) {
          if (!e || ["curioso", "pensativo", "neutro", "atento", "duvida", "confuso"].includes(e)) e = "el_pensa";
          else if (["preocupacao", "tristeza", "medo", "desconfiado", "determinacao"].includes(e)) e = "el_serio";
          nPerg++;
          // (14/dez) o rosto de dúvida é só na ENTRADA da pergunta: quando Deus responde (corte com troca de ângulo),
          // ele volta ao rosto normal na hora do corte
          if (prox && prox.personagem !== id) {
            const silencio = prox.inicio - 0.25 - (f.fim + 0.1) >= 1.0; // com silêncio, o diretor corta logo no fim da fala
            te.push({ t: silencio ? f.fim + 0.1 : Math.max(f.fim + 0.05, prox.inicio - 0.25), v: expressao("el_normal"), transicao: 0.12, corte: true });
          }
        }
        if (e) te.push({ t: Math.max(0.001, f.inicio - 0.18), v: expressao(e), transicao: elam ? 0.6 : undefined });
        // ELAM (12/dez/2026): troca de expressão DURANTE a fala (nas pausas entre frases, ou a cada ~2,6 s),
        // variando em torno da emoção da fala e voltando a ela
        if (elam && e && !/^el_(pensa|serio)$/.test(e) && f.fim - f.inicio > 3.2) { // (12/dez) UMA segunda expressão, na troca de frase // DESLIGADO (12/dez): o usuário achou antinatural
          const VARIA = { curioso: ["pensativo"], preocupacao: ["el_baixo"], confuso: ["pensativo"], el_triste: ["el_baixo"],
            alegria: ["sorriso"], sorriso: ["alegria"], pensativo: ["curioso"], el_uau: ["curioso"], comovido: ["sorriso"] };
          const lista = VARIA[e] || ["pensativo", e];
          let marcas = (f.cortes || []).filter((c) => c > f.inicio + 1.2 && c < f.fim - 0.8);
          if (!marcas.length) marcas.push(f.inicio + (f.fim - f.inicio) * 0.5);
          marcas.slice(0, 1).forEach((c) => te.push({ t: c, v: expressao(nomeExpressao(lista[0]) || lista[0]), transicao: 0.35 }));
        }
        const primeira = elam && falas.findIndex((x) => x.personagem === id) === i;
        // (14/dez) como o Miguel: em TODA pergunta, um braço sobe reto, ele pergunta e abaixa o braço
        if (elam && /\?/.test(f.texto || "") && !f.gesto) {
          tg.push({ t: f.inicio + Math.min(0.6, (f.fim - f.inicio) * 0.2), v: gesto("el_pergunta"), transicao: 0.5 });
          tg.push({ t: f.fim + 0.3, v: gesto("repouso"), transicao: 0.6 });
        } else if (primeira && !f.gesto) {
          // ELAM: na 1ª pergunta ele SEMPRE levanta um braço (no meio da frase) e depois baixa
          tg.push({ t: f.inicio + Math.min(1.2, (f.fim - f.inicio) * 0.25), v: gesto("el_pergunta"), transicao: 0.8 });
          tg.push({ t: f.fim + 0.4, v: gesto("repouso"), transicao: 0.9 });
        } else if (e || f.gesto) tg.push({ t: Math.max(0.001, f.inicio - 0.1), v: gestoE(f.gesto || GESTO_DA_EXPRESSAO[e] || "repouso", f.gesto ? null : e), transicao: 0.5 });
        if (elam && f.gesto) tg.push({ t: f.fim + 0.4, v: gesto("repouso"), transicao: 0.7 }); // gesto marcado: abaixa ao terminar
        // (25/dez) gestos NO MEIO da fala, no tempo da palavra: [acao: g_<gesto> @Palavra] (ex.: aponta pra pessoa em "you", braços pra cima em "Merry")
        if (elam) { const gm = Object.entries(marcos).filter(([k, tm]) => k.startsWith("g_") && tm >= f.inicio - 0.05 && tm <= f.fim + 0.05).sort((a, b) => a[1] - b[1]);
          gm.forEach(([k, tm]) => tg.push({ t: Math.max(0.001, tm - 0.2), v: gesto(k.slice(2)), transicao: 0.4 }));
          if (gm.length && !f.gesto) tg.push({ t: f.fim + 0.5, v: gesto("repouso"), transicao: 0.7 }); }
        // (02/jan) EXPRESSÃO no meio da fala, no tempo da palavra: [acao: e_<expressao> @Palavra]
        if (elam) Object.entries(marcos).filter(([k, tm]) => k.startsWith("e_") && tm >= f.inicio - 0.05 && tm <= f.fim + 0.05).forEach(([k, tm]) => te.push({ t: Math.max(0.001, tm - 0.1), v: expressao(nomeExpressao(k.slice(2)) || k.slice(2)), transicao: 0.15 }));
        // (24/dez) MODO EXPRESSIVO (expressivo: sim no roteiro): o rosto troca no meio das falas longas, como gente de verdade
        if (window.ELAM_EXPRESSIVO && e && f.fim - f.inicio > 4.0) {
          const VARX = { curioso: ["pensativo", "surpresa"], surpresa: ["curioso", "alegria"], sorriso: ["alegria", "vergonha"], alegria: ["sorriso", "risada"],
            tristeza: ["preocupacao", "pensativo"], preocupacao: ["tristeza", "pensativo"], pensativo: ["curioso", "preocupacao"], comovido: ["sorriso", "comovido"] };
          const lst = VARX[e] || ["pensativo", e], d = f.fim - f.inicio;
          te.push({ t: f.inicio + d * 0.48, v: expressao(nomeExpressao(lst[0]) || lst[0]), transicao: 0.12 });
        }
        if (e === "risada") risos.push([f.inicio, f.fim]);
        if (elam && !prox) te.push({ t: f.fim + 0.7, v: expressao(nomeExpressao(ep.expressaoFinal) || "pensativo"), transicao: 0.9 });
        const fimSegurar = f.fim + 0.7;
        if (!elam && (!prox || prox.personagem !== id || prox.inicio > fimSegurar)) {
          const depois = !prox ? ep.expressaoFinal || "pensativo" : f.depois || "atento";
          te.push({ t: fimSegurar, v: expressao(nomeExpressao(depois) || "atento"), transicao: 0.7 });
          tg.push({ t: f.fim + 0.3, v: gesto(!prox ? GESTO_DA_EXPRESSAO[nomeExpressao(depois)] || "repouso" : "repouso"), transicao: 0.8 });
        }
      } else if (f.reacao && f.reacao[id]) {
        const e = nomeExpressao(f.reacao[id]) || "atento";
        const tr = f.reacaoT?.[id] ?? f.inicio + 0.35; // na palavra marcada, ou logo no começo da fala
        te.push({ t: tr, v: expressao(e), transicao: 0.45 });
        const g = (ELAMB && ELAM_GESTO_EXPR[e]) || GESTO_DA_EXPRESSAO[e];
        if (g) tg.push({ t: tr + 0.1, v: gestoE(g, e), transicao: 0.6 });
        if (ELAMB && g) tg.push({ t: Math.min(f.fim, tr + 2.2), v: gesto("repouso"), transicao: 0.8 });
      } else if ((ELAMB || window.ELAM_EXPRESSIVO) && f.personagem !== id) {
        // (14/dez) REAÇÕES HUMANAS automáticas: enquanto Deus fala, o rosto do Elam reage ao que é dito
        // (quando o roteiro não marca {Elam: x}). Muda só quando a frase pede — nunca o tempo todo.
        // (24/dez) no modo expressivo: no máximo UMA reação por fala de Deus, só no rosto (sem mexer os braços)
        const rs = reacoesAuto(f, i === falas.length - 1 || !falas.slice(i + 1).some((x) => x.personagem !== id));
        for (const r of (window.ELAM_EXPRESSIVO && !ELAMB ? rs.slice(0, 1) : rs)) {
          te.push({ t: r.t, v: expressao(r.e), transicao: 0.55 });
          const g = window.ELAM_EXPRESSIVO && !ELAMB ? null : ELAM_GESTO_EXPR[r.e];
          if (g) { tg.push({ t: r.t + 0.1, v: gesto(g), transicao: 0.6 }); tg.push({ t: Math.min(f.fim, r.t + 2.0), v: gesto("repouso"), transicao: 0.8 }); }
        }
      }
    });
    te.sort((a, b) => a.t - b.t);
    // pedido do usuário: a emoção de olhos brilhando (comovido/brilho) não dura muito — volta ao sorriso
    for (let i = te.length - 1; i >= 0; i--) {
      if ((te[i].v.shine ?? 0) < 0.5) continue;
      const fimEmo = te[i].t + 2.6;
      if (!te[i + 1] || te[i + 1].t > fimEmo) te.splice(i + 1, 0, { t: fimEmo, v: expressao("sorriso"), transicao: 0.8 });
    }
    tg.sort((a, b) => a.t - b.t);
    // (24/dez) MODO EXPRESSIVO: braços sobem e descem RÁPIDO; o rosto troca quase de uma vez
    // (24/dez, vídeo de referência do usuário) MODO EXPRESSIVO = corpo quase PARADO; gesto é RARO, curto e rápido
    // (sobe ~0,25 s, segura ~1,5 s, desce ~0,25 s): só no gesto marcado no roteiro ou na 1ª pergunta do personagem.
    // O rosto troca de uma vez e segura pelo menos ~1,5 s.
    if (window.ELAM_EXPRESSIVO && id !== "vovo") {
      const minhas = falas.filter((x) => x.personagem === id);
      const novo = [{ t: 0, v: gesto("repouso") }];
      minhas.forEach((f, j) => {
        const g = f.gesto || (j === minhas.findIndex((x) => /\?/.test(x.texto || "")) ? "el_pergunta" : null);
        // (25/dez) + gestos no meio da fala ([acao: g_<gesto> @Palavra]): cada gesto segura até o próximo (ou ~2 s) e depois abaixa
        const ev = [];
        if (g) ev.push([f.inicio + Math.min(0.35, (f.fim - f.inicio) * 0.15), g]);
        Object.entries(marcos).filter(([k, tm]) => k.startsWith("g_") && tm >= f.inicio - 0.05 && tm <= f.fim + 0.05).forEach(([k, tm]) => ev.push([Math.max(0.001, tm - 0.25), k.slice(2)]));
        ev.sort((a, b) => a[0] - b[0]);
        ev.forEach(([t0, gg], k) => {
          // (24/dez, usuário) nada de movimento com menos de ~0,5 s: o braço sobe em 0,75 s e desce em 0,9 s, suave
          novo.push({ t: t0, v: gestoE(gg, null), transicao: k ? 0.5 : 0.75 });
          const prox = ev[k + 1]?.[0];
          if (prox == null || prox - t0 > 2.4) novo.push({ t: Math.min(f.fim + 0.5, t0 + 2.2), v: gesto("repouso"), transicao: 0.9 });
        });
      });
      tg.length = 0; tg.push(...novo);
      te.forEach((k) => { k.transicao = 0.12; });   // troca rápida, mas sem "pulo" de 1 quadro
      for (let k = te.length - 1; k > 0; k--) if (te[k].t - te[k - 1].t < 1.2 && !te[k].corte) te.splice(k, 1);   // nada de rosto piscando entre expressões
    }
    // (13/dez) ELAM RÁPIDO: expressões e braços mudam depressa, na hora certa. Misto: a maioria bem rápida (~0,15–0,3 s),
    // algumas um pouco mais calmas (~0,35–0,45 s), nunca lentas. Os pés continuam no ritmo natural (são contínuos, não usam trilha).
    // window.ELAM_RAPIDO = false volta ao ritmo antigo.
    if (((window.ELAM_BONECO || "c") !== "miguel" && window.ELAM_COMO_MIGUEL === false) && window.ELAM_RAPIDO !== false) {
      const h = (k) => { const x = Math.sin(k * 127.1 + 7.7) * 43758.5; return x - Math.floor(x); };
      const acelera = (lista, base, min, max) => lista.forEach((k, i) => {
        if (k.corte) return; // troca no corte de câmera: rápida (ninguém vê a transição)
        const calmo = h(i + base) < 0.25; // ~1 em 4 mudanças é um pouco mais calma
        k.transicao = calmo ? max + 0.15 + h(i + base + 0.5) * 0.1 : Math.min(max, Math.max(min, (k.transicao ?? 0.5) * 0.9));
      });
      // (14/dez, pedido do usuário: "muito rápido nas ações, seja mais devagar") — ritmo humano: rosto ~0,45–0,65 s, braços ~0,6–0,85 s
      acelera(te, 1, 0.45, 0.65);
      // (14/dez, PREVALECE) o ROSTO do Elam não tem transição: a expressão nova aparece de uma vez (1 quadro),
      // nada de boca "abrindo" ou sobrancelha subindo aos poucos. Os braços continuam com movimento.
      if (window.ELAM_ROSTO_SUAVE !== true) {
        te.forEach((k) => (k.transicao = 0.001));
        // começa o vídeo JÁ com o rosto da 1ª fala dele (sem trocar no comecinho)
        const i1 = te.findIndex((k, j) => j > 0);
        if (i1 > 0 && te[i1].t < 0.8) { te[0] = { t: 0, v: te[i1].v }; te.splice(i1, 1); }
      }
      acelera(tg, 50, 0.6, 0.85);
    }
    trilhasDialogo[id] = { te, tg, risos, to: trilhaOlhar(falas, id) };
  }

  function nivelPresenca(id, t) {
    let n = 0.45;
    for (const f of falas) {
      if (f.personagem !== id) continue;
      const entra = kit.smooth(f.inicio - 0.9, f.inicio - 0.1, t);
      const sai = 1 - kit.smooth(f.fim + 0.2, f.fim + 1.4, t);
      n = Math.max(n, 0.45 + 0.55 * Math.min(entra, sai));
    }
    return n;
  }

  // ---------- montar cada cenário usado ----------
  const mundos = {};
  for (const idCena of [...new Set(ep.cenas.map((c) => c.id))]) {
    const mod = await import(`${base}scenes/${idCena}.js`);
    const cena = mod.construir(THREE, kit, { semLivros: !!ep.semLivros, redonda: !!ep.ilhaRedonda });
    const tipo = mod.perfil.tipo || "dialogo";
    const scene = new THREE.Scene();
    scene.add(cena.root);
    if (cena.nevoa) scene.fog = new THREE.FogExp2(cena.nevoa.cor, cena.nevoa.densidade);
    const atores = {};
    for (const id of corpos) {
      const ator = modsPersonagem[id].construir(THREE, kit, cena);
      const lugar = cena.lugares[ep.personagens.find((p) => p.id === id).lugar || "principal"];
      ator.root.position.fromArray(lugar.pos);
      ator.root.rotation.y = lugar.rotY || 0;
      scene.add(ator.root);
      atores[id] = ator;
    }
    if (tipo === "dialogo")
      for (const id of presencas) {
        const ator = modsPersonagem[id].construir(THREE, kit, cena);
        scene.add(ator.root);
        atores[id] = ator;
      }
    const mundo = { id: idCena, mod, cena, tipo, scene, atores, exposicao: cena.exposicao ?? ep.exposicao ?? 0.95 };

    // trilha de expressões da cena de ação
    if (tipo === "acao" && mod.expressoes) {
      const c0 = ep.cenas.find((c) => c.id === idCena);
      const lista = mod.expressoes(marcos, c0);
      mundo.trilhaAcao = lista.map((k) => ({ t: k.t, v: expressao(nomeExpressao(k.expr) || "neutro"), transicao: k.transicao ?? 0.25 }));
    }

    // âncoras de câmera (pose de repouso) para cenas de diálogo
    if (tipo === "dialogo") {
      const atorP = atores[corpos[0]];
      atorP.atualizar(0, { e: expressao("neutro"), g: gesto("repouso") });
      scene.updateMatrixWorld(true);
      // para onde o Miguel olha quando fala com Deus (o céu)
      const fonte = presencas.length ? atores[presencas[0]].ancoras.fonte() : (cena.ancoras.ceu ? cena.ancoras.ceu() : new THREE.Vector3(-3, 8, 3));
      mundo.A = {
        rosto: atorP.ancoras.rosto(), cabeca: atorP.ancoras.cabeca(), peito: atorP.ancoras.peito(),
        corpo: atorP.ancoras.corpo(), centro: cena.ancoras.centro(), fonte,
      };
      const d = fonte.clone().sub(mundo.A.cabeca);
      mundo.yawLuz = Math.atan2(d.x, d.z);
      mundo.pitchLuz = -Math.atan2(d.y, Math.hypot(d.x, d.z));
      // (19/dez) ELAM DE FRENTE: Deus fica à frente dele, um pouco à esquerda da tela e acima (as câmeras ficam à direita)
      if (window.ELAM_DEFRENTE) { mundo.yawLuz = -0.6; mundo.pitchLuz = -0.5; }
    }
    mundos[idCena] = mundo;
  }

  // ---------- planos de câmera por trecho de cena ----------
  const trechos = ep.cenas.map((c, i) => {
    const mundo = mundos[c.id];
    let planos;
    if (mundo.tipo === "acao") {
      // teaser curto (1 s): a cena anda no ritmo de 3,2 s e só mostramos o começo (câmera não atravessa ninguém)
      const fimRitmo = ep.teaser && i === 0 ? c.inicio + Math.max(c.fim - c.inicio, 3.2) : c.fim;
      planos = mundo.cena.planos(marcos, fimRitmo, c.inicio).map((p) => ({ ...p, inicio: Math.max(p.inicio, c.inicio) }));
    } else {
      const falasTrecho = falas.filter((f) => f.inicio >= c.inicio - 0.3 && f.inicio < c.fim);
      planos = dirigir(
        falasTrecho.map((f) => ({ ...f, presenca: semCorpo.includes(f.personagem) })),
        c.fim,
        { inicio: c.inicio, abertura: i === (ep.teaser ? 1 : 0), ultimaGeral: falas[falas.length - 1].id }
      );
    }
    // (01/jan, usuário) nada de troca de ângulo de milissegundos logo antes do corte de cena: um plano que começa a menos de
    // 0,7 s do fim do trecho (ou que dura menos de 0,5 s) é juntado ao plano anterior — o corte de cena vem limpo
    for (let k = planos.length - 1; k > 0; k--) { const q = planos[k], fimQ = q.fim ?? c.fim;
      if (c.fim - q.inicio < 0.7 || fimQ - q.inicio < 0.5) { planos[k - 1] = { ...planos[k - 1], fim: fimQ }; planos.splice(k, 1); } }
    return { ...c, mundo, planos };
  });

  // cortes de câmera (troca de plano ou de cena): os movimentos do Miguel começam depois deles
  const cortes = [];
  trechos.forEach((tr, i) => {
    if (i > 0) cortes.push(tr.inicio);
    tr.planos.forEach((p, j) => { if (j > 0) cortes.push(p.inicio); });
  });
  for (const id of corpos) {
    const td = trilhasDialogo[id];
    td.to = respeitarCortes(td.to, cortes, { padrao: 0.55 });
    td.te = respeitarCortes(td.te, cortes, { padrao: 0.35 });
    td.tg = respeitarCortes(td.tg, cortes, { padrao: 0.45 });
  }

  // ---------- pós-processamento ----------
  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(1);
  composer.setSize(W, H);
  const passo = new RenderPass(trechos[0].mundo.scene, camera);
  composer.addPass(passo);
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), 0.4, 0.5, 0.9));
  composer.addPass(new OutputPass());
  // estilo por cenário (fundo desfocado / luz quente): cada mundo com estilo ganha o seu composer.
  // A ilha lisa (ilha_redonda) usa desfoque leve + luz quente. O foco acompanha a distância da câmera ao alvo.
  const composers = new Map();
  function composerDe(m) {
    if (composers.has(m.id)) return composers.get(m.id);
    const est = m.cena.estilo ?? (m.tipo !== "acao" && ep.ilhaRedonda ? { dof: { abertura: 0.0035, max: 0.009 }, quente: 0.3 } : null);
    let K = null;
    if (est) {
      const c = new EffectComposer(renderer); c.setPixelRatio(1); c.setSize(W, H);
      c.addPass(new RenderPass(m.scene, camera));
      c.addPass(new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), est.bloom?.forca ?? 0.4, est.bloom?.raio ?? 0.5, est.bloom?.limiar ?? 0.9));   // (31/dez) bloom por cena (ex.: o final em branco sem 'névoa' sobre Jesus)
      const extra = passesEstilo(THREE, c, m.scene, camera, W, H, est);
      c.addPass(new OutputPass());
      K = { c, bokeh: extra.bokeh };
    }
    composers.set(m.id, K);
    return K;
  }

  // ---------- desenhar o instante t ----------
  function render(t) {
    let tr = trechos[0];
    for (const q of trechos) if (t >= q.inicio) tr = q;
    const m = tr.mundo;
    window.__mundoAtual = m;
    let poses = {};
    let parciais = {};
    if (m.tipo === "acao") poses = m.cena.atualizar(t, { marcos, inicio: tr.inicio }) || {};
    else {
      let deusFala = 0;
      for (const f of falas) if (semCorpo.includes(f.personagem)) { const a = Math.min(1, Math.max(0, (t - f.inicio + 0.4) / 0.8)) * Math.min(1, Math.max(0, (f.fim + 0.8 - t) / 0.8)); deusFala = Math.max(deusFala, a); }
      // (20/dez) cena de DIÁLOGO pode devolver { miguel: { pose, olhar, olharPeso } }: só os braços/corpo (e, se quiser, o olhar)
      // vêm da cena (ex.: segurar um livro no carro); expressões, falas e câmeras continuam do roteiro
      const rp = m.cena.atualizar(t, { fimEp: ep.cenas[ep.cenas.length - 1].fim, deusFala, marcos });
      if (rp && rp.miguel) parciais = rp;
    }
    for (const id of presencas) if (m.atores[id]) m.atores[id].atualizar(t, { presenca: nivelPresenca(id, t), fala: falaDe(id, t) });

    for (const id of corpos) {
      const ator = m.atores[id];
      const td = trilhasDialogo[id];
      const pz = poses[id];
      // ELAM: transições suaves numa velocidade boa (nem rápida nem lenta)
      const vel = window.ELAM_MOV ? (window.ELAM_RAPIDO === false ? 1.7 : 1.0) : 1;
      let e = m.trilhaAcao ? amostrar(m.trilhaAcao, t, 0.25) : amostrar(td.te, t, 0.35 * vel);
      let g = amostrar(td.tg, t, 0.45 * vel);
      const risada = !m.trilhaAcao && td.risos.some(([a, b]) => t >= a && t <= b) ? 1 : 0;
      // cena de ação pode esconder o personagem (ex.: flashback sem o Miguel): { visivel: false }
      ator.root.visible = !(pz && pz.visivel === false);
      if (pz && pz.visivel === false) continue;
      let olhar;
      if (pz) {
        ator.root.position.copy(pz.pos);
        ator.root.rotation.set(pz.rot[0], pz.rot[1], pz.rot[2]);
        olhar = pz.olhar || { yaw: 0, pitch: 0 };
      } else {
        const deusFalando = semCorpo.some((p) => falas.some((f) => f.personagem === p && t > f.inicio - 0.3 && t < f.fim + 0.3));
        const k = deusFalando ? 0.9 : 0.72;
        // olhar variado (pedido do usuário): mistura "para Deus" com frente/lado/baixo
        const o = amostrar(td.to, t, 0.55);
        // (19/dez) ELAM DE FRENTE: todo olhar que não é pra Deus vai pro lado ESQUERDO da tela (longe das câmeras)
        if (window.ELAM_DEFRENTE) { if (o.yaw > 0) o.yaw = -o.yaw * 1.1 * (1 - (o.fica || 0)) + o.yaw * (o.fica || 0); o.ex = 0; o.ey = 0; o.vai = 0; } // (19/dez) olhos CENTRADOS no rosto: acompanham a cabeça (não escorregam)
        if (window.ELAM_CABECA_FIXA) { o.deus = 1; o.vai = 0; } // (30/dez) cabeça parada olhando pra Deus (sem ir pro lado/baixo)
        const w = o.deus, nw = 1 - w;
        const vai = o.vai * nw * (Math.sin(t * 0.47) * 0.09 + Math.sin(t * 0.83 + 2) * 0.04); // cabeça de um lado pro outro
        olhar = {
          yaw: w * m.yawLuz * k + nw * o.yaw + vai + Math.sin(t * 0.37) * (window.ELAM_CABECA_FIXA ? 0 : 0.04),
          pitch: w * m.pitchLuz * k * 0.75 + nw * o.pitch + Math.sin(t * 0.29 + 1) * (window.ELAM_CABECA_FIXA ? 0 : 0.025),
          ex: o.ex + vai * 0.12, ey: o.ey, mao: o.mao,
        };
        // (25/dez) story de Natal: o Elam olha DIRETO pra pessoa (pra lente), com um leve balanço vivo
        if (window.ELAM_OLHA_CAMERA) { const cab = ator.ancoras?.cabeca ? ator.ancoras.cabeca() : ator.root.position.clone().add(new THREE.Vector3(0, 2.4, 0));
          const camAgora = camDe(t).c.pos;   // a câmera deste quadro (não a do quadro anterior)
          const d = camAgora.clone().sub(cab), ry = ator.root.rotation.y;
          const yw = Math.atan2(d.x, d.z) - ry, pt = -Math.atan2(d.y, Math.hypot(d.x, d.z));
          olhar = { yaw: Math.max(-0.6, Math.min(0.6, yw)) + Math.sin(t * 0.9) * 0.04, pitch: Math.max(-0.5, Math.min(0.4, pt)) + Math.sin(t * 0.7 + 1) * 0.03, ex: 0, ey: 0, mao: o.mao }; }
        // (25/dez) só olha pra outro lugar quando MOSTRA um elemento (a cena diz pra onde e quanto): ex.: os comentários, a luz
        // (02/jan) a CENA pode pedir que ele olhe pra lente só num trecho (ex.: "E se eu for uma delas?"): w 0..1
        if (!window.ELAM_OLHA_CAMERA && m.cena.olhaCamera) { const w = m.cena.olhaCamera(t, marcos) || 0;
          if (w > 0) { const cab = ator.ancoras?.cabeca ? ator.ancoras.cabeca() : ator.root.position.clone().add(new THREE.Vector3(0, 2.4, 0));
            const d = camDe(t).c.pos.clone().sub(cab), ry = ator.root.rotation.y;
            const yw = Math.max(-0.6, Math.min(0.6, Math.atan2(d.x, d.z) - ry)), pt = Math.max(-0.5, Math.min(0.4, -Math.atan2(d.y, Math.hypot(d.x, d.z))));
            olhar = { ...olhar, yaw: olhar.yaw + (yw - olhar.yaw) * w, pitch: olhar.pitch + (pt - olhar.pitch) * w, ex: olhar.ex * (1 - w), ey: olhar.ey * (1 - w) }; } }
        if (window.ELAM_OLHA_CAMERA && m.cena.olharExtra) { const x = m.cena.olharExtra(t, marcos); if (x && x.w > 0) { olhar.yaw += (x.yaw - olhar.yaw) * x.w; olhar.pitch += (x.pitch - olhar.pitch) * x.w; } }
        if (window.ELAM_MOV) {
          // ELAM (12/dez/2026): quando ELE fala, levanta a cabeça meio de lado e olha para o lado (sem esticar o pescoço);
          // quando Deus responde, a cabeça fica parada (não vira para lugar nenhum) — ele só reage e ouve com atenção.
          const sm = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
          let w2 = 0;
          for (const f of falas) if (f.personagem === id) w2 = Math.max(w2, sm(f.inicio - 0.45, f.inicio + 0.35, t) * (1 - sm(f.fim - 0.1, f.fim + 0.7, t)));
          // (v2, pedido do usuário) olha para a FRENTE: falando, a cabeça sobe só um pouquinho e mexe de leve;
          // ouvindo, fica parada de frente. A câmera é que vem aproximando.
          // (v5) falando: a cabeça mexe mais, acompanhando a voz (pequenos acenos e viradas); no fim de uma PERGUNTA
          // inclina a cabeça de lado e sobe um pouco o queixo ("movimento de pergunta")
          const amp = falaDe(id, t);
          // (v7, pedido do usuário) cabeça QUASE parada: quem se move é a câmera; ele olha um pouco mais pra cima
          // (12/dez) olha pro LADO e pra CIMA, para Deus (deixa claro que fala com Deus); cabeça estável
          const ladoD = Math.sign(m.yawLuz || -1);
          const fala2 = { yaw: ladoD * 0.38 + Math.sin(t * 0.4) * 0.02, pitch: -0.3 + Math.sin(t * 0.6 + 1) * 0.01 - amp * 0.01, tilt: 0 };
          let perg = 0;
          for (const f of falas) if (f.personagem === id && /\?\s*$/.test(f.texto || ""))
            perg = Math.max(perg, sm(f.fim - 1.3, f.fim - 0.5, t) * (1 - sm(f.fim + 0.6, f.fim + 1.4, t)));
          fala2.tilt += perg * 0.05; fala2.pitch -= perg * 0.03; // (v7) inclinação de pergunta bem sutil
          // (14/dez, pedido do usuário) ao PERGUNTAR, ele vira a cabeça para o OUTRO lado, como quem tenta entender,
          // e depois volta a olhar para onde Deus está (giro rápido, ~0,25 s para ir e para voltar)
          for (const f of falas) if (f.personagem === id && /\?/.test(f.texto || "")) {
            const dur = f.fim - f.inicio, a0 = f.inicio + Math.min(0.5, dur * 0.25), a1 = Math.min(f.fim - 0.25, a0 + Math.max(0.6, dur * 0.4));
            const k = sm(a0, a0 + 0.25, t) * (1 - sm(a1, a1 + 0.28, t));
            if (k > 0) { fala2.yaw += k * (-ladoD * 0.38 - fala2.yaw); fala2.pitch += k * 0.12; fala2.tilt += k * -ladoD * 0.09; }
          }
          const ouve = { yaw: ladoD * 0.34, pitch: -0.27, tilt: 0 };
          // ouvindo: em falas longas de Deus, ele olha pro lado por um momento, tentando entender, e volta
          for (const f of falas) if (f.personagem !== id && f.fim - f.inicio > 4) {
            const a0 = f.inicio + (f.fim - f.inicio) * 0.42, a1 = a0 + 1.6;
            const k = sm(a0, a0 + 0.5, t) * (1 - sm(a1, a1 + 0.6, t));
            if (window.ELAM_OLHA_LADO) { ouve.yaw += k * 0.42; ouve.pitch += k * 0.06; ouve.tilt += k * 0.1; } // (v7) desligado
          }
          // plano de baixo (do queixo pra cima): ele olha para cima, para Deus
          let pq = tr.planos[0]; for (const q of tr.planos) if (t >= q.inicio) pq = q;
          if (pq.tipo === "queixo") { ouve.pitch = -0.38; fala2.pitch -= 0.3; }
          olhar = { yaw: ouve.yaw + (fala2.yaw - ouve.yaw) * w2, pitch: ouve.pitch + (fala2.pitch - ouve.pitch) * w2,
                    tilt: fala2.tilt * w2, ex: 0, ey: 0, mao: 0, elamMov: 1 };
          // (14/dez, PREVALECE) o Elam fica VIRADO PARA A FRENTE — sem cabeça de lado (o pensar está nos olhos).
          // Exceção: no plano de cima (altoDeus) ele olha pra Deus, cabeça virada pra esquerda ou direita e bem pra cima.
          if (window.ELAM_FRENTE !== false) {
            const nod = Math.sin(t * 0.6 + 1) * 0.012 + amp * 0.012 * Math.sin(t * 5.1); // respiro + leve aceno falando
            // (14/dez) não olha direto pra câmera: cabeça e olhos um pouco pro lado DIREITO da tela (onde Deus está)
            olhar = { yaw: ladoD * 0.36 + Math.sin(t * 0.4) * 0.015, pitch: -0.28 + nod, tilt: 0, ex: ladoD * 0.03, ey: 0.015, mao: 0, elamMov: 1 }; // (14/dez) pra ESQUERDA e pra CIMA, onde o Miguel olhava (Deus)
            // (14/dez) como o Miguel: na PERGUNTA os olhos vão pro lado (pensando) e voltam pra Deus
            for (const f of falas) if (f.personagem === id && /\?/.test(f.texto || "")) {
              const dur = f.fim - f.inicio, a0 = f.inicio + Math.min(0.5, dur * 0.2), a1 = Math.min(f.fim - 0.2, a0 + Math.max(0.7, dur * 0.45));
              const k = sm(a0, a0 + 0.12, t) * (1 - sm(a1, a1 + 0.12, t));
              if (k > 0) { olhar.ex = ladoD * (0.03 - 0.065 * k); olhar.yaw -= ladoD * 0.1 * k; }
            }
            if (pq.tipo === "altoDeus") olhar = { yaw: (pq.lado || 1) * 0.5, pitch: -0.5 + nod * 0.5, tilt: (pq.lado || 1) * 0.04, ex: 0, ey: 0, mao: 0, elamMov: 1 };
            else if (pq.tipo === "baixoCeu") olhar.pitch -= 0.1;
          }
        }
      }
      // na cena de ação o personagem é a "lembrança": não fala, só age
      const fala = m.tipo === "acao" ? 0 : falaDe(id, t);
      // pulso de "inchar": quanto tempo faz que a expressão ou o gesto mudou (oscilação amortecida)
      let pulso = 0;
      if (!m.trilhaAcao) {
        let ult = -99;
        for (const k of td.te) if (k.t <= t && k.t > 0.1) ult = Math.max(ult, k.t);
        for (const k of td.tg) if (k.t <= t && k.t > 0.1) ult = Math.max(ult, k.t);
        const dt = t - ult;
        if (dt >= 0 && dt < 0.6) pulso = Math.sin((dt / 0.18) * Math.PI) * Math.exp(-dt * 8); // inchada bem rápida
        if (window.ELAM_EXPRESSIVO) pulso = 0; // (24/dez) nada de "tremida" que parece começo de movimento
      }
      // (19/dez) ações com som marcadas no roteiro ([som: tosse @x], [som: cocar @x])
      for (const f of falas) if (f.personagem === id && f.eventos) for (const ev of f.eventos) {
        const d = t - ev.t;
        if (ev.som === "tosse") {
          const k = Math.min(1, Math.max(0, (d + 0.35) / 0.2)) * Math.min(1, Math.max(0, (0.75 - d) / 0.25));
          if (k > 0) olhar = { ...olhar, mao: Math.max(olhar.mao || 0, k), pitch: (olhar.pitch || 0) + 0.12 * k };
          if (d >= 0 && d < 0.5) pulso = Math.max(pulso, Math.sin((d / 0.16) * Math.PI) * Math.exp(-d * 7) * 1.6); // INCHADA no instante da tosse
        }
        if (ev.som === "cocar") {
          const k = Math.min(1, Math.max(0, (d + 0.3) / 0.25)) * Math.min(1, Math.max(0, (1.3 - d) / 0.3));
          if (k > 0) { const c = gesto("el_cocar"); g = Object.fromEntries(Object.keys({ ...g, ...c }).map((q) => [q, typeof c[q] === "number" ? (g[q] ?? 0) + (c[q] - (g[q] ?? 0)) * k : g[q]])); g.re = (g.re || 0) + Math.sin(t * 22) * 0.14 * k; g.rx = (g.rx || 0) + Math.sin(t * 22 + 1) * 0.05 * k; } // mão coçando (vai e vem)
        }
      }
      let pisc = piscar(t, id.length);
      if (pz?.fechaOlhos) pisc = Math.max(pisc, pz.fechaOlhos); // (20/dez) cena de ação pode fechar os olhos (dormindo)
      // (19/dez, pedido do usuário) ELAM DE FRENTE: em momentos comoventes (reação comovido/paz/tristeza do Elam a uma fala
      // de Deus) ele FECHA os olhos por ~1,3 s, no meio da fala, e abre de novo
      if (window.ELAM_DEFRENTE && m.tipo !== "acao") for (const f of falas) {
        const r = f.reacao && (f.reacao[id] || f.reacao.Elam || f.reacao.Miguel);
        if (f.personagem === id || !r || !/comovido|paz|tristeza|brilho/.test(r)) continue;
        const a0 = f.inicio + (f.fim - f.inicio) * 0.55, a1 = a0 + 1.3;
        const k = Math.min(1, Math.max(0, (t - a0) / 0.12)) * Math.min(1, Math.max(0, (a1 - t) / 0.12));
        if (k > 0) pisc = Math.max(pisc, k);
      }
      if (window.ELAM_MOV && window.ELAM_FECHA_OLHOS) for (const f of falas) if (f.personagem === id) { // (14/dez) DESLIGADO: fechar os olhos no começo da fala
        const d = t - (f.inicio + 0.05); if (d >= 0 && d < 0.16) pisc = Math.max(pisc, Math.sin((d / 0.16) * Math.PI));
      }
      // (20/dez) `olhar_abertura: camera`: na 1ª fala (abertura frontal) ele olha reto pra lente, como na referência do usuário
      if (!pz && window.ELAM_OLHAR_ABERTURA === "camera" && falas[0]) {
        const k = 1 - Math.min(1, Math.max(0, (t - falas[0].fim) / 0.4));
        if (k > 0) olhar = { ...olhar, yaw: (olhar.yaw || 0) * (1 - k), pitch: (olhar.pitch || 0) * (1 - k) + 0.05 * k, ex: (olhar.ex || 0) * (1 - k), ey: (olhar.ey || 0) * (1 - k) };
      }
      const pp = !pz && parciais[id];
      if (pp && pp.olhar) { const w = pp.olharPeso ?? 1; olhar = { ...olhar, yaw: (olhar.yaw || 0) * (1 - w) + pp.olhar.yaw * w, pitch: (olhar.pitch || 0) * (1 - w) + pp.olhar.pitch * w }; }
      ator.atualizar(t, { e, g, fala, piscada: pisc, olhar, risada, pose: pz?.pose || (pp && pp.pose) || null, pulso });
    }
    // (21/dez) a cena pode reagir DEPOIS da pose dos atores (ex.: o livro preso na mão do Elam)
    if (m.cena.depois) { m.scene.updateMatrixWorld(true); m.cena.depois(t, m.atores); }

    // câmera (01/jan: em função, pra o olhar 'pra lente' usar a câmera DESTE quadro — no corte ele já aparece olhando a câmera nova)
    function camDe(t) {
    let p = tr.planos[0];
    for (const q of tr.planos) if (t >= q.inicio) p = q;
    const u = kit.clamp01((t - p.inicio) / Math.max(0.01, p.fim - p.inicio));
    let uu = kit.ease.inOut(u) * 0.6 + u * 0.4;
    // ELAM: movimento de câmera mais RÁPIDO e suave — sai depressa e vai desacelerando, sem nunca parar de vez até o corte
    if (window.ELAM_MOV && !p.fn && p.tipo !== "gancho" && p.tipo !== "afastar" && p.tipo !== "ganchoElam") uu = 1 - Math.exp(-(t - p.inicio) / 0.9);
    // (14/dez) deslizaFrente: a câmera vem de lado até o Elam numa velocidade "inteligente" (~2,6 s, nem rápida nem lenta)
    // (14/dez) Elam: a câmera se move SEM PARAR até o corte (velocidade constante, suave só no começo) — nada de mexer e parar do nada
    if (window.ELAM_MOV && !p.fn && !["ganchoElam", "gancho", "afastar"].includes(p.tipo)) { const x = u; uu = x < 0.15 ? (x * x) / 0.3 : x - 0.075; uu /= 0.925; }
    if (p.tipo === "ganchoElam") uu = u;
    if (p.fn || String(p.tipo).startsWith("fr")) uu = u; // (19/dez) velocidade CONSTANTE (sem acelerar/frear)
    const c = p.fn ? p.fn(t, uu) : (PLANOS[p.tipo] || PLANOS.medio)(THREE, m.A, uu, p);
    // Elam é maior que o Miguel: os planos da conversa recuam um pouco (nunca rosto enchendo a tela)
    // (16/dez) Elam: a ABERTURA e o final ficam na mesma distância do Miguel (recuo 1,3 por ele ser maior); os outros planos
    // da conversa vêm BEM MAIS PERTO dele (ELAM_CAM_PERTO), pedido do usuário
    if (!p.fn && window.ELAM_CAM && m.tipo !== "acao" && !String(p.tipo).startsWith("fr")) {
      const k = ["gancho", "afastar", "aberto"].includes(p.tipo) ? window.ELAM_CAM : (window.ELAM_CAM_PERTO ?? window.ELAM_CAM);
      c.pos = c.alvo.clone().add(c.pos.clone().sub(c.alvo).multiplyScalar(k));
    }
    // (24/dez, regra do usuário) a imagem NUNCA fica parada: todo plano tem um movimento contínuo de câmera — aproxima ~9% e
    // faz um arco leve em volta do alvo (o sentido alterna de um plano pro outro). Desliga com window.ELAM_VIVO = false.
    if (window.ELAM_VIVO && p.tipo !== "afastar" && p.tipo !== "ganchoElam") {
      const d = c.pos.clone().sub(c.alvo), sent = Math.round(p.inicio * 7) % 2 ? 1 : -1;
      d.applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.13 * (u - 0.5) * sent).multiplyScalar(1 - 0.09 * u);
      c.pos = c.alvo.clone().add(d);
    }
    const tre = tremor(t, m.tipo === "acao" ? 1.6 : 1);
      return { c, tre, p, u };
    }
    const { c, tre, p, u } = camDe(t);
    camera.position.copy(c.pos).add(new THREE.Vector3(tre.x, tre.y, 0));
    camera.fov = c.fov;
    camera.updateProjectionMatrix();
    camera.lookAt(c.alvo);
    camera.updateMatrixWorld();
    if (m.cena.aposCamera) m.cena.aposCamera(t, camera);   // (25/dez) elementos de tela presos à câmera (ex.: balões de comentário)

    renderer.toneMappingExposure = m.exposicao;
    const K = composerDe(m);
    if (K) {
      if (K.bokeh) K.bokeh.uniforms.focus.value = camera.position.distanceTo(c.alvo);
      K.c.render();
    } else {
      passo.scene = m.scene;
      composer.render();
    }
  }

  return { render, trechos, renderer, camera };
}
