// Nettbrett: Flaks, styring og zoom skal ikke forstyrre hverandre.
const F = require('./felles'), bilder = process.argv[2];
(async () => {
  const { s, url } = await F.server(9127), b = await F.nettleser(), c = await b.newContext({ viewport: { width: 1080, height: 810 }, hasTouch: true, isMobile: true }), p = await c.newPage(); F.lytt(p); const k = await c.newCDPSession(p), T = (type, touchPoints) => k.send('Input.dispatchTouchEvent', { type, touchPoints });
  await p.addInitScript(() => localStorage.setItem('luft-under-vingene.v1', JSON.stringify({ laert: true, grafikk: 'enkel' }))); await p.goto(url); await p.waitForFunction(() => window.Spill); if (bilder) await p.screenshot({ path: bilder + '/t5.png' });
  F.sjekk('Spill sammen på startskjermen', await p.isVisible('#sammenstart')); await p.tap('#fly'); const les = () => p.evaluate(() => [Spill.S.zoom, Spill.inn.flaks, +Spill.inn.x.toFixed(1)]);
  const f = await p.locator('#flaks').boundingBox(), z = await p.locator('#ut').boundingBox(), x = f.x + f.width / 2, y = f.y + f.height / 2; F.sjekk('langt mellom zoom og Flaks', f.y - (z.y + z.height) > 200);
  await T('touchStart', [{ x, y: f.y - 25, id: 1 }]); await p.waitForTimeout(200); F.sjekk('litt utenfor Flaks teller som Flaks', (await les())[1]);
  await T('touchStart', [{ x, y: f.y - 25, id: 1 }, { x: 250, y: 600, id: 2 }]); await T('touchMove', [{ x, y: f.y - 25, id: 1 }, { x: 310, y: 600, id: 2 }]); await p.waitForTimeout(200); let l = await les(); F.sjekk('flakser og styrer samtidig uten zoom', l[1] && l[2] > .9 && l[0] === 0); await T('touchEnd', []);
  await T('touchStart', [{ x: 250, y: 600, id: 1 }]); await T('touchMove', [{ x: 300, y: 600, id: 1 }]); await p.waitForTimeout(500); await T('touchStart', [{ x: 300, y: 600, id: 1 }, { x: 700, y: 300, id: 2 }]); await T('touchMove', [{ x: 300, y: 600, id: 1 }, { x: 600, y: 400, id: 2 }]); await p.waitForTimeout(200); l = await les(); F.sjekk('en ekstra finger under styring zoomer ikke', l[0] === 0 && l[2] > .7); await T('touchEnd', []);
  await T('touchStart', [{ x: 300, y: 400, id: 1 }]); await T('touchStart', [{ x: 300, y: 400, id: 1 }, { x: 700, y: 400, id: 2 }]); await T('touchMove', [{ x: 420, y: 400, id: 1 }, { x: 560, y: 400, id: 2 }]); F.sjekk('knip zoomer', (await les())[0] > .3); await T('touchEnd', []);
  const foer = (await les())[0]; await p.tap('#inn'); F.sjekk('pluss zoomer inn', (await les())[0] < foer); await p.tap('#ut'); F.sjekk('minus zoomer ut', (await les())[0] > 0); if (bilder) await p.screenshot({ path: bilder + '/t6.png' });
  await p.evaluate(() => { const v = window.visualViewport; window.skala = v.scale; }); for (let i = 0; i < 6; i++) await p.touchscreen.tap(x, y); await p.waitForTimeout(400); F.sjekk('raske trykk på Flaks forstørrer ikke siden', await p.evaluate(() => Math.abs(visualViewport.scale - window.skala) < .01));
  F.sjekk('Safaris forstørring er sperret', await p.evaluate(() => { const e = new Event('gesturestart', { cancelable: true, bubbles: true }); document.getElementById('flaks').dispatchEvent(e); return e.defaultPrevented; }));
  await b.close(); s.close();
})().catch(e => { console.log('KRASJ', e.message); process.exit(1); });
