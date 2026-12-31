// Endrer farger på figurene og sjekker at det lagres, og at andre figurer ikke påvirkes.
const F = require('./felles'), bilder = process.argv[2];
(async () => {
  const { s, url } = await F.server(9126), b = await F.nettleser(), p = await b.newPage({ viewport: { width: 1024, height: 768 } }); F.lytt(p); const klar = () => p.waitForFunction(() => window.Spill), ta = async n => { if (bilder) { await p.waitForTimeout(900); await p.screenshot({ path: `${bilder}/${n}.png` }); } };
  await p.addInitScript(() => { if (!localStorage.length) localStorage.setItem('luft-under-vingene.v1', JSON.stringify({ laert: true, premie: 1, fjaer: [1], grafikk: 'enkel' })); });
  await p.goto(url); await klar(); await ta('v1');
  for (const [k, i] of [['hud', 4], ['haar', 5], ['lengde', 2], ['iris', 3], ['stoevel', 3]]) await p.click(`[data-c=${k}][data-i="${i}"]`); await ta('v2');
  const forv = '{"jordbaer":{"hud":4,"haar":5,"lengde":2,"iris":3,"stoevel":3}}', les = () => p.evaluate(() => JSON.stringify(Spill.S.farger)); F.sjekk('valgene er lagret i spillet', await les() === forv);
  await p.click('[data-f=blaabaer]'); F.sjekk('Blåbærjente er fortsatt original', await p.getAttribute('[data-c=hud][data-i="0"]', 'aria-pressed') === 'true'); await p.click('[data-c=haar][data-i="1"]'); await ta('v3'); await p.click('[data-f=jordbaer]');
  await p.reload(); await klar(); F.sjekk('valgene huskes', (await les()).startsWith(forv.slice(0, -1)));
  await p.click('[data-c=hud][data-i="0"]'); F.sjekk('kan gå tilbake til original', !(await les()).includes('"hud"'));
  await p.setViewportSize({ width: 390, height: 800 }); await ta('v4'); await p.setViewportSize({ width: 800, height: 360 }); await ta('v5'); F.sjekk('Fly-knappen synes på liten skjerm', await p.evaluate(() => { const r = document.getElementById('fly').getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; }));
  await b.close(); s.close();
})().catch(e => { console.log('KRASJ', e.message); process.exit(1); });
