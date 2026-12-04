#!/bin/bash
# uso: fila-ep.sh <ep> <espera-por-linha-no-log>
R=/home/user/firstrepository; EP=$1; ESPERA=$2
until grep -q "$ESPERA" $R/out/fila-eps.log; do sleep 30; done
while pgrep -f "hyperframes render" > /dev/null; do sleep 30; done
cd $R/out/$EP && HYPERFRAMES_RENDER_DETACHED=1 npx --prefix $R hyperframes render -o $R/out/$EP.mp4 -q looks -f 30 < /dev/null > render.log 2>&1
if [ -s $R/out/$EP.mp4 ] && grep -q '"operation":"render"' render.log; then cp $R/out/$EP.mp4 $R/entregas/; echo "PRONTO2 $EP" >> $R/out/fila-eps.log; else echo "FALHOU $EP" >> $R/out/fila-eps.log; fi
