// node render.cjs <ep> fotos <pasta> t1,t2,...   |   node render.cjs <ep> video <saida.mp4 sem som> [processos] [quadro inicial] [quadro final]
const http=require('http'),fs=require('fs'),path=require('path'),{spawn,execFileSync}=require('child_process');
let pw;try{pw=require('playwright')}catch(e){pw=require('/opt/node22/lib/node_modules/playwright')}
const[,,ep,modo,saida,x,q0,q1]=process.argv,FPS=30;
(async()=>{const srv=http.createServer((q,r)=>{const f=path.join(__dirname,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':f.endsWith('.html')?'text/html':f.endsWith('.js')?'text/javascript':'font/woff2'});r.end(d)})}).listen(0);
 const b=await pw.chromium.launch(),abre=async()=>{const p=await b.newPage();p.on('pageerror',e=>console.log('ERRO',e.message));await p.goto(`http://localhost:${srv.address().port}/pagina.html?ep=${ep}`);const i=await p.evaluate(()=>window.pronto());return[p,i]};
 if(modo=='cortes'){const[,i]=await abre();console.log(JSON.stringify(i))}
 else if(modo=='fotos'){const[p,i]=await abre();fs.mkdirSync(saida,{recursive:true});const T=x=='todas'?i.cortes.map((a,k)=>a+((i.cortes[k+1]||i.dur)-a)*.6):x.split(',').map(Number);
  for(const[k,t]of T.entries())fs.writeFileSync(`${saida}/${String(k).padStart(2,'0')}.jpg`,Buffer.from(await p.evaluate(t=>window.foto(t),t),'base64'));console.log(T.length,'fotos')}
 else{const n=+x||4,t0=Date.now();await Promise.all([...Array(n)].map(async(_,j)=>{const[p,i]=await abre(),A=+q0||0,N=(+q1||Math.round(i.dur*FPS))-A,a=A+Math.floor(N*j/n),z=A+Math.floor(N*(j+1)/n);
   const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-threads','1',`${saida}.${j}.mp4`],{stdio:['pipe','inherit','inherit']});
   for(let f=a;f<z;f++){const d=Buffer.from(await p.evaluate(t=>window.foto(t),f/FPS),'base64');if(!ff.stdin.write(d))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r))}));
  fs.writeFileSync(saida+'.txt',[...Array(n)].map((_,j)=>`file '${path.resolve(saida)}.${j}.mp4'`).join('\n'));execFileSync('ffmpeg',['-v','error','-y','-f','concat','-safe','0','-i',saida+'.txt','-c','copy',saida]);console.log('pronto',((Date.now()-t0)/1000).toFixed(0)+'s')}
 await b.close();srv.close()})();
