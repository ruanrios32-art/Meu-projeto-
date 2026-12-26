// node render.cjs foto <saida.png>   |   node render.cjs video <pasta> <parte> <partes>
const {chromium}=require('playwright');const [,,modo,out,a=0,n=1]=process.argv;const FPS=30,DUR=9;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>{console.error(e.message);process.exit(1)});
await p.goto('file://'+__dirname+'/apresentacao.html');await p.waitForFunction(()=>document.title=='pronto');
if(modo=='foto')await p.screenshot({path:out});else for(let i=+a;i<FPS*DUR;i+=+n){await p.evaluate(t=>quadro(t),i/FPS);await p.screenshot({path:`${out}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92})}
await b.close()})()
