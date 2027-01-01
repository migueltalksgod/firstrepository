# CLAUDE.md — Miguel & Deus (engine de animação 3D voxel)

> Leia este arquivo inteiro antes de qualquer coisa. Ele resume tudo o que foi
> decidido e aprovado pelo usuário na produção do episódio 001. Siga as regras
> como estão; só mude algo se o usuário pedir.

> 🆕🆕🆕 **12/dez/2026 — PERFIL NOVO: o personagem agora se chama ELAM** (pronúncia "Í-lâm"; "El" = Deus em hebraico).
> "Miguel" virou meme ruim nos EUA ("Miguel Phonk"). Selo **ELAM & GOD**, etiqueta **ELAM**, e Deus o chama de "Elam".
> Nos roteiros novos use `Elam (emoção): …`. O id interno na engine continua `miguel`. Onde este arquivo diz "Miguel",
> leia "Elam". O perfil novo terá personagem, gráficos, cenário, música e vozes NOVOS (em definição).
> 🔴🔴 **ELAM = UNIVERSO 100% NOVO (regra do usuário, 12/dez/2026, vale para TODOS os vídeos do Elam)**:
> - O **Miguel NÃO aparece** em nenhum momento (nem em cena, nem citado, nem como lembrança).
> - **NENHUM personagem do Miguel** volta: Emma, James, John, Vitor e todos os outros dos vídeos antigos estão proibidos. Cada história nova
>   ganha personagens NOVOS (nomes, visuais e roupas novos, criados para aquele roteiro).
> - **NENHUM cenário do Miguel** (nem parecido): nada de reaproveitar `rua-bicicleta`, `lampada-magica`, `quarto-noite`, `_quarto`, `emma-berco`,
>   `miguel-coracao`, `ilha-flutuante`, as cenas bíblicas dos vídeos antigos etc. Toda cena encenada do Elam é criada do zero conforme as
>   histórias chegam (arquivo novo em `scenes/`, de preferência com prefixo `elam-`). A única base compartilhada é a ENGINE (código).
> - A conversa acontece sempre na ilha do Elam (`ilha-elam`). O take de teste `teste-elam-campeao` (com a Emma) foi só TESTE técnico, não é conteúdo.
> 🟢🟢🟢 **REGRAS DE TEXTO DO ELAM — SÓ ESTAS VALEM (31/dez, regra do usuário)**: para ESCREVER roteiros, usar SOMENTE o que foi usado nas produções do **Elam 18** (`instagram/roteiro-elam18-sentir.md`) e do **Elam 20** (`episodes/elam20-apocalipse/roteiro.txt`). TODAS as outras regras/rótulos de TEXTO deste arquivo e do `instagram/voice.md` (modelo campeão, estrutura de 6/dez, guia de essência, filtro de temas, ciclos, "como Deus explica", temas para enviar, fidelizar, pesquisa da dor longa, etc.) estão DESCARTADAS — ficam só como histórico. As regras de ANIMAÇÃO/produção continuam todas valendo. As regras de texto:
> 1. Ficha antes do roteiro (como no Elam 18): dor + por que esse tema (com 1 dado real) + informação nova/história bíblica + imagem simples + frase-recado + 1º segundo.
> 2. Gancho na tela curto, do tamanho de uma pergunta/confissão ("Why can't I *feel* God?", "I'm scared of *God*").
> 3. 1º segundo: ação + situação que todo mundo reconhece + pergunta aberta (louvor com todos chorando; a Bíblia aberta no Apocalipse).
> 4. 1ª fala do Elam: "Pai, …" com a pergunta/confissão curta. 1ª resposta de Deus: pergunta curta que redireciona ("E o que você queria sentir?" / "Medo de Mim… ou do que você leu?").
> 5. 2ª fala do Elam: "Ah…" + o contexto em detalhes concretos e visuais.
> 6. Deus responde com uma frase direta que tira o peso (verdade + acolhimento).
> 7. Corrente de perguntas curtas do Elam, cada uma nascendo da resposta anterior ("E o outro?", "Mas…", "E se…"), com dúvida, medo ou sensação de injustiça — sempre RESPEITOSO, nunca culpando Deus.
> 8. 2–3 exemplos bíblicos contados de forma simples, com um detalhe fiel e pouco conhecido (o publicano no fundo; o centurião "não sou digno"; Deus fechou a porta da arca; esperou mais 7 dias). Tudo com base bíblica; versículo na tela só a referência (KJV).
> 9. Uma imagem simples, quando couber (o salva-vidas e o apito; Deus formando o bebê na barriga da mãe).
> 10. Uma vez, o Elam tira a conclusão sozinho ("Não… ele tá tentando salvar").
> 11. Frases diretas de Deus entre os exemplos ("Quem acha que precisa de muita emoção… tá olhando pra si"; "Eu bato na porta de todos, mas nunca abro sozinho").
> 12. Final: o Elam diz "Então…" (entendeu) → Deus fecha com quem Ele é, numa frase curta ("Sentir vai e vem. Eu não. Eu sou." / "Eu sou o Alfa e o Ômega").
> 13. Público: adulto de 18–35 que se reconhece na criança. Tamanho: ~240–330 palavras.
> 14. (31/dez, usuário) Ângulo para usar quando couber: o Elam fala ou pergunta como quem JÁ TEM um conceito formado ("É prosperar, ué", "eu tenho medo do Senhor"), e Deus, com muita educação, mostra uma visão completamente diferente com uma pergunta curta que questiona o conceito ("Tá. Mas quem disse que isso é prosperidade?" — Nilo; "Medo de Mim… ou do que você leu?" — Elam 20).
> 🔴🔴 **O ELAM SEMPRE CHAMA DEUS DE "DAD" (regra fixa do usuário, 13/dez/2026 — NÃO MUDA)**: em inglês, toda vez que o Elam se dirige a Deus é "Dad" (ex.: "Dad… is my mom sick because…?"). Substitui o "Father" dos roteiros do Miguel para o Elam. Na discussão em português = "Pai". Cuidado: o pai humano do Elam, quando aparecer, NUNCA é "Dad" (usar "my father"/"my dad" só com possessivo e evitar ambiguidade; de preferência outro parente).
> ✅ **TÍTULO-GANCHO do Elam = estilo A "contorno" (13/dez/2026)**: 84 px, branco com contorno preto grosso + brilho escuro, palavra-chave em vermelho (`*palavra*`), para ler bem no céu escuro. Automático quando `marca:` tem "ELAM" (`estiloGancho` em `tools/build.mjs`; outros: `gancho_estilo: caixa|tarja`). A legenda das FALAS continua a de sempre (estilos `legenda:` contorno/caixa/vermelho existem só como opção, NÃO usar sem pedido).
> ✅ **ELAM 14/dez/2026**: LUZ DE LUAR "A BEM LEVE" é o PADRÃO (a B foi achada estranha e descartada) — só um toque de luz branca/fria, pouco calor no rosto, contraluz de luar bem leve (`LUA` em `scenes/ilha-elam.js`; `luz: lua2` = a B marcada; `luz: forte`/`suave` = antigas). Fundo de estrelas BEM mais desfocado (DOF abertura 0.014, max 0.03 → estrelas viram bolinhas de bokeh, rosto nítido). ANIMAÇÃO RÁPIDA (`ELAM_RAPIDO`, runtime): expressões ~0,15–0,3 s, braços ~0,2–0,3 s, ~1 em 4 mudanças um pouco mais calma (nunca lento), piscadas curtas; pés no ritmo natural. Em TODA PERGUNTA do Elam ele vira a cabeça para o OUTRO lado (como quem tenta entender) e volta a olhar para Deus (giro rápido ~0,25 s).
> ✅✅ **ELAM 14/dez/2026 (PREVALECE sobre o luar acima)**: o usuário VOLTOU para a LUZ QUENTE SUAVE (luar só com `luz: lua`/`lua2`); fundo POUCO desfocado (DOF abertura 0.005, max 0.012 — estrelas um pouco suaves, aprovado "perfeito" + "só mais um pouquinho"); 2ª ÁRVORE no lado ESQUERDO com luzinhas e LANTERNA pendurada num galho virado pro Elam (`arvore2` em `scenes/ilha-elam.js`, posição (-2.0, -3.4), `ARV2=x,z` para testar outra).
> 🔴🔴🔴 **ELAM = ATUAÇÃO E CÂMERA DO MIGUEL (14/dez/2026, PREVALECE SOBRE TODO O v10 E TODAS AS REGRAS DE MOVIMENTO/CÂMERA DO ELAM ABAIXO)**:
> o usuário achou a animação estranha e pediu que o Elam use EXATAMENTE as configurações do Miguel: movimento de corpo, rosto, olhos,
> boca, sobrancelhas, braços, olhar (`trilhaOlhar`), posição sentado (rotY 0), zooms, ângulos e diretor de câmera (`gancho`, `close`, `close2`,
> `medio`, `contraplongee`, `perfil`, `alto`, `lento`, `afastar`). Todo o "jeito próprio" do Elam (ELAM_MOV, rosto de pergunta, reações
> automáticas, ritmo, rosto sem transição, ângulos de frente, expressões removidas etc.) fica DESLIGADO — só volta com `window.ELAM_COMO_MIGUEL = false`.
> EXCEÇÃO (15/dez): o único movimento próprio que fica é o dos PÉS (um sobe e o outro desce, alternando, mais rápido).
> Continua do Elam só o VISUAL: boneco variante "c", cabelo, cores, cenário `ilha-elam`, câmera recuada 30% (`ELAM_CAM`, por ele ser maior), gancho `puro`.
> Cenário (16/dez): SEM ÁRVORES na ilha do Elam (as duas e as luzes das lanternas; `window.ELAM_ARVORES = true` traz de volta).
> (16/dez, ATUAL) O usuário PREFERIU A ILHA (`ilha-elam`, continua o cenário oficial) e o corpo como estava (rotY 0, posição do Miguel). Os planos da conversa vêm BEM MAIS PERTO dele (`ELAM_CAM_PERTO = 0.85`; ele é bonito de perto), mas a ABERTURA (`gancho`) e o final (`afastar`) ficam na distância do Miguel (`ELAM_CAM = 1.3`). O Elam NUNCA fica parado: mesmo segurando uma reação (ex.: surpresa esperando a próxima fala) o tronco balança de leve e a cabeça respira. (histórico) 3 cenários testados e não escolhidos (mesmo céu/luz/acabamento da ilha via `scenes/_elam-palco.js`): `elam-telhado` (telhado da casa à noite, vizinhança com janelas acesas), `elam-pier` (ponta do píer sobre lago com estrelas refletidas, lanterna e barquinho), `elam-colina` (colina com fardo de feno, flores e vaga-lumes ao entardecer) — `entregas/elam-3-cenarios.jpg`.
> 🔴 (17/dez; 19/dez virou OPÇÃO) 1ª PERGUNTA do Elam pode ser "Dad, {pergunta}?" direto, OU "Dad, can I ask You something? {pergunta}?" — ou outra abertura do guia de essência. Deus responde RÁPIDO: ~1 s depois que o Elam termina já entra a voz de Deus (`GAP_TROCA = 0.7` em `tools/build.mjs`, áudios aparados; NUNCA `[pausa]` nem `[long pause]`/reticências no começo da 1ª resposta). Detalhes em `instagram/voice.md`.
> 🔴🔴 **MÚSICA DE FUNDO DO ELAM = `assets/musica/serene-drift.mp3` ("Serene Drift", 28/dez, regra do usuário)**: trilha NOVA criada pelo usuário no Google Flow, com edições dele. Substitui a `musica-tema-suave.mp3` (a do Miguel), que NÃO deve mais ser usada em vídeos novos (evita ligação com a conta desativada do Miguel). No roteiro: `musica: assets/musica/serene-drift.mp3`.
> 🔴🔴 (29/dez, regra do usuário) MÚSICA DE FUNDO ATUAL DO ELAM = `assets/musica/cosmic-drift-loop.mp3` ("Cosmic Drift", 2:40, do usuário). Substitui a Serene Drift nos vídeos novos (a partir do Elam 20). No roteiro: `musica: assets/musica/cosmic-drift-loop.mp3`.
> 🔴 (29/dez, regra do usuário) ENTRADA DA MÚSICA: cortar o silêncio/fade do começo da faixa deixando ~1 s de entrada suave antes do 1º tom forte (a "v2" foi a escolhida; direto no tom e com a introdução inteira foram testadas). Automático em `tools/build.mjs` (detecta o tom forte e começa 1,1 s antes; `musica_inicio: X` força). Versão nova da trilha do usuário: `assets/musica/serene-drift-limpa-loop.mp3` (2:40, entra em 3 s).
> ✅ (19/dez) **ELAM DE FRENTE** (`frente: sim` no roteiro): câmeras de frente (`PLANOS_FRENTE` em `cameras/cameras.js`: frGancho, frRetrato, frRetrato2, frHeroi, frSimetrico, frCostas, frAfastar; o usuário REPROVOU o três-quartos e o de cima), olhar à frente-esquerda e pra cima, NUNCA na lente, olhos CENTRADOS no rosto (acompanham a cabeça), fecha os olhos ~1,3 s em reações comoventes, pés mais calmos, câmera em velocidade constante. O "visual v2" (boca/estrela/planeta…) foi REPROVADO.
> ✅ (19/dez) **CENAS do Elam**: lisas, com texturas (`textura()`/`matTex()` em `scenes/_elam-mundos.js`: grama, pedra, reboco, madeira, areia, telha, papel), céu com sol (`ceuSol`), névoa, `luzCinema`, muitos detalhes e VIDA o tempo todo (pássaros, folhas, vaga-lumes, pessoas passando…). NUNCA desfoque nas cenas (imagem nunca embaçada). Personagens novos arredondados (`arred`) em `engine/lib/elenco.js` (Ava, jesusElam, jovemRico, família). Na ilha, vaga-lumes reagem quando Deus fala. A ILHA está aprovada ("perfeita"): não mexer.
> (19/dez) Cabelo "perfil" (cobre volumoso, como a foto do Instagram, `CABELO=perfil CABCOR=cobre MOLETOM=roxo`) foi TESTADO e REPROVADO: o usuário prefere o boneco NORMAL (variante c, `bagcheio3`, moletom lilás). Não usar.
> 🔴🔴 **VOZ DE DEUS NO MUNDO DO ELAM = "Voz de Deus" `GCgFky6Q3DxI6fjURGvx` (20/dez, APROVADA: "perfeita")**: voz clonada criada pelo usuário no ElevenLabs. Substitui a Will em TODOS os vídeos do Elam (automático em `tools/build.mjs`, `VOZ_DEUS_ELAM`, quando `marca:` não tem "MIGUEL"). eleven_v4, `language_code: "en"`, estab. 0.55, simil. 0.9, tags do TOM DE VOZ DE DEUS. Amostra: `entregas/elam-vozes-pt/voz-de-deus-teste-final.mp3`. Vídeos do Miguel continuam com a Will.
> 🔴🔴 **TOM DE VOZ DE DEUS (19/dez, regra fixa do usuário, PREVALECE sobre o estilo "D")**: PAI MISERICORDIOSO e, ao mesmo tempo, o Deus FORTE e ÚNICO que pode tudo — mas NUNCA autoritário. O poder dEle aparece como SEGURANÇA e cuidado: Ele pode tudo para BENEFICIAR quem Ele ama. Voz calma, firme, acolhedora, confiante; nada de ordem, bronca, frieza ou tom de juiz. Tags no `falado-elevenlabs.json`: abrir com `[warmly] [like a merciful, loving father]`; nas frases de poder/promessa `[with gentle, confident strength]` ou `[calmly] [reassuring]`; nas de carinho `[tenderly]`; risinho `[chuckles softly]`. NÃO usar `[with quiet authority]`, `[firmly]`, `[sternly]`, `[commanding]` (soam autoritários). Estab. 0.55, simil. 0.9. Detalhes em `instagram/voice.md`.
> 🔴🔴 **RISADA DE DEUS = ~1 s (22/dez, regra do usuário)**: risada no começo da fala é curta, só ~1 segundo. Depois de baixar as vozes, rodar `python3 tools/encurta_risada.py <ep> faXX …` nas falas com `[chuckles softly]` (corta a risada para ~0,9 s e ajusta a legenda). Estilo de voz de Deus = o de sempre (`[warmly] [like a merciful, loving father]`, `[with gentle, confident strength]`, `[tenderly]`, pausas curtas): o teste "[confident, direct]" sem pausas foi REPROVADO. Na piada, Deus só ri e fala risonho (nada de "Well…", que soa como "wow").
> 🔴🔴🔴 **FILTRO DE TEMAS E ROTEIROS (23/dez, regra fixa do usuário)**: ao escolher temas OU escrever roteiros do Elam, aplicar SEMPRE a seção "FILTRO DE TEMAS E ROTEIROS DO ELAM" de `instagram/voice.md` (5 dores dos produtos, contexto universal, assunto que gera comentário, volume de buscas/relatos de jovens americanos, Deus guiando quem assiste, nada doutrinário, padrão dos vencedores). Subtemas em `instagram/temas-5-dores.md`.
> 🔴🔴 **ROTEIROS DO ELAM (19/dez, v2)**: seguir o "GUIA DE ESSÊNCIA" de `instagram/voice.md`, que agora contém SÓ o que aparece nos 22 vídeos de referência, e como TENDÊNCIA, não regra rígida (abertura e 1ª resposta de Deus variam; humor, imagem e história bíblica quando couberem; final que volta ao começo; 180–320 palavras). A 1ª pergunta "Dad, …?" virou opção. NUNCA reaproveitar frases/histórias/objetos dos vídeos de referência (Nilo). O roteiro da Mia e o vídeo 6 do Elam têm falas parecidas com as de lá: reescrever antes de publicar.
> 🔴🔴 **DEUS EXPLICA DIRETO + MÁX. 2 MIN (20/dez, regra do usuário)**: ao explicar qualquer coisa (principalmente a Bíblia) Deus vai direto ao ponto, sem enrolar; explicador inteligente e sábio que guia o Elam (= o público) até o final. Vídeos do Elam com no máximo 2 minutos (~300 palavras).
> 🔴🔴 **LUGAR DA CONVERSA (19/dez, regra do usuário)**: o Elam NÃO precisa começar na ilha. Ele pode conversar com Deus num lugar ligado ao tema (quarto, escola, hospital, cozinha, telhado…), DESDE QUE seja inteligente usar esse lugar (o lugar ajuda a contar a história ou vira a imagem central). Se começa em outro lugar, o vídeo inteiro da conversa fica lá: NÃO vai para a ilha. Flashbacks/cenas encenadas continuam valendo.
> 🔴🔴 **EFEITOS SONOROS (19/dez, regra do usuário)**: TODA ação que faria barulho tem o som certo, no tempo certo: coçar a cabeça → som de coçar; tosse fraca de desconversa (com a mão na boca + uma INCHADA rápida do corpo no exato momento da tosse; ex.: "Eu oro todo dia, quer dizer… *(hm, tosse)* quase todo dia"); abrir livro → páginas; beber água → gole; e qualquer coisa do cenário que faça barulho (porta, passos, bola, sino, vento, chuva, panela…) → som. Sons novos em `assets/sfx/<nome>.wav` (gerar no ElevenLabs SFX quando não houver).
> ✅ (19/dez) Efeitos sonoros APROVADOS ("excelente, tudo"): marcar no roteiro `[som: tosse @palavra; cocar @palavra; paginas +0.5]` (uma linha antes da fala). Sons em `assets/sfx/`: tosse, cocar, paginas, gole, passos, porta, bola, toctoc (+ os antigos). Tosse = mão na boca + inchada; cocar = mão na lateral da cabeça em vai-e-vem (`el_cocar`). Clipe: `entregas/elam-teste-sons-cocar-tosse.mp4`.
> 🔴🔴🔴 **PÚBLICO = ADULTOS DE 18 A 35 ANOS (19/dez, regra do usuário, vale para TODO roteiro)**: não é uma historinha infantil. É uma conversa simples e pura de uma criança com Deus em que um ADULTO se reconhece e encontra a resposta que procurava. Toda situação do Elam é a versão "criança" de uma dor adulta (culpa escondida, medo de perder os pais, oração sem resposta, comparação nas redes, abandono, mágoa, fé seca, vergonha, achar que precisa merecer, insegurança, medo de decepcionar, vício em tela, culpa pela família…). A lição de Deus precisa servir 100% para o adulto: a última frase tem que bater no adulto, não só no menino.
> 🔴🔴 **TRANSIÇÕES DO ELAM (21/dez, regra do usuário)**: clarão BRANCO + som de transição SÓ ao cortar para um exemplo BÍBLICO (`perfil.biblica: true` na cena: elam-abraao, elam-abraao2, elam-cruz, elam-barco, elam-jovem-rico). Toda outra troca de cena é CORTE SECO, sem efeito e sem som (`transBranca` em `tools/build.mjs`).
> ✅ (21/dez) Gancho do Elam = estilo `fino` (mesmo tamanho do "puro", com contorno preto fino + sombra suave, mais visível). Objetos que o personagem carrega: mostrar a MÃO encostando e o gesto de largar (ex.: Elam deita o livro no banco, `[acao: guarda]` no elam-carro; o runtime chama `cena.depois(t, atores)` após a pose para prender objetos na mão).
> 🔴 (21/dez, regra do usuário) TEXTO ESCRITO EM CENA (listas, bilhetes, placas): tem que terminar de ser escrito e ficar INTEIRO e legível na tela por ≥ 1 s antes do corte; a mão/lápis sai de cima do texto; placas inteiras no quadro (nunca cortadas pela borda ou por postes). Gancho do Elam sai cedo quando pedido (`gancho_fim: 3` no roteiro). Nada de objeto do cenário parecendo barra/elemento de interface (ex.: retrovisor escondido no elam-carro). Objetos no colo ficam ENCOSTADOS nas pernas e não balançam com o carro.
> 🔴🔴 **NADA QUE PAREÇA LONGO (21/dez, aprendizado do vídeo 2 do Elam, regra do usuário)**: a maior queda de público foi aos 14–16 s, quando o Elam começou a citar os itens da lista ("vai ler um por um? São 13!"). Nunca começar enumerações que deem a sensação de que serão lidas inteiras: no máximo 1–2 itens rápidos e já pular para a virada/piada; listas na tela só em pedaços (3–4 linhas, número do item em destaque, câmera andando), nunca a página inteira parada; nenhum plano de texto parado > ~4 s. Detalhes em `instagram/voice.md` ("Aprendizados com números reais"). PRIMEIROS 20 s: aos 20 s ficam ~26% e quase todos vão até o fim → até ~15 s o público já tem que saber a dor e a pergunta do vídeo; tudo rápido e resumido no começo.
> 🔴🔴 **PREMISSA NO 1º SEGUNDO (22/dez, regra do usuário)**: a 1ª fala do Elam já entrega o vídeo inteiro (quem ele é ali + o que está acontecendo + a tensão), para quem chega entender em 1–2 s o que vai ver e querer o final. Nada de comentários soltos ou preparação antes da premissa.
> 🔴🔴 **DEUS GUIA QUEM ASSISTE (21/dez, regra fixa do usuário, TODOS os vídeos)**: além de se identificar com o Elam, a pessoa tem que sentir que Deus está guiando ELA e mostrando COMO ELE A VÊ. Todo roteiro tem 2–3 momentos "como Eu te vejo" (concretos, ligados ao vídeo, que servem para o adulto que assiste), Deus conduz passo a passo (nomeia o que sente → tira a culpa → mostra o que já estava fazendo → como a vê → um passo possível) e o ponto alto perto do fim é a frase de quem o Elam é para Deus. Detalhes em `instagram/voice.md`.
> ✅ (23/dez, Elam 11 aprovado) Lições: @ de Instagram fictícios SEMPRE com hífen (ex.: `lily-rose`, impossível no Instagram, nunca é de alguém real); quem segura tablet segura igual ao Elam (duas mãos encostando nas bordas, tela virada pra pessoa); personagens do mesmo tamanho do Elam; Jesus aparecendo = luz do céu + brilho só no instante + partículas, e já com as cores normais quando toca alguém; nunca repetir em loop o mesmo gesto (coreografia que acompanha a narração, um ângulo por frase); nada de dois cortes seguidos — ir para uma tela/objeto com a câmera chegando nele (movimento contínuo).
> 🔴🔴🔴 **COMO DEUS EXPLICA (24/dez, técnica dos vídeos do Nilo, TODOS os vídeos)**: Deus mostra que já sabe com um detalhe concreto → explica primeiro com um ELEMENTO SIMPLES do mundo da criança → a criança tira a conclusão sozinha → verdade sem enfeite + socorro → no final o mesmo elemento ganha sentido maior e Deus já agia desde antes. Detalhes em `instagram/voice.md`.
> 🔴🔴🔴 **ROTEIRO EM CICLOS (24/dez, Elam 12 aprovado, regra do usuário)**: cada ciclo abre com uma PERGUNTA-GANCHO do Elam (que a pessoa precisa ouvir Deus responder) e fecha com uma resposta COMPLETA de Deus, cada uma mais profunda; um mistério plantado cedo fecha só no fim; gancho na tela = 1ª pergunta; final convidando a voltar à conversa. Detalhes em `instagram/voice.md` ("ROTEIRO EM CICLOS").
> ✅ (24/dez) LEGENDA: a frase inteira aparece TRANSLÚCIDA (opacidade 0,42, dá pra ler) e cada palavra fica BRANCA no instante em que é falada, mesmo tempo de antes (`tools/build.mjs`, seção das legendas). MODO EXPRESSIVO (`expressivo: sim`): braços rápidos, rosto troca de uma vez (como o emoji), expressão muda no meio das falas longas e reage enquanto Deus fala. Objetos que o Elam segura: as MÃOS encostam (`cena.depois` com `ancoras.mao`). 3ª voz (vovô) = "Grandpa Spuds Oxley" `NOpBlnGInO9m6vDvFkFC` (`characters/vovo.js`).
> 🔴 (24/dez, regras do usuário) MOSTRAR o que Deus fala no instante em que fala (ex.: "binoculars" → o binóculo já nas mãos do Elam). O Elam nunca fica parado demais, mas NADA de "tentativa" de movimento (tremida/inchada que parece que ele vai se mexer e não se mexe): todo movimento começa e termina por completo. Abertura pode ter GRITO curto SEM legenda (`grito_inicial: sim`; a legenda de impacto foi testada e reprovada, só com `grito_legenda: sim`; sem gancho por cima; o gancho entra no corte para o Elam; corte no meio da palavra com `[cena2: x @palavra +0.36]`).
> 🔴🔴 (24/dez, usuário) FIDELIZAR ENSINANDO: todo vídeo do Elam ensina algo NOVO sobre a perspectiva de Deus (o que Ele pensa e sente sobre a pessoa, quem Ele é) — é isso que faz o público ver qualquer tema só por ver o boneco (técnica do Nilo). Abertura de impacto (grito) precisa deixar claro o tema no 1º segundo: no Elam 13 o grito pode ter afastado parte do público, mas a retenção depois foi boa. Detalhes em `instagram/voice.md`.
> 🔴🔴🔴 (24/dez, regra do usuário) A IMAGEM NUNCA FICA PARADA: parado só por questão de segundos; sempre tem movimento de câmera, de personagem ou do cenário. Na engine: `window.ELAM_VIVO` (automático no Elam) faz todo plano aproximar ~9% com um arco leve, e os personagens parados balançam o corpo e mexem a cabeça. Cenas encenadas também precisam de ação própria (gente andando, objetos, luz). Medir: `tblend difference` do ffmpeg na parte de cima do quadro (sem a legenda); nada abaixo de ~1,5 por mais de 2 s.
> 🔴🔴 (24/dez, regra do usuário, TODOS os vídeos do Elam) TÍTULO-GANCHO FIXO: já aparece no 1º quadro do vídeo, SEM animação de entrada e sem salto (automático no Elam em `tools/build.mjs`; `gancho_fixo: nao` volta à animação antiga). Com `grito_inicial` ele entra no corte, também sem animação.
> 🔴🔴🔴 (25/dez, regra do usuário) TEMAS FEITOS PARA SER ENVIADOS: todo vídeo do Elam tem (a) um DESTINATÁRIO óbvio + FRASE-RECADO final de Deus ("vou mandar pra fulano porque o vídeo diz o que eu não consigo dizer") e (b) INFORMAÇÃO NOVA sobre quem Deus é no dia a dia e quem a pessoa é pra Ele ("eu nunca tinha visto Deus assim"). Detalhes no item 11 do FILTRO em `instagram/voice.md`.
> 🔴 (25/dez, regra do usuário) VÍDEOS EM QUE O ELAM FALA COM O PÚBLICO (apresentação, story): `olha_camera: sim` — ele olha SEMPRE pra pessoa (lente), sempre SORRINDO, e só olha pra outro lugar quando mostra/aponta um elemento que entrou na cena (comentários, luz…) — `olharExtra(t, marcos)` na cena. Gestos no tempo da palavra: `[acao: g_<gesto> @Palavra]`.
> 🔴🔴 (25/dez, regra do usuário) O 1º SEGUNDO PROMETE QUE TEM MAIS: o vídeo abre com AÇÃO acontecendo (movimento, som, algo dando errado) + tensão/pergunta aberta. Nunca o Elam parado ou um plano bonito sem conflito ("a gente não sabia se tinha mais alguma coisa além daquilo" = todo mundo pula). Detalhes em `instagram/voice.md`.
> ✅ (26/dez, ideias do usuário, usar quando couber) Se o Elam começa EM PÉ e a conversa segue sentado, mostrar a animação dele SENTANDO (feito no Elam 19). Reação nova possível: braços CRUZADOS com olhar de "já sabia".
> ❌ (26/dez) **Elam 19 (culpa/alarme) DESCARTADO pelo usuário ("a pior animação, perdeu muita qualidade")**. Lições para TODOS os vídeos:
> (1) som contínuo de cena (ex.: alarme) só no plano em que ele faz sentido — nos outros planos o objeto pode piscar, mas SEM som;
> (2) personagem NUNCA atravessa porta/parede nem outro personagem (abraço = corpos encostando, conferir por snapshot de vários ângulos);
> (3) cenários internos caprichados: paredes com detalhe (rodapé, quadros, textura), porta com batente/maçaneta, e o INTERIOR do cômodo
> visível pela porta aberta (móveis, luz) — nada de corredor vazio/genérico; (4) nada de cena feita às pressas: qualidade acima de prazo.
> 🔴🔴🔴 (26/dez, regra do usuário, TODOS os vídeos) MONTAGEM: o Elam aparece SÓ quando ELE fala (no começo pode aparecer em 1–2 falas curtas de Deus, não mais). Enquanto Deus fala, a tela mostra o que Ele está dizendo. Cada cena dura uns 3–6 s: nunca menos de ~3 s (não vale a pena) e nunca 10–15 s no mesmo lugar só trocando ângulo (isso conta como a mesma cena). Analisar o roteiro inteiro e ir trocando para elementos/cenas diferentes ligados ao que é dito (pessoas, objetos, lugares, a história bíblica em partes). Nenhuma ação repetida por muito tempo (ex.: bater no peito só 3 vezes). Usar `[cena: x]`, `[cena2..cena4: y @palavra]` (`+0.5` para ajustar).
> 🔴🔴 (27/dez, regra do usuário) FLUXO DE PRODUÇÃO: roteiros analisados com calma; só depois de o usuário dizer "APROVADO" → traduzir, gerar as VOZES primeiro e começar a produção. Vozes dos aprovados sempre geradas antes de tudo. Controle em `instagram/painel-producao.md` (atualizar a cada passo).
> 🔴🔴 (29/dez, regra do usuário) AGENTES DE REVISÃO DE ROTEIRO: quando o usuário disser "pode colocar os agentes para trabalhar no roteiro", lançar 3 agentes (retenção; profundidade e fé; identificação e compartilhamento) que sugerem ajustes; eu consolido e o usuário aprova ou não cada um. Param quando o roteiro é aprovado ou não há roteiro. Procedimento em `instagram/estudos/agentes-revisao.md`.
> 🔴🔴🔴 (29/dez, regra do usuário) NADA PODE SER ATRAVESSADO, em nenhuma cena e em nenhum instante do movimento: personagem não entra em personagem (nada de carregar no colo encostando corpos), cabeça não fura telhado/teto, bichos lado a lado com folga, gente parada longe do caminho de quem anda. Conferir por snapshot em VÁRIOS instantes de cada movimento antes do render.
> 🔴🔴🔴 (30/dez, regra do usuário, depois do Elam 20: ~1.200 views, likes altos, queda nas cenas da praia) POR ENQUANTO SEM A ILHA: o vídeo mostra SÓ (1) o Elam no LOCAL dele (cenário sólido e bem feito, ligado ao tema — o da igreja do Elam 18 foi o melhor) e (2) CENAS BÍBLICAS. Nada de cenas soltas de exemplo do dia a dia (praia, salva-vidas etc.: ruins de fazer e derrubam a retenção). SEM som de transição (o "choque") e SEM efeitos sonoros por conta própria (apito etc.): o usuário define os sons; posso sugerir/criar, mas ele decide se ficam.
> 🔴🔴🔴 (31/dez, regra do usuário) O ELAM NUNCA JOGA A CULPA EM DEUS: tom sempre muito respeitoso. Pode ter medo, dúvida, vergonha, tristeza e perguntar "mas…", mas nada de "o Senhor deixou tudo dar errado", "o Senhor tá me deixando sofrer", "por que o Senhor não…" acusando. A dor é da vida/do dia, nunca culpa de Deus.
> 🔴🔴🔴 (30/dez, regra do usuário) PESQUISA DA DOR EM TODO VÍDEO, antes do roteiro: perguntas escondidas, o que a pessoa espera ouvir de Deus, o que a afasta, dor mais frequente (contagem por fontes), ângulo bíblico pouco conhecido e fiel, proposta de início e fontes — procedimento em `instagram/estudos/pesquisa-da-dor.md`. Toda fala de Deus apoiada em versículo; NADA pode contradizer a Bíblia (ex. do erro corrigido: os 40 anos no deserto foram pela rebeldia, Nm 14).
> 🔴🔴🔴 (31/dez, regra do usuário, TODOS os vídeos) NUNCA REUTILIZAR CENAS/IMAGENS de outros vídeos (nem quartos, nem episódios bíblicos já feitos como o cego do Elam 14 ou o barco do Elam 7): cada vídeo cria cenas NOVAS e diferentes. O quarto do Elam (elam-quarto) teve retenção péssima: não usar. E conferir sempre, por snapshots em vários instantes: (1) nada se atravessando (pessoas, objetos, cenário); (2) nada PISCANDO (porta, pessoa, luz, qualquer elemento aparecendo/sumindo ou mudando de brilho de repente).
> 🔴🔴 (01/jan, usuário) FILA DE TEMAS ATUAL = `instagram/temas-100-de-100.md` (temas que 100 de 100 cristãos já sentiram, sobre Deus/Jesus, de preferência fora do controle humano; a 1ª fala é um medo coletivo que quem ouve valida na hora).
> 🏆 (28/dez, elogio do usuário) MONTAGEM DE REFERÊNCIA = Elam 18 (versão final, `episodes/elam18-sentir`): zoom de abertura, escolha de ângulos, as pessoas da igreja e a imagem sempre ligada ao que está sendo falado ficaram "perfeitos". Seguir esse padrão nos próximos vídeos.
> Gráficos: céu **`real`** (azul-marinho quase preto, Via Láctea, ~24 mil estrelas brancas) QUASE NÍTIDO (DOF 0.002/0.005) = PADRÃO.
> 🔴🔴 **ELAM v10 — ATUAÇÃO E CÂMERA (14/dez/2026, PREVALECE sobre tudo de cabeça/ritmo/ângulos acima; vale para TODOS os vídeos)**:
> - Ritmo MAIS CALMO (o "rápido" foi achado rápido demais): rosto ~0,45–0,65 s, braços ~0,6–0,85 s (`acelera` em `engine/runtime.js`).
> - REAÇÕES HUMANAS: enquanto Deus fala, se o roteiro não marca `{Elam: x}`, o rosto reage ao que é dito (`reacoesAuto`: atento/sorriso
>   no começo; preocupação em palavras tristes; 😯 em "!"; pensativo em pergunta/falas longas; sorriso — ou comovido na última — em amor/perdão/sempre).
> - Pernas: uma sobe e a outra desce, alternando, MAIS rápido e mais visível (`characters/miguel.js`, `sin(t·3.4)·0.07`).
> - Cabeça SEMPRE DE FRENTE (sem cabeça de lado, sem virar na pergunta). O "pensar" está nos OLHOS.
>   Exceção: no plano `altoDeus` ele olha pra Deus, cabeça virada pra esquerda/direita (alterna) e bem pra cima. (`window.ELAM_FRENTE=false` desliga.)
> - PERGUNTA do Elam = `el_pensa` (automático em toda fala com "?"): brilho branco no canto ESQUERDO SUPERIOR dos olhos, boca = retângulo EM PÉ com contorno (`bocaVA`),
>   sobrancelhas RETAS levemente franzidas pra dentro (✅ escolhido 14/dez: folha `entregas/elam-rosto-pergunta-3-variacoes.jpg`, nº 4). É SÓ o rosto de ENTRADA da dúvida: quando Deus responde (corte com troca de ângulo) ele volta ao rosto normal na hora do corte. Rosto NORMAL do Elam = `el_normal` (sorrisinho); o "atento" de boca reta horizontal foi REMOVIDO (vira `el_normal`). Pergunta SÉRIA (emoção preocupacao/tristeza/medo ou `(serio)`) = `el_serio`: brilho no lado esquerdo no meio do olho,
>   boca = traço reto horizontal, sobrancelhas retas.
> - 🔴 ROSTO SEM TRANSIÇÃO (14/dez, PREVALECE): trocar de expressão é INSTANTÂNEO (1 quadro) — nada de boca abrindo aos poucos ou sobrancelha subindo devagar; o vídeo já começa com o rosto da 1ª fala. Só os braços/corpo têm movimento. (`window.ELAM_ROSTO_SUAVE = true` volta ao antigo.)
> - 🔴 (14/dez, PREVALECE) BRAÇO DA PERGUNTA como o Miguel: em TODA pergunta um braço sobe RETO (cotovelo esticado), ele pergunta e ABAIXA ao terminar; todo gesto marcado abaixa no fim da fala; `cocar` vira o braço reto. OLHOS na pergunta: vão pro LADO (pensando) e voltam pra Deus.
> - 🔴 (14/dez) CÂMERA do Elam: nada de deslizar de lado (esquerda↔direita reprovado) — todos os planos só APROXIMAM de frente, em movimento CONTÍNUO até o corte (sem mexer e parar do nada). `deslizaFrente` virou aproximação frontal. `altoDeus` mais baixo e focado no rosto/corpo (pouco chão).
> - 🔴 (14/dez) GANCHO do Elam = estilo `puro`: só a letra (branca + palavra vermelha), SEM contorno preto e sem sombra.
> - 🔴🔴 (14/dez, PREVALECE sobre a lista de 7 ângulos) SÓ ÂNGULOS DE FRENTE na conversa da ilha: `closePerto`, `deslizaFrente` (aproximação frontal), `baixoCeu` (de frente, de baixo), `corpoFixo`, `closeFixo2` — todos alinhados com a frente dele (helper `FR` em `cameras/cameras.js`). REMOVIDOS: `ladoElam`, `altoDeus` (cabeça de lado). Motivo: o resto do vídeo será de flashbacks e outros cenários. REMOVIDOS também o rosto 😯 (`el_uau`, surpresa/espanto/admirado/assustado → `el_normal`) e o fechar de olhos no começo da fala (`window.ELAM_FECHA_OLHOS`).
> - 🔴 (14/dez) OLHAR: ele NÃO olha direto pra câmera — cabeça e olhos pra ESQUERDA e pra CIMA (yaw 0,36 pro lado de Deus, pitch −0,28), na mesma posição em que o Miguel olhava pra Deus; na pergunta os olhos vão pro outro lado (pensando) e voltam.
> - Espanto/uau: NUNCA os dois braços lá em cima — UM braço sobe (até o peito) e o corpo vai pra TRÁS (`el_espanto`; `ELAM_GESTO`/`ELAM_GESTO_EXPR` em `acting.js`).
> - Abertura `ganchoElam`: começa um pouco mais longe e vem num zoom DEVAGAR até bem perto (da barriga pra cima).
> - 7 ângulos (`cameras/cameras.js`): `closePerto`, `deslizaFrente` (frontal: começa com o Elam no CANTO da tela e a câmera chega nele em ~1,4–2,6 s),
>   `baixoCeu` (de baixo pra cima: ele + céu, rosto no terço de cima), `altoDeus` (de cima pra baixo, bem perto: ele olhando Deus + o chão),
>   `corpoFixo`, `ladoElam`, `closeFixo2`. Teste: `entregas/teste-elam-v4.mp4`.
> **Cenário do Elam = `scenes/ilha-elam.js`** (`cenario: ilha-elam`): mundinho REDONDO verde LISO (facetas bem sutis), estilo
> 'liso, simples, não agressivo': POUCOS tufinhos de grama pequenos e macios (nada pontudo/enorme), árvore suave de copa redonda com luzinhas,
> arbustos redondos e BAÚ liso (herdado do Miguel); SEM portal e SEM livros (removidos a pedido); a TERRA lá no fundo (sem planeta com anel); Elam senta numa PEDRA-SEIXO oval e lisa (diferente da referência); céu de galáxia roxo/azul profundo com brilho suave e estrelas desfocadas, as mesmas partículas amarelas e planetas facetados flutuando (verde, vinho, roxo com anel, alaranjado).
> Layout como a ilha do Miguel (aprovado): ÁRVORE com lanterna quente à direita-atrás, BAÚ ao lado da
> pedra, luzinhas no chão, verdes vivos, céu com VIA-LÁCTEA,
> estrela dourada no pedestal, luneta, canteiros de flores, borboletas de luz e pedrinhas orbitando.
> Lado ESQUERDO (oposto à árvore): conjunto de CRISTAIS lisos com brilho azul-lilás. Céu com vários planetas SEM anel
> (lilás, turquesa, rosado, vermelhinho, alaranjado, azul-escuro + Terra e lua) e estrelas cadentes. Para não parecer o canal Nilo: SEM planetas facetados verde/vinho,
> SEM cogumelos, SEM brilho de galáxia no centro (no lugar: Terra, lua crescente e planetinha alaranjado, lisos).
> Referência de clima enviada pelo usuário (outro canal): copiar só a atmosfera, nunca objetos/personagens. O boneco do Elam será um pouco mais ARREDONDADO que o do Miguel (em criação).
> **Boneco do Elam = variante "c"** em `characters/miguel.js` (padrão agora): estrutura GRANDE e quadrada (cabeça grande, cantos
> levemente arredondados, corpo largo e proporcional, SEM pescoço aparecendo), cabelo loiro-mel com franja reta, moletom LILÁS,
> calça azul-marinho, tênis brancos. O visual original do Miguel só com `window.ELAM_BONECO = "miguel"`.
> **Mundo do Elam em VOXEL — REJEITADO (12/dez/2026)**: o usuário comparou e prefere bem mais a versão LISA (`ilha-elam`), que continua OFICIAL. Não usar a voxel em vídeos do Elam. Arquivo mantido só como histórico: `scenes/ilha-elam-voxel.js` (`cenario: ilha-elam-voxel`) — os mesmos elementos do mundo liso refeitos em quadradinhos (domo redondo em degraus, árvore com luzinhas e lanterna, fogueira, baú, estrela, luneta, canteiros, planetas voxel sem anel, Terra e lua). Sem arco, laguinho, livros e cogumelos (diferente da ilha do Miguel).
> **Música do Elam (12/dez/2026, aprovar)**: trilha ORIGINAL com o mesmo clima da do Nilo (piano suave + pads quentes, grave macio, ~72 BPM, Si menor→Ré maior, esparsa), gerada no ElevenLabs Music v2.5 (flow `aweEfQPEeLd6X5Qmm36z`): `assets/musica/musica-elam-a.mp3` e `musica-elam-b.mp3` (136 s). **Céu misto roxo+azul (aprovar)**: `window.ELAM_CEU = "misto"` (vertical: roxo embaixo, azul em cima) ou `"misto2"` (diagonal) — `entregas/elam-ceu-roxo-azul.jpg`.
> ✅✅✅ **CÉU PADRÃO DO ELAM = `classico` (13/dez/2026, PREVALECE sobre o "suave")**: o MESMO degradê violeta-índigo do céu do Miguel + névoa violeta `0x1c1446` + luz ambiente violeta `0x8f86ff`, com a luz suave e o fundo desfocado (que continuam padrão). Motivo do "encaixe": céu médio (não preto), névoa da mesma cor do céu e luz ambiente da mesma cor. Cor do moletom em teste para contrastar com o violeta: `moletom:` no roteiro / `MOLETOM=` / `window.ELAM_MOLETOM` (lilas, verdeagua, laranja, vermelho, verde, celeste, creme, mostarda) — `entregas/elam-moletons-ceu-roxo.jpg`.
> ✅✅ **CENÁRIO PADRÃO DO ELAM (13/dez/2026, PREVALECE sobre a Noite 2)**: céu **`suave`** (azul-índigo MÉDIO, nem preto nem claro — confortável de assistir a qualquer hora do dia) + **luz suave** (ambiente alto, sem contraluz forte, sombras macias) + **fundo desfocado** (DOF/bokeh, foco no Elam; o foco acompanha a câmera) + grade 1.03/1.05/vinheta 0.18. Referência de clima enviada pelo usuário (só atmosfera). Tudo em `scenes/ilha-elam.js`; para voltar ao visual antigo: `luz: forte` e `ceu: noite2` no roteiro (o build injeta `window.ELAM_LUZ`/`ELAM_CEU`; também `LUZ=`/`CEU=` no ambiente). Outras paletas: aurora, crepusculo, rosa, oceano (2ª opção), ambar, noite, noite2, noite3, roxo, misto… — `entregas/elam-ceus-5-opcoes.jpg`, `entregas/elam-luz-suave-antes-depois.jpg`.
> (histórico) **Céu do Elam = `noite2` (12/dez/2026)**: azul-escuro quase preto com um pouco de roxo de lado, bem escuro (`mult 0.32`) e 6000 estrelas (`scenes/ilha-elam.js`, `CEUS`). Outras opções via `window.ELAM_CEU`: roxo, misto, misto2, noite, noite3, azul… — `entregas/elam-ceu-noite2-escura.jpg`.
> ✅ **VOZ do Elam = CHRISTOPHER** (`DHeSUVQvhhYeIxNUbtj3`, adolescente americano, "Inquisitive and Careful"; escolhida 12/dez/2026, substitui Lip/Arthur/Luke). Ajustes: estab. 0.45, similaridade 0.85, `language_code: "en"`. Ainda NÃO trocado em `characters/miguel.js` (lá continua o Liam dos vídeos do Miguel): trocar no 1º episódio do Elam. Voz de Deus: a Will (`CstacWqMhJQlnfLPxRG4`) é BRASILEIRA (pode ter sotaque em inglês); em teste americanas: Chris `XmUeU0FRyne67Dy7UaT4`, Jamar `xdevVyQ8uiISD5fUWcJy`, Frederick `QPlUUUYwYemzeRQ0PL9r`, Grayson `wTK8WeXvwOUUmO9grOQq`; e graves americanas (amostras PT `deus-PT-*`): Deep Ray `tHX3st5GOLcIi8WJRtqa`, Octavius `OMCB2ADMp3u6hVkSlUNz`, Steven `VMCgCMbBs53ElBxVD4VB`, Edward `XJUtMY1VVNtxB7YJeVoL`, Nathan `Jr0eJTLeBJLy415J4T8R`, Steve `HJlUPggR4CCkl0gC427J`. Clyde = BRITÂNICA. ✅ DECIDIDO (12/dez/2026): Deus = **WILL normal** (`CstacWqMhJQlnfLPxRG4`), gerada UMA vez direto em inglês (`language_code: "en"`), sem trocador de voz e sem baixar o tom (flow `KrBDBzDjGccSgMNA4aA1`, amostras em `entregas/elam-vozes-pt/deus-EN-*`).
> 🔴 **PRONÚNCIA do "Elam" no ElevenLabs (regra do usuário, 12/dez/2026)**: "Í-la + m" — "ee" longo, "la" ABERTO e fecha os lábios num "m" discreto (/ˈiː.lɑm/; NUNCA "EE-lawn"/Elon nem "eh-LAM"). Testadas de ouvido 4 grafias no eleven_v4 com a Will (`entregas/elam-vozes-pt/nome-*.mp3`); ✅ APROVADA: **"Eelaam"** (D). Na tela (legenda, títulos, etiquetas) continua "Elam"; só o texto enviado ao TTS muda. Automático em `tools/build.mjs` (`pronunciaElam`, vídeos `idioma: en`): eleven_v4/v3/multilingual_v2 → "Eelaam"; eleven_flash_v2/eleven_turbo_v2 → `<phoneme alphabet="cmu-arpabet" ph="IY1 L AA0 M">Elam</phoneme>`; nome no COMEÇO da fala (Deus chamando) → "Eelaam… " (reticências, pausa curta). Ao escrever `falado-elevenlabs.json` pode usar "Elam" que o build converte.
> **Reações do Elam (15, só dele, cotovelo pode dobrar)**: `el_fofura, el_testa, el_vitoria, el_seila, el_pedindo, el_queixo, el_aconchego, el_atento, el_oi, el_desanimo, el_cabeca, el_eu, el_piscadinha, el_coracao, el_preguica` (EXPRESSOES + GESTOS em `engine/lib/acting.js`; prévia: `SO=reacao node tools/imagens.mjs`; folha em `entregas/elam-reacoes/`). A cabeça grande impede mão na boca (fica atrás do rosto).
> 🔴 **DECISÃO FINAL (12/dez/2026)**: o Elam usa EXATAMENTE os scripts de ação e movimento do Miguel (expressões, gestos, olhar, braços retos etc.)
> e TODAS as estratégias de vídeo do Miguel (modelo campeão, abertura, cenas encenadas, legenda, ganchos, câmera) valem para o Elam.
> O "jeito próprio" abaixo foi DESLIGADO (só volta com `window.ELAM_JEITO = true`). Continuam: boneco variante "c", pernas curtas,
> câmera recuada 30% (`ELAM_CAM`, por ele ser maior), troca de ângulo a cada fala, cenário `ilha-elam` (liso), selo ELAM & GOD.
> **Gráficos do Elam (12/dez/2026, aprovar)**: `ilha-elam` com grama mais ESCURA, luz-chave quente definida (sombra 2048), contraluz lilás recortando a silhueta, ambiente baixo, e `estilo` da cena com AO (GTAOPass = sombreamento de contato no cenário e no boneco), contraste 1.1 e vinheta (`engine/lib/estilo.js`: `ao`, `grade`). `tools/build.mjs` agora copia `three/addons/math`. Antes/depois: `entregas/elam-graficos-antes-depois.png`. v2 (aprovar): contraluz mais forte dos dois lados (3.2 + 2.2) e spot suave só no personagem (`foco`): `entregas/elam-graficos-luz-v2.jpg`. v3 (aprovar): HALO nas bordas do boneco (fresnel lilás-claro em todos os materiais do Elam, `pow(rimF,5)*1.1` em `characters/miguel.js`), céu mais CLARO e 2400 estrelas maiores/mais brilhantes: `entregas/elam-graficos-halo-v3.jpg`. v4 (atual): halo REDUZIDO (`pow(rimF,6)*0.55`, o usuário achou contorno demais) e céu um pouco mais escuro (baixo 0.15,0.10,0.34): `entregas/elam-graficos-v4.jpg`.
> **Movimentos do Elam (12/dez/2026, `window.ELAM_MOV`, runtime + miguel.js)**: quando ELE fala, a cabeça vira de lado e sobe um pouco, inclinada (olha para o lado); quando Deus fala, a cabeça fica PARADA (não vira) e ele só reage com expressões, ouvindo com atenção; pés balançando e corpo se mexendo sempre, bem suave. Take de teste (abertura do campeão em PT, vozes Liam + Will já existentes de `pt06-emma`): `entregas/teste-elam-campeao-movimentos.mp4`.
> **Movimentos/câmera do Elam v2 (12/dez/2026, PREVALECE sobre o 'olha para o lado')**: ele olha para a FRENTE (falando, cabeça sobe só um pouquinho e mexe de leve; ouvindo, parada) e a CÂMERA vem aproximando. Ciclos do diretor para o Elam: closes (`close`, `close2`) e planos médios com zoom pra perto (`aproxima`, `aproxima2`); close de reação 😯 = `[camera: closeUau]` + `{Elam: el_uau}` (olhos um pouco pra cima, boca = só um QUADRADO ACHATADO, sem os cantos em cruz — `bocaQuad`). Pés: sobem/descem bem pouquinho, bem devagar e alternados. Transições de gesto/expressão 1,7× mais suaves. Contorno de luz menor (`pow(rimF,7)*0.28`, rim 2.0/1.3).
> **Elam v3 (12/dez/2026)**: troca de EXPRESSÃO DURANTE a própria fala (falas > 3,2 s: nas pausas entre frases ou a cada ~2,6 s, variando em torno da emoção — ex.: curioso→duvida→pensativo; `engine/runtime.js`, `VARIA`). Abertura (`gancho`): enquadramento ORIGINAL (o usuário testou deixar mais espaço para o título-gancho e preferiu como era antes).
> 🔴 **Elam v4 — ATUAÇÃO E CÂMERA (12/dez/2026, PREVALECE sobre v2/v3)**: movimentação do rosto NATURAL e inteligente.
> - Expressões mudam SÓ quando algo é dito/marcado no roteiro (emoção da fala ou `{Elam: x}`), NÃO em toda fala: fala do Elam sem
>   emoção mantém a expressão anterior; não volta ao "atento" depois de cada fala; a troca no meio da fala (`VARIA`) foi DESLIGADA
>   (o usuário achou antinatural: sobrancelhas subindo e descendo toda hora). Transição de expressão 0,6 s.
> - Quando termina a frase, muda o ângulo (diretor). Planos do Elam SEM zoom: `closeFixo`, `closeFixo2` (closes parados, foco nas
>   expressões), `corpoFixo` (mais próximo mostrando ele e o corpo/braços) e `queixo` (câmera perto, de baixo, do queixo pra cima, com
>   ELE OLHANDO PRA CIMA — sem o rosto encher a tela). Abertura `gancho` (zoom) e `closeUau` (😯) continuam.
> - Cabelos do Elam em teste (`window.ELAM_CABELO`, `CABELO=<estilo> SO=cabelo node tools/imagens.mjs`): franja (atual), lado,
>   espetado, topete, baguncado, ondulado, cortina, raspado — folha em `entregas/elam-cabelos.png`. ESCOLHIDO: nº 5 "baguncado" (padrão da variante c); variações em teste: bag1..bag8 + cor (`window.ELAM_CABELO_COR`/`CABCOR=` claro/escuro/ruivo) — `entregas/elam-cabelos-bagunçado.png`. O usuário achou o bagunçado com FALHAS e pouca simetria → novos CHEIOS e simétricos `cheio1..cheio8` (base contínua + franja dentada colada, inclui curtos) — v2: CASCO FECHADO nas laterais e na nuca (sem aberturas mostrando a cabeça) + cheio9..cheio12 (cachinhos, topete, repartido de lado, tigelinha): `entregas/elam-cabelos-cheios-v2.png`. O usuário pediu o nº 5 (bagunçado) PREENCHIDO: `bagcheio1` (fiel), `bagcheio2` (simétrico), `bagcheio3` (mais curto) — `entregas/elam-cabelo-5-preenchido.png`. ✅ ESCOLHIDO: `bagcheio3` (padrão da variante c). 4 lados: `entregas/elam-cabelo-4-lados.png`. Corpo comprido aprovado ("excelente").
> **Elam v5 (12/dez/2026)**: mais MOVIMENTO — câmera: os planos parados agora deslizam de lado e aproximam devagar (closeFixo, closeFixo2,
> queixo gira um pouco, corpoFixo aproxima); cabeça: falando, acena e vira mais (acompanha a voz); no FIM DE UMA PERGUNTA inclina a cabeça de
> lado e sobe o queixo; na 1ª PERGUNTA ele SEMPRE levanta UM braço (`el_pergunta`, `soUm` = o outro não espelha); ouvindo falas longas de
> Deus, olha pro lado por ~1,6 s tentando entender e volta.
> **Elam v6 — mais VIDA no rosto (12/dez/2026)**: expressões com mais FORÇA (sobrancelhas ×1,6, sorriso/olhos/boca mais marcados, bloco VAR em
> `atualizar`); sobrancelhas CHAPADAS e coladas na pele (não 3D, pedido 12/dez), com altura limitada para ficarem sempre abaixo da franja; bocas por situação: sorriso de
> canto (`ladoSorriso`: irônico, esperto, "levei vantagem"; negativo em dúvida/desconfiado) e boca ondulada (`onda`: vergonha, confuso,
> preocupação, tristeza); novas `el_vantagem` ("levei vantagem", com BRAÇOS CRUZADOS) e `el_vergonha` (corado, olhos pra baixo, boca ondulada).
> Braços cruzados também em `desconfiado`/`emburrado`. Folhas: `entregas/elam-expressoes-rostos.png`, `entregas/elam-expressoes-fortes.png`.
> 🔴 **Expressões REMOVIDAS do Elam (12/dez/2026, pedido do usuário)**: dúvida, desconfiado, "levei vantagem", irônico, esperto e surpresa.
> Não usar nos roteiros do Elam; se aparecerem, a engine troca (`ELAM_REMOVIDAS` em `engine/lib/acting.js`): dúvida/desconfiado → pensativo,
> vantagem/irônico/esperto → sorriso, surpresa → `el_uau` (😯).
> 🔴 **Elam v7 (12/dez/2026, PREVALECE sobre a cabeça do v5)**: cabeça QUASE PARADA (o usuário achou estranho tanto movimento) — quem se
> move é a CÂMERA, que chega no foco do rosto; ele olha um pouco mais PRA CIMA (pitch −0,14/−0,16); inclinação de pergunta bem sutil;
> olhar pro lado ouvindo DESLIGADO (`window.ELAM_OLHA_LADO`). Elam sentado VIRADO PARA A ESQUERDA, lado contrário à árvore (`rotY: −0.38`
> em `ilha-elam`). Braço erguido na 1ª pergunta continua. **Voz de Deus em velocidade NORMAL (`ritmo: 1.0`)** — o 1,1 foi desfeito.
> 🔴 **Elam v8 (12/dez/2026, referência de MOVIMENTOS enviada pelo usuário — só observar, nunca copiar)**:
> - SEM borboletas na ilha (só as luzinhas flutuando).
> - Pose em "V": braços pra frente, mãos juntas no colo, olhando pra baixo (`el_baixo` + gesto `el_v`). TRISTE do Elam = `el_triste`
>   (olhos lacrimejados, cabeça baixa, braços em V e ombros/tronco pra frente, gesto `el_v_triste`); `tristeza`/`choro` viram `el_triste`.
> - Câmera MAIS RÁPIDA e suave: cada plano sai depressa e vai desacelerando (exponencial, τ≈0,9 s), sem parar de vez até o corte (gancho igual).
> - Troca de ângulo a cada FRASE concluída (inclusive no meio da fala): frente → LADO (`ladoElam`) → de baixo pra cima com rosto e céu
>   (`queixo`) → close BEM perto (`closePerto`, zoom curto e lento) → corpo.
> - Na fala: fecha os olhos rápido no começo + INCHADA rápida do corpo (como no Miguel); UMA 2ª expressão na troca de frase (`VARIA`),
>   nunca mudanças constantes. Pés: um sobe e o outro desce, mais rápido. Prévia das poses: `entregas/elam-pose-v-e-triste.png`.
> 🔴 **Elam v9 (12/dez/2026, PREVALECE)**: SEM efeito de inchar; ele olha pro LADO e pra CIMA (para Deus) falando e ouvindo, cabeça estável;
> closes de corte BEM perto, enquadrando da BARRIGA pra cima (`closePerto`, `closeFixo`, `closeFixo2`); reações no tempo certo (nada de
> tristeza total com braços em V sem motivo — `el_triste`/`el_baixo` só quando o roteiro pedir pelo nome); o Elam usa TODAS as expressões do
> Miguel (a lista `ELAM_REMOVIDAS` foi esvaziada; força 1,25×); cores: o teste mais suave foi DESFEITO — o usuário prefere as cores FORTES de antes (saturação 1,0, contraste 1,1, vinheta 0,3, AO 0,9). Céu AZUL testado e NÃO aprovado: fica o roxo (`window.ELAM_CEU`, opções em `ilha-elam`). ✅ Take v9 aprovado ("excelente, perfeito").
> **Elam: corpo e braços (12/dez/2026)**: tronco/barriga mais COMPRIDO (não mais gordo, `KT = 1.25` no bloco VAR de `characters/miguel.js`);
> gestos com os DOIS braços — quando só um braço se mexe, o outro acompanha espelhado a 45% (mão na cabeça/apontar não espelham), sempre natural.
> Mais 8 cabelos (cachinhos, franjao, crista, arrepiado, cachos, tigela, penteado, lateral): `entregas/elam-cabelos-2.png`. Prévia corpo/braços: `entregas/elam-corpo-bracos.png`.
> **Voz de Deus no Elam = WILL** (`CstacWqMhJQlnfLPxRG4`, a mesma dos vídeos do Miguel, estilo D, `ritmo: 1.1`) — decidido 12/dez; Clyde descartada.
> Pendente: voz do Elam (jovem: Lip `DGqQmo441r9TwJq0migX` / Arthur `3LPKEa2TICTsITcoxL7H` / Luke `XwoZPZxbynR76suxXMHd`, áudios em `entregas/elam-vozes-pt/`) — o usuário decide depois; música nova. Vídeo-teste: `entregas/teste-elam-jeito.mp4`.
> **Jeito do Elam (12/dez/2026, em `characters/miguel.js` quando VAR)**: pisca mais (2,6 s, às vezes pisca-pisca duplo), fica CURIOSO enquanto ouve (inclina a cabeça, uma sobrancelha sobe, olhos mais abertos), boquinha menor, INCHA (squash) a cada troca de expressão/gesto (`pulso` vindo de `engine/runtime.js`), pernas mais CURTAS (coxa 68%, canela 62%). Câmeras da conversa recuam 30% para ele (`window.ELAM_CAM`). Diretor: TODA fala que termina troca o ângulo (com silêncio depois → corte no fim da fala, plano de reação).
> **VOZ do Elam (12/dez/2026)**: o usuário quer voz de JOVEM MASCULINO, parecida com a do Miguel (Liam) — não voz de criança. Em teste: Lip `DGqQmo441r9TwJq0migX`, Arthur `3LPKEa2TICTsITcoxL7H`, Luke `XwoZPZxbynR76suxXMHd` (rejeitadas as infantis Teddy/Piku/Leo/Bholu). Deus: Clyde `wyWA56cQNU2KqUW4eCsI` SÓ se tiver a personalidade da Will — testes: Clyde via voice changer sobre a fala da Will, e Clyde TTS suave (estab. 0.75, `[tenderly]`). Flow: `w8PqfVO0AHVYuv2wFXCo`.
> **Elam é um MENINO (criança) e fala como um bonequinho** (12/dez/2026, substitui o 'jovem adulto'). Cenário: continua uma
> **ilha no espaço**, com tons novos no fundo e na ilha. Estilo gráfico novo em teste (low-poly / massinha / voxel com nova paleta).

Fale com o usuário em **português do Brasil**. 🔴🔴 (26/dez, regra do usuário) Ideias, temas, ganchos, frases, roteiros em discussão e sugestões de melhoria: SEMPRE em português; o inglês só aparece quando estamos traduzindo para produção ou, se útil, entre parênteses ao lado do português (ex.: "Ninguém aplaude ela (Nobody claps for her)"). 🆕 **Vídeos para o Instagram são SEMPRE 100% em inglês** (falas, vozes, legendas, título-gancho, nomes, versículos KJV) — pedido do usuário, 9/dez/2026. Roteiros podem ser discutidos em português, mas o vídeo final é em inglês (personagens com nomes que funcionem em inglês). Português só se o usuário pedir explicitamente um teste/versão PT. 🆕 **Horários sempre no horário de Brasília** (UTC−3), nunca em UTC. Ele é o criador do canal
(Miguel's Library / @migueltalksgod): vídeos curtos verticais em que o menino
**Miguel** conversa com **Deus**.

---

## 1. O que este projeto faz

Uma engine em **Three.js + HyperFrames** que transforma um **roteiro em texto**
em um **vídeo 9:16 (1080×1920, 30 fps)** com:
- personagem voxel 3D (Miguel), cenários voxel, câmeras automáticas;
- vozes do **ElevenLabs** (Miguel e Deus), legenda sincronizada palavra por palavra;
- música de fundo com "ducking" (abaixa quando alguém fala) e efeitos sonoros;
- cenas encenadas (flashbacks, imaginação) quando a fala descreve algo, **sempre voltando para a conversa**.

Cada episódio é só uma pasta `episodes/<ep>/` com `roteiro.txt` (+ `falado-elevenlabs.json`).

---

## 2. Regras aprovadas pelo usuário (NÃO quebrar)

### Visual
- Estilo: voxel 3D "massinha", como as imagens aprovadas (`entregas/imagens-aprovacao/` se existir; ou gere com `node tools/imagens.mjs`).
- **Miguel**: moletom amarelo, calça azul-escura, tênis brancos, **cabelo castanho cacheado volumoso** (o cacheado original — o usuário testou um corte curto e REJEITOU), rosto quase quadrado, olhos pretos chapados com brilho branco, sobrancelhas em bloco.
- **Sentado com as pernas ESTICADAS para frente** (sola do tênis virada para a câmera) — nunca joelhos dobrados (`PERNA_ESTICADA` em `characters/miguel.js`).
- **Braços RETOS** (cotovelo esticado) em todos os gestos da conversa, sem exceção (nem "queixo"/"peito"). Os gestos só mudam o ângulo do ombro (`GESTOS` em `engine/lib/acting.js`). Cenas de ação (bicicleta, lâmpada, quarto) têm pose própria.
- 🆕 **1ª fala do Miguel é SEMPRE uma dúvida/pergunta** (pedido do usuário, todos os vídeos novos), como nos vídeos 5 e 13 — nunca uma afirmação ou confissão. O detalhe pessoal vem na 2ª fala dele, depois da resposta curta de Deus.
- 🆕🆕🆕 **Miguel é um JOVEM ADULTO (11/dez/2026, prevalece sobre a regra 'criança' abaixo)**: mais personalidade, voz Liam
  mantida. Continua humilde, sincero e respeitoso, com perguntas diretas e naturais (paradoxo simples, tipo o vídeo campeão);
  quem traz os conceitos profundos continua sendo DEUS.
- (histórico) **Miguel é CRIANÇA, não filósofo (11/dez/2026)**: perguntas simples, ingênuas, do jeito que uma criança fala com o pai
  ("Minha mãe tá triste porque fez algo errado?", "Mas lá fora tá sol…"). NUNCA metáforas ou frases elaboradas na boca do Miguel.
  Quem traz os conceitos (filosofia aplicada, imagens como raiz/chuva/sol) é DEUS, explicando coisas profundas com palavras simples.
- 🆕 **Miguel humilde e respeitoso (pedido do usuário, todos os vídeos novos)**: ele é um menino cristão que respeita Deus.
  Pode mostrar frustração/tristeza com MODERAÇÃO; nada de explosão. Na voz: nada de `[angry]`, `[shouting]`, `[annoyed]`,
  `[shocked]` fortes — use `[a little frustrated]`, `[hesitant]`, `[respectfully]`, `[sheepishly]`. Na animação: evite `indignado`,
  `emburrado` e `[gesto: protesto]`/`cruzados` contra Deus; prefira `preocupacao`, `duvida`, `timido`, `vergonha`, `pensativo`.
- 🆕 **Deus firme, justo, amoroso, misericordioso, sábio e absoluto** (não é psicólogo). Sem diminutivos ("little root", "pouquinho").
- 🆕🆕 **MODELO CAMPEÃO (9/dez/2026, prevalece)**: 8 partes em `instagram/voice.md`, seção "MODELO CAMPEÃO" (contexto → pergunta → Deus já sabia e cita o contexto → perguntas do público → Deus explica → exemplos bíblicos tipo parábola → Miguel entende → frase final que crava). O contexto é o mais importante; antes de escrever, gerar 10 contextos para o usuário escolher.
- 🆕 **Estrutura de todo roteiro novo (pedido do usuário, 6/dez/2026)**: em `instagram/voice.md`, seção "Structure of every episode".
  Resumo: dor humana real → algo aconteceu com o Miguel nos bastidores (só revelado depois) → Miguel pergunta, chamando
  Deus de "Father" → Deus responde de forma criativa mostrando que já sabia, citando o contexto → Miguel confirma rápido →
  2 a 3 exemplos (Bíblia e fora dela; Jesus na maioria dos vídeos) → depois de cada exemplo Deus diz o que o coração dEle quer
  (melhor que o humano) → perguntas de continuação que "fervem" no público → Deus ri suavemente nos momentos certos →
  informação nova o tempo todo → frase final que arrepia → amor de Deus totalmente entendido. Duração média: 2 min.
  🆕 Personagens bíblicos SEM nome e sem "lembra de…" ("Uma vez, um rei…"), exceto **Jesus, sempre pelo nome**; a 1ª resposta de Deus
  mostra que Ele sabe o que aconteceu (🆕 10/dez/2026: pode ser AFIRMAÇÃO curta e firme, não precisa ser pergunta); exemplos fáceis para qualquer pessoa (nada de detalhe sem contexto).
- 🆕 **Olhar variado** (`trilhaOlhar` em `engine/lib/acting.js`): o Miguel NÃO fica o tempo todo olhando para cima. Alterna entre
  Deus (cima), frente/lado (nunca direto na câmera), baixo, pensando e vergonha (cora + mão perto da boca). Sempre termina olhando para Deus.
  Forçar por fala: `[olhar: frente>deus]` (modos: deus, frente, frente2, lado, pensando, baixo, vergonha).
- 🆕 **Cortes não engolem movimentos**: toda mudança de olhar/expressão/gesto começa DEPOIS do corte de câmera (`respeitarCortes`).
- 🆕 **Exceções à regra dos braços retos (pedidas pelo usuário)**: braços cruzados (`[gesto: cruzados]`, pergunta ácida), coçar a cabeça (`cocar`),
  mão perto da boca (vergonha). Outros gestos novos (retos): `abrir`, `apontar`, `protesto`.
  Expressões novas: desconfiado, ironico (sorriso de canto), emburrado, duvida, admirado, aliviado, timido, indignado.
- **A boca NÃO mexe com a fala** (sem lipsync). Ela só muda com as expressões (`lipsync: false`).
- **Deus é SÓ VOZ**: não aparece, sem luz vindo do céu, sem raios, sem luz no rosto do Miguel. Quando Deus fala, a câmera fica no Miguel ouvindo/reagindo, e a fala aparece na legenda.
- Cenário da ilha: **sem gramas altas** (só relevos rentes), árvore com lanterna, laguinho com vitórias-régias, arco de pedra com trepadeiras e lanterna, livros, baú, estrela dourada, cogumelos, luzinhas, céu com via-láctea, planetas e ilhas voxel ao fundo.
- Mostrar mais o **lado direito do rosto do Miguel** (as câmeras ficam do lado `-x`, para onde ele olha).

### 🆕🆕🆕 VOLTA AO VOXEL (11/dez/2026 — PREVALECE sobre tudo de "liso/arredondado" abaixo)
- O usuário decidiu: **todos os vídeos voltam ao padrão VOXEL dos vídeos antigos** (ilha de quadradinhos original,
  cenas de lembrança em voxel com `kit.box`/`kit.Batch`, como nos vídeos 5, 6, 13 etc.). É a marca única do perfil.
- **NÃO usar** `ilha_redonda: sim`, `_ilha-lisa.js`, `_redondo.js` nem cenários lisos (prefixo `d-`) em vídeos novos.
  As regras de "cenário liso/arredondado" abaixo ficam só como histórico.
- **Abertura = distância do vídeo 6 campeão** ("If God is love, why does hell exist?", 42 mil views): Miguel sentado
  de corpo inteiro, já perto, zoom lento na 1ª fala.
- Continua valendo: voz de Deus estilo "D", andar sem correr, squash só em gestos, várias cenas, foco no rosto.

### 🆕🆕 Animação viva e cenários arredondados (pedido do usuário, 10/dez/2026 — vale para TODOS os vídeos novos)
- **Personagens vivos, sempre se mexendo**: nada de boneco parado. Movimentos rápidos e elásticos tipo
  "squash & stretch" (o corpo infla/estica e volta, como se respirasse ou se inchasse) em reações, chegadas e gestos.
- 🆕 **Andar SEM correr (11/dez/2026, prevalece)**: o personagem só se desloca andando com calma e bem animado (`fase: t * 2`), nunca atravessando móveis (desviar com pontos de passagem). Movimento sempre, mas nada apressado.
- 🆕 **Inflar (squash) só em gestos pontuais** (mão no rosto/boca, parar de lado), nunca como respiração constante.
- 🆕 **Cenas de personagem bíblico**: foco no ROSTO dele e no que ele vê (ex.: Elias olhando o CÉU → mostrar o céu de verdade); várias cenas, não só troca de ângulos.
- **Cenários novos mais ARREDONDADOS**, menos quadrados (cantos arredondados, formas suaves/orgânicas, morros e
  móveis com curvas). O **Miguel continua exatamente o mesmo** (visual aprovado).
- **Câmera dinâmica**: ângulos variados com zoom indo nos personagens; nada lento demais, nenhum plano arrastado.
- 🆕 **TODOS os cenários LISOS, em QUALQUER cena (pedido do usuário, 10/dez/2026, reforçado)**: nada de "pecinhas"/voxels nos cenários — chão
  contínuo e liso, objetos em formas suaves (esferas, cápsulas, caixas de canto bem redondo: `scenes/_redondo.js`).
  Só os personagens mantêm o visual de sempre.
- 🆕 **Ilha lisa** (`ilha_redonda: sim` no roteiro → `scenes/_ilha-lisa.js`): chão verde contínuo e liso, ilha achatada
  com base de terra em cone suave. O usuário testou a ilha como ESFERA (pequeno planeta) e **preferiu a achatada**
  (`USAR_ESFERA = false`).

### 🆕🆕 Referência de ESTILO de animação (vídeo enviado pelo usuário, 10/dez/2026 — só o estilo, não a história/áudio)
Copiar a fórmula visual, nunca o vídeo (personagens, objetos e roteiro são nossos):
- **Cenas reais** (casa, escola): luz quente de sol, fundo desfocado (profundidade de campo), brilho suave, planos médios
  perto dos personagens, câmera SEMPRE deslizando/aproximando (nunca parada).
- ~~Pintura a óleo nas metáforas~~ — **o usuário NÃO quer** (10/dez/2026). Aproveitar só os gráficos dos bonecos,
  dos cenários e os movimentos.
- **Um objeto-símbolo que volta o vídeo todo** e visualiza a ideia (no deles, um pote de água; no nosso en22, o copo d'água).
- **Ritmo**: na abertura, cortes a cada ~1,5–3 s; depois, trechos longos e contínuos com a câmera se movendo dentro da cena.
- **Personagens expressivos**: gestos com as mãos (mão no rosto, acenar), seguram objetos, reagem o tempo todo.

### Câmera / edição
- 🆕 **SEM teaser bíblico (pedido do usuário, 6/dez/2026)**: os vídeos começam direto na 1ª pergunta do Miguel. Não usar `teaser:` no roteiro (o suporte continua em `tools/build.mjs`, mas desligado).
- 🆕 **Abertura (versão final, a partir do vídeo 15)**: a câmera começa na distância do vídeo 5 (Miguel de corpo inteiro, já perto) e faz um zoom LENTO e progressivo durante a 1ª fala inteira — chega perto do Miguel quando ele termina a frase; na resposta de Deus troca o ângulo (`gancho` em `cameras/cameras.js`). O usuário testou começar bem longe e preferiu esta.
- **Abertura** (versão atual, pedida pelo usuário): começa mais longe (Miguel de corpo inteiro + parte da ilha — não a ilha inteira) e faz um **zoom RÁPIDO** (~3 s) até bem perto do Miguel, com o título-gancho no topo (`gancho` em `cameras/cameras.js`). Vale para todos os vídeos, salvo pedido contrário.
- Final: a câmera se afasta devagar até mostrar a ilha inteira.
- 🆕 **1ª resposta de Deus SEMPRE troca de ângulo** (todos os vídeos): o zoom de abertura cobre só a 1ª fala do Miguel;
  a câmera não fica parada onde o zoom terminou (`dirigir()` em `cameras/cameras.js`).
- 🆕 **Cena no meio da fala**: `[cena: x @Palavra]` faz a cena entrar na sílaba inicial dessa palavra
  (ex.: ep2, o Vitor aparece no "Vi" de "Vitor"; `[cena: ilha-flutuante]` antes da fala seguinte volta para a conversa).
- 🆕 **Duas cenas na mesma fala**: `[cena: x]` + `[cena2: y @Palavra]` (ep13: culpa → cruz em "sacrifice").
- 🆕 **Escala**: o Miguel sentado tem ~2,5 de altura (rosto a ~2 m). Interiores pequenos usam `scenes/_quarto.js`
  (quarto escalado por E=1,7, pufe de 0,62 para ele sentar). No vertical 9:16 a largura visível é ~0,56× a altura:
  câmeras a 5–6 m com fov 44–50 para enquadrar rosto + cenário. Em `kit.box` a escala da malha É o tamanho (não use setScalar).
- 🆕 **Nada de close com zoom imenso (pedido do usuário, ep7b)**: nenhum personagem perto demais da câmera — o rosto nunca enche a tela.
  Nas cenas encenadas, câmera a ≥ 5 m do rosto (fov 44–50); **Jesus NUNCA em close apertado** (plano médio, corpo/ombros à mostra).
  **Personagens nunca se atravessam**: crianças sentadas lado a lado a ≥ 2,2 de distância; confira por snapshot.
- Quando alguém descreve algo (lembrança, exemplo), **mostrar a cena encenada** e depois **voltar para a conversa**.
- 🆕 **Nenhum plano pode ficar parado muito tempo** (perde retenção). Quando o Miguel pergunta → foco nele; quando Deus responde → **trocar o ângulo**. Falas longas devem ter mais de um ângulo (já implementado em `dirigir()`).

- 🆕 **Vale para TODOS os vídeos (6, 7, 8, 2, 3 e os futuros)**: na 1ª pergunta do Miguel ele olha SÓ para Deus;
  a cada corte a câmera começa um pouco mais para trás e vai fazendo zoom/deslizando suavemente no Miguel (PLANOS em `cameras/cameras.js`).

- 🆕 **Mais cenas, menos Miguel (pedido do usuário, vale para todos os vídeos novos)**: toda fala de Deus que descreve
  algo (exemplo, lembrança, metáfora) ganha uma cena encenada; não deixar longos trechos só com ângulos do Miguel.
  Mas cada cena nova precisa ficar na tela tempo suficiente para ser bem vista (fala inteira, ~4 s ou mais) — não picotar.
- 🆕 **Bola de luz = Deus nas cenas encenadas** (exceção pedida pelo usuário no ep6): `scenes/_luz.js` (`criarOrbe`).
  Ex.: rodeando a Emma bebê (`emma-berco`), entrando no coração do Miguel e deixando-o brilhando (`miguel-coracao`).
  Na conversa da ilha Deus continua sendo só voz.

### Legenda / texto na tela (estilo do vídeo de referência)
- 🆕 **Versículos = SÓ a citação (pedido do usuário, ep15 em diante)**: ex. "Genesis 37:3 (KJV)", logo abaixo de "MIGUEL & GOD", visível (38px, branco, caixa escura), entra na fala marcada e some quando a cena muda. NÃO escrever o texto do versículo (`[versiculo: Ref | texto @Palavra]` continua igual no roteiro; o texto é ignorado na tela).
- 🆕 **Título-gancho menor (a partir do vídeo 15)**: 62px (era 84px), mais alto (top 250px), para não tampar o rosto do Miguel durante o zoom de abertura (`#gancho` em `tools/build.mjs`).
- 🆕 **Gancho da tela ≠ fala do Miguel (pedido do usuário, 10/dez/2026)**: o título-gancho NUNCA repete a 1ª pergunta. É outra frase, curtíssima (≤ 7 palavras), lida num relance, que abre uma pergunta que só o FINAL responde (loop aberto) — a pessoa não consegue sair sem saber a resposta. Não entregar a virada.
- Selo "MIGUEL & DEUS" no topo; título-gancho grande no começo (`gancho:` no roteiro, `*palavra*` = vermelho).
- Legenda central, branca, em "karaokê" (palavra futura apagada, acende quando é falada), com etiqueta do nome de quem fala acima.
- **Etiquetas de nome com cores diferentes**: **DEUS = fundo amarelo (`#F2C230`) + texto preto**; **MIGUEL = fundo azul (`#2F7BEB`) + texto branco**. Cores em `perfil.etiqueta` de cada personagem (`characters/*.js`), aplicadas em `tools/build.mjs`. Personagem novo: definir `etiqueta: { fundo, texto }`.
- 🆕 **Legenda bem sincronizada (pedido do usuário, v2 — todos os vídeos)**: o bloco aparece junto com a 1ª palavra
  (nunca espera o anterior), cada palavra acende no instante em que é dita, o fim da palavra é limitado ao fim real
  do áudio e o bloco fica só ~0,4 s depois da última palavra (`tools/build.mjs`, seção 5). Não voltar ao "0,7 s+".
- Tamanho da etiqueta: nome em **30px** (o usuário pediu maior que os 24px originais), `.legenda .quem` em `tools/build.mjs`.

### Vozes (ElevenLabs)
- Miguel: voice_id **`VCgLBmBjldJmfphyB8sZ`** ("Liam"). Deus: voice_id **`CstacWqMhJQlnfLPxRG4`** ("Will"). Em 9/dez/2026 o usuário testou Clyde, Quentin, Declan, Adam e Oliver (PT e EN) e decidiu manter a Will. Em 10/dez/2026 testou de novo (Clyde editada/regerada, Carlos `NFmEzNOony1UsEJGXLth`, Lucas `GIuLCSVfgJaUuh7hYOY8`, Arthur Freeman `5lrBPYY4YvMbKHTo8kvZ`, Sergio `rnJZLKxtlBZt77uIED10`) e decidiu de novo: **Will, normal, sem edição de áudio** (eco/ambiência rejeitados).
- 🆕🆕 **Jeito de Deus falar (aprovado 11/dez/2026, estilo "D")**: pai amoroso que EXPLICA com paciência — autoridade com
  misericórdia e paciência com o Miguel. Comece as falas de Deus com `[patiently] [like a loving father explaining] [warmly]`,
  use `[gently]` e `[calmly] [with quiet authority]` nas frases-chave (⚠️ 19/dez: trocar `[with quiet authority]` por `[with gentle, confident strength]` — ver TOM DE VOZ DE DEUS no topo); estabilidade 0.55, similaridade 0.9. Sem eco/efeitos.
  🆕 **Ritmo (11/dez/2026)**: as pausas estão perfeitas, mas a FALA deve ser um pouco mais rápida → `ritmo: 1.1` em
  `characters/deus.js` (o `tools/voz.py` acelera só os trechos de fala, pausas intactas; o build reajusta a legenda).
- Modelo: **`eleven_v4`** (o mais avançado) com direções de voz entre colchetes no texto falado. Idioma `pt`.
- Ajustes: Miguel estabilidade 0.45, Deus 0.6, similaridade 0.85.
- Ritmo **lento e natural, sem correr**: usar `[slowly]`, reticências `…` e `[pause]`/`[short pause]`.
- **Risada de Deus = risinho leve**: `[chuckles softly]`.
- 🆕 **NUNCA deixar a voz virar sussurro.** Não use `[whispers]` nem `[softly]` (o `[softly] [slowly]` deixou Deus sussurrando em "Você se lembra daquele dia…"). Para calma, use `[warmly]`, `[gently]`, `[calmly]`, `[tenderly]` — e confira.
- **Cortar respirações** (feito automaticamente em `tools/voz.py`, função `sem_respiracao`).

### Música
- Episódio 001 usa `assets/musica/musica-2.mp3` (música enviada pelo usuário). A música entra em loop se o vídeo for maior e abaixa sob as vozes.

---

## 3. Estrutura do projeto

```
characters/   miguel.js (corpo, rosto, expressões, voz) · deus.js (só voz)
scenes/       ilha-flutuante.js (diálogo) · rua-bicicleta.js · rua-ultimo-segundo.js
              lampada-magica.js · quarto-noite.js (cenas de AÇÃO com coreografia própria)
props/        bicicleta.js · carro.js
cameras/      cameras.js — planos (gancho, close, close2, medio, contraplongee, aberto, lento, afastar) + diretor automático
engine/       runtime.js (monta tudo e desenha o instante t) · lib/kit.js (voxels) · lib/acting.js (expressões/gestos)
tools/        build.mjs (roteiro → vídeo) · roteiro.mjs (parser) · voz.py (processa vozes, corta respiração)
              sfx.mjs (efeitos sintetizados) · imagens.mjs (imagens de aprovação)
              baixar_el.py (baixa falas do ElevenLabs) · baixar_palavras.py (tempos das palavras p/ legenda)
episodes/     <ep>/roteiro.txt + falado-elevenlabs.json
vozes-elevenlabs/<ep>/  faXX.mp3 + faXX.txt (assinatura) + faXX.palavras.json (tempos)
assets/       musica/ · sfx/
out/          gerado (projeto HyperFrames por episódio + mp4). Ignorado no git.
```

Expressões disponíveis: neutro, atento, sorriso, alegria, risada, surpresa, espanto, tristeza,
preocupacao, medo, curioso, pensativo, esperto, confuso, determinacao, paz, vergonha, lembrando,
assustado, choro (com lágrimas), comovido (sorriso com **olhos brilhando**), brilho (olhos brilhando).

**Bochechas coradas (vergonha/timido) quase nunca (pedido do usuário, ep15):** só em raríssimas ocasiões. A 1ª expressão do vídeo é a do vídeo 5 (`curioso`, rosto sério/atento); decepção/frustração com `tristeza`/`preocupacao`, não com `vergonha`/`timido`.

**Regra de emoção (pedido do usuário):** em revelações BOAS de Deus, o Miguel fica com os **olhos brilhando**
(`comovido` ou `brilho`, parâmetro `shine`) — **não chora**. Lágrimas (`choro`, parâmetro `tear`) **só** em
fatos/revelações realmente tristes.

---

## 4. Formato do roteiro (`episodes/<ep>/roteiro.txt`)

```
titulo: E se fosse o último segundo?
cenario: ilha-flutuante
musica: assets/musica/musica-2.mp3
gancho: Perdão no *último segundo* vale?
marca: MIGUEL & DEUS
expressao_final: comovido
cauda: 5

Miguel (curioso): Pai, se eu pedir perdão um segundo antes de morrer, vale?
Deus: Se for de coração, vale. {Miguel: surpresa}
Deus: (risos) Você é bem esperto, não é?
[cena: rua-bicicleta]
Deus: Você se lembra daquele dia que você caiu de bicicleta na rua?
[acao: queda]
Miguel (lembrando): Lembro sim. Nossa, foi tão rápido.
[cena: ilha-flutuante]
Miguel (preocupacao): Tá Pai, eu já entendi. Mas…
```
- `Nome (emoção): fala` · `{Miguel: reação}` = reação de quem ouve · `(risos)` no começo = risada.
- `[cena: x]` troca de cenário a partir da próxima fala · `[acao: x]` marca um momento da coreografia.
- `[camera: close]` força o plano · `[pausa: 1.0]` silêncio extra · `[gesto: queixo]`.
- Falas longas que mudam de cena no meio: **dividir em linhas** (ex.: a fala da lâmpada e a do choro foram separadas).

### Texto falado (`episodes/<ep>/falado-elevenlabs.json`)
A legenda usa o texto do roteiro; a VOZ usa este texto, com direções do v4:
```json
{
  "_padrao": { "modelo": "eleven_v4", "miguel": { "estabilidade": 0.45, "similaridade": 0.85 },
               "deus": { "estabilidade": 0.6, "similaridade": 0.85 } },
  "fala01": "[curious] [slowly] Pai… se eu pedir perdão um segundo antes de morrer… vale?",
  "fala05": "[chuckles softly] [warmly] Você é bem esperto, não é? [short pause] Mas deixa eu te fazer uma pergunta."
}
```
`faXX` = posição da fala no roteiro (fala01, fala02…).

---

## 5. Fluxo de produção de um episódio

1. **Preparar o ambiente** (container novo):
   ```bash
   npm install
   pip install kokoro-onnx soundfile numpy
   ```
   O conector do ElevenLabs precisa estar ligado na sessão (ferramentas `mcp__ElevenLabs_completo__*`).
   A rede precisa liberar **`elevenlabsusercontent.com`** (de onde se baixam os áudios). Se o download
   der 403 do proxy, peça para liberar esse host no ambiente.

2. **Escrever** `roteiro.txt` e `falado-elevenlabs.json`.

3. **Listar falas pendentes**: `node tools/build.mjs episodes/<ep> --sem-render`
   → gera `vozes-elevenlabs/<ep>/pendentes.json` (texto, voz, ajustes, `assinatura`).

4. **Gerar vozes no ElevenLabs (via MCP)**:
   - `creative_create_flow` (um flow por episódio);
   - para cada fala: `creative_add_flow_node` com `node_type: "tts"`, `model_id: "eleven_v4"`,
     `prompt` = texto falado, `model_parameters: {"voice_id": ..., "language_code": "pt",
     "voice_settings": {"stability": X, "similarity": 0.85}}` (no v4 a chave é `similarity`;
     no multilingual_v2 é `similarity_boost` e existe `speed`);
   - `creative_run_flow_nodes` em lotes (máx. 20 nós por chamada), `generations_count: 1`;
   - `creative_get_flow_run_status` até `all_completed`;
   - baixar: `python3 tools/baixar_el.py <ep> '{"fala01": "<content_url>", ...}'`
     (grava o mp3 e a assinatura certa). Guarde o mapa fala→nó em `vozes-elevenlabs/<ep>/nos-elevenlabs.json`.

5. **Tempos das palavras (legenda sincronizada)**: para cada fala, `creative_transcribe_audio` com
   `model_id: "eleven_scribe_v1"` e `connect_from: [<nó tts>]` (custa 0 créditos). Depois
   `python3 tools/baixar_palavras.py <ep> '{"fala01": "<words_download_url>", ...}'`.
   Obs.: o Scribe aqui devolve o próprio texto com tempos (alinhamento), não serve para checar pronúncia.

6. **Conferir quadros antes de renderizar**:
   `node tools/build.mjs episodes/<ep> --sem-render` e depois, dentro de `out/<ep>/`:
   `npx --prefix <raiz> hyperframes snapshot --at 1,10,20 --no-end -o <pasta>` → ver o contact sheet.
   Verifique: câmera não atravessando objetos, rosto visível, cena legível, legenda ok.

7. **Render final** (sem GPU é lento: ~1 min de render por segundo de vídeo). Para vídeos longos,
   rodar destacado para não ser interrompido:
   ```bash
   cd out/<ep> && setsid bash -c 'HYPERFRAMES_RENDER_DETACHED=1 npx --prefix <raiz> hyperframes render -o <raiz>/out/<ep>.mp4 -q looks -f 30 < /dev/null > render.log 2>&1; echo FIM $? >> render.log' &
   ```
   Progresso: `grep -o '"done":[0-9]*,"total":[0-9]*' render.log | tail -1`.

7a. 🆕 **Progresso do render (23/dez, regra do usuário)**: sempre deixar um vigia (Monitor) avisando cada fatia pronta e SEMPRE com a PREVISÃO de conclusão em horário de Brasília (ritmo médio das fatias × fatias restantes + ~1 min para juntar).

7b. 🆕 **Render em FATIAS (10/dez/2026)**: o container reinicia sozinho no meio de renders longos e perde tudo.
   Use `tools/fatias/` (fatiar.py + rodar-en22.sh como modelo): renderiza fatias de 10 s (cada uma fica salva),
   continua da que falta se reiniciar, e no fim junta tudo com o `mix-referencia.wav` como áudio.

8. **Entregar** o mp4 (cópia em `entregas/`) com `SendUserFile`.

Imagens de aprovação (cenário + Miguel em 4 ângulos + 16 expressões): `node tools/imagens.mjs` → `out/imagens/`.

---

## 6. Como criar coisas novas

- **Cena de ação nova** (flashback/imaginação): copiar `scenes/lampada-magica.js` (mais simples) ou
  `scenes/rua-bicicleta.js` (com marcos). Exporta `perfil {tipo:"acao"}`, `sons(marcos, cena)`,
  `expressoes(marcos, cena)` e `construir()` → `{ root, atualizar(t, {marcos, inicio}) → {miguel:{pos,rot,pose,olhar}}, planos(marcos, fim, inicio) }`.
  A coreografia pode ser proporcional à duração da cena (como a lâmpada) para caber em qualquer fala.
- **Objeto novo**: `props/<nome>.js` com voxels (`kit.box`, `kit.Batch`).
- **Plano de câmera novo**: função em `PLANOS` (`cameras/cameras.js`); regras do diretor em `dirigir()`.
- **Som novo**: entrada em `tools/sfx.mjs` (ffmpeg) ou um `.wav` gravado em `assets/sfx/<nome>.wav`.
- **Expressão nova**: `EXPRESSOES` em `engine/lib/acting.js`.

---

## 7. Armadilhas já conhecidas (evite)

- **NUNCA** editar arquivo com `open(p,'w').write(open(p).read())` em Python — isso APAGA o arquivo
  (aconteceu duas vezes com `tools/build.mjs`). Use a ferramenta Edit ou leia antes de abrir para escrita.
  Faça `git commit` depois de cada etapa que funcionar.
- Plano gratuito do ElevenLabs tem limite por minuto; o usuário já está num plano pago, mas a fila
  ainda faz "concurrency limit" e tenta de novo sozinha — é só continuar consultando o status.
- Não gere a mesma fala duas vezes para "tentar de novo": cobra de novo.
- Câmeras de cena de ação: cuidado com árvores/postes/casas na frente (já aconteceu na rua). Sempre confira por snapshot.
- Personagem deitado ficou ruim (rosto escondido); prefira sentado.
- O sol/luz de uma cena deve iluminar o rosto do Miguel (na rua, o sol veio de trás e o rosto ficou escuro).

---

## 8. Estado atual

- Episódio 001 ("E se fosse o último segundo?") pronto: `out/ep001-perdao.mp4` (2 min 12 s), 25 falas,
  8 trechos de cena. Flow do ElevenLabs desse episódio: `6fr5liUcrB2sSYV237z5`.

## 9. 🆕 Pendências pedidas pelo usuário (fazer no próximo vídeo)

1. ✅ **Cores das etiquetas de nome** — FEITO: DEUS = amarelo + texto preto; MIGUEL = azul + texto branco;
   etiqueta aumentada (nome 24px → 30px). Ver §2 "Legenda".
2. **Proibido sussurro**: revisar `falado-elevenlabs.json` — trocar `[softly]`/`[whispers]` por
   `[warmly]`/`[gently]`/`[calmly]`. Regerar a fala 06 do ep001 ("Você se lembra daquele dia…") se for refazer o ep001.
3. **Mais dinamismo de câmera**: no diretor (`dirigir()` em `cameras/cameras.js`), trocar de ângulo a
   cada troca de quem fala (pergunta do Miguel → foco nele; resposta de Deus → outro ângulo) e
   **dividir falas longas (> ~4 s) em 2+ planos**. Evitar planos parados longos.
