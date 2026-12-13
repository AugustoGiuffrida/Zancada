#!/bin/sh
# build/render.sh "<texto del título de la slide en qa.html>" salida.png [archivo qa, por defecto qa.html]
# Renderiza una slide de qa.html con las fuentes reales (necesita servidor.py corriendo).
cd "$(dirname "$0")/.." && node -e "
const fs=require('fs');const q=fs.readFileSync('build/'+(process.argv[2]||'qa.html'),'utf8');
const head=q.slice(0,q.indexOf('<section>'));
const s=q.match(/<section>[\s\S]*?<\/section>/g).find(x=>x.includes(process.argv[1]));
fs.writeFileSync('build/solo.html',head.replace('padding:24px','padding:0').replace('margin:0 auto 28px','margin:0')+s.replace(/<h2>.*?<\/h2>/,'')+'<style>.s{box-shadow:none}#r{display:none}</style>');" "$1" "$3"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 --virtual-time-budget=5000 --window-size=1280,720 --screenshot="$2" http://127.0.0.1:8799/build/solo.html 2>/dev/null
