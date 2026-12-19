// Biblioteca de efeitos sonoros sintetizados com ffmpeg (sem arquivos externos).
// Gera assets/sfx/<nome>.wav uma vez. Para usar um som gravado de verdade,
// basta colocar um arquivo com o mesmo nome em assets/sfx/ (ele não é sobrescrito).
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const SR = 48000;
// cada som: [duração, filter_complex que termina em [out]]
const SONS = {
  buzina: [0.8,
    `aevalsrc='(0.5*sgn(sin(2*PI*392*t))+0.4*sgn(sin(2*PI*494*t)))*(lt(t,0.17)+between(t,0.25,0.72))':s=${SR}:d=0.8,lowpass=f=2800,highpass=f=200,volume=0.35[out]`],
  "motor-aproxima": [5,
    `aevalsrc='0.6*sin(2*PI*(48+14*t/5)*t)+0.35*sin(2*PI*2*(48+14*t/5)*t)+0.2*sin(2*PI*3.1*(48+14*t/5)*t)':s=${SR}:d=5[e];` +
    `anoisesrc=color=brown:a=0.6:d=5:r=${SR},lowpass=f=500[n];[e][n]amix=inputs=2:normalize=0,volume='pow(t/5,2.2)':eval=frame,alimiter=limit=0.9[out]`],
  "passagem-lenta": [3,
    `aevalsrc='0.7*sin(2*PI*34*t)+0.4*sin(2*PI*68*t)':s=${SR}:d=3[e];anoisesrc=color=pink:a=0.8:d=3:r=${SR},bandpass=f=420:w=500[n];` +
    `[e][n]amix=inputs=2:normalize=0,volume='exp(-pow((t-1.0)/0.55,2))':eval=frame,aecho=0.8:0.5:120|240:0.3|0.15,alimiter=limit=0.9[out]`],
  queda: [1.2,
    `aevalsrc='0.9*sin(2*PI*70*t)*exp(-t*12)+0.25*(sin(2*PI*930*t)+sin(2*PI*1370*t)+0.6*sin(2*PI*2110*t))*exp(-t*7)':s=${SR}:d=1.2[a];` +
    `anoisesrc=color=white:a=0.5:d=1.2:r=${SR},bandpass=f=2400:w=1800,volume='exp(-t*4.5)':eval=frame[b];[a][b]amix=inputs=2:normalize=0,alimiter=limit=0.9[out]`],
  passaro: [2.2,
    `aevalsrc='0.3*sin(2*PI*(3200+900*sin(2*PI*14*t))*t)*(between(t,0.1,0.28)+between(t,0.36,0.5)+between(t,1.3,1.45)+between(t,1.52,1.7))':s=${SR}:d=2.2,highpass=f=1500[out]`],
  pedal: [12,
    `anoisesrc=color=white:a=0.5:d=12:r=${SR},highpass=f=3500,volume='0.5*lt(mod(t,0.19),0.012)':eval=frame,lowpass=f=9000[out]`],
  batida: [3.2,
    `aevalsrc='0.9*sin(2*PI*52*t)*(exp(-mod(t,1.05)*14)+0.7*exp(-max(0,mod(t,1.05)-0.22)*16)*gte(mod(t,1.05),0.22))':s=${SR}:d=3.2,lowpass=f=180,volume=1.6,alimiter=limit=0.9[out]`],
  brilho: [1.4,
    `aevalsrc='0.25*(sin(2*PI*1568*t)+0.7*sin(2*PI*2093*t)+0.5*sin(2*PI*2637*t+1))*exp(-t*3.2)*(1-exp(-t*60))':s=${SR}:d=1.4,aecho=0.6:0.4:90|180:0.3|0.15[out]`],
  grilos: [12,
    `aevalsrc='0.12*sin(2*PI*4300*t)*lt(mod(t*28,1),0.5)*lt(mod(t,0.9),0.32)+0.08*sin(2*PI*3900*t)*lt(mod(t*24,1),0.5)*lt(mod(t+0.45,1.3),0.25)':s=${SR}:d=12,lowpass=f=6000[out]`],
  transicao: [0.9,
    `anoisesrc=color=pink:a=0.8:d=0.9:r=${SR},highpass=f=400,lowpass=f=2500,volume='exp(-pow((t-0.45)/0.18,2))':eval=frame[out]`],
};

export function garantirSons(dir) {
  fs.mkdirSync(dir, { recursive: true });
  for (const [nome, [dur, fc]] of Object.entries(SONS)) {
    const arq = path.join(dir, nome + ".wav");
    if (fs.existsSync(arq)) continue;
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-filter_complex", fc, "-map", "[out]", "-t", String(dur), "-ac", "2", "-ar", String(SR), arq]);
  }
  const dur = Object.fromEntries(Object.entries(SONS).map(([n, [d]]) => [n, d]));
  for (const f of fs.readdirSync(dir)) if (f.endsWith(".wav") && !(f.slice(0, -4) in dur)) {
    const o = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path.join(dir, f)], { encoding: "utf8" });
    dur[f.slice(0, -4)] = parseFloat(o) || 1;
  }
  return dur;
}
