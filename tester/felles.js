// Felles oppsett: serverer spillet lokalt og starter en nettleser med 3D i programvare.
const { chromium, devices } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const ROT = path.join(__dirname, '..'), TYPER = { html: 'text/html', js: 'text/javascript', png: 'image/png', woff2: 'font/woff2', webmanifest: 'application/manifest+json' };
exports.devices = devices;
exports.server = (port, bytt = {}) => new Promise(ok => { const s = http.createServer((q, r) => { let f = decodeURIComponent(q.url.split('?')[0]); if (f === '/') f = '/index.html'; if (bytt[f]) return r.end(bytt[f]); const fil = path.join(ROT, f);
  if (!fil.startsWith(ROT + path.sep) || !fs.existsSync(fil)) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', TYPER[f.split('.').pop()] || 'text/plain'); r.end(fs.readFileSync(fil)); }).listen(port, '127.0.0.1', () => ok({ s, url: `http://localhost:${port}/` })); });
exports.nettleser = () => chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-features=WebRtcHideLocalIpsWithMdns'] });
exports.lytt = (p, navn = '') => p.on('pageerror', e => { console.log('FEIL', navn, e.stack.slice(0, 400)); process.exitCode = 1; });
exports.sjekk = (navn, v) => { console.log(v ? 'ok  ' : 'FEIL', navn); if (!v) process.exitCode = 1; };
