// Refaz SÓ o áudio de um vídeo já renderizado (ex.: trocar a música de fundo),
// mantendo a imagem idêntica (vídeo copiado sem recodificar).
// Uso: node tools/remix.mjs out/<ep> <video-entrada.mp4> <video-saida.mp4> [ganho_dB=0]
// Lê os <audio class="clip"> do index.html (src, data-start, data-duration, data-volume)
// e mixa tudo como o render do HyperFrames faz.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
const [dir, entrada, saida, ganhoDb = "0"] = process.argv.slice(2); // ganho final (o render do HyperFrames sai ~3 dB mais alto)
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const clips = [...html.matchAll(/<audio[^>]*>/g)].map(([tag]) => {
  const a = (n) => (tag.match(new RegExp(`${n}="([^"]*)"`)) || [])[1];
  return { src: a("src"), ini: +a("data-start"), dur: +a("data-duration"), vol: +(a("data-volume") ?? 1) };
});
const dur = parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", entrada], { encoding: "utf8" }));
const args = ["-y", "-loglevel", "error"];
const f = [];
clips.forEach((c, i) => {
  args.push("-i", path.join(dir, c.src));
  const ms = Math.round(c.ini * 1000);
  f.push(`[${i}:a]atrim=0:${c.dur},aresample=48000,aformat=channel_layouts=stereo,volume=${c.vol},adelay=${ms}|${ms}[a${i}]`);
});
const wav = path.join(dir, "remix.wav");
f.push(`${clips.map((_, i) => `[a${i}]`).join("")}amix=inputs=${clips.length}:normalize=0,apad,atrim=0:${dur},volume=${ganhoDb}dB,alimiter=limit=0.89:level=false:latency=1[out]`);
execFileSync("ffmpeg", [...args, "-filter_complex", f.join(";"), "-map", "[out]", "-ar", "48000", wav]);
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", entrada, "-i", wav, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", saida]);
console.log("▸", saida, `(${clips.length} trilhas de áudio)`);
