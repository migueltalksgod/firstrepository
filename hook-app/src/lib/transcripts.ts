import "server-only";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import type { TopicId } from "./topics";

const ROOT = path.join(process.cwd(), "transcripts");
const MAX_CHARS = 60_000;

/** Whole transcripts for a topic, in file-name order, up to MAX_CHARS. */
export async function loadTranscripts(topic: TopicId): Promise<string[]> {
  let files: string[];
  try {
    files = (await readdir(path.join(ROOT, topic))).filter((f) => f.endsWith(".txt")).sort();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }

  const texts: string[] = [];
  let total = 0;
  for (const file of files) {
    const text = (await readFile(path.join(ROOT, topic, file), "utf8")).trim();
    if (!text) continue;
    if (total + text.length > MAX_CHARS) {
      console.warn(`[transcripts] ${topic}: size limit reached, skipping ${file} and later files`);
      break;
    }
    texts.push(text);
    total += text.length;
  }
  return texts;
}
