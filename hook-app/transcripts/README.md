# Transcrições dos vídeos virais

Uma pasta por tema, um arquivo `.txt` por vídeo:

```
transcripts/
  money/        video-01.txt  video-02.txt
  fitness/      video-01.txt
```

O nome da pasta é o `id` do tema em `src/lib/topics.ts`. Com pelo menos uma
transcrição na pasta, o gerador passa a usar a estrutura dela naquele tema.

- Cole só o texto falado. Se souber, coloque as visualizações na primeira linha: `Views: 2.4M`.
- Os arquivos entram em ordem alfabética até cerca de 60 mil caracteres por tema.
  Ponha os melhores primeiro (`01-...`, `02-...`).
- As pastas de temas são ignoradas pelo Git, porque o repositório é público.
