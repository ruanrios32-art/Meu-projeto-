// node render.cjs <pasta> <parte> <partes> [passo]  -> quadros da intro (13 s, 30 fps)
const {chromium}=require('playwright');const [,,out,a=0,n=1,st=1]=process.argv;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>{console.error(e.message);process.exit(1)});
await p.goto('file://'+__dirname+'/intro.html');await p.waitForFunction(()=>document.title=='pronto',null,{timeout:9000});
for(let i=a*st;i<390;i+=n*st){await p.evaluate(t=>quadro(t),i/30);await p.screenshot({path:`${out}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:93})}await b.close()})()
