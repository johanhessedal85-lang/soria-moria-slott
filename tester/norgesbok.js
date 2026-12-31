// Norgesboka: sted låses opp etter oppdrag, huskes, og leken gir hint og riktig svar.
const F = require('./felles'), bilder = process.argv[2];
(async () => {
  const { s, url } = await F.server(9128), b = await F.nettleser(), p = await b.newPage({ viewport: { width: 1024, height: 768 } }); F.lytt(p); const ta = async n => { if (bilder) { await p.waitForTimeout(400); await p.screenshot({ path: `${bilder}/${n}.png` }); } }, klar = () => p.waitForFunction(() => window.Spill);
  await p.addInitScript(() => { if (!localStorage.length) localStorage.setItem('luft-under-vingene.v1', JSON.stringify({ laert: true, grafikk: 'enkel', gjort: { ring: 1, hval: 1, topp: 1 }, lam: [0, 0, 0] })); });
  await p.goto(url); await klar(); await p.click('#fly'); F.sjekk('gamle oppdrag gir steder', await p.evaluate(() => Spill.S.bok.join()) === 'roros,andenes,galdhopiggen');
  await p.evaluate(() => { Spill.settAktiv('troll'); const s = Spill.sp; s.modus = 'luft'; s.loft = 0; s.p.copy(Spill.nese); s.p.y += 4; for (let i = 0; i < 500 && document.getElementById('panel').hidden; i++) Spill.steg(1 / 30); }); F.sjekk('nytt sted vises: ' + await p.textContent('.bok h3'), await p.textContent('.bok h3') === 'Trollveggen'); await ta('n1');
  await p.click('#b-alle'); await ta('n2'); await p.click('#b-lek'); const navn = await p.textContent('.bok h3'), trykk = async n => { const q = await p.evaluate(n => { const k = document.getElementById('kartN'), s = Spill.STEDER.find(q => q.navn === n), m = k.getScreenCTM(); return [s.x * m.a + m.e, s.y * m.d + m.f]; }, n); await p.mouse.click(...q); };
  await trykk(navn === 'Andenes' ? 'Galdhøpiggen' : 'Andenes'); F.sjekk('hint: ' + await p.textContent('#b-svar'), /ligger/.test(await p.textContent('#b-svar'))); await ta('n3'); await trykk(navn); F.sjekk('riktig svar', /^Riktig/.test(await p.textContent('#b-svar'))); await p.click('#b-neste'); F.sjekk('nytt spørsmål', await p.textContent('.bok h3') !== navn);
  await p.click('#tilbake'); await p.reload(); await klar(); F.sjekk('boka huskes', await p.evaluate(() => Spill.S.bok.length) === 4);
  await p.setViewportSize({ width: 390, height: 800 }); await p.click('#fly'); await p.click('#meny'); await p.click('#m-bok'); await p.click('[data-sted=trollveggen]'); await ta('n4'); await b.close(); s.close();
})().catch(e => { console.log('KRASJ', e.message); process.exit(1); });
