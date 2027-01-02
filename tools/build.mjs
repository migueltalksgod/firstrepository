#!/usr/bin/env node
// Compilador de episódios: roteiro.txt -> projeto HyperFrames -> MP4 vertical.
//
//   node tools/build.mjs episodes/ep001-perdao            # gera e renderiza
//   node tools/build.mjs episodes/ep001-perdao --sem-render
//   node tools/build.mjs episodes/ep001-perdao --qualidade draft
//
// Etapas: lê o roteiro -> vozes (ElevenLabs já baixadas, ou Kokoro offline) ->
// linha do tempo e cenas -> efeitos sonoros -> música com "ducking" sob as vozes ->
// index.html (HyperFrames) com legendas e o palco 3D -> renderiza.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { lerRoteiro } from "./roteiro.mjs";
import { garantirSons } from "./sfx.mjs";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const qualidade = args.includes("--qualidade") ? args[args.indexOf("--qualidade") + 1] : "looks";
const epDir = path.resolve(args.find((a) => !a.startsWith("--") && a !== qualidade) || "episodes/ep001-perdao");
const semRender = args.includes("--sem-render");
const epId = path.basename(epDir);
const OUT = path.join(RAIZ, "out", epId);
const FPS = 30;
const W = 1080, H = 1920;

const log = (...m) => console.log("▸", ...m);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// ---------- 1. personagens disponíveis ----------
const personagens = [];
for (const f of fs.readdirSync(path.join(RAIZ, "characters")).filter((f) => f.endsWith(".js"))) {
  const mod = await import(pathToFileURL(path.join(RAIZ, "characters", f)).href);
  personagens.push(mod.perfil);
}
const perfilDe = Object.fromEntries(personagens.map((p) => [p.id, p]));

// ---------- 2. roteiro ----------
const roteiroTxt = fs.readFileSync(path.join(epDir, "roteiro.txt"), "utf8");
const { meta, falas } = lerRoteiro(roteiroTxt, personagens);
const usados = [...new Set(falas.map((f) => f.personagem))];
const cenario = meta.cenario || "ilha-flutuante";
// idioma do episódio (cabeçalho "idioma: en"). Padrão: inglês (pedido do usuário: todos os vídeos em inglês).
const IDIOMA = (meta.idioma || "en").toLowerCase();
const VOZ_DEUS_ELAM = "GCgFky6Q3DxI6fjURGvx"; // "Voz de Deus" (clonada pelo usuário, aprovada 20/dez/2026)
const nomeDe = (p) => p.nomes?.[IDIOMA] || p.nome;
log(`Episódio ${epId}: ${falas.length} falas, personagens: ${usados.join(", ")}`);

// ---------- 3. vozes ----------
const RISADA = { "pt-br": "Rá, rá, rá!", en: "Ha ha ha!" };
const RISADA_LEGENDA = IDIOMA === "pt" ? "(risos)" : "(laughs)";
// risada no ElevenLabs: modelos v3/v4 entendem a direção entre colchetes
const risadaEL = (modelo) => (/v3|v4/.test(modelo || "") ? "[chuckles softly]" : "Hahaha!");
const pendentesEL = [];
// texto FALADO (com direções de voz) por fala, opcional: episodes/<ep>/falado-elevenlabs.json
const faladoArq = path.join(epDir, "falado-elevenlabs.json");
const falado = fs.existsSync(faladoArq) ? JSON.parse(fs.readFileSync(faladoArq, "utf8")) : null;
// REGRA do usuário: NUNCA deixar a voz virar sussurro. Bloqueia direções que causam isso
// ([softly], [whispers], [quietly]…). Use [warmly], [gently], [calmly], [tenderly]. ([chuckles softly] é permitido.)
if (falado) {
  const proibidas = /\[(?!chuckles softly\])[^\]]*\b(softly|soft|whisper\w*|quietly|hushed|murmur\w*|under (his|her) breath)\b[^\]]*\]/i;
  const ruins = Object.entries(falado).filter(([k, v]) => k.startsWith("fala") && proibidas.test(v));
  if (ruins.length) {
    for (const [k, v] of ruins) console.error(`✗ ${k}: direção de sussurro proibida -> ${v.match(proibidas)[0]}  (use [warmly]/[gently]/[calmly]/[tenderly])`);
    process.exit(1);
  }
}
// REGRA do usuário (12/dez/2026): pronúncia de "Elam" = "Í-la + m" (/ˈiː.lɑm/: "ee" longo, "la" aberto e fecha os lábios num "m" discreto).
// Aprovada de ouvido: grafia "Eelaam" no eleven_v4 (testes A–D em entregas/elam-vozes-pt/nome-*.mp3; venceu a D).
// Só no texto enviado ao ElevenLabs (legenda, títulos e etiquetas continuam "Elam"). Vale para vídeos em inglês.
//  - modelos com tag de fonema (eleven_flash_v2 / eleven_turbo_v2): <phoneme alphabet="cmu-arpabet" ph="IY1 L AA0 M">Elam</phoneme>
//  - demais (eleven_v4, eleven_v3, eleven_multilingual_v2…): grafia fonética "Eelaam"
//  - Deus chamando o Elam no COMEÇO da fala: reticências logo após o nome ("Eelaam… ") para fechar o "m" com uma pausa curta.
const pronunciaElam = (texto, modelo) => {
  if (IDIOMA !== "en" || !/\bElam\b/.test(texto)) return texto;
  const fonema = /^eleven_(flash|turbo)_v2$/.test(modelo || "");
  const nome = fonema ? '<phoneme alphabet="cmu-arpabet" ph="IY1 L AA0 M">Elam</phoneme>' : "Eelaam";
  // nome no começo da fala (depois das [direções]): troca vírgula/espaço por reticências
  const MARCA = "\u0000NOME\u0000"; // evita trocar o "Elam" de dentro da própria tag de fonema
  let t = texto.replace(/^((?:\s*\[[^\]]*\])*\s*)Elam\b\s*[,…]*(?:\.\.\.)?\s*/, (_, tags) => `${tags}${MARCA}… `);
  return t.replace(/\bElam\b/g, MARCA).split(MARCA).join(nome);
};
const dividirFrases = (t) => t.split(/(?<=[.?!…])\s+/).map((s) => s.trim()).filter(Boolean);
fs.mkdirSync(path.join(OUT, "assets", "audio"), { recursive: true });
const cacheArq = path.join(OUT, ".cache-vozes.json");
const cache = fs.existsSync(cacheArq) ? JSON.parse(fs.readFileSync(cacheArq, "utf8")) : {};
const jobs = [];
falas.forEach((f, i) => {
  f.id = "fala" + String(i + 1).padStart(2, "0");
  // ajustes de voz por fala: [voz: velocidade=0.85, estabilidade=0.5, estilo=0.3, modelo=eleven_v4]
  let voz = { ...perfilDe[f.personagem].voz, ...(f.vozAjuste || {}), idioma: IDIOMA, lang: IDIOMA === "pt" ? "pt-br" : IDIOMA };
  if (falado?.[f.id]) {
    const pad = falado._padrao || {};
    voz = { ...perfilDe[f.personagem].voz, modelo: pad.modelo || voz.modelo, estilo: undefined, velocidade: undefined, ...(pad[f.personagem] || {}), idioma: IDIOMA, lang: voz.lang };
  }
  // (20/dez) mundo do ELAM: Deus fala com a "Voz de Deus" criada pelo usuário (vídeos do Miguel continuam com a Will)
  if (f.personagem === "deus" && !/MIGUEL/i.test(meta.marca || "") && !(falado?._padrao?.deus?.voice_id)) voz.voice_id = VOZ_DEUS_ELAM;
  f.frasesLegenda = dividirFrases(f.texto);
  f.frasesFaladas = [...f.frasesLegenda];
  if (f.acao === "risos") {
    f.frasesFaladas.unshift(RISADA[voz.lang] || RISADA.en);
    f.frasesLegenda.unshift(RISADA_LEGENDA);
  }
  f.arquivo = `assets/audio/${f.id}.wav`;
  let job = { id: f.id, frases: f.frasesFaladas, saida: path.join(OUT, f.arquivo), voz };
  if (voz.provedor === "elevenlabs") {
    // ElevenLabs: o áudio é gerado fora (conector do ElevenLabs) e salvo em
    // vozes-elevenlabs/<episodio>/<fala>.mp3 com um .txt ao lado (texto + voz + ajustes).
    const textoEL = pronunciaElam(falado?.[f.id] || (f.acao === "risos" ? risadaEL(voz.modelo) + " " : "") + f.texto, voz.modelo);
    const ajustes = { estabilidade: voz.estabilidade, similaridade: voz.similaridade, estilo: voz.estilo, velocidade: voz.velocidade };
    const assinatura = JSON.stringify({ texto: textoEL, voice_id: voz.voice_id, modelo: voz.modelo, ...ajustes });
    const base = path.join(RAIZ, "vozes-elevenlabs", epId, f.id);
    if (!fs.existsSync(base + ".mp3") || !fs.existsSync(base + ".txt") || fs.readFileSync(base + ".txt", "utf8") !== assinatura) {
      pendentesEL.push({ id: f.id, personagem: f.personagem, texto: textoEL, voice_id: voz.voice_id, modelo: voz.modelo, idioma: voz.idioma,
        ...ajustes, arquivo: base + ".mp3", assinatura });
      return;
    }
    job = { ...job, arquivo: base + ".mp3" };
    f.chave = crypto.createHash("md5").update(assinatura + fs.statSync(base + ".mp3").size + JSON.stringify(voz) + "v2").digest("hex");
  } else {
    f.chave = crypto.createHash("md5").update(JSON.stringify([f.frasesFaladas, voz])).digest("hex");
  }
  if (cache[f.id]?.chave === f.chave && fs.existsSync(path.join(OUT, f.arquivo))) return;
  jobs.push(job);
});
if (pendentesEL.length) {
  const arq = path.join(RAIZ, "vozes-elevenlabs", epId, "pendentes.json");
  fs.mkdirSync(path.dirname(arq), { recursive: true });
  fs.writeFileSync(arq, JSON.stringify(pendentesEL, null, 2));
  log(`Faltam ${pendentesEL.length} falas do ElevenLabs. Lista: ${path.relative(RAIZ, arq)}`);
  log("Gere cada uma no ElevenLabs e baixe com tools/baixar_el.py; depois rode de novo.");
  process.exit(2);
}
const MODELO = path.join(process.env.HOME, ".cache/hyperframes/tts/models/kokoro-v1.0.onnx");
const VOZES = path.join(process.env.HOME, ".cache/hyperframes/tts/voices/voices-v1.0.bin");
if (jobs.length) {
  if (jobs.some((j) => !j.arquivo) && !fs.existsSync(MODELO)) {
    log("Baixando modelo de voz Kokoro (uma vez só)...");
    execFileSync("npx", ["hyperframes", "tts", "teste", "-o", path.join(OUT, ".teste.wav")], { cwd: RAIZ, stdio: "inherit" });
  }
  log(`Processando ${jobs.length} vozes...`);
  const r = spawnSync("python3", [path.join(RAIZ, "tools", "voz.py")], {
    input: JSON.stringify({ modelo: MODELO, vozes: VOZES, envFps: FPS, falas: jobs }),
    encoding: "utf8",
    stdio: ["pipe", "pipe", "inherit"],
    maxBuffer: 64 * 1024 * 1024,
  });
  if (r.status !== 0) throw new Error("Falha ao gerar vozes");
  for (const res of JSON.parse(r.stdout)) cache[res.id] = { ...res, chave: falas.find((f) => f.id === res.id).chave };
  fs.writeFileSync(cacheArq, JSON.stringify(cache));
}

// ---------- 4. linha do tempo ----------
// teaser: <cena> <segundos> -> abre com uma cena rápida da história antes da conversa (formato dos reels que mais passaram da média)
const TEASER = meta.teaser ? { id: meta.teaser.split(/\s+/)[0], dur: parseFloat(meta.teaser.split(/\s+/)[1] || "2") } : null;
// (17/dez, regra do usuário) GAP_TROCA curto: depois da pergunta do Elam, ~1 s e já entra a voz de Deus — não aumentar
const INICIO = (meta.grito_inicial === "sim" ? 0.08 : 0.35) + (TEASER ? TEASER.dur : 0), GAP_MESMO = meta.gap ? +meta.gap : 0.45, GAP_TROCA = meta.gap ? +meta.gap : 0.7, CAUDA = parseFloat(meta.cauda || "3.2");
let t = INICIO;
falas.forEach((f, i) => {
  const v = cache[f.id];
  t += f.pausa || 0;
  f.inicio = +t.toFixed(3);
  f.fim = +(t + v.duracaoFala).toFixed(3);
  f.duracaoAudio = v.duracao;
  f.envelope = v.envelope;
  f.envFps = v.envFps;
  f.frasesInicio = v.frases.map((x) => +(f.inicio + x).toFixed(3));
  f.corte = v.corte || 0;
  const txArq = path.join(RAIZ, "vozes-elevenlabs", epId, f.id + ".palavras.json");
  if (fs.existsSync(txArq)) f.palavrasTx = JSON.parse(fs.readFileSync(txArq, "utf8"));
  // voz acelerada só na fala (ritmo, voz.py): leva os tempos das palavras para a nova linha do tempo
  if (f.palavrasTx && v.mapa && v.mapa.length > 2) {
    const M = v.mapa, ms = (t) => { // t no áudio aparado (após o corte do início)
      for (let k = 1; k < M.length; k++) if (t <= M[k][0] || k === M.length - 1) {
        const [a0, b0] = M[k - 1], [a1, b1] = M[k]; return b0 + (a1 > a0 ? (Math.min(t, a1) - a0) / (a1 - a0) : 0) * (b1 - b0); }
      return t; };
    f.palavrasTx = f.palavrasTx.map((w) => ({ ...w, inicio: +(ms(w.inicio - f.corte) + f.corte).toFixed(3), fim: +(ms(w.fim - f.corte) + f.corte).toFixed(3) }));
  }
  const prox = falas[i + 1];
  t = f.fim + (prox && prox.personagem === f.personagem ? GAP_MESMO : GAP_TROCA);
});
const duracao = +(falas[falas.length - 1].fim + CAUDA + (meta.cena_final ? 0.6 : 0)).toFixed(2);
log(`Duração: ${duracao}s`);

// ---------- 4b. cenas (trocas de cenário) e marcos das cenas de ação ----------
const cenas = TEASER ? [{ id: TEASER.id, inicio: 0 }, { id: cenario, inicio: TEASER.dur }] : [{ id: cenario, inicio: 0 }];
const marcos = {};
falas.forEach((f) => {
  // [cena: x @Palavra] -> a cena entra no meio da fala, na sílaba inicial dessa palavra (pedido do usuário, ep2 "Vitor")
  // [cena2: y @Palavra] -> uma 2ª troca dentro da mesma fala (ep13: culpa -> cruz em "sacrifice")
  for (const cenaTx of [f.cena, f.cena2, f.cena3, f.cena4, f.cena5]) {
    let idCena = cenaTx, tCena = f.inicio - 0.3;
    if (cenaTx && cenaTx.includes("@")) {
      let [id, pal] = cenaTx.split("@").map((x) => x.trim());
      idCena = id;
      // (24/dez) "@palavra +0.35" = corta 0,35 s depois do início da palavra (ex.: no meio do "you")
      let desloc = 0; const md = pal.match(/\s*\+\s*([\d.]+)\s*$/); if (md) { desloc = parseFloat(md[1]) + 0.04; pal = pal.slice(0, md.index).trim(); }
      const nz = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
      // "@Palavra#2" = 2ª ocorrência da palavra na fala
      const [palB, nOc] = pal.split("#"); let oc = parseInt(nOc || "1");
      const w = (f.palavrasTx || []).find((x) => nz(x.texto) === nz(palB) && --oc === 0);
      if (w) tCena = f.inicio + w.inicio - f.corte - 0.04 + desloc;
      else log(`⚠ palavra "${pal}" não encontrada na ${f.id}; a cena entra no começo da fala`);
    }
    if (idCena && idCena !== cenas[cenas.length - 1].id) cenas.push({ id: idCena, inicio: +Math.max(0, tCena).toFixed(3) });
  }
  for (const marcoTx of (f.marco || "").split(";").filter(Boolean)) {
    // (20/dez) [acao: x @Palavra] -> o marco cai na sílaba inicial dessa palavra
    let [nomeM, palM] = marcoTx.split("@").map((x) => x.trim()); let tM = f.inicio, offM = 0;
    // (31/dez) "@palavra +0.4" = deslocamento em segundos depois da palavra
    if (palM) { const mo = palM.match(/^(.*?)\s+([+-]\d+(?:\.\d+)?)$/); if (mo) { palM = mo[1].trim(); offM = parseFloat(mo[2]); } }
    if (palM) {
      const nz = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
      const [palMB, nOcM] = palM.split("#"); let ocM = parseInt(nOcM || "1"); // "@Palavra#2" = 2ª ocorrência
      const w = (f.palavrasTx || []).find((x) => nz(x.texto) === nz(palMB) && --ocM === 0);
      if (w) tM = f.inicio + w.inicio - f.corte - 0.04; else log(`⚠ palavra "${palM}" não encontrada na ${f.id}; o marco fica no começo da fala`);
    }
    marcos[nomeM] = +(tM + offM).toFixed(3);
  }
});
if (meta.cena_final) cenas.push({ id: meta.cena_final, inicio: +(falas[falas.length - 1].fim + 0.45).toFixed(3) });
cenas.forEach((c, i) => (c.fim = i + 1 < cenas.length ? cenas[i + 1].inicio : duracao));
const modsCena = {};
for (const c of cenas) {
  const arq = path.join(RAIZ, "scenes", c.id + ".js");
  if (!fs.existsSync(arq)) throw new Error("Cenário não existe: scenes/" + c.id + ".js");
  modsCena[c.id] ??= await import(pathToFileURL(arq).href);
  if ((modsCena[c.id].perfil.tipo || "dialogo") === "acao" && marcos.inicio === undefined) marcos.inicio = c.inicio;
}
const ehElam = /ELAM/i.test(meta.marca || "");
const transBranca = (c) => !ehElam || !!modsCena[c.id]?.perfil?.biblica;
log("Cenas: " + cenas.map((c) => `${c.id} [${c.inicio.toFixed(1)}–${c.fim.toFixed(1)}s]`).join(" → "));

// ---------- 4c. efeitos sonoros ----------
const durSons = garantirSons(path.join(RAIZ, "assets", "sfx"));
const sons = [];
cenas.forEach((c, i) => {
  // (30/dez) transicao_unica: sim → o som de transição (o "choque") só na 1ª vez
  if (i > 0 && meta.transicao_som !== "nao" && transBranca(c) && !(meta.transicao_unica === "sim" && sons.some((x) => x.som === "transicao"))) sons.push({ som: "transicao", t: Math.max(0, c.inicio - 0.42), vol: 0.5 });
  const mod = modsCena[c.id];
  if (mod.sons) for (const s of mod.sons(marcos, c)) if (s.t < c.fim + 2 && s.t > c.inicio - 1.5) sons.push({ ...s });
});
// (19/dez) efeitos sonoros marcados no roteiro: [som: tosse @quase; cocar @Mas; paginas +0.4]
const nzS = (x) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
const VOL_SOM = { prato: 0.7, badumtss: 0.75, lapis: 0.6, livro: 0.7, tosse: 0.9, cocar: 0.8, paginas: 0.75, gole: 0.85, passos: 0.6, porta: 0.7, bola: 0.7, risadinha: 0.7 };
falas.forEach((f) => {
  if (!f.som) return;
  f.eventos = [];
  for (const item of f.som.split(";").map((x) => x.trim()).filter(Boolean)) {
    const m = item.match(/^([\w-]+)(?:\s+@(\S+))?(?:\s*\+\s*([\d.]+))?$/);
    if (!m) { log(`⚠ som: não entendi "${item}" na ${f.id}`); continue; }
    const [, nome, palavra, atraso] = m;
    if (!durSons[nome]) { log(`⚠ som: assets/sfx/${nome}.wav não existe (${f.id})`); continue; }
    let t = f.inicio;
    if (palavra) {
      const w = (f.palavrasTx || []).find((x) => nzS(x.texto) === nzS(palavra));
      if (w) t = f.inicio + w.inicio - f.corte - 0.08; else log(`⚠ som: palavra "${palavra}" não encontrada na ${f.id}`);
    }
    t += parseFloat(atraso || "0");
    sons.push({ som: nome, t, vol: VOL_SOM[nome] ?? 0.75 });
    f.eventos.push({ som: nome, t: +t.toFixed(3) });
  }
});
sons.forEach((s, i) => {
  const total = durSons[s.som];
  s.id = `som${String(i + 1).padStart(2, "0")}-${s.som}`;
  s.dur = Math.min(total, s.dur ?? total);
  // sons que "crescem" (motor) tocam o FINAL do arquivo, para o pico cair na hora certa
  s.mediaInicio = s.som === "motor-aproxima" ? total - s.dur : 0;
  s.t = +Math.max(0, s.t).toFixed(3);
});

// ---------- 5a. alinhamento com a transcrição (tempo real de cada palavra) ----------
const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
function alinhar(ws, tx, f) {
  // tx: [{texto, inicio, fim}] em segundos do arquivo original; f.corte = trecho cortado no início
  let j = f.txIdx || 0;
  const out = ws.map((w) => {
    const alvo = norm(w.texto);
    if (!alvo) return { ...w, ok: false };
    for (let k = j; k < Math.min(tx.length, j + 5); k++) {
      if (norm(tx[k].texto) === alvo) {
        j = k + 1;
        return { ...w, inicio: +(f.inicio + tx[k].inicio - f.corte).toFixed(3), fim: +(f.inicio + tx[k].fim - f.corte).toFixed(3), ok: true };
      }
    }
    return { ...w, ok: false };
  });
  f.txIdx = j;
  out.forEach((w, k) => {
    if (w.ok) return;
    const ant = out.slice(0, k).reverse().find((x) => x.ok), prox = out.slice(k + 1).find((x) => x.ok);
    if (ant && prox) { w.inicio = ant.fim; w.fim = prox.inicio; } else if (ant) { w.inicio = ant.fim; w.fim = ant.fim + 0.3; }
  });
  return out;
}

// ---------- 5. legendas (frases curtas, até ~6 palavras / 2 linhas) ----------
const legendas = [];
// (24/dez) grito_inicial: sim → a 1ª fala é só um grito de abertura (1 s), sem legenda e sem gancho por cima
const GRITO = meta.grito_inicial === "sim";
falas.forEach((f, fi) => {
  if (GRITO && fi === 0) return;
  f.frasesLegenda.forEach((frase, j) => {
    const ini = f.frasesInicio[j] ?? f.inicio;
    const fimFrase = j + 1 < f.frasesInicio.length ? f.frasesInicio[j + 1] - 0.28 : f.fim;
    const palavras = frase.split(/\s+/);
    const peso = palavras.map((p) => p.replace(/[^\wÀ-ú]/g, "").length + 1.5);
    const total = peso.reduce((a, b) => a + b, 0);
    let acc = ini;
    let ws = palavras.map((p, k) => {
      const d = ((fimFrase - ini) * peso[k]) / total;
      const w = { texto: p, inicio: +acc.toFixed(3), fim: +(acc + d).toFixed(3) };
      acc += d;
      return w;
    });
    if (f.palavrasTx && frase !== RISADA_LEGENDA) ws = alinhar(ws, f.palavrasTx, f);
    let grupo = [];
    const fechar = () => {
      if (grupo.length) legendas.push({ personagem: f.personagem, fala: f.id, palavras: grupo });
      grupo = [];
    };
    // pedido do usuário: legenda em UMA linha só, de largura fixa; quando enche, some e começa a próxima
    const MAX_CHARS = 18;
    ws.forEach((w) => {
      const comEla = [...grupo, w].map((g) => g.texto).join(" ").length;
      if (grupo.length && comEla > MAX_CHARS) fechar();
      grupo.push(w);
    });
    fechar();
  });
});
// pedido do usuário (v2): legenda BEM sincronizada com a voz.
// - cada palavra acende no instante em que é dita (tempos do Scribe; o início das palavras bate com o áudio ±0,05 s);
// - o bloco aparece junto com a 1ª palavra (nunca espera o anterior) e o anterior sai na hora;
// - o fim da palavra é limitado ao fim real do áudio da fala (o Scribe costuma esticar ~0,25 s);
// - depois da última palavra o bloco fica só ~0,4 s (tempo de leitura sem "sobrar" na tela).
const fimDaFala = Object.fromEntries(falas.map((f) => [f.id, f.fim]));
// (01/jan, usuário: "legendas um pouco atrasadas") legenda_adianta: X no roteiro acende cada palavra X s antes
const ADIANTA = parseFloat(meta.legenda_adianta || "0");
if (ADIANTA) legendas.forEach((g) => g.palavras.forEach((w) => { w.inicio = +Math.max(0.05, w.inicio - ADIANTA).toFixed(3); w.fim = +Math.max(w.inicio + 0.05, w.fim - ADIANTA).toFixed(3); }));
legendas.forEach((g) => {
  const fimAudio = fimDaFala[g.fala] ?? Infinity;
  g.palavras.forEach((w, k) => {
    const prox = g.palavras[k + 1];
    w.fim = +Math.min(w.fim, fimAudio, prox ? Math.max(prox.inicio, w.inicio + 0.05) : Infinity).toFixed(3);
  });
  g.inicio = Math.max(0.1, g.palavras[0].inicio - 0.05);
  const ultima = g.palavras[g.palavras.length - 1];
  g.fim = Math.max(ultima.fim + 0.4, g.inicio + 0.8);
});
legendas.forEach((g, i) => {
  const ant = legendas[i - 1];
  if (ant) ant.fim = +Math.min(ant.fim, g.inicio - 0.02).toFixed(3);
  g.inicio = +g.inicio.toFixed(3);
});

// ---------- 6. música com ducking ----------
const musicaSrc = path.resolve(RAIZ, meta.musica || "assets/musica/musica-do-nilo.mp3");
// normaliza a música para um "colchão" de ~-25 LUFS (ajustável: musica_lufs no roteiro)
const alvoLufs = parseFloat(meta.musica_lufs || "-25");
const medida = spawnSync("ffmpeg", ["-hide_banner", "-t", String(Math.ceil(duracao) + 1), "-i", musicaSrc, "-af", "ebur128", "-f", "null", "-"], { encoding: "utf8" }).stderr;
const todasI = [...medida.matchAll(/I:\s+(-?[\d.]+) LUFS/g)];
const lufs = todasI.length ? parseFloat(todasI[todasI.length - 1][1]) : alvoLufs;
const volMusica = Math.pow(10, (alvoLufs - lufs) / 20).toFixed(3);
log("Mixando trilha (música abaixa sob as vozes)...");
const entradas = [], filtrosVoz = [];
falas.forEach((f, i) => {
  entradas.push("-i", path.join(OUT, f.arquivo));
  const ms = Math.round(f.inicio * 1000);
  filtrosVoz.push(`[${i}:a]adelay=${ms}|${ms},aformat=channel_layouts=stereo[v${i}]`);
});
const mixVozes = falas.map((_, i) => `[v${i}]`).join("");
execFileSync("ffmpeg", [
  "-y", "-loglevel", "error", ...entradas,
  "-filter_complex", `${filtrosVoz.join(";")};${mixVozes}amix=inputs=${falas.length}:normalize=0,apad,atrim=0:${duracao}[out]`,
  "-map", "[out]", "-ar", "48000", path.join(OUT, "assets/audio/vozes.wav"),
]);
// (19/dez) faixa só de efeitos sonoros, para o mix-referencia (usado no render em fatias) ter os sons
const sfxWav = path.join(OUT, "assets/audio/sfx.wav");
if (sons.length) {
  const ent = [], fil = [];
  sons.forEach((s, i) => { ent.push("-i", path.join(RAIZ, "assets/sfx", s.som + ".wav")); const ms = Math.round(s.t * 1000);
    fil.push(`[${i}:a]atrim=${s.mediaInicio}:${s.mediaInicio + s.dur},asetpts=N/SR/TB,aresample=48000,aformat=channel_layouts=stereo,volume=${s.vol},adelay=${ms}|${ms}[s${i}]`); });
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...ent, "-filter_complex", `${fil.join(";")};${sons.map((_, i) => `[s${i}]`).join("")}amix=inputs=${sons.length}:normalize=0,apad,atrim=0:${duracao}[out]`, "-map", "[out]", "-ar", "48000", sfxWav]);
} else execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "lavfi", "-i", `anullsrc=r=48000:cl=stereo`, "-t", String(duracao), sfxWav]);
// musica_inicio: segundos a pular no começo da faixa (sem isso, detecta o 1º tom forte sozinho)
const musIni = meta.musica_inicio !== undefined ? (parseFloat(meta.musica_inicio) || 0) : (() => {
  // padrão (regra do usuário, 29/dez): cortar o silêncio/fade do começo, deixando ~1 s de entrada antes do 1º tom forte
  const pcm = execFileSync("ffmpeg", ["-loglevel", "error", "-i", musicaSrc, "-t", "12", "-ac", "1", "-ar", "8000", "-f", "s16le", "-"], { maxBuffer: 1 << 26 });
  const w = 400, db = [];
  for (let i = 0; i + w * 2 <= pcm.length; i += w * 2) { let q = 0; for (let j = 0; j < w; j++) { const x = pcm.readInt16LE(i + j * 2); q += x * x; } db.push(20 * Math.log10(Math.sqrt(q / w) / 32768 + 1e-9)); }
  const resto = db.slice(Math.floor(db.length / 3)).sort((x, y) => x - y), plato = resto[Math.floor(resto.length / 2)];
  const k = db.findIndex(v => v >= plato - 3);
  // começa ~1,1 s antes do 1º tom forte (v2 aprovada pelo usuário, 29/dez: um instante de entrada suave e já vem o tom)
  return k > 0 ? Math.max(0, +(k * 0.05 - 1.1).toFixed(2)) : 0;
})();
// (01/jan, usuário) se a faixa fosse "dar a volta" no fim do vídeo (recomeçar no último segundo), alinha o FIM da música
// com o fim do vídeo: começa um pouco mais adiante e termina na melodia final da própria faixa, sem fade cortando
const musDur = parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", musicaSrc]).toString()) || 0;
let musIniF = musIni, fimNatural = false;
if (meta.musica_final !== "nao" && musDur > 0 && musDur >= duracao && (musIni + duracao > musDur - 0.05 || musDur - duracao < 20)) { musIniF = +(musDur - duracao).toFixed(2); fimNatural = true; console.log(`▸ Música: alinhada pra TERMINAR junto com o vídeo (começa em ${musIniF}s)`); }
else if (musIni) console.log(`▸ Música: pulando ${musIni}s do começo (~1 s antes do 1º tom forte)`);
execFileSync("ffmpeg", [
  "-y", "-loglevel", "error", "-stream_loop", "-1", "-i", musicaSrc, "-i", path.join(OUT, "assets/audio/vozes.wav"), "-i", sfxWav,
  "-filter_complex",
  `[0:a]atrim=${musIniF}:${musIniF + duracao},asetpts=N/SR/TB,aresample=48000,volume=${volMusica},afade=t=in:d=${musIniF > 0 ? (fimNatural ? 0.6 : 0.12) : 1.2}${fimNatural ? '' : `,afade=t=out:st=${(duracao - 2.6).toFixed(2)}:d=2.6`}[m];` +
    `[1:a]asplit=2[sc][vz];[m][sc]sidechaincompress=threshold=0.04:ratio=3:attack=80:release=900:makeup=1[md];` +
    `[md]asplit=2[mo][mm];[mm][vz][2:a]amix=inputs=3:normalize=0[mix]`,
  "-map", "[mo]", path.join(OUT, "assets/audio/musica.wav"),
  "-map", "[mix]", path.join(OUT, "mix-referencia.wav"),
]);

// ---------- 7. copiar engine + bibliotecas para o projeto ----------
const copiar = (de, para) => fs.cpSync(path.join(RAIZ, de), path.join(OUT, para), { recursive: true });
for (const d of ["engine", "characters", "scenes", "cameras", "props"]) {
  fs.rmSync(path.join(OUT, "assets", d), { recursive: true, force: true });
  copiar(d, `assets/${d}`);
}
fs.mkdirSync(path.join(OUT, "assets/sfx"), { recursive: true });
for (const n of new Set(sons.map((s) => s.som))) copiar(`assets/sfx/${n}.wav`, `assets/sfx/${n}.wav`);
const T = "node_modules/three";
fs.mkdirSync(path.join(OUT, "assets/lib/three/addons"), { recursive: true });
copiar(`${T}/build/three.module.js`, "assets/lib/three/three.module.js");
for (const d of ["postprocessing", "shaders", "geometries", "objects", "math"]) copiar(`${T}/examples/jsm/${d}`, `assets/lib/three/addons/${d}`);
copiar("node_modules/gsap/dist/gsap.min.js", "assets/lib/gsap.min.js");

// ---------- 8. index.html (composição HyperFrames) ----------
const episodio = {
  titulo: meta.titulo || epId,
  largura: W, altura: H, fps: FPS, duracao,
  cenario, cenas, marcos,
  expressaoInicial: meta.expressao_inicial || "curioso",
  teaser: !!TEASER,
  expressaoFinal: meta.expressao_final || "pensativo",
  // "sem_livros: sim" no roteiro tira a pilha de livros ao lado do Miguel (ilha)
  semLivros: /^(sim|yes|true|1)$/i.test(meta.sem_livros || ""),
  // "ilha_redonda: sim" deixa a ilha com as peças arredondadas (padrão dos vídeos novos, 10/dez/2026)
  ilhaRedonda: /^(sim|yes|true|1)$/i.test(meta.ilha_redonda || ""),
  personagens: usados.map((id) => ({ id, tipo: perfilDe[id].tipo })),
  falas: falas.map((f) => ({
    id: f.id, personagem: f.personagem, texto: f.texto, emocao: f.emocao, gesto: f.gesto, camera: f.camera, olhar: f.olhar,
    reacao: f.reacao, reacaoT: tempoDaReacao(f), inicio: f.inicio, fim: f.fim, envelope: f.envelope, envFps: f.envFps, eventos: f.eventos || null,
    // pontos bons para trocar de ângulo dentro da fala (quando a legenda muda de frase)
    cortes: legendas.filter((g) => g.fala === f.id).slice(1).map((g) => g.palavras[0].inicio),
  })),
};

// instante em que a reação começa, quando marcada numa palavra ({Miguel: comovido @want})
function tempoDaReacao(f) {
  if (!f.reacaoPalavra) return null;
  const norm = (x) => x.toLowerCase().replace(/[^a-zà-ú0-9]/g, "");
  const ws = legendas.filter((g) => g.fala === f.id).flatMap((g) => g.palavras);
  const r = {};
  for (const [id, w] of Object.entries(f.reacaoPalavra)) {
    const achou = ws.find((x) => norm(x.texto) === norm(w));
    if (!achou) { console.error(`✗ ${f.id}: palavra "${w}" da reação não encontrada`); process.exit(1); }
    r[id] = +achou.inicio.toFixed(3);
  }
  return r;
}

const audios = [
  `<audio id="musica" class="clip" src="assets/audio/musica.wav" data-start="0" data-duration="${duracao}" data-track-index="10" data-volume="1"></audio>`,
  ...falas.map((f) => `<audio id="${f.id}" class="clip" src="${f.arquivo}" data-start="${f.inicio}" data-duration="${f.duracaoAudio}" data-track-index="11" data-volume="1"></audio>`),
  ...sons.map((s) => `<audio id="${s.id}" class="clip" src="assets/sfx/${s.som}.wav" data-start="${s.t}" data-duration="${s.dur.toFixed(2)}" data-media-start="${s.mediaInicio.toFixed(2)}" data-track-index="12" data-volume="${s.vol}"></audio>`),
].join("\n    ");

// Legenda: etiqueta de quem fala + frase em "karaokê" (estilo da referência)
const grupos = legendas.map((g, i) => {
  const p = perfilDe[g.personagem];
  const ws = g.palavras.map((w, k) => `<span class="w" id="l${i}w${k}">${esc(w.texto)}</span>`).join(" ");
  return `<div id="leg${i}" class="clip legenda" data-start="${g.inicio.toFixed(2)}" data-duration="${(g.fim - g.inicio).toFixed(2)}" data-track-index="3"><div class="caixa"><span class="quem"${p.etiqueta ? ` style="background:${p.etiqueta.fundo};color:${p.etiqueta.texto}"` : ""}>${esc(nomeDe(p).toUpperCase())}</span><span class="t">${ws}</span></div></div>`;
}).join("\n    ");

// Título-gancho do começo: *palavra* = destaque vermelho
const gancho = meta.gancho || "";
// (21/dez) Elam: o gancho fica na tela desde o 1º quadro até o fim da 1ª fala (+0,6 s) — tempo pra ler, até depois do zoom no Elam
const ganchoFim = meta.gancho_fim ? +meta.gancho_fim : /ELAM/i.test(meta.marca || "") && falas[0] ? Math.min(falas[0].fim + 0.6, (falas[1]?.inicio ?? falas[0].fim + 1) - 0.1) : Math.min(3.2 + (TEASER ? TEASER.dur : 0), (falas[1]?.inicio ?? 3.2) - 0.3);
const ganchoIni = GRITO && falas[1] ? (cenas.find((c) => c.inicio > falas[0].inicio + 0.2)?.inicio ?? Math.max(0, falas[1].inicio - 0.15)) : 0; // (24/dez) o gancho entra junto com a cena do Elam
const ganchoFimR = GRITO && falas[1] ? Math.min(falas[1].fim + 0.6, (falas[2]?.inicio ?? falas[1].fim + 1) - 0.1) : ganchoFim;
// (24/dez) LEGENDA DE IMPACTO no grito de abertura: palavras grandes, amarelas com contorno preto, que "pulam" uma a uma
const gritoW = GRITO && meta.grito_legenda === "sim" && falas[0] ?  // (24/dez) o usuário preferiu SEM legenda no grito: só com grito_legenda: sim
  (falas[0].palavrasTx || []).map((w) => ({ texto: w.texto.toUpperCase(), t: +(falas[0].inicio + w.inicio - (falas[0].corte || 0)).toFixed(3) })) : [];
const gritoFim = GRITO ? (cenas.find((c) => c.inicio > (falas[0]?.inicio ?? 0) + 0.2)?.inicio ?? (falas[0]?.fim ?? 0)) : 0;
const gritoHtml = gritoW.length ? `<div id="grito" class="clip" data-start="0" data-duration="${gritoFim.toFixed(2)}" data-track-index="7">${gritoW.map((w, k) => `<span class="gw" id="gw${k}">${esc(w.texto)}</span>`).join(" ")}</div>` : "";
const ganchoHtml = gancho
  ? `<div id="gancho" class="clip" data-start="${ganchoIni.toFixed(2)}" data-duration="${(ganchoFimR - ganchoIni).toFixed(2)}" data-track-index="4"><div class="t">${esc(gancho).replace(/\*([^*]+)\*/g, "<em>$1</em>")}</div></div>`
  : "";
const marca = meta.marca || (IDIOMA === "pt" ? "ELAM & DEUS" : "ELAM & GOD");
const marcaHtml = `<div id="marca" class="clip" data-start="0" data-duration="${duracao}" data-track-index="5"><span>${esc(marca)}</span></div>`;

// versículos (KJV) abaixo da marca, SÓ a citação (ex.: "Genesis 37:3 (KJV)", pedido do usuário): entram na fala marcada e saem quando a cena muda (ou no próximo versículo)
const versos = [];
const nzV = (x) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
falas.forEach((f) => {
  for (const vx of [f.versiculo, f.versiculo2]) {
    if (!vx) continue;
    let [ref, ...resto] = vx.split("|");
    let texto = resto.join("|").trim(), ini = Math.max(0, f.inicio - 0.15);
    const m = texto.match(/\s@(\S+)$/);
    if (m) {
      texto = texto.slice(0, m.index).trim();
      const w = (f.palavrasTx || []).find((x) => nzV(x.texto) === nzV(m[1]));
      if (w) ini = f.inicio + w.inicio - f.corte - 0.1; else log(`⚠ versículo: palavra "${m[1]}" não encontrada na ${f.id}`);
    }
    const cenaAtual = cenas.filter((c) => c.inicio <= ini + 0.2).pop();
    if (versos.length && versos[versos.length - 1].fim > ini) versos[versos.length - 1].fim = ini;
    versos.push({ ref: ref.trim(), texto, inicio: ini, fim: cenaAtual ? cenaAtual.fim : f.fim + 1 });
  }
});
const versosHtml = versos.map((v, i) =>
  `<div id="verso${i}" class="clip verso" data-start="${v.inicio.toFixed(2)}" data-duration="${(v.fim - v.inicio).toFixed(2)}" data-track-index="7"><div class="caixa"><span class="vr">${esc(v.ref)}${/^nenhuma$/i.test(meta.versao||"") ? "" : ` (${meta.versao || "KJV"})`}</span></div></div>`
).join("\n    ");

// letreiro: palavra "digitada" bem rápido no meio da tela, com fundo escurecido, e depois volta pra cena
const letreiros = [];
falas.forEach((f) => {
  if (!f.letreiro) return;
  let texto = f.letreiro.trim(), ini = f.inicio;
  const m = texto.match(/\s@(\S+)$/);
  if (m) {
    texto = texto.slice(0, m.index).trim();
    const w = (f.palavrasTx || []).find((x) => nzV(x.texto) === nzV(m[1]));
    if (w) ini = f.inicio + w.inicio - f.corte - 0.05; else log(`⚠ letreiro: palavra "${m[1]}" não encontrada na ${f.id}`);
  }
  const dig = 0.045 * texto.length;
  letreiros.push({ texto, inicio: ini, dig, fim: ini + dig + 1.5 });
});
const letreirosHtml = letreiros.map((l, i) =>
  `<div id="letr${i}" class="clip letreiro" data-start="${l.inicio.toFixed(2)}" data-duration="${(l.fim - l.inicio).toFixed(2)}" data-track-index="8"><div class="fundo"></div><div class="t">${[...l.texto].map((ch, k) => `<span id="letr${i}c${k}">${esc(ch)}</span>`).join("")}<span class="cursor" id="letr${i}cur">|</span></div></div>`
).join("\n    ");

// clarão rápido nas trocas de cena (entrada/saída do flashback)
// (21/dez) no ELAM: clarão branco + som SÓ ao cortar para um exemplo BÍBLICO (perfil.biblica); as outras trocas são corte seco
const flashes = cenas.slice(1).map((c, i) => !transBranca(c) ? "" :
  `<div id="flash${i}" class="clip flash" data-start="${Math.max(0, c.inicio - 0.06).toFixed(2)}" data-duration="0.4" data-track-index="6"><div class="luz"></div></div>`
).join("\n    ");

const finalTxt = meta.final || "";
const fimIni = +(falas[falas.length - 1].fim + 1.0).toFixed(2);
const finalHtml = finalTxt
  ? `<div id="fim" class="clip" data-start="${fimIni}" data-duration="${(duracao - fimIni).toFixed(2)}" data-track-index="4"><span class="t">${esc(finalTxt)}</span></div>`
  : "";

// (13/dez) LEGENDA mais legível no céu escuro do Elam: `legenda:` no roteiro ou LEGENDA= (contorno | caixa | vermelho)
const LEG = (meta.legenda || process.env.LEGENDA || "").toLowerCase();
function estiloLegenda() {
  const grande = `.legenda { top: 1260px; padding: 0 60px; }
    .legenda .quem { font-size: 36px; padding: 7px 18px 6px; border-radius: 7px; }
    .legenda .t { white-space: normal; max-width: 960px; font-family: "Montserrat", sans-serif; font-weight: 900; font-size: 100px; line-height: 1.06; letter-spacing: 0.005em; }`;
  if (LEG === "contorno" || LEG === "vermelho") return grande + `
    .legenda .t { color: #fff; -webkit-text-stroke: 18px #000; paint-order: stroke fill;
      text-shadow: 0 7px 0 #000, 0 0 34px rgba(0,0,0,0.9), 0 0 70px rgba(0,0,0,0.6); }
    .legenda .w.on { color: #ff3b30; }`;
  if (LEG === "caixa") return grande + `
    .legenda .t { color: #fff; -webkit-text-stroke: 0; padding: 14px 30px 18px; border-radius: 22px;
      background: rgba(8,6,22,0.74); box-shadow: 0 10px 40px rgba(0,0,0,0.55); text-shadow: 0 3px 0 rgba(0,0,0,0.5); }`;
  return "";
}
// (13/dez) GANCHO mais legível no céu escuro do Elam: `gancho_estilo:` no roteiro ou GANCHO= (contorno | caixa | tarja)
// ✅ (13/dez) padrão do ELAM = "contorno" (estilo A aprovado); vídeos do Miguel ficam como eram
const GAN = (meta.gancho_estilo || process.env.GANCHO || (/ELAM/i.test(meta.marca || "") ? "fino" : "")).toLowerCase();
function estiloGancho() {
  const base = `#gancho { top: 235px; padding: 0 70px; }
    #gancho .t { display: inline-block; font-size: 84px; line-height: 1.06; letter-spacing: 0.005em; }`;
  // (14/dez; desde 21/dez o padrão é "fino") estilo "puro": só a letra (branca, palavra-chave vermelha), SEM contorno e sem sombra
  if (GAN === "puro") return base + `
    #gancho .t { color: #fff; -webkit-text-stroke: 0; text-shadow: none; background: none; box-shadow: none; }
    #gancho em { color: #ff2d24; -webkit-text-stroke: 0; text-shadow: none; }`;
  // (21/dez) padrão do ELAM = "fino": a letra do "puro" (mesmo tamanho) com um CONTORNO preto fino + sombra suave, pra ler em qualquer fundo
  if (GAN === "fino") return base + `
    #gancho .t { color: #fff; -webkit-text-stroke: 9px #000; paint-order: stroke fill;
      text-shadow: 0 4px 0 #000, 0 0 18px rgba(0,0,0,0.85); background: none; box-shadow: none; }
    #gancho em { color: #ff2d24; }`;
  if (GAN === "contorno") return base + `
    #gancho .t { color: #fff; -webkit-text-stroke: 14px #000; paint-order: stroke fill;
      text-shadow: 0 7px 0 #000, 0 0 30px rgba(0,0,0,0.95), 0 0 70px rgba(0,0,0,0.7); }
    #gancho em { color: #ff2d24; }`;
  if (GAN === "caixa") return base + `
    #gancho .t { color: #fff; padding: 22px 34px 26px; border-radius: 26px; background: rgba(6,5,18,0.78);
      box-shadow: 0 12px 44px rgba(0,0,0,0.6); text-shadow: 0 3px 0 rgba(0,0,0,0.6); }
    #gancho em { color: #ff3b30; }`;
  if (GAN === "tarja") return base + `
    #gancho .t { color: #fff; -webkit-text-stroke: 12px #000; paint-order: stroke fill;
      text-shadow: 0 6px 0 #000, 0 0 30px rgba(0,0,0,0.9); }
    #gancho em { color: #fff; -webkit-text-stroke: 0; text-shadow: none; background: #e8241b; padding: 0 16px 4px;
      border-radius: 12px; box-shadow: 0 8px 0 #7a0e0a, 0 10px 30px rgba(0,0,0,0.6); display: inline-block; margin: 6px 4px; }`;
  return "";
}
const tweens = [];
legendas.forEach((g, i) => {
  tweens.push(`tl.fromTo("#leg${i} .caixa",{opacity:0,y:10},{opacity:1,y:0,duration:0.1,ease:"power2.out"},${g.inicio.toFixed(3)});`);
  // (24/dez, pedido do usuário) a frase inteira aparece TRANSLÚCIDA (dá pra ler antes) e cada palavra fica BRANCA quando é falada,
  // no mesmo tempo de antes, com o pequeno "pulo"
  g.palavras.forEach((w, k) => tweens.push(`tl.fromTo("#l${i}w${k}",{opacity:0.42,scale:0.94},{opacity:1,scale:1,duration:0.07,ease:"power2.out"},${Math.max(w.inicio - 0.03, g.inicio).toFixed(3)});`));
  if (LEG === "vermelho") g.palavras.forEach((w, k) => {
    const ini = Math.max(w.inicio - 0.03, g.inicio), prox = g.palavras[k + 1] ? Math.max(g.palavras[k + 1].inicio - 0.03, g.inicio) : g.fim;
    tweens.push(`tl.set("#l${i}w${k}",{color:"#ff3b30"},${ini.toFixed(3)});`, `tl.set("#l${i}w${k}",{color:"#ffffff"},${prox.toFixed(3)});`);
  });
  tweens.push(`tl.to("#leg${i} .caixa",{opacity:0,duration:0.08,ease:"power2.in"},${(g.fim - 0.09).toFixed(3)});`);
});
gritoW.forEach((w, k) => {
  const rot = [-6, 4, -3][k % 3];
  tweens.push(`tl.fromTo("#gw${k}",{opacity:0,scale:2.4,rotation:${rot * 2}},{opacity:1,scale:1,rotation:${rot},duration:0.12,ease:"back.out(3)"},${Math.max(0, w.t - 0.02).toFixed(3)});`);
  tweens.push(`tl.to("#gw${k}",{x:"+=6",yoyo:true,repeat:5,duration:0.03},${(w.t + 0.12).toFixed(3)});`);
});
if (gancho) {
  // (24/dez, regra do usuário) no ELAM o título-gancho já está na tela no 1º quadro, SEM animação de entrada (sem salto);
  // gancho_fixo: nao volta à animação antiga; gancho_fixo: sim liga o fixo também fora do Elam
  const ganchoFixo = /^(sim|s|yes|1|true)$/i.test(String(meta.gancho_fixo || "").trim()) || (/ELAM/i.test(meta.marca || "") && !/^(nao|não|n|no|0|false)$/i.test(String(meta.gancho_fixo || "").trim()));
  if (!ganchoFixo) tweens.push(/ELAM/i.test(meta.marca || "") ? `tl.fromTo("#gancho .t",{opacity:0,scale:0.35,y:-60},{opacity:1,scale:1,y:0,duration:0.5,ease:"back.out(2.6)"},${ganchoIni.toFixed(3)});` : /* (24/dez) o gancho entra com um SALTINHO */ `tl.fromTo("#gancho .t",{opacity:0,scale:0.9},{opacity:1,scale:1,duration:0.25,ease:"back.out(2)"},0);`); // Elam: já aparece no 1º quadro
  tweens.push(`tl.to("#gancho .t",{opacity:0,y:-20,duration:0.25,ease:"power2.in"},${(ganchoFimR - 0.27).toFixed(3)});`);
}
cenas.slice(1).forEach((c, i) => {
  if (transBranca(c)) tweens.push(`tl.fromTo("#flash${i} .luz",{opacity:0.85},{opacity:0,duration:0.36,ease:"power2.out"},${Math.max(0, c.inicio - 0.06).toFixed(3)});`);
});
versos.forEach((v, i) => {
  tweens.push(`tl.fromTo("#verso${i} .caixa",{opacity:0,y:-8},{opacity:1,y:0,duration:0.35,ease:"power2.out"},${v.inicio.toFixed(3)});`);
  tweens.push(`tl.to("#verso${i} .caixa",{opacity:0,duration:0.2,ease:"power2.in"},${Math.max(v.inicio + 0.4, v.fim - 0.22).toFixed(3)});`);
});
letreiros.forEach((l, i) => {
  tweens.push(`tl.fromTo("#letr${i} .fundo",{opacity:0},{opacity:1,duration:0.15,ease:"power1.out"},${l.inicio.toFixed(3)});`);
  [...l.texto].forEach((_, k) => tweens.push(`tl.set("#letr${i}c${k}",{display:"inline"},${(l.inicio + 0.08 + k * 0.045).toFixed(3)});`));
  tweens.push(`tl.fromTo("#letr${i}cur",{opacity:1},{opacity:0,duration:0.01,repeat:6,yoyo:true,repeatDelay:0.18},${(l.inicio + 0.08 + l.dig).toFixed(3)});`);
  tweens.push(`tl.to("#letr${i}",{opacity:0,duration:0.25,ease:"power2.in"},${(l.fim - 0.27).toFixed(3)});`);
});
if (finalTxt) tweens.push(`tl.fromTo("#fim .t",{opacity:0,y:16},{opacity:1,y:0,duration:0.9,ease:"power3.out"},${fimIni});`);

const html = `<!doctype html>
<html lang="${IDIOMA === "pt" ? "pt-BR" : IDIOMA}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=${W}, height=${H}" />
  <title>${esc(episodio.titulo)}</title>
  <script>window.ELAM_CEU = ${JSON.stringify(meta.ceu || process.env.CEU || "")}; window.ELAM_LUZ = ${JSON.stringify(meta.luz || process.env.LUZ || "")}; window.ELAM_MOLETOM = ${JSON.stringify(meta.moletom || process.env.MOLETOM || "")}; window.ELAM_ARV2 = ${JSON.stringify(process.env.ARV2 || "")}; window.ELAM_DOF = ${JSON.stringify(meta.desfoque || process.env.DOF || "")}; window.ELAM_VISUAL = ${JSON.stringify(meta.visual || process.env.VISUAL || "")}; window.ELAM_DEFRENTE = ${JSON.stringify((meta.frente || process.env.FRENTE || "") === "sim")};  window.ELAM_ABERTURA = ${JSON.stringify(meta.abertura || "")}; window.ELAM_OLHAR_ABERTURA = ${JSON.stringify(meta.olhar_abertura || "")}; ${meta.boneco ? `window.ELAM_BONECO = ${JSON.stringify(meta.boneco)};` : ""} window.ELAM_CICLO = ${JSON.stringify(meta.planos || "")}; window.ELAM_SENTADO = ${JSON.stringify(meta.sentado || process.env.SENTADO || "")}; window.ELAM_CARRO = ${JSON.stringify(meta.carro || "")}; window.ELAM_EXPRESSIVO = ${JSON.stringify((meta.expressivo || "") === "sim")}; window.ELAM_CABECA_FIXA = ${JSON.stringify((meta.cabeca_fixa || "") === "sim")}; window.ELAM_SEM_COSTAS = ${JSON.stringify((meta.sem_costas || "") === "sim")}; window.ELAM_GORRO = ${JSON.stringify((meta.gorro || "") === "sim")}; window.ELAM_OLHA_CAMERA = ${JSON.stringify((meta.olha_camera || "") === "sim")}; window.ELAM_VIVO = ${JSON.stringify((meta.vivo || (String(meta.marca || "").toUpperCase().includes("ELAM") ? "sim" : "")) === "sim")};</script>
  <script src="assets/lib/gsap.min.js"></script>
  <script type="importmap">
    { "imports": { "three": "./assets/lib/three/three.module.js", "three/addons/": "./assets/lib/three/addons/" } }
  </script>
  <style>
    html, body { margin: 0; background: #0b0820; }
    #root { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; background: #0b0820; font-family: "Roboto", sans-serif; }
    #palco { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; display: block; }
    .legenda { position: absolute; left: 0; top: 1300px; width: ${W}px; padding: 0 70px; box-sizing: border-box; text-align: center; z-index: 5; }
    .legenda .caixa { display: inline-flex; flex-direction: column; align-items: center; gap: 12px; }
    .legenda .quem { display: inline-block; font-weight: 700; font-size: 30px; letter-spacing: 0.12em;
      color: #1a1405; background: #f2c230; padding: 6px 16px 5px; border-radius: 5px; }
    .legenda .t { display: block; white-space: nowrap; font-weight: 900; font-size: 74px; line-height: 1.14; color: #fff;
      -webkit-text-stroke: 9px #0d0a14; paint-order: stroke fill;
      text-shadow: 0 5px 0 rgba(0,0,0,0.55), 0 8px 26px rgba(0,0,0,0.6); }
    .legenda .w { display: inline-block; }
    ${estiloLegenda()}
    #marca { position: absolute; left: 0; top: 165px; width: ${W}px; text-align: center; z-index: 6; }
    #marca span { font-family: "Montserrat", sans-serif; font-weight: 700; font-size: 26px; letter-spacing: 0.42em; color: #e9c77a;
      text-shadow: 0 2px 8px rgba(0,0,0,0.6); }
    .letreiro { position: absolute; inset: 0; z-index: 9; display: flex; align-items: center; justify-content: center; }
    .letreiro .fundo { position: absolute; inset: 0; background: rgba(8,6,20,0.62); }
    .letreiro .t { position: relative; font-family: "Montserrat", sans-serif; font-weight: 900; font-size: 128px; letter-spacing: 0.02em; color: #ffffff;
      text-shadow: 0 0 28px rgba(255,255,255,0.35), 0 6px 0 rgba(0,0,0,0.35); }
    .letreiro .t span { display: none; }
    .letreiro .t .cursor { display: inline; }
    .letreiro .cursor { color: #F2C230; font-weight: 400; margin-left: 6px; }
    .verso { position: absolute; left: 0; top: 215px; width: ${W}px; padding: 0 80px; box-sizing: border-box; text-align: center; z-index: 6; }
    .verso .caixa { display: inline-flex; flex-direction: column; align-items: center; gap: 8px; padding: 14px 22px 12px; border-radius: 14px;
      background: rgba(12,9,24,0.55); opacity: 0; }
    .verso .vt { font-family: Georgia, "Times New Roman", serif; font-style: italic; font-size: 39px; line-height: 1.26; color: #fff6e2;
      text-shadow: 0 2px 6px rgba(0,0,0,0.6); }
    .verso .vr { font-family: "Montserrat", sans-serif; font-weight: 800; font-size: 38px; letter-spacing: 0.06em; color: #ffffff;
      text-shadow: 0 2px 8px rgba(0,0,0,0.7); }
    #grito { position: absolute; left: 0; top: 1180px; width: ${W}px; text-align: center; z-index: 8; font-family: 'Montserrat', 'Arial Black', sans-serif; font-weight: 900; }
    #grito .gw { display: inline-block; font-size: 140px; line-height: 1; color: #FFD43B; -webkit-text-stroke: 14px #000; paint-order: stroke fill;
      text-shadow: 0 10px 0 #000, 0 0 40px rgba(0,0,0,0.8); opacity: 0; margin: 0 10px; transform-origin: 50% 70%; }
    #grito .gw:last-child { color: #FF3B30; }
    #gancho { position: absolute; left: 0; top: 250px; width: ${W}px; padding: 0 120px; box-sizing: border-box; text-align: center; z-index: 6; }
    #gancho .t { font-family: "Montserrat", sans-serif; font-weight: 900; font-size: 62px; line-height: 1.08; color: #fff; text-transform: uppercase;
      text-shadow: 0 5px 0 rgba(0,0,0,0.25), 0 10px 30px rgba(0,0,0,0.55); }
    #gancho em { font-style: normal; color: #ff3b30; }
    ${estiloGancho()}
    .flash { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; z-index: 8; pointer-events: none; }
    .flash .luz { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; background: #fff; opacity: 0; }
    #fim { position: absolute; left: 0; top: 1300px; width: ${W}px; text-align: center; z-index: 6; }
    #fim .t { display: inline-block; font-family: "Montserrat", sans-serif; font-weight: 900; font-size: 54px; letter-spacing: 0.08em; color: #ffe7a3;
      text-shadow: 0 4px 18px rgba(0,0,0,0.6); }
  </style>
</head>
<body>
  <div id="root" data-composition-id="root" data-width="${W}" data-height="${H}" data-start="0" data-duration="${duracao}" data-fps="${FPS}">
    <canvas id="palco" width="${W}" height="${H}"></canvas>
    ${audios}
    ${marcaHtml}
    ${ganchoHtml}
    ${gritoHtml}
    ${versosHtml}
    ${letreirosHtml}
    ${grupos}
    ${flashes}
    ${finalHtml}
  </div>
  <script>
    window.__EPISODIO = ${JSON.stringify(episodio)};
    window.__hf = window.__hf || {};
    window.__hf.buildReady = window.__hf.buildReady || {};
    window.__hf.buildReady["palco3d"] = new Promise(function (ok) { window.__palcoPronto = ok; });
    var tl = gsap.timeline({ paused: true });
    ${tweens.join("\n    ")}
    window.__timelines = window.__timelines || {};
    window.__timelines["root"] = tl;
  </script>
  <script type="module">
    import { iniciar } from "./assets/engine/runtime.js";
    const motor = await iniciar(window.__EPISODIO, document.getElementById("palco"), "../");
    window.__motor = motor;
    window.addEventListener("hf-seek", (e) => motor.render(e.detail.time));
    motor.render(0);
    window.__palcoPronto();
  </script>
</body>
</html>
`;
fs.writeFileSync(path.join(OUT, "index.html"), html);
fs.writeFileSync(
  path.join(OUT, "linha-do-tempo.json"),
  JSON.stringify({ duracao, cenas, marcos, sons, falas: episodio.falas.map(({ envelope, ...f }) => f), legendas }, null, 2)
);
log(`Projeto HyperFrames: ${path.relative(RAIZ, OUT)}/index.html`);

// ---------- 9. render ----------
if (!semRender) {
  const saida = path.join(RAIZ, "out", `${epId}.mp4`);
  log(`Renderizando (${qualidade}) -> ${path.relative(RAIZ, saida)}`);
  const r = spawnSync("npx", ["--prefix", RAIZ, "hyperframes", "render", "-o", saida, "-q", qualidade, "-f", String(FPS)], { cwd: OUT, stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status || 1);
  log("Pronto:", saida);
}
