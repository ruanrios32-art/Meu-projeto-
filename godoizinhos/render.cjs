// node render.cjs <pasta> <parte> <partes> [passo] [de] [até] [página]  -> quadros da intro (15,4 s, 30 fps)
const {chromium}=require('playwright');const [,,out,a=0,n=1,st=1,de=0,ate=462,pag='intro.html']=process.argv;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>{console.error(e.message);process.exit(1)});
await p.goto('file://'+__dirname+'/'+pag);await p.waitForFunction(()=>document.title=='pronto',null,{timeout:9000});
for(let i=+de+a*st;i<ate;i+=n*st){await p.evaluate(t=>quadro(t),i/30);await p.screenshot({path:`${out}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:93})}await b.close()})()
