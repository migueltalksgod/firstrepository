#!/bin/bash
# uso: tools/fatias/refazer-trechos.sh <ep> <video_antigo.mp4> "f0-f1 f0-f1 ..."   (quadros a 30 fps)
# (30/dez) renderiza SÓ os trechos pedidos e troca eles no vídeo antigo; o áudio entra novo (mix-referencia.wav)
EP=$1; OLD=$2; SEGS=$3; R=/home/user/firstrepository; C=$R/out/trechos-$EP; mkdir -p $C
k=100
for s in $SEGS; do
  f0=${s%-*}; f1=${s#*-}
  if [ ! -s $C/s$k.mp4 ]; then
    PRE=2; [ $f0 -eq 0 ] && PRE=0
    OFF=$(python3 -c "print(round(($f0-$PRE)/30,4))"); LEN=$(python3 -c "print(round(($f1-$f0+$PRE)/30,4))")
    python3 $R/tools/fatias/fatiar-ep.py $k $OFF $LEN $EP > /dev/null
    cd $R/out/$EP-c$k && HYPERFRAMES_RENDER_DETACHED=1 npx --prefix $R hyperframes render -o $C/raw$k.mp4 -q looks -f 30 < /dev/null > $C/log$k.txt 2>&1 \
      && ffmpeg -loglevel error -y -i $C/raw$k.mp4 -vf "trim=start_frame=$PRE:end_frame=$(($f1-$f0+$PRE)),setpts=PTS-STARTPTS" -an -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p $C/s$k.mp4 && rm -f $C/raw$k.mp4 \
      && echo "trecho $((k-99)) pronto ($f0-$f1) $(TZ=America/Sao_Paulo date +%H:%M)" >> $C/progresso.txt \
      || echo "trecho $((k-99)) FALHOU $(TZ=America/Sao_Paulo date +%H:%M)" >> $C/progresso.txt
  fi
  k=$((k+1))
done
python3 - "$OLD" "$SEGS" "$C" "$R/out/$EP/mix-referencia.wav" "$R/out/$EP.mp4" <<'PY'
import sys, subprocess
old, segs, C, wav, out = sys.argv[1:]
tot = int(subprocess.run(["ffprobe","-v","0","-count_frames","-select_streams","v","-show_entries","stream=nb_read_frames","-of","csv=p=0",old],capture_output=True,text=True).stdout.strip())
segs = [tuple(map(int, s.split("-"))) for s in segs.split()]
inputs = ["-i", old]; parts = []; filt = []; cur = 0; n = 0
for i, (f0, f1) in enumerate(segs):
    if f0 > cur: filt.append(f"[0:v]trim=start_frame={cur}:end_frame={f0},setpts=PTS-STARTPTS[p{n}]"); parts.append(f"[p{n}]"); n += 1
    inputs += ["-i", f"{C}/s{100+i}.mp4"]; filt.append(f"[{i+1}:v]setpts=PTS-STARTPTS[p{n}]"); parts.append(f"[p{n}]"); n += 1; cur = f1
if cur < tot: filt.append(f"[0:v]trim=start_frame={cur}:end_frame={tot},setpts=PTS-STARTPTS[p{n}]"); parts.append(f"[p{n}]"); n += 1
filt.append("".join(parts) + f"concat=n={n}:v=1:a=0[v]")
inputs += ["-i", wav]
cmd = ["ffmpeg","-loglevel","error","-y",*inputs,"-filter_complex",";".join(filt),"-map","[v]","-map",f"{len(segs)+1}:a","-c:v","libx264","-preset","veryfast","-crf","18","-pix_fmt","yuv420p","-r","30","-c:a","aac","-b:a","192k","-shortest","-movflags","+faststart",out]
subprocess.run(cmd, check=True)
PY
cp $R/out/$EP.mp4 $R/entregas/$EP.mp4 && echo COPIADO >> $C/progresso.txt
