// Svanene: når man har nådd dem igjen, skal de følge med selv om man svinger eller gjør ingenting.
const F = require('./felles'), bilder = process.argv[2];
(async () => {
  const { s, url } = await F.server(9129), b = await F.nettleser();
  for (const grad of [0, 2]) { const c = await b.newContext({ viewport: { width: 900, height: 600 } }), p = await c.newPage(); F.lytt(p);
    await p.addInitScript(grad => localStorage.setItem('luft-under-vingene.v1', JSON.stringify({ laert: true, grafikk: 'enkel', grad, lam: [1, 1, 1], gjort: { ring: 1, lam: 1, hval: 1, topp: 1, troll: 1 } })), grad); await p.goto(url); await p.waitForFunction(() => window.Spill); await p.click('#fly');
    const r = await p.evaluate(() => { Spill.settAktiv('svaner'); const s = Spill.sp, t = Spill.taster; let sek = 0; s.modus = 'luft'; s.p.set(-48, 60, -42);
      for (; sek < 120 && !Spill.flokkF; sek += 1 / 30) { const f = Spill.flokk, a = Math.atan2(-(f.x - s.p.x), -(f.z - s.p.z)) - s.yaw, v = Math.atan2(Math.sin(a), Math.cos(a)); t.h = v < -.2 ? 1 : 0; t.v = v > .2 ? 1 : 0; t.f = s.p.y < f.y ? 1 : 0; Spill.steg(1 / 30); }
      const fant = sek; let lengst = 0, sving = 0; for (; sek < 240 && !Spill.S.gjort.svaner; sek += 1 / 30) { sving += 1 / 30; t.h = sving % 12 < 3 ? 1 : 0; t.v = sving % 12 > 8 ? 1 : 0; t.f = s.p.y < 45 ? 1 : 0; Spill.steg(1 / 30); if (sving > 3) lengst = Math.max(lengst, Spill.flokk.distanceTo(s.p)); } for (const k in t) t[k] = 0; return [Math.round(fant), Math.round(sek - fant), Math.round(lengst), !!Spill.S.gjort.svaner]; });
    F.sjekk(`grad ${grad}: fant dem på ${r[0]} s, klart etter ${r[1]} s til, lengst unna ${r[2]} m`, r[3] && r[2] < 60);
    if (bilder && !grad) { await p.evaluate(() => { delete Spill.S.gjort.svaner; Spill.settAktiv('svaner'); document.getElementById('panel').hidden = true; const s = Spill.sp; s.p.copy(Spill.flokk); for (let i = 0; i < 90; i++) Spill.steg(1 / 30); }); await p.waitForTimeout(300); await p.screenshot({ path: bilder + '/svaner.png' }); } await c.close(); }
  await b.close(); s.close();
})().catch(e => { console.log('KRASJ', e.message); process.exit(1); });
