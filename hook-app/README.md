# Thumbstall (nome provisório)

Gerador de ganchos virais para Reels, Shorts e TikTok.

## Rodar no seu computador

1. Instale o Node.js, versão LTS: https://nodejs.org
2. Crie uma chave em https://platform.claude.com, no menu **API keys**, e coloque créditos em **Billing**.
3. Abra o terminal dentro desta pasta (`hook-app`) e rode, um por vez:

   ```
   npm install
   npm run setup
   npm run dev
   ```

   O `npm run setup` pede a chave e a guarda em `.env.local`, que nunca vai para o GitHub.
4. Abra http://localhost:3000

Cada navegador tem 2 testes grátis. Para testar mais, abra uma janela anônima.
Depois de 10 testes no dia, pare o app (Ctrl+C) e rode `npm run dev` de novo.

## Onde mudar as coisas

| O quê | Arquivo |
|---|---|
| Nome, preço, limite grátis | `src/lib/config.ts` |
| Temas e estilos | `src/lib/topics.ts` |
| Instruções dadas à IA | `src/lib/generate-hooks.ts` |
| Transcrições virais | `transcripts/` (veja o README de lá) |

## Ainda falta

- Login e biblioteca (Supabase), assinatura e webhook (Stripe), gerador do roteiro completo.
- Mover para o Supabase as transcrições e a contagem de uso por IP.
