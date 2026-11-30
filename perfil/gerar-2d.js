const { chromium } = require('playwright'); const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..'); const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(ROOT)||!fs.existsSync(f)){r.writeHead(404);return r.end()}
  r.writeHead(200,{'Content-Type':f.endsWith('.js')?'text/javascript':'text/html'});fs.createReadStream(f).pipe(r)}).listen(0,'127.0.0.1');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1080}});p.on('pageerror',e=>{console.error(e.message);process.exit(1)});
  await p.goto(`http://127.0.0.1:${srv.address().port}/perfil/perfil-2d.html`);await p.waitForFunction(()=>window.pronto);
  for(const [nome,txt] of [['perfil-2d-sem-texto.png',false],['perfil-2d-com-nome.png',true]]){await p.evaluate(t=>window.desenha(t),txt);
    const u=await p.evaluate(()=>document.getElementById('cv').toDataURL('image/png'));fs.writeFileSync(path.join(__dirname,nome),Buffer.from(u.split(',')[1],'base64'))}
  await b.close();srv.close()})();
