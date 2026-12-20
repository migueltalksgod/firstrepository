#!/bin/bash
# uso: tools/fatias/rodar-ep.sh <ep> <duracao_s>
# renderiza o episódio em fatias de 10 s (cada fatia pronta fica salva; se o container reiniciar, rode de novo e
# ele continua da que falta) e no fim junta tudo com o mix-referencia.wav como áudio.
EP=$1; D=$2; R=/home/user/firstrepository; C=$R/out/chunks-$EP; mkdir -p $C
N=$(python3 -c "import math; print(math.ceil($D/10))")
for k in $(seq 0 $((N-1))); do
  OFF=$((k*10)); LEN=$(python3 -c "print(round(min(10, $D-$OFF),3))")
  [ -s $C/c$k.mp4 ] && continue
  python3 $R/tools/fatias/fatiar-ep.py $k $OFF $LEN $EP > /dev/null
  cd $R/out/$EP-c$k && HYPERFRAMES_RENDER_DETACHED=1 npx --prefix $R hyperframes render -o $C/tmp$k.mp4 -q looks -f 30 < /dev/null > $C/log$k.txt 2>&1 && mv $C/tmp$k.mp4 $C/c$k.mp4 \
    && echo "fatia $k/$N pronta $(TZ=America/Sao_Paulo date +%H:%M)" >> $C/progresso.txt \
    || echo "fatia $k/$N FALHOU $(TZ=America/Sao_Paulo date +%H:%M)" >> $C/progresso.txt
done
cd $C; : > lista.txt; for k in $(seq 0 $((N-1))); do echo "file 'c$k.mp4'" >> lista.txt; done
ffmpeg -loglevel error -y -f concat -safe 0 -i lista.txt -i $R/out/$EP/mix-referencia.wav -map 0:v -map 1:a -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart $R/out/$EP.mp4 \
  && cp $R/out/$EP.mp4 $R/entregas/$EP.mp4 && echo COPIADO >> $C/progresso.txt
