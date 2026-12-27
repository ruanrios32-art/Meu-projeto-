// node render-clipe.cjs <pasta> <parte> <partes> [lista de segundos] -> quadros do clipe (30 fps, CLIPE=1 versão longa, CLIPE=2 curta, CLIPE=3 Alegria da Arca, o normal é o Passinho do Davi, clipe4.js)
const {chromium}=require('playwright'),fs=require('fs');const [,,out,a=0,n=1,list,esc]=process.argv;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});p.on('pageerror',e=>{console.error(e.message);process.exit(1)});
await p.goto('file://'+__dirname+'/intro.html');await p.waitForFunction(()=>document.title=='pronto');const V=+process.env.CLIPE||4;for(const f of['bichos.js',V>2?`clipe-tempos-${V}.js`:'clipe-tempos.js','clipe.js',...(V==1?[]:['clipe2.js']),...(V>2?[`clipe${V}.js`]:[])])await p.addScriptTag({path:__dirname+'/'+f});
const N=Math.round((await p.evaluate(()=>window.DURA||144.95))*30),fr=list?list.split(',').map(x=>Math.round(x*30)):[...Array(N).keys()].filter(i=>i%n==a);
for(const i of fr){const f=`${out}/${String(i).padStart(4,'0')}.jpg`;if(!list&&fs.existsSync(f))continue;await p.evaluate(t=>clipe(t),i/30);await p.screenshot({path:f,type:'jpeg',quality:91})}await b.close()})()
