// En robot spiller alle oppdragene på ett nivå: node nivaa.js <nivå 0-5> [grad 0-2]. Nivå 5 er slottet.
const F = require('./felles'), mode = process.argv[2] || '0', grad = +(process.argv[3] || 0);
(async () => {
  const { s, url } = await F.server(9200 + +mode + grad * 10), b = await F.nettleser(), p = await b.newPage({ viewport: { width: 500, height: 320 } }); F.lytt(p);
  await p.addInitScript(([n, grad]) => { if (localStorage.length) return; const ids = 'ring lam hval topp troll post svaner ring2 blaabaer gaate1 ildfluer ild ring3 skyhopp gaate2 sel stjerner ring4 topper skatt lykter stup gaver gaate3 ring5'.split(' '), gjort = {}; ids.slice(0, n * 5).forEach(i => gjort[i] = 1); localStorage.setItem('luft-under-vingene.v1', JSON.stringify({ gjort, grad, lam: n ? [1, 1, 1] : [0, 0, 0], laert: true, grafikk: 'enkel' })); }, [+mode, grad]);
  await p.goto(url); await p.waitForFunction(() => window.Spill); await p.click('#fly');
  for (let r = 0; r < 6; r++) {
    const id = await p.evaluate(() => Spill.aktiv); if (await p.evaluate(() => Spill.kraft()) > +mode) break;
    let sek=0,ok=false;
    for(let del=0;del<60&&!ok;del++){[sek,ok]=await p.evaluate(([sek,id])=>{const s=Spill.sp,t=Spill.taster,q=Spill.gaate;const w=a=>Math.atan2(Math.sin(a),Math.cos(a)),k=(v)=>Math.max(-1,Math.min(1,v));
for(let i=0;i<600;i++){if(Spill.S.gjort[id])return[sek,true];const a=Spill.akt;let m=Spill.maal(),ned=false;if(!m&&a.P){let b=1e9;a.P.forEach((z,i)=>{const d=z.distanceTo(s.p);if(!a.tatt.has(i)&&d<b){b=d;m=z}})}
for(const x in t)t[x]=0;
if(a.c&&s.modus!='luft'&&Math.hypot(s.p.x-a.c.x,s.p.z-a.c.z)<21&&Math.abs(s.p.y-a.c.y)<6){if(q.fase=='svar'){const g=Spill.STEINER[q.rekke[q.i]].position,dx=g.x-s.p.x,dz=g.z-s.p.z;t.h=Math.abs(dx)>.5?Math.sign(dx):0;t.o=Math.abs(dz)>.5?-Math.sign(dz):0}}
else if(m){const dx=m.x-s.p.x,dz=m.z-s.p.z,h=Math.hypot(dx,dz);let my=m.y;if(a.type=='sky')my+=h>25?14:0;if(a.c){my+=h>45?25:4;ned=h<15}
const fx=s.p.x-Math.sin(s.yaw)*45,fz=s.p.z-Math.cos(s.yaw)*45;const hind=h>50?Math.max(Spill.bakke(fx,fz),0)+12:0;my=Math.max(my,h>120?Math.max(hind,m.y>60?0:35):hind);const dy=my-s.p.y;
t.h=k(-w(Math.atan2(-dx,-dz)-s.yaw)*2);t.o=ned?-1:k(Math.atan2(dy,Math.max(h,12))*2.2);t.f=(!ned&&(dy>3||s.fart<11||h>150||s.modus!='luft'))?1:0}
Spill.steg(1/30);sek+=1/30}return[sek,!!Spill.S.gjort[id]]},[sek,id])}

    F.sjekk(`${id} (${Math.round(sek)} s)`, ok); if (!ok || id === 'slott') break;
  }
  await b.close(); s.close();
})().catch(e => { console.log('KRASJ', e.message); process.exit(1); });
