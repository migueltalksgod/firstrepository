# Miguel Engine — animação 3D voxel com Three.js + HyperFrames

Cada episódio é **só um roteiro em texto**. A engine cuida de voz, lipsync,
expressões, gestos, câmeras, legendas, música e render em 9:16.

```
miguel-engine/
├── characters/          personagens (um arquivo cada)
│   ├── miguel.js        corpo voxel + rosto expressivo + voz jovem
│   └── deus.js          presença: luz do alto, raios, partículas + voz grave
├── scenes/
│   ├── ilha-flutuante.js   cenário de diálogo (terreno, arco, lanterna, céu, planetas...)
│   └── rua-bicicleta.js    cenário de AÇÃO (flashback): coreografia, câmeras e sons próprios
├── props/               objetos reutilizáveis (bicicleta.js, carro.js)
├── cameras/
│   └── cameras.js       planos (gancho, close, medio, deus, aberto, lento...) + diretor automático
├── engine/
│   ├── runtime.js       monta tudo no navegador e desenha qualquer instante t
│   └── lib/kit.js       blocos voxel, lotes instanciados, aleatoriedade com semente
│       lib/acting.js    catálogo de expressões e gestos, piscadas, lipsync
├── episodes/
│   └── ep001-perdao/roteiro.txt
├── assets/musica/       trilhas
├── tools/
│   ├── build.mjs        roteiro -> vozes -> mixagem -> projeto HyperFrames -> MP4
│   ├── roteiro.mjs      parser do roteiro
│   ├── sfx.mjs          efeitos sonoros sintetizados (motor, buzina, queda, whoosh...)
│   └── voz.py           vozes Kokoro (offline) com mistura de timbres, tom e efeitos
└── out/                 gerado: out/<episodio>/ (projeto HyperFrames) e out/<episodio>.mp4
```

## Fazer um episódio

```bash
npm install
pip install kokoro-onnx soundfile
node tools/build.mjs episodes/ep001-perdao
```

Opções: `--sem-render` (só gera o projeto, para pré-visualizar com
`npx hyperframes preview` dentro de `out/<ep>/`) e `--qualidade draft`.

## Formato do roteiro

```
titulo: Perdão no último segundo
cenario: ilha-flutuante
musica: assets/musica/musica-do-nilo.mp3
final: Continua...

Miguel (curioso): Pai, se eu pedir perdão um segundo antes de morrer, vale?
Deus: Se for de coração, vale. {Miguel: surpresa}
Deus: (risos) Você é bem esperto, não é?
[camera: lento]
Miguel (assustado): Aquele carro passou tão perto.
```

- `Nome (emoção): fala` — emoção opcional. Disponíveis: neutro, atento, sorriso,
  alegria, risada, surpresa, espanto, tristeza, preocupacao, medo, curioso,
  pensativo, esperto, confuso, determinacao, paz, vergonha, lembrando, assustado.
- `(risos)` no começo da fala gera uma risada falada e anima a luz/personagem.
- `{Miguel: surpresa}` no fim de uma fala = reação de quem está ouvindo.
- `[camera: nome]` força o plano da próxima fala; sem isso o diretor automático escolhe.
- `[gesto: queixo]`, `[pausa: 1.0]` também funcionam.
- `[cena: rua-bicicleta]` troca de cenário a partir da próxima fala (ex.: flashback).
  `[acao: queda]` marca momentos da coreografia da cena de ação.
  `[cena: ilha-flutuante]` depois da última fala = volta para a conversa no final.
- Cabeçalho: `gancho: Perdão no *último segundo* vale?` (título do começo, `*...*` em vermelho),
  `marca: MIGUEL & DEUS` (selo no topo), `expressao_final: pensativo`.
- A boca **não** acompanha a fala (só muda com as expressões): `lipsync: false` no perfil do personagem.
- Cabeçalho opcional: `musica_lufs: -25` (volume da música), `expressao_inicial: curioso`.

## Adicionar coisas

- **Personagem novo:** copie `characters/miguel.js`, mude `perfil` (nome, cor da
  legenda, voz) e o `construir()`. O nome no roteiro passa a ser reconhecido.
- **Cenário novo:** copie `scenes/ilha-flutuante.js`; precisa devolver
  `ancoras` (assento, ceu, centro) e `lugares.principal`.
- **Cena de ação nova (flashback, lembrança):** copie `scenes/rua-bicicleta.js`. Ela exporta
  `tempos(marcos)`, `expressoes(marcos)`, `sons(marcos)` e, no `construir()`, `atualizar(t)` devolve a
  pose/posição dos atores e `planos()` as câmeras.
- **Efeito sonoro gravado:** coloque um `.wav` em `assets/sfx/` com o mesmo nome (ex.: `buzina.wav`).
- **Plano de câmera novo:** adicione uma função em `PLANOS` (`cameras/cameras.js`).
- **Voz:** em `perfil.voz` — `mistura` de vozes Kokoro, `velocidade`, `tom`
  (>1 mais agudo) e `efeitos` (filtros ffmpeg).

## Vozes do ElevenLabs

Miguel e Deus usam vozes do ElevenLabs (`perfil.voz.provedor = "elevenlabs"` em `characters/*.js`,
com `voice_id`, modelo `eleven_multilingual_v2`, estabilidade 0.8 e similaridade 0.8).
O áudio é gerado pelo conector do ElevenLabs (no Claude) e guardado em
`vozes-elevenlabs/<episodio>/faXX.mp3` + `faXX.txt` (assinatura: texto, voz e ajustes).

Fluxo de um episódio novo:
1. `node tools/build.mjs episodes/<ep> --sem-render` → lista as falas que faltam em
   `vozes-elevenlabs/<ep>/pendentes.json`.
2. Gerar cada fala no ElevenLabs e baixar com `python3 tools/baixar_el.py <ep> '{"fala01": "<url>", ...}'`.
3. Rodar o build de novo (agora renderiza). Se mudar o texto de uma fala, só ela é pedida de novo.

Para voltar à voz offline (Kokoro), troque `voz` por `vozKokoro` no perfil do personagem.

## Imagens de aprovação

`node tools/imagens.mjs` gera em `out/imagens/` o cenário, o Miguel em 4 ângulos e a folha de expressões.
