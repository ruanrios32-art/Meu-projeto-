// node render_planta.js saida.png
const { chromium } = require('playwright'); const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=__dirname;const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(ROOT)||!fs.existsSync(f)){r.writeHead(404);return r.end()}
  r.writeHead(200,{'Content-Type':f.endsWith('.js')?'text/javascript':'text/html'});fs.createReadStream(f).pipe(r)}).listen(0,'127.0.0.1');
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1920,height:1080}});
  p.on('pageerror',e=>{console.error('ERRO:',e.message);process.exit(1)});
  await p.goto(`http://127.0.0.1:${srv.address().port}/dudu.html`);await p.waitForFunction(()=>window.READY===true,null,{timeout:120000});
  fs.writeFileSync(process.argv[2],Buffer.from((await p.evaluate(()=>window.draw())).split(',')[1],'base64'));await b.close();srv.close()})();
