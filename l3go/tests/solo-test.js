const {makeGame}=require('./sim.js');
(async()=>{for(const mob of [false,true]){const G=makeGame('s',null,mob);const t=async n=>{for(let i=0;i<n;i++){G.step(16.7);await new Promise(r=>setImmediate(r));}};
 await t(3);G.ev('startLevel(2)');await t(5);G.ev('tc[0].x=1;tc[0].s=true;swapReq=true');await t(200);
 let g=G.g();console.log(mob?'mobile':'pc','solo',g.state,g.LV,'p0',g.players[0].pos.x.toFixed(1),'p1',g.players[1].pos.x.toFixed(1),'shots',G.ev('shotN'),'PR',G.ev('PR'));
 if(!mob){G.ev("toTitle();$('#coop').checked=true;startLevel(1)");await t(100);g=G.g();console.log('pc split coop',g.coop,G.ev('split()'),g.state);}
 G.ev('openNet()');await t(3);await G.$('#bHost').onclick();console.log('no room msg:',G.$('#netMsg').textContent);}
 process.exit(0);})().catch(e=>{console.error(e);process.exit(1)});
