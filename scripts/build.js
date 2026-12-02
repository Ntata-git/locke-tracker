// Construye app/index.html a partir de src/solo.html incrustando datos, fuentes y librerías.
const fs = require('fs'), path = require('path');
const S = f => path.join(__dirname, '..', 'src', f);
const read = f => fs.readFileSync(S(f), 'utf8');
const esc = t => t.replace(/</g, '\\u003c');
const b64 = f => fs.readFileSync(S('fonts/' + f)).toString('base64');
let h = read('solo.html')
  .replace('__XLSX__', () => fs.readFileSync(require.resolve('xlsx/dist/xlsx.mini.min.js'), 'utf8'))
  .replace('__DEX__', () => esc(read('dex_es.json')))
  .replace('__GAMES__', () => esc(read('games.json')))
  .replace('__GENTYPES__', () => esc(read('gentypes.json')))
  .replace('__PS2P__', () => b64('press-start-2p-latin-400-normal.woff2'))
  .replace('__CP500__', () => b64('chakra-petch-latin-500-normal.woff2'))
  .replace('__CP600__', () => b64('chakra-petch-latin-600-normal.woff2'))
  .replace('__CP700__', () => b64('chakra-petch-latin-700-normal.woff2'))
  .replace('__TITAN__', () => b64('titan-one-latin-400-normal.woff2'))
  .replace('__MOVES__', () => esc(read('moves.json')))
  .replace('__EN__', () => esc(read('en.json')))
  .replace('__SAVJS__', () => read('savparse.js').replace(/if \(typeof module[^\n]*\n?/, ''))
  .replace('__SAVTXT__', () => esc(read('savtxt.json')))
  .replace('__LEVELS__', () => esc(read('levels.json')))
  .replace('__I18N__', () => esc(read('i18n_en.json')));
const left = h.match(/__(XLSX|DEX|GAMES|GENTYPES|PS2P|CP\d+|TITAN|MOVES|EN|SAVJS|SAVTXT|LEVELS|I18N)__/g);
if (left) { console.error('Faltan marcadores:', left); process.exit(1); }
fs.writeFileSync(path.join(__dirname, '..', 'app', 'index.html'), h);
console.log('app/index.html listo (' + (h.length / 1024 | 0) + ' KB)');
