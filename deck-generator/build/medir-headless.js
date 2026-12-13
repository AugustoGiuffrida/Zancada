// Mide en Chrome headless los textos de una página de QA que no están en measure.json
// y los guarda (misma regla que build/medir.js, sin abrir el navegador a mano):
//   node build/medir-headless.js pitch.html
const fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const qa = path.join(__dirname, process.argv[2] || 'qa.html');
const run = path.join(__dirname, 'medir-run.html');
const medidas = path.join(__dirname, 'measure.json');

const script = `<script>
document.fonts.ready.then(() => {
  const out = {};
  document.querySelectorAll('.t').forEach(el => {
    const k = el.dataset.k;
    const fpx = parseFloat(el.style.fontSize), lh = parseFloat(el.style.lineHeight);
    const c = el.cloneNode(true); c.style.height = 'auto'; c.style.display = 'block'; el.parentNode.appendChild(c);
    const sh = c.getBoundingClientRect().height; c.remove();
    const lineas = Math.round(sh / (fpx * lh));
    const [font, sz] = k.split('|');
    const pad = (font === 'Space Grotesk' && +sz >= 15) ? 3 : 6;
    out[k] = Math.ceil(lineas * fpx * lh) + pad;
  });
  const pre = document.createElement('pre'); pre.id = 'salida';
  pre.textContent = JSON.stringify(out); document.body.appendChild(pre);
});
</script>`;
fs.writeFileSync(run, fs.readFileSync(qa, 'utf8') + script);
const dom = execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--virtual-time-budget=15000', '--dump-dom', 'file://' + run],
  { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
const m = dom.match(/<pre id="salida">([\s\S]*?)<\/pre>/);
if (!m) { console.error('no se pudo medir'); process.exit(1); }
const dec = s => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const todas = JSON.parse(dec(m[1]));
const actual = JSON.parse(fs.readFileSync(medidas, 'utf8'));
let n = 0;
for (const [k, v] of Object.entries(todas)) if (actual[k] === undefined) { actual[k] = v; n++; }
fs.writeFileSync(medidas, JSON.stringify(actual, null, 1));
fs.unlinkSync(run);
console.log(n, 'medidas nuevas guardadas');
