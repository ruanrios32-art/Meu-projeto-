// node render-clipe.cjs <pasta> <parte> <partes> [lista de segundos] -> quadros do clipe (30 fps, CLIPE=1 gera a versão longa; o normal é a curta, clipe2.js)
const {chromium}=require('playwright'),fs=require('fs');const [,,out,a=0,n=1,list,esc]=process.argv;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});p.on('pageerror',e=>{console.error(e.message);process.exit(1)});
await p.goto('file://'+__dirname+'/intro.html');await p.waitForFunction(()=>document.title=='pronto');for(const f of['bichos.js','clipe-tempos.js','clipe.js',...(process.env.CLIPE==1?[]:['clipe2.js'])])await p.addScriptTag({path:__dirname+'/'+f});
const N=Math.round((await p.evaluate(()=>window.DURA||144.95))*30),fr=list?list.split(',').map(x=>Math.round(x*30)):[...Array(N).keys()].filter(i=>i%n==a);
for(const i of fr){const f=`${out}/${String(i).padStart(4,'0')}.jpg`;if(!list&&fs.existsSync(f))continue;await p.evaluate(t=>clipe(t),i/30);await p.screenshot({path:f,type:'jpeg',quality:91})}await b.close()})()
