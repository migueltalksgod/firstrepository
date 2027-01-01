// Pergunta a chave da Anthropic e grava em .env.local (arquivo que nunca vai para o GitHub).
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";

const file = new URL("../.env.local", import.meta.url);
const rl = createInterface({ input: process.stdin, output: process.stdout });
const key = (await rl.question("\nCole aqui sua chave da Anthropic e aperte Enter: ")).trim();
rl.close();

if (!/^sk-ant-\S+$/.test(key)) {
  console.log("\nIsso não parece uma chave da Anthropic (ela começa com sk-ant-). Rode npm run setup de novo.\n");
  process.exit(1);
}

const others = existsSync(file)
  ? readFileSync(file, "utf8").split(/\r?\n/).filter((l) => l.trim() && !l.startsWith("ANTHROPIC_API_KEY="))
  : [];
writeFileSync(file, [...others, `ANTHROPIC_API_KEY=${key}`, ""].join("\n"), { mode: 0o600 });
console.log("\nChave salva. Agora rode: npm run dev\n");
