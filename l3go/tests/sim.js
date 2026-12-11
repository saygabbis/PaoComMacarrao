// Simulador sem navegador: roda o jogo em Node com um DOM falso e um renderizador vazio.
// Serve pra testar a lógica (fases, online, pinos), não o visual.
const vm=require('vm'),fs=require('fs');
const path=require('path');const ROOT=path.join(__dirname,'..');
const THREE_SRC=fs.readFileSync(path.join(ROOT,'www/vendor/three.min.js'),'utf8');
const HTML=fs.readFileSync(path.join(ROOT,'www/index.html'),'utf8');
const GAME=HTML.slice(HTML.lastIndexOf('<script>')+8,HTML.lastIndexOf('</script>'));
function makeEl(id){const ls={};const cl=new Set();const el={id,style:{},dataset:{},value:'',checked:false,disabled:false,textContent:'',innerHTML:'',className:'',
 classList:{add:c=>cl.add(c),remove:c=>cl.delete(c),toggle:(c,f)=>{if(f===undefined)f=!cl.has(c);f?cl.add(c):cl.delete(c);return f;},contains:c=>cl.has(c)},
 addEventListener:(t,f)=>{(ls[t]=ls[t]||[]).push(f);},fire:(t,e)=>{(ls[t]||[]).forEach(f=>f(Object.assign({preventDefault(){},stopPropagation(){},target:el},e)));if(t==='click'&&el.onclick)el.onclick({});},
 querySelector:()=>makeEl('x'),getBoundingClientRect:()=>({left:0,top:0,width:100,height:100}),setPointerCapture(){},remove(){},getContext:()=>new Proxy({},{get:(o,k)=>k==='createLinearGradient'||k==='createRadialGradient'?()=>({addColorStop(){}}):()=>{}})};return el;}
function makeGame(name,roomNS,mobile){
 const els={};const $=s=>els[s]||(els[s]=makeEl(s));let raf=null;const store={};
 const win={};
 const ctx={console,Math,JSON,Date,Promise,Set,Map,Array,Object,Number,String,Error,TypeError,isFinite,Int32Array,Float32Array,Uint16Array,Uint32Array,Uint8Array,Int8Array,Int16Array,Uint8ClampedArray,Float64Array,ArrayBuffer,DataView,WeakMap,Symbol,setTimeout,clearTimeout,setInterval:()=>0,clearInterval(){},
  devicePixelRatio:2,innerWidth:mobile?390:1280,innerHeight:mobile?844:720,
  matchMedia:()=>({matches:mobile}),addEventListener(){},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=v;}},
  requestAnimationFrame:f=>{raf=f;},performance:{now:()=>T},navigator:{getGamepads:()=>[]},
  document:{querySelector:$,createElement:()=>makeEl('canvas'),body:makeEl('body')}};
 let T=0;
 ctx.window=ctx;if(roomNS)ctx.claude={use:async n=>n==='room'?roomNS:null};
 vm.createContext(ctx);vm.runInContext(THREE_SRC,ctx);
 const T3=ctx.THREE;class R{constructor(){this.shadowMap={};}setPixelRatio(){}setSize(){}render(){}setViewport(){}setScissor(){}setScissorTest(){}}T3.WebGLRenderer=R;
 const i=GAME.lastIndexOf('}');vm.runInContext(GAME.slice(0,i)+'\n;globalThis.__g=()=>({state,LV,score,players,enemies,breakables,studs,net,coop,shots,target});globalThis.__ev=s=>eval(s);\n}',ctx);
 return {name,$,ctx,ev:s=>ctx.__ev(s),step(ms){T+=ms;const f=raf;raf=null;f&&f(T);},g:()=>ctx.__g(),get T(){return T}};
}
module.exports={makeGame};
