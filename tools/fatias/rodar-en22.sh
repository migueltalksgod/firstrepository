#!/bin/bash
# renderiza o en22 em fatias de 10 s (cada fatia pronta fica salva; se o container reiniciar, continua da que falta)
R=/home/user/firstrepository; C=$R/out/chunks22; D=116.4; N=12
for k in $(seq 0 $((N-1))); do
  OFF=$((k*10)); LEN=$(python3 -c "print(min(10, $D-$OFF))")
  [ -s $C/c$k.mp4 ] && continue
  python3 $C/fatiar.py $k $OFF $LEN > /dev/null
  cd $R/out/en22-c$k && HYPERFRAMES_RENDER_DETACHED=1 npx --prefix $R hyperframes render -o $C/tmp$k.mp4 -q looks -f 30 < /dev/null > $C/log$k.txt 2>&1 && mv $C/tmp$k.mp4 $C/c$k.mp4
  echo "fatia $k pronta $(TZ=America/Sao_Paulo date +%H:%M)" >> $C/progresso.txt
done
# junta as fatias e põe o áudio final
cd $C; : > lista.txt; for k in $(seq 0 $((N-1))); do echo "file 'c$k.mp4'" >> lista.txt; done
ffmpeg -loglevel error -y -f concat -safe 0 -i lista.txt -i $R/out/en22-depression/mix-referencia.wav -map 0:v -map 1:a -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart $R/out/en22-depression.mp4 \
  && cp $R/out/en22-depression.mp4 $R/entregas/en22-depression.mp4 && echo COPIADO >> $C/progresso.txt
