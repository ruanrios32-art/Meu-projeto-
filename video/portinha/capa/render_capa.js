// node render_capa.js saida.png ex ey ez tx ty tz fov
const { chromium } = require('playwright'); const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..'), TYPES={'.html':'text/html','.js':'text/javascript','.json':'application/json'};
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(ROOT)||!fs.existsSync(f)){r.writeHead(404);return r.end()}
  r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(0,'127.0.0.1');
(async()=>{const [out,...a]=process.argv.slice(2);
  const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1080,height:1920}});
  p.on('pageerror',e=>{console.error('ERRO:',e.message);process.exit(1)});
  await p.goto(`http://127.0.0.1:${srv.address().port}/capa/capa.html`);await p.waitForFunction(()=>window.READY===true,null,{timeout:120000});
  await p.evaluate(([j,am])=>window.setDados(j,am),[JSON.parse(fs.readFileSync(path.join(ROOT,'../../audio/portinha/tempos-portinha.json'))),JSON.parse(fs.readFileSync(path.join(ROOT,'amp-portinha.json')))]);
  const d=await p.evaluate(a=>window.capa(...a),a.map(Number));fs.writeFileSync(out,Buffer.from(d.split(',')[1],'base64'));await b.close();srv.close()})();
