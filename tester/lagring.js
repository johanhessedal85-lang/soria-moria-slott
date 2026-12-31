// Flytting av framgang med lenke, oppdateringsknapp og at lagret spill ikke overskrives.
const F = require('./felles');
(async () => {
  const bytt = {}, { s, url } = await F.server(9125, bytt), b = await F.nettleser(), p = await b.newPage(); F.lytt(p); const ute = []; p.on('request', q => { if (!q.url().startsWith(url) && q.url().startsWith('http')) ute.push(q.url()); });
  const kode = Buffer.from(JSON.stringify({ fjaer: [1, 2, 3], gjort: { ring: 1, lam: 1, hval: 1, topp: 1, troll: 1 }, figur: 'fersken', premie: 1, lam: [1, 1, 1], vinge: 'sommerfugl' })).toString('base64url'), klar = () => p.waitForFunction(() => window.Spill), ant = () => p.evaluate(() => Spill.S.fjaer.length);
  await p.goto(url + '#f=' + kode); await klar(); F.sjekk('framgang flyttet', await ant() === 3 && await p.evaluate(() => Spill.S.figur === 'fersken' && Spill.aktiv === 'post'));
  await p.evaluate(() => Spill.S.fjaer.push(9)); await p.click('#fly'); await p.click('#meny'); await p.click('#m-ny'); await p.waitForTimeout(500); F.sjekk('sier fra om nyeste versjon', /nyeste/.test(await p.textContent('#m-ny small')));
  bytt['/versjon.txt'] = '9999'; await Promise.all([p.waitForEvent('load'), p.click('#m-ny')]); await klar(); F.sjekk('oppdatering beholder framgangen', await ant() === 4);
  await p.goto(url + '#f=tull'); await p.reload(); await klar(); F.sjekk('ødelagt lenke gjør ingen skade', await ant() === 4); F.sjekk('henter ingenting utenfra', ute.length === 0);
  await b.close(); s.close();
})().catch(e => { console.log('KRASJ', e.message); process.exit(1); });
