const {makeGame}=require('./sim.js');
// fake room hub
function hub(){const rooms={};let pid=0;
 return ()=>({join:async name=>{const r=rooms[name]=rooms[name]||{members:new Set()};const peer='p'+(++pid);let pres={};let cbs=[];
  const me={peer,get presence(){return pres},cbs:()=>cbs};r.members.add(me);
  const snapshot=(viewer)=>[...r.members].map(m=>Object.freeze({peer:m.peer,by:null,isMe:m===viewer,sameTab:m===viewer,kind:'viewer',guest:false,presence:m.presence,updatedAt:0}));
  const notify=()=>{for(const m of r.members)for(const f of m.cbs())f({peers:snapshot(m),joined:[],left:[],updated:[]});};
  return {name,presence:async p=>{pres=Object.freeze(Object.assign({},pres,p));const n=JSON.stringify(pres).length;if(n>4096)throw new Error('too big '+n);setTimeout(notify,0);},
   onPeers:(f)=>{cbs.push(f);setTimeout(notify,0);return()=>{}},peers:()=>snapshot(me),leave:async()=>{r.members.delete(me);setTimeout(notify,0);},connected:()=>true};}});}
const mk=hub();const EV=(s,G)=>G.ev(s);
const A=makeGame('host',mk(),true),B=makeGame('guest',mk(),true);
const tick=async(n=1)=>{for(let i=0;i<n;i++){A.step(16.7);B.step(16.7);await new Promise(r=>setImmediate(r));}};
(async()=>{
 await tick(5);
 console.log('title states',A.g().state,B.g().state);
 A.$('#bOnline').onclick();B.$('#bOnline').onclick();
 await A.$('#bHost').onclick();const code=A.$('#netCodeBig').textContent;console.log('code',code,A.$('#netMsg').textContent);
 B.$('#netCode').value=code;await B.$('#bJoin').onclick();await tick(5);
 console.log('host msg:',A.$('#netMsg').textContent,'| guest msg:',B.$('#netMsg').textContent);
 A.$('#netLevels').fire('click',{target:{closest:()=>({dataset:{l:'0'}})}});
 await tick(10);
 let a=A.g(),b=B.g();console.log('states',a.state,b.state,'LV',a.LV,b.LV,'enemies',a.enemies.length,b.enemies.length,'brk',a.breakables.length,b.breakables.length,'studs',a.studs.length,b.studs.length);
 // guest moves right via touch input
 B.ctx.eval?0:0;
 const p1h=()=>A.g().players[1].pos, p1g=()=>B.g().players[1].pos;
 console.log('p1 host',p1h().x.toFixed(2),p1h().z.toFixed(2),'guest',p1g().x.toFixed(2),p1g().z.toFixed(2));
 EV("tc[0].x=1;tc[0].s=true;",B);
 await tick(90);
 console.log('after move: p1 host',p1h().x.toFixed(2),p1h().z.toFixed(2),'guest',p1g().x.toFixed(2),p1g().z.toFixed(2),'host shots made',A.g().shots.length,'shotN',EV('shotN',A),'owner1',EV('shots.map(s=>s.owner).join()',A),'guest shot meshes',EV('net.shotM.size',B));
 EV("tc[0].x=0;tc[0].s=false;",B);
 // host shoots a lot and moves
 EV("tc[0].z=1;tc[0].s=true;",A);
 await tick(200);
 a=A.g();b=B.g();
 console.log('score host/guest',a.score,b.score,'enemies',a.enemies.length,b.enemies.length,'brk',a.breakables.length,b.breakables.length,'studs',a.studs.length,b.studs.length,'shotN',EV('shotN',A));
 console.log('p0 host',a.players[0].pos.x.toFixed(2),a.players[0].pos.z.toFixed(2),'p0 on guest',b.players[0].pos.x.toFixed(2),b.players[0].pos.z.toFixed(2));
 const snapLen=JSON.stringify(EV('netSnap()',A)).length;console.log('snap bytes',snapLen);
 EV('killEnemy(enemies[0]);breakIt(breakables[0]);collect(studs[0]);collect(studs[1]);hurt(players[1]);',A);await tick(30);
 a=A.g();b=B.g();console.log('after events: score',a.score,b.score,'enemies',a.enemies.length,b.enemies.length,'brk',a.breakables.length,b.breakables.length,'studs',a.studs.length,b.studs.length,'p1 hp',a.players[1].hp,b.players[1].hp);
 EV('players[1].hp=1;players[1].inv=0;hurt(players[1]);',A);await tick(20);console.log('p1 dead host/guest',A.g().players[1].dead>0,B.g().players[1].dead>0);await tick(120);console.log('respawned',A.g().players[1].dead<=0,B.g().players[1].dead<=0,'pos host',A.g().players[1].pos.x.toFixed(1),A.g().players[1].pos.z.toFixed(1),'guest',B.g().players[1].pos.x.toFixed(1),B.g().players[1].pos.z.toFixed(1),'studs',A.g().studs.length,B.g().studs.length,'score',A.g().score,B.g().score);
 // finish level on host
 EV("finish()",A);await tick(60);
 console.log('after finish',A.g().state,B.g().state,B.$('#doneBest').textContent);
 A.$('#bNext').onclick();await tick(20);
 console.log('next level',A.g().state,B.g().state,A.g().LV,B.g().LV);
 // final boss online
 EV("save.unlocked=6;startLevel(5);players.forEach(p=>p.hp=99)",A);await tick(30);
 console.log('boss lvl',A.g().LV,B.g().LV,'guest has boss',EV('!!boss',B));
 await tick(300);console.log('boss host',EV('boss.pos.x.toFixed(1)+","+boss.pos.z.toFixed(1)+" "+boss.st',A),'guest',EV('boss.pos.x.toFixed(1)+","+boss.pos.z.toFixed(1)+" "+boss.st',B),'bshots',EV('bossShots.length',A),EV('net.bsM.size',B),'rings',EV('bossFx.length',A),EV('net.rings.filter(m=>m.visible).length',B));
 EV("boss.hp=20;boss.n=3;boss.st='idle';boss.t=0",A);await tick(120);console.log('minions host/guest',EV('enemies.length',A),EV('enemies.length',B),'hp',EV('boss.hp',A),EV('boss.hp',B),'bar',B.$('#bossHp').style.width);
 EV("bossHit({pos:boss.pos.clone(),dmg:999})",A);await tick(20);console.log('freed host/guest',EV('boss.freed',A),EV('boss.freed',B),'enemies',EV('enemies.length',A),EV('enemies.length',B));
 await tick(220);await new Promise(r=>setTimeout(r,900));await tick(20);console.log('end states',A.g().state,B.g().state);
 // guest leaves
 B.$('#bQuit').onclick();await tick(10);
 console.log('guest left: host coop',A.g().coop,'guest state',B.g().state,'host net peer',A.g().net&&A.g().net.peer);
 await tick(30);console.log('host still',A.g().state);
 process.exit(0);
})().catch(e=>{console.error('ERR',e);process.exit(1)});
