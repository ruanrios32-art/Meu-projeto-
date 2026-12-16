// node render.js teste t1,t2,...  |  node render.js trecho f_ini f_fim saida.mp4   (1280x720, 30 fps)
const { chromium } = require('playwright'); const http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const ROOT=__dirname, TYPES={'.html':'text/html','.js':'text/javascript','.json':'application/json'};
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(ROOT)||!fs.existsSync(f)){r.writeHead(404);return r.end()}
  r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(0,'127.0.0.1');
(async()=>{const modo=process.argv[2];
  const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1280,height:720}});
  p.on('pageerror',e=>{console.error('ERRO NA PÁGINA:',e.message);process.exit(1)});p.on('console',m=>{if(m.type()==='error')console.error('console:',m.text())});
  await p.goto(`http://127.0.0.1:${srv.address().port}/cena-parte1.html`);await p.waitForFunction(()=>window.READY===true,null,{timeout:120000});
  await p.evaluate(([j,a])=>window.setDados(j,a),[JSON.parse(fs.readFileSync(path.join(ROOT,'../../../audio/wencleuza/parte1/tempos-parte1.json'))),JSON.parse(fs.readFileSync(path.join(ROOT,'amp-parte1.json')))]);
  const quadro=async t=>Buffer.from((await p.evaluate(t=>window.draw(t),t)).split(',')[1],'base64');
  if(modo==='teste'){fs.mkdirSync(path.join(ROOT,'teste'),{recursive:true});for(const t of process.argv[3].split(',').map(Number))fs.writeFileSync(path.join(ROOT,'teste',`t_${t.toFixed(1)}.jpg`),await quadro(t))}
  else{const [a,z,out]=[+process.argv[3],+process.argv[4],process.argv[5]];
    const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','16','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
    const t0=Date.now();for(let f=a;f<z;f++){const buf=await quadro(f/30);if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(f%300===0)console.log(`quadro ${f} ${((Date.now()-t0)/1000).toFixed(0)} s`)}
    ff.stdin.end();await new Promise(r=>ff.on('close',r))}
  await b.close();srv.close()})();
