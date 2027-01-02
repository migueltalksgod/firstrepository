// Parser do roteiro (.txt simples).
//
// Formato:
//   titulo: Perdão no último segundo         <- cabeçalho "chave: valor" (opcional)
//   cenario: ilha-flutuante
//   musica: assets/musica/musica-do-nilo.mp3
//
//   Miguel (curioso): Pai, se eu pedir perdão...   <- Personagem (emoção): fala
//   Deus: (risos) Você é bem esperto, não é?       <- (risos) no início = ação
//   Deus: Se for de coração, vale. {Miguel: surpresa}   <- {Quem: reação} de quem escuta
//   [camera: close]                                <- força o plano da PRÓXIMA fala
//   [pausa: 1.2]                                   <- silêncio extra antes da próxima fala
//   [voz: velocidade=0.85, estabilidade=0.5]       <- ajusta a voz (ElevenLabs) só da próxima fala
//   [cena: rua-bicicleta]                          <- troca de cenário a partir da próxima fala
//   [acao: queda]                                  <- marca um momento da coreografia da cena de ação
//   [cena: ilha-flutuante]  (depois da última fala) <- volta para esse cenário no final
//   # comentário
const CABECALHO = /^([a-zà-ú_ ]+):\s*(.+)$/i;
const FALA = /^([A-Za-zÀ-ú][\wÀ-ú ]*?)\s*(?:\(([^)]+)\))?\s*:\s*(.+)$/;
const DIRETIVA = /^\[(\w+)\s*:\s*([^\]]+)\]$/;

export function lerRoteiro(texto, personagensConhecidos) {
  const conhecidos = new Map(personagensConhecidos.flatMap((p) => [p.nome, ...(p.aliases || []), ...Object.values(p.nomes || {})].map((n) => [n.toLowerCase(), p.id])));
  const meta = {};
  const falas = [];
  let pendente = {};
  let corpoComecou = false;
  for (const bruta of texto.split(/\r?\n/)) {
    const linha = bruta.trim();
    if (!linha || linha.startsWith("#")) continue;
    const d = linha.match(DIRETIVA);
    if (d) {
      const kD = d[1].toLowerCase();
      // (20/dez) várias [acao: x @Palavra] antes da mesma fala se acumulam (separadas por ";")
      pendente[kD] = (kD === "acao" || kD === "marco") && pendente[kD] ? pendente[kD] + ";" + d[2].trim() : d[2].trim();
      continue;
    }
    const f = linha.match(FALA);
    if (f && conhecidos.has(f[1].trim().toLowerCase())) {
      corpoComecou = true;
      let fala = f[3].trim();
      let acao = null;
      const a = fala.match(/^\(([^)]+)\)\s*(.*)$/);
      if (a) {
        acao = a[1].trim().toLowerCase();
        // risada em inglês: (laughs), (light laughter), (chuckles)…
        if (/^(laughs?|light laughter|laughter|chuckles?|risos?)$/.test(acao)) acao = "risos";
        fala = a[2].trim();
      }
      const reacao = {};
      const reacaoPalavra = {}; // {Miguel: comovido @want} -> a reação começa na palavra "want"
      fala = fala
        .replace(/\{([^:}]+):\s*([^}]+)\}/g, (_, quem, emo) => {
          const id = conhecidos.get(quem.trim().toLowerCase());
          if (id) {
            const [e, w] = emo.split("@");
            reacao[id] = e.trim();
            if (w) reacaoPalavra[id] = w.trim().toLowerCase();
          }
          return "";
        })
        .trim();
      falas.push({
        personagem: conhecidos.get(f[1].trim().toLowerCase()),
        emocao: f[2]?.trim() || (acao === "risos" ? "risada" : null),
        acao,
        texto: fala,
        reacao: Object.keys(reacao).length ? reacao : null,
        reacaoPalavra: Object.keys(reacaoPalavra).length ? reacaoPalavra : null,
        camera: pendente.camera || null,
        cena: pendente.cena || null, // troca de cenário a partir desta fala
        cena2: pendente.cena2 || null, // [cena2: x @Palavra] -> 2ª troca no meio da mesma fala
        cena3: pendente.cena3 || null, // [cena3: x @Palavra] -> 3ª troca no meio da mesma fala (ep07b)
        cena4: pendente.cena4 || null,
        cena5: pendente.cena5 || null,
        marco: pendente.acao || pendente.marco || null, // momento da coreografia da cena de ação
        gesto: pendente.gesto || null,
        // [olhar: frente>deus] -> para onde o Miguel olha nesta fala (sequência dividida no tempo)
        olhar: pendente.olhar || null,
        // [voz: velocidade=0.85, estabilidade=0.5, estilo=0.3, modelo=eleven_v4]
        vozAjuste: pendente.voz
          ? Object.fromEntries(pendente.voz.split(",").map((kv) => kv.split("=").map((x) => x.trim())).map(([k, v]) => [k, isNaN(+v) ? v : +v]))
          : null,
        pausa: pendente.pausa ? parseFloat(pendente.pausa) : 0,
        // [versiculo: Genesis 37:3 | texto] -> versículo na tela, abaixo da marca, até o fim da cena (pedido do usuário, ep15)
        versiculo: pendente.versiculo || null,
        versiculo2: pendente.versiculo2 || null, // 2º versículo na mesma fala: [versiculo2: Ref | texto @Palavra]
        // [letreiro: Depression @depression] -> a palavra é "digitada" rápido no meio da tela e some (pedido do usuário, en22)
        letreiro: pendente.letreiro || null,
        // (19/dez) [som: tosse @quase; cocar @Mas; paginas] -> efeito sonoro na palavra marcada (sem @ = começo da fala; +0.5 = atraso)
        som: pendente.som || null,
      });
      pendente = {};
      continue;
    }
    const c = linha.match(CABECALHO);
    if (c && !corpoComecou) {
      meta[c[1].trim().toLowerCase().replace(/ /g, "_")] = c[2].trim();
      continue;
    }
    throw new Error(`Linha não reconhecida no roteiro: "${linha}"\n(personagens conhecidos: ${[...conhecidos.keys()].join(", ")})`);
  }
  // diretivas depois da última fala (ex.: [cena: ilha-flutuante] para voltar no final)
  if (pendente.cena) meta.cena_final = pendente.cena;
  return { meta, falas };
}
