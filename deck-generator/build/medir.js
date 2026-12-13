// En la consola de build/qa.html (servido por servidor.py): mide los textos
// que no están en measure.json y los manda al servidor como assets/_medidas.png
// (es JSON, el nombre es por cómo guarda el servidor). Después:
//   node build/medir-guardar.js
(async () => {
  await document.fonts.ready;
  const meas = await fetch('measure.json?' + Date.now()).then(r => r.json());
  const out = {};
  document.querySelectorAll('.t').forEach(el => {
    const k = el.dataset.k;
    if (meas[k] !== undefined) return;
    const fpx = parseFloat(el.style.fontSize), lh = parseFloat(el.style.lineHeight);
    const c = el.cloneNode(true); c.style.height = 'auto'; c.style.display = 'block'; el.parentNode.appendChild(c);
    const sh = c.getBoundingClientRect().height; c.remove();
    const lineas = Math.round(sh / (fpx * lh));
    const [font, sz] = k.split('|');
    const pad = (font === 'Space Grotesk' && +sz >= 15) ? 3 : 6;
    out[k] = Math.ceil(lineas * fpx * lh) + pad;
  });
  const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(out))));
  await fetch('/', { method: 'POST', body: JSON.stringify({ _medidas: b64 }) });
  return Object.keys(out).length + ' nuevas';
})();
