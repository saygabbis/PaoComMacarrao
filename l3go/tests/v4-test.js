const {makeGame}=require('./sim.js');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const G=makeGame('v4',null,false);const t=async n=>{for(let i=0;i<n;i++){G.step(16.7);await new Promise(r=>setImmediate(r));}};
 await t(3);console.log('title',G.g().state,'vig',G.$('#vig').classList.contains('title'));
 G.ev("$('#bLevels').onclick()");console.log('levels rows',(G.$('#levels').innerHTML.match(/class="lv"/g)||[]).length);
 for(let n=0;n<6;n++){G.ev(`save.unlocked=6;startLevel(${n})`);await t(3);
  const s0=G.ev('JSON.stringify([players[0].pos.x,players[0].pos.z])');
  G.ev('tc[0].z=-1;tc[0].x=.3;tc[0].s=true');await t(240);G.ev('tc[0].z=0;tc[0].x=0;tc[0].s=false');
  console.log('lvl',n,G.ev('LEVELS[LV].name'),G.g().state,'theme',G.ev('TH.id'),'start',s0,'now',G.ev('players[0].pos.x.toFixed(1)+","+players[0].pos.z.toFixed(1)'),'hp',G.ev('players[0].hp'),'enemies',G.ev('enemies.length'),'breaks',G.ev('breakables.length'),'lamps',G.ev('lamps.length'),'boss',G.ev('boss?Math.round(boss.hp)+"/"+boss.max+" "+boss.st:"-"'),'target',G.ev('target'));}
 // camera-relative: turn camera 90deg, push up -> should move along -x
 G.ev('startLevel(0)');await t(3);const x0=G.ev('players[0].pos.x'),z0=G.ev('players[0].pos.z');G.ev('camRot(0,Math.PI/2,0);tc[0].z=-1');await t(20);G.ev('tc[0].z=0');
 console.log('cam yaw 90: dx',(G.ev('players[0].pos.x')-x0).toFixed(2),'dz',(G.ev('players[0].pos.z')-z0).toFixed(2));
 // boss fight end
 G.ev('startLevel(5)');await t(5);G.ev('players.forEach(p=>p.hp=99)');await t(400);console.log('boss after 400f',G.ev('Math.round(boss.hp)+" "+boss.st'),'enemies',G.ev('enemies.length'),'shots',G.ev('bossShots.length'),'fx',G.ev('bossFx.length'));
 G.ev('bossHit({pos:boss.pos.clone(),dmg:999})');console.log('after hit',G.ev('boss.st'),G.ev("$('#objT').textContent"));
 await t(230);await sleep(900);await t(3);console.log('end?',G.g().state,G.$('#endS').textContent);
 G.ev('toTitle()');await t(5);console.log('back',G.g().state,'credit shown',!G.$('#credit').classList.contains('hide'));
 process.exit(0);})().catch(e=>{console.error('FAIL',e);process.exit(1)});
