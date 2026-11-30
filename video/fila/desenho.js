// Biblioteca de desenho 2D da "Fila dos Sonhos": estilo ilustração pastel, contorno marrom-escuro, textura de papel.
export const W=1080, H=1920, TINTA='#3b2f2f';
export let TT=0, NARR=0; export function setTempo(t,n){TT=t;NARR=n}
export const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), lerp=(a,b,u)=>a+(b-a)*u, sm=(a,b,t)=>{const u=cl((t-a)/(b-a));return u*u*(3-2*u)};
let semente=7; export const rnd=()=>((semente=Math.imul(semente^semente>>>15,2246822519)+0x9e3779b9|0)>>>0)/4294967296; export const seed=s=>{semente=s};
// formas com contorno
export function forma(c,desenha,fill,lw=6){c.beginPath();desenha();if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=TINTA;c.lineJoin='round';c.lineCap='round';c.stroke()}}
export const rr=(c,x,y,w,h,r,fill,lw=6)=>forma(c,()=>c.roundRect(x,y,w,h,r),fill,lw);
export const circ=(c,x,y,r,fill,lw=6)=>forma(c,()=>c.arc(x,y,r,0,7),fill,lw);
export const elip=(c,x,y,rx,ry,fill,lw=6,rot=0)=>forma(c,()=>c.ellipse(x,y,rx,ry,rot,0,7),fill,lw);
export function linha(c,pts,cor=TINTA,lw=6){c.beginPath();c.moveTo(...pts[0]);pts.slice(1).forEach(p=>c.lineTo(...p));c.strokeStyle=cor;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.stroke()}
export function texto(c,t,x,y,size,cor='#fff',peso=900,contorno=0,al='center'){c.font=`${peso} ${size}px Inter`;c.textAlign=al;c.textBaseline='middle';if(contorno){c.lineWidth=contorno;c.strokeStyle=TINTA;c.lineJoin='round';c.strokeText(t,x,y)}c.fillStyle=cor;c.fillText(t,x,y);c.textAlign='left'}
// xadrez da camisa do Dudu
let XAD=null; function xadrez(c){if(!XAD){const p=document.createElement('canvas');p.width=p.height=48;const x=p.getContext('2d');x.fillStyle='#ece4d6';x.fillRect(0,0,48,48);
  x.fillStyle='rgba(150,140,130,0.35)';x.fillRect(0,14,48,10);x.fillRect(14,0,10,48);x.fillStyle='rgba(154,90,80,0.6)';x.fillRect(0,32,48,3);x.fillRect(32,0,3,48);XAD=c.createPattern(p,'repeat')}return XAD}
// ---------------- PESSOA ----------------
// o: {pele,cabelo,tipo:'cacheado'|'coque'|'curto'|'careca'|'rabo'|'trancas', roupa, calca, sapato, oculos, expr, fala(0..1), pisca, olhar(-1..1),
//     braco:'baixo'|'acena'|'camera'|'aponta'|'cima'|'caderno'|'giz'|'boca', dudu:true, barba, bigode, crianca, avental, cracha, mochila, rot}
export function pessoa(c,x,y,s,o={}){
  c.save(); c.translate(x,y); c.scale(s*(o.vira?-1:1),s); if(o.rot) c.rotate(o.rot);
  const pele=o.pele||'#c98d62', roupa=o.roupa||'#7fb3d5', calca=o.calca||'#5a6a8a', ink=6;
  const kid=o.crianca?0.8:1, fase=x*0.013, bob=Math.sin(TT*2.6+fase)*5, tilt=Math.sin(TT*1.7+fase)*0.045;
  if(o.dudu&&o.fala===undefined) o=Object.assign({},o,{fala:NARR});
  if(o.pisca===undefined) o=Object.assign({},o,{pisca:((TT+fase*7)%3.3)<0.12});
  // pernas
  const passo=o.anda?Math.sin(o.anda)*0.35:0;
  for(const s2 of [-1,1]){c.save();c.translate(s2*26,-150*kid);c.rotate(s2*passo);rr(c,-20,0,40,150*kid,16,calca,ink);elip(c,8*s2,150*kid,34,18,o.sapato||'#3b3b44',ink);if(o.dudu){c.fillStyle='#fff';c.fillRect(-14+8*s2,146*kid,30,6)}c.restore()}
  // tronco (respira e balança)
  c.save(); c.translate(0,bob*0.6); c.scale(1,1+0.012*Math.sin(TT*2.6+fase));
  const ty=-150*kid-190*kid;
  if(o.dudu){rr(c,-70,ty,140,200*kid,44,'#a7dad3',ink);                                    // moletom verde-água
    c.save();forma(c,()=>c.roundRect(-78,ty-4,48,206*kid,[44,10,10,30]),xadrez(c),ink);forma(c,()=>c.roundRect(30,ty-4,48,206*kid,[10,44,30,10]),xadrez(c),ink);c.restore();
    linha(c,[[-30,ty+10],[-10,ty+40]]);linha(c,[[30,ty+10],[10,ty+40]])}
  else {rr(c,-70,ty,140,200*kid,44,roupa,ink); if(o.avental) rr(c,-52,ty+50,104,150*kid,16,o.avental,ink); if(o.gola) forma(c,()=>{c.moveTo(-26,ty+4);c.lineTo(0,ty+34);c.lineTo(26,ty+4)},'#ffffff',5)}
  if(o.gravida) elip(c,22,ty+140,74,66,roupa,ink);
  if(o.cracha){rr(c,18,ty+40,40,26,5,'#fff',4);c.fillStyle='#c0392b';c.fillRect(22,ty+44,32,6)}
  if(o.mochila){rr(c,-86,ty+20,30,120,12,'#e07a5f',ink)}
  // braços
  const braco=(lado,ang,cot=0)=>{c.save();c.translate(lado*64,ty+30);c.rotate(ang);rr(c,-20,0,40,100,18,o.dudu?xadrez(c):roupa,ink);c.translate(0,92);c.rotate(cot);rr(c,-17,0,34,70,16,o.dudu?xadrez(c):roupa,ink);circ(c,0,78,22,pele,ink);c.restore()};
  let B=o.braco||'baixo'; const bt=o.t||TT;
  if(B==='baixo'&&(o.fala||0)>0.05){braco(-1,0.15+0.22*Math.sin(TT*4.3+fase));braco(1,-0.35-0.35*Math.abs(Math.sin(TT*3.1+fase)),-0.6);B='x'}
  if(B==='baixo'){const sw=Math.sin(TT*2.2+fase)*0.06;braco(-1,0.12+sw);braco(1,-0.12+sw);B='x'}
  if(B==='baixo'){braco(-1,0.12);braco(1,-0.12)}
  if(B==='acena'){braco(-1,0.12);braco(1,-2.4+0.25*Math.sin(bt*9),-0.4)}
  if(B==='cima'){braco(-1,2.6);braco(1,-2.6)}
  if(B==='aponta'){braco(-1,0.12);braco(1,-1.5)}
  if(B==='camera'){braco(-1,-0.6,-1.4);braco(1,0.6,1.4)}
  if(B==='caderno'||B==='giz'){braco(-1,0.12);braco(1,-0.9,-1.2)}
  if(B==='boca'){braco(-1,-0.4,-2.2);braco(1,0.4,2.2)}
  if(B==='mao_levantada'){braco(-1,0.12);braco(1,-2.9+0.15*Math.sin(bt*12))}
  if(B==='cozinha'){braco(-1,-0.7,-0.9);braco(1,0.7,0.9)}
  // cabeça
  const hy=ty-70, R=96; c.save(); c.translate(0,hy+R); c.rotate(tilt+(o.anda?0:Math.sin(TT*6)*0.02*((o.fala||0)>0.05))); c.translate(0,-hy-R);
  if(o.tipo==='rabo'){elip(c,0,hy+30,R*0.55,R*0.9,o.cabelo,ink)}
  if(o.tipo==='coque'){circ(c,0,hy-R*0.95,R*0.42,o.cabelo,ink)}
  if(o.tipo==='cacheado'){c.save();for(let i=0;i<26;i++){const a=Math.PI*(1.05+i/25*0.9)+Math.sin(i*7)*0.05;const rr2=R*1.02+Math.sin(i*3)*8;circ(c,Math.cos(a)*rr2,hy+Math.sin(a)*rr2-6,26+Math.sin(i*5)*5,o.cabelo,5)}c.restore()}
  if(o.tipo==='trancas'){for(const s2 of [-1,1]) rr(c,s2*R*0.9-14,hy,28,130,14,o.cabelo,ink)}
  circ(c,-R*0.98,hy+8,20,pele,ink);circ(c,R*0.98,hy+8,20,pele,ink);
  circ(c,0,hy,R,pele,ink);
  // cabelo por cima
  const cab=o.cabelo||'#3a2618';
  if(o.tipo==='cacheado'){for(let i=0;i<22;i++){const a=Math.PI*(1.12+i/21*0.76);const r2=R*0.88;circ(c,Math.cos(a)*r2,hy+Math.sin(a)*r2+4,25+(i%3)*4,cab,4)}
    for(let i=0;i<7;i++) circ(c,-60+i*20,hy-R*0.62+(i%2)*10,22,cab,4)}
  if(o.tipo==='coque'||o.tipo==='rabo'||o.tipo==='trancas'){forma(c,()=>{c.arc(0,hy,R,Math.PI*1.02,Math.PI*1.98);c.quadraticCurveTo(R*0.4,hy-R*0.55,0,hy-R*0.5);c.quadraticCurveTo(-R*0.4,hy-R*0.55,-R,hy-8)},cab,ink)}
  if(o.tipo==='curto'){forma(c,()=>{c.arc(0,hy,R,Math.PI*1.05,Math.PI*1.95);c.quadraticCurveTo(0,hy-R*0.6,-R*0.98,hy-18)},cab,ink)}
  if(o.tipo==='careca'){forma(c,()=>{c.arc(-R*0.85,hy,26,Math.PI*0.6,Math.PI*1.5)},cab,ink);forma(c,()=>{c.arc(R*0.85,hy,26,Math.PI*1.5,Math.PI*0.4)},cab,ink)}
  if(o.bone){forma(c,()=>{c.arc(0,hy-10,R*0.98,Math.PI,0)},o.bone,ink);rr(c,0,hy-22,R*1.2,22,10,o.bone,ink)}
  // rosto
  const olh=(o.olhar||0)*8, pis=o.pisca, ex=o.expr||'feliz';
  for(const s2 of [-1,1]){const ex2=s2*34+olh*0.3, ey=hy+6;
    if(pis){linha(c,[[ex2-16,ey],[ex2+16,ey]],TINTA,6)}
    else {elip(c,ex2,ey,20,ex==='surpreso'?28:24,'#fff',5);circ(c,ex2+olh,ey+2,ex==='surpreso'?9:12,'#2b1d16',0);circ(c,ex2+olh+4,ey-4,4,'#fff',0)}
    // sobrancelhas
    const sb=ex==='triste'?0.3:ex==='bravo'||ex==='desconfiado'&&s2>0?-0.35:ex==='surpreso'?-0.1:0.05;
    c.save();c.translate(ex2,ey-38-(ex==='surpreso'?10:0));c.rotate(s2*sb);linha(c,[[-16,0],[16,0]],o.sobr||cab,8);c.restore()}
  if(o.oculos){c.lineWidth=5;c.strokeStyle='#4a4a55';for(const s2 of [-1,1]){c.beginPath();c.roundRect(s2*34-30,hy-20,60,52,20);c.stroke()}linha(c,[[-4,hy],[4,hy]],'#4a4a55',5)}
  // bochechas e nariz
  c.fillStyle='rgba(240,120,110,0.35)';c.beginPath();c.ellipse(-56,hy+38,16,10,0,0,7);c.ellipse(56,hy+38,16,10,0,0,7);c.fill();
  forma(c,()=>c.arc(0,hy+26,9,0.2,Math.PI-0.2),null,5);
  // boca
  const f=o.fala||0;
  if(f>0.05) elip(c,0,hy+56,16+f*6,8+f*16,'#7a2a22',5);
  else if(ex==='feliz'){forma(c,()=>{c.arc(0,hy+46,24,0.15,Math.PI-0.15)},o.dudu?'#fff':'#7a2a22',5);if(o.dudu){c.fillStyle='#9aa4b2';c.fillRect(-18,hy+56,36,4)}}
  else if(ex==='triste') forma(c,()=>c.arc(0,hy+70,20,Math.PI+0.3,-0.3),null,6);
  else if(ex==='surpreso') elip(c,0,hy+58,14,20,'#7a2a22',5);
  else linha(c,[[-16,hy+58],[16,hy+58]],TINTA,6);
  if(o.barba) forma(c,()=>c.ellipse(0,hy+80,40,22,0,0,Math.PI),o.barba,5);
  if(o.bigode) forma(c,()=>c.ellipse(0,hy+44,30,10,0,0,7),o.bigode,5);
  if(o.cavanhaque) forma(c,()=>c.ellipse(0,hy+90,18,10,0,0,7),cab,4);           // cavanhaque
  c.restore();
  // acessórios na frente
  if(o.dudu&&o.camera!==false){linha(c,[[-46,ty+6],[0,ty+80],[46,ty+6]],'#c8302a',8);rr(c,-46,ty+70,92,62,12,'#2a2b30',5);circ(c,0,ty+101,20,'#3a5a8a',5);rr(c,-38,ty+62,24,12,4,'#2a2b30',4)}
  if(o.segura==='caderno'){c.save();c.translate(70,ty+80);c.rotate(-0.15);rr(c,-10,-60,90,110,8,'#f3d36b',5);linha(c,[[5,-40],[65,-40]],'#c49a2a',4);c.restore()}
  if(o.segura==='giz'){circ(c,96,ty+20,6,'#fff',3)}
  c.restore(); c.restore();
}
// ---------------- SONHO (bonequinho brilhante com placa) ----------------
// o: {cor, placa, ano, velho, chapeu:'astronauta'|'chef'|'mic'|'giz'|'camera', oculos, senha, sentado, triste, pisca, fala, t}
export function sonho(c,x,y,s,o={}){
  c.save();c.translate(x,y);c.scale(s,s); const t=o.t||0, flut=Math.sin(t*2+(o.fase||0))*8;
  c.translate(0,flut); c.rotate(Math.sin(t*3.2+(o.fase||0))*0.06); c.scale(1+0.035*Math.sin(t*5+(o.fase||0)),1-0.035*Math.sin(t*5+(o.fase||0)));
  const g=c.createRadialGradient(0,-120,10,0,-120,190);g.addColorStop(0,'rgba(255,255,220,0.55)');g.addColorStop(1,'rgba(255,255,220,0)');c.fillStyle=g;c.fillRect(-200,-320,400,400);
  const cor=o.cor||'#f7c873';
  forma(c,()=>{c.moveTo(-70,0);c.quadraticCurveTo(-90,-150,0,-230);c.quadraticCurveTo(90,-150,70,0);c.quadraticCurveTo(35,-18,0,0);c.quadraticCurveTo(-35,-18,-70,0)},cor,6);
  // brilho
  c.fillStyle='rgba(255,255,255,0.45)';c.beginPath();c.ellipse(-28,-160,12,24,-0.4,0,7);c.fill();
  // rosto
  const ey=-130;
  for(const s2 of [-1,1]){ if(o.pisca) linha(c,[[s2*24-10,ey],[s2*24+10,ey]],TINTA,5); else {circ(c,s2*24,ey,11,'#2b1d16',0);circ(c,s2*24+3,ey-4,3.5,'#fff',0)}}
  if(o.oculos){c.lineWidth=4;c.strokeStyle=TINTA;for(const s2 of [-1,1]){c.beginPath();c.arc(s2*24,ey,19,0,7);c.stroke()}}
  if(o.velho){forma(c,()=>c.ellipse(0,ey+50,40,26,0,0,Math.PI),'#f4f1ea',5);for(const s2 of [-1,1])linha(c,[[s2*14,ey-26],[s2*34,ey-22]],'#f4f1ea',7)}
  c.fillStyle='rgba(240,120,110,0.4)';c.beginPath();c.ellipse(-42,ey+18,10,6,0,0,7);c.ellipse(42,ey+18,10,6,0,0,7);c.fill();
  if(o.fala>0.05) elip(c,0,ey+30,10,5+o.fala*10,'#7a2a22',4); else if(o.triste) forma(c,()=>c.arc(0,ey+42,12,Math.PI+0.4,-0.4),null,5); else forma(c,()=>c.arc(0,ey+22,13,0.2,Math.PI-0.2),null,5);
  // bracinhos
  const ba=o.acena?Math.sin(t*9)*0.4:0;
  c.save();c.translate(-62,-80);c.rotate(0.5);rr(c,-12,0,24,56,12,cor,5);c.restore();
  c.save();c.translate(62,-80);c.rotate(o.placa?-2.3:-0.5+ba);rr(c,-12,0,24,56,12,cor,5);c.restore();
  // chapéus / objetos
  if(o.chapeu==='chef'){rr(c,-36,-262,72,40,10,'#fff',5);circ(c,-20,-268,22,'#fff',5);circ(c,0,-278,26,'#fff',5);circ(c,22,-268,22,'#fff',5)}
  if(o.chapeu==='astronauta'){c.save();c.globalAlpha=0.5;circ(c,0,-140,96,'#d8f0ff',6);c.restore();forma(c,()=>c.arc(0,-140,96,0,7),null,6)}
  if(o.chapeu==='mic'){rr(c,70,-120,14,60,6,'#555',4);circ(c,77,-128,16,'#999',4)}
  if(o.chapeu==='giz'){rr(c,78,-60,12,34,4,'#fff',4)}
  if(o.chapeu==='camera'){rr(c,-36,-60,72,46,8,'#2a2b30',5);circ(c,0,-37,13,'#3a5a8a',4)}
  if(o.bengala){linha(c,[[-80,-10],[-90,-100]],'#8a5a3a',8)}
  // senha
  if(o.senha){c.save();c.translate(-80,-40);c.rotate(-0.25);rr(c,-30,-18,60,36,6,'#fff6d8',4);texto(c,o.senha,0,0,20,'#3b2f2f',800);c.restore()}
  // placa
  if(o.placa){const pw=Math.max(150,o.placa.length*19+40);c.save();c.translate(0,-330);rr(c,-pw/2,-40,pw,80,12,'#fffaf0',6);linha(c,[[0,40],[0,70]],TINTA,6);
    texto(c,o.placa,0,o.sub?-10:0,o.placa.length>12?28:34,'#3b2f2f',900); if(o.sub) texto(c,o.sub,0,22,22,'#7a5a4a',800); c.restore()}
  c.restore();
}
// ---------------- CENÁRIOS ----------------
export function ceu(c,top='#bfe3f2',bot='#f6efe2'){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,W,H)}
export function nuvem(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#ffffff';c.beginPath();c.arc(0,0,50,0,7);c.arc(55,-20,60,0,7);c.arc(115,0,48,0,7);c.rect(0,0,115,40);c.fill();c.restore()}
const CORES_CASA=['#f4a7a0','#a8d5ba','#f6d58e','#a9c8ec','#d7b8e8','#f2c6a0','#9fd8d3'];
export function casas(c,ofs=0,baseY=1180,esc=1,n=8,semente=3){seed(semente);let x=-260+ofs;
  for(let i=0;i<n;i++){const w=(220+rnd()*120)*esc, h=(300+rnd()*220)*esc, cor=CORES_CASA[i%CORES_CASA.length];
    rr(c,x,baseY-h,w,h,8,cor,6); forma(c,()=>{c.moveTo(x-16,baseY-h);c.lineTo(x+w/2,baseY-h-90*esc);c.lineTo(x+w+16,baseY-h)},'#c96a5a',6);
    for(let k=0;k<2;k++) rr(c,x+w*0.16+k*w*0.42,baseY-h+60*esc,w*0.26,w*0.26,6,'#dff3fb',5);
    rr(c,x+w*0.38,baseY-140*esc,w*0.24,140*esc,6,'#8a5a3a',5); x+=w+14}
}
export function calcada(c,y=1180){rr(c,-20,y,W+40,120,0,'#e6dccd',6);c.strokeStyle='rgba(59,47,47,0.25)';c.lineWidth=4;for(let x=0;x<W;x+=120){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+120);c.stroke()}
  rr(c,-20,y+120,W+40,H-y,0,'#8f939e',6);for(let x=30;x<W;x+=220){c.fillStyle='#f4f1ea';c.fillRect(x,y+330,120,16)}}
export function arvore(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);rr(c,-16,-140,32,140,10,'#8a5a3a',6);circ(c,0,-200,90,'#8fc98a',6);circ(c,-50,-170,50,'#7dba79',5);c.restore()}
export function poste(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);rr(c,-8,-420,16,420,6,'#5a5f6e',5);rr(c,-8,-430,70,16,6,'#5a5f6e',5);elip(c,62,-416,20,12,'#fff3b0',5);c.restore()}
export function papel(c){ // textura de papel por cima
  if(!papel.p){const p=document.createElement('canvas');p.width=p.height=256;const x=p.getContext('2d');for(let i=0;i<5000;i++){x.fillStyle=`rgba(${rnd()<.5?60:255},${rnd()<.5?40:255},30,${0.03+rnd()*0.03})`;x.fillRect(rnd()*256,rnd()*256,2,2)}papel.p=c.createPattern(p,'repeat')}
  c.fillStyle=papel.p;c.fillRect(0,0,W,H)}
export function raios(c,t,cor1='#3a2a6a',cor2='#5a3f9a'){c.fillStyle=cor1;c.fillRect(0,0,W,H);c.save();c.translate(W/2,H*0.42);c.rotate(t*0.15);c.fillStyle=cor2;for(let i=0;i<18;i++){c.beginPath();c.moveTo(0,0);c.arc(0,0,2400,i*Math.PI/9,i*Math.PI/9+Math.PI/18);c.fill()}c.restore();
  const g=c.createRadialGradient(W/2,H*0.42,20,W/2,H*0.42,600);g.addColorStop(0,'rgba(255,240,200,0.55)');g.addColorStop(1,'rgba(255,240,200,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(let i=0;i<14;i++){const a=i*2.4+t*0.5, r=260+120*Math.sin(i*1.7+t);estrela(c,W/2+Math.cos(a)*r,H*0.42+Math.sin(a)*r*1.3,10+6*Math.sin(t*3+i))}}
export function estrela(c,x,y,r){c.save();c.translate(x,y);c.fillStyle='#fff6d0';c.beginPath();for(let i=0;i<8;i++){const rr2=i%2?r*0.35:r;c.lineTo(Math.cos(i*Math.PI/4)*rr2,Math.sin(i*Math.PI/4)*rr2)}c.fill();c.restore()}

export function destaque(c,x,y,r,t,a=1){c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(t*0.8);c.setLineDash([22,16]);c.lineDashOffset=-t*60;c.lineWidth=9;c.strokeStyle='#f6c945';c.beginPath();c.ellipse(0,0,r,r*0.92,0,0,Math.PI*2*Math.min(1,a*1.2));c.stroke();c.restore()}
export function seta(c,x1,y1,x2,y2,t,a=1){c.save();c.globalAlpha=a;const mx=(x1+x2)/2+(y2-y1)*0.25,my=(y1+y2)/2-(x2-x1)*0.25;c.setLineDash([24,14]);c.lineDashOffset=-t*80;c.lineWidth=10;c.lineCap='round';c.strokeStyle='#f6c945';c.beginPath();c.moveTo(x1,y1);c.quadraticCurveTo(mx,my,x2,y2);c.stroke();c.setLineDash([]);
  const an=Math.atan2(y2-my,x2-mx);c.translate(x2,y2);c.rotate(an);c.fillStyle='#f6c945';c.strokeStyle=TINTA;c.lineWidth=5;c.beginPath();c.moveTo(18,0);c.lineTo(-22,-20);c.lineTo(-22,20);c.closePath();c.fill();c.stroke();c.restore()}
