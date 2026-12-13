// Suma assets/_medidas.png (JSON de build/medir.js) a build/measure.json y lo borra.
const fs = require('fs'), path = require('path');
const f = path.join(__dirname, '..', 'assets', '_medidas.png');
const p = path.join(__dirname, 'measure.json');
const m = JSON.parse(fs.readFileSync(p)), nuevas = JSON.parse(fs.readFileSync(f, 'utf8'));
Object.assign(m, nuevas);
fs.writeFileSync(p, JSON.stringify(m, null, 1));
fs.unlinkSync(f);
console.log(Object.keys(nuevas).length, 'medidas guardadas');
