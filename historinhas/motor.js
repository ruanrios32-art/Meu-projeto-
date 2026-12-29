// Motor das historinhas: gente, cenários-base, luz, legenda. Tela 1080x1920.
const W=1080,H=1920,PI=Math.PI;
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,lp=(a,b,k)=>a+(b-a)*k,ss=x=>{x=cl(x);return x*x*(3-2*x)},eo=x=>1-Math.pow(1-cl(x),3),pg=(t,a,b)=>cl((t-a)/(b-a));
const back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const mk=(w=W,h=H)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const P=(c,d,f)=>{c.fillStyle=f;c.fill(new Path2D(d))};
const L=(c,d,s,w,cap='round')=>{c.strokeStyle=s;c.lineWidth=w;c.lineCap=cap;c.lineJoin='round';c.stroke(new Path2D(d))};
const E=(c,x,y,rx,ry,f,r=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,rx,ry,r,0,7);c.fill()};
const RR=(c,x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const G=(c,x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((k,i)=>g.addColorStop(i/(s.length-1),k));return g};
const RG=(c,x,y,r,...s)=>{const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach((k,i)=>g.addColorStop(i/(s.length-1),k));return g};
const hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),mix=(a,b,k)=>{const x=hx(a),y=hx(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const esc=(c,k=.25)=>mix(c,'#1a0d1c',k),cla=(c,k=.25)=>mix(c,'#fff3d6',k);
const em=(c,x,y,s,f,r=0,sx=1)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(s*sx,s);f(c);c.restore()};
function txt(c,s,x,y,sz,f,al='center'){c.font=`${sz}px AB`;c.textAlign=al;c.textBaseline='middle';c.fillStyle=f;c.fillText(s,x,y)}

/* ---------- camada de personagem com borda de luz ---------- */
const LA=mk(),LB=mk(),la=LA.getContext('2d'),lb=LB.getContext('2d');
function luz(c,fn,{cor='#ffe9bd',dx=9,dy=-7,a=.95}={}){
 la.setTransform(1,0,0,1,0,0);la.clearRect(0,0,W,H);la.setTransform(c.getTransform());fn(la);
 lb.setTransform(1,0,0,1,0,0);lb.globalCompositeOperation='copy';lb.drawImage(LA,0,0);lb.globalCompositeOperation='source-in';lb.fillStyle=cor;lb.fillRect(0,0,W,H);
 c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=a;c.drawImage(LB,dx,dy);c.globalAlpha=1;c.drawImage(LA,0,0);c.restore()}

/* ---------- gente: cabeça em (0,0), pescoço em ~190, quadril 570, pé 960 ---------- */
const CAB='M-116 -44 C-122 -176 122 -176 116 -44 C116 62 66 152 0 152 C-66 152 -116 62 -116 -44Z';
function ik(sx,sy,x,y,l1,l2,lado){let d=Math.hypot(x-sx,y-sy);d=Math.min(d,l1+l2-1);const a=Math.atan2(y-sy,x-sx),b=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));const q=a+lado*b,e=[sx+Math.cos(q)*l1,sy+Math.sin(q)*l1];return[e,[sx+Math.cos(a)*d,sy+Math.sin(a)*d]]}
function mao(c,x,y,a,pele,tipo='punho',s=1){em(c,x,y,s,c=>{const e=esc(pele,.32);
 if(tipo=='punho'){RR(c,-36,-22,74,72,30,pele);for(let i=0;i<4;i++)RR(c,-37+i*19,14,18,40,9,i%2?pele:cla(pele,.06));L(c,'M-19 18 V46 M0 18 V48 M19 18 V46',e,3);RR(c,-46,-14,26,52,13,cla(pele,.08))}
 else if(tipo=='aponta'){RR(c,-34,-22,70,62,28,pele);RR(c,-14,20,24,92,12,pele);L(c,'M12 22 V38 M-10 30 V40',e,3)}
 else{RR(c,-34,-20,70,66,28,pele);[[-24,32,-.22],[-8,42,-.06],[9,42,.08],[25,32,.24]].forEach(([q,l,r])=>em(c,q,34,1,c=>RR(c,-9,-6,18,l+14,9,pele),-r));em(c,-32,8,1,c=>RR(c,-9,-4,18,46,9,pele),.8)}
 },a-PI/2)}
function braco(c,p,lado,alvo,tipo,manga,pele,o={}){const[sx,sy]=[lado*128,268],[e,m]=ik(sx,sy,alvo[0],alvo[1],178,176,o.cot||-lado);
 const w=o.w||74,g=G(c,sx-60,sy,sx+60,sy+200,cla(manga,.12),manga,esc(manga,.18));
 const k=p.curta?.55:.86,f=[lp(e[0],m[0],k),lp(e[1],m[1],k)];
 mao(c,m[0],m[1],Math.atan2(m[1]-e[1],m[0]-e[0]),pele,tipo,1.02);
 if(p.curta){L(c,`M${sx} ${sy} L${e} L${lp(e[0],m[0],.93)} ${lp(e[1],m[1],.93)}`,pele,w-26);L(c,`M${sx} ${sy} L${lp(sx,e[0],.7)} ${lp(sy,e[1],.7)}`,g,w+8)}
 else{L(c,`M${sx} ${sy} L${e} L${f}`,g,w);if(p.punho)L(c,`M${lp(e[0],m[0],.8)} ${lp(e[1],m[1],.8)} L${f}`,p.punho,w+4,'butt')}
 L(c,`M${sx-lado*-14} ${sy+20} L${lp(sx,e[0],.8)+lado*16} ${lp(sy,e[1],.8)}`,'rgba(255,240,210,.22)',5)}
function gente(c,p,o={}){const v=o.v||0,t=o.t||0,resp=Math.sin(t*2.6)*3;
 if(o.pernas!==false){const pas=o.passo||0;for(const k of[-1,1]){const x=k*46+k*pas*40,y=950-Math.max(0,k*pas)*26;
   if(p.saia){L(c,`M${k*42} 640 L${x} ${y}`,p.pele,34)}else L(c,`M${k*48} 570 L${x} ${y-10}`,G(c,0,560,0,950,p.calca,esc(p.calca,.3)),80);
   P(c,`M${x-34} ${y+34} V${y-4} Q${x} ${y-22} ${x+30} ${y-2} Q${x+(v<0?28:62)} ${y+8} ${x+(v<0?36:64)} ${y+34}Z`,p.sapato||'#f1ead9')}}
 if(p.costas)p.costas(c,o);
 if(p.cabTras)em(c,0,0,1,c=>p.cabTras(c,v,t));
 L(c,'M0 120 V225',esc(p.pele,.22),74,'butt');
 // tronco
 const b=p.barriga||0,T=`M-52 206 C-120 212 -160 238 -162 290 C-${156+b*.4} 400 -${128+b} 500 -${130+b*.6} 590 H${130+b*.6} C${128+b} 500 ${156+b*.4} 400 162 290 C160 238 120 212 52 206 Q0 236 -52 206Z`;
 c.save();c.translate(0,resp*.6);const tp=new Path2D(T);c.fillStyle=G(c,-140,210,150,600,p.roupa,p.roupa,esc(p.roupa,.2));c.fill(tp);
 if(p.saia)P(c,'M-128 560 L-176 770 Q0 800 176 770 L128 560Z',p.roupa);
 c.save();c.clip(tp);p.det&&p.det(c);c.fillStyle='rgba(30,10,40,.2)';c.fillRect(-200,190,120,420);c.restore();
 if(!o.semBracoE)braco(c,p,-1,o.mE||[-190,590],o.tE||'punho',p.manga||p.roupa,p.pele,{cot:o.cE});
 if(!o.semBracoD&&!o.dFrente)braco(c,p,1,o.mD||[190,590],o.tD||'punho',p.manga||p.roupa,p.pele,{cot:o.cD});
 if(p.sobre)p.sobre(c,o);
 c.restore();
 c.save();c.translate(0,resp);c.translate(0,130);c.rotate((o.gira||0)+Math.sin(t*1.7)*.012);c.translate(0,-130);cabeca(c,p,o);c.restore();
 if(o.dFrente)braco(c,p,1,o.mD,o.tD||'punho',p.manga||p.roupa,p.pele,{cot:o.cD})}
function cabeca(c,p,o){const v=o.v||0,f=v*30,t=o.t||0,pl=p.pele,cp=new Path2D(CAB);
 for(const k of[-1,1])if(k*v<.5){E(c,k*114,0,22,32,esc(pl,k<0?.2:.05));E(c,k*116,2,11,18,esc(pl,.3))}
 c.fillStyle=G(c,-40,-150,60,150,cla(pl,.1),pl,esc(pl,.08));c.fill(cp);
 c.save();c.clip(cp);P(c,`M-140 -180 H${-52+f} C${-66+f} -60 ${-70+f} 60 ${-14+f} 170 H-140Z`,'rgba(50,12,40,.17)');
 for(const k of[-1,1])E(c,k*70+f*.8,46,32,25,'rgba(228,72,62,.3)');p.rosto&&p.rosto(c,f,o);c.restore();
 // olhos
 const pis=o.pisca!=null?o.pisca:((t+(p.fase||0))%3.1<.12?1:0),ex=o.exp||'calmo',lx=(o.olha||[0,0]);
 for(const k of[-1,1]){const x=k*47+f,y=-8;
  if(pis||ex=='choro'||ex=='riso'){L(c,ex=='riso'?`M${x-19} ${y+8} Q${x} ${y-16} ${x+19} ${y+8}`:`M${x-19} ${y} Q${x} ${y+16} ${x+19} ${y}`,'#1b0d12',8)}
  else{const g=ex=='susto'?1.18:1,h=ex=='malandro'||ex=='bravo'?.72:1;if(ex=='susto')E(c,x,y,29,38,'#fff8ea');
   E(c,x+lx[0]*8,y+lx[1]*8,(ex=='susto'?15:18)*g,(ex=='susto'?21:28)*g*h,'#1b0d12');E(c,x+7+lx[0]*9,y-10*h+lx[1]*8,6,7,'#fff');
   if(o.ouro)E(c,x,y,17,26*h,`rgba(255,190,40,${o.ouro})`),E(c,x,y,8,13*h,`rgba(255,246,190,${o.ouro})`);
   if(p.cilio)L(c,`M${x+k*14} ${y-22} l${k*15} -12`,'#1b0d12',5)}
  const S={calmo:[-58,-54],susto:[-82,-78],bravo:[-40,-62],malandro:[k<0?-46:-72,k<0?-52:-70],choro:[-70,-46],pena:[-72,-50],riso:[-64,-60]}[ex];
  L(c,`M${x-k*25} ${y+S[0]} Q${x} ${y+Math.min(...S)-5} ${x+k*25} ${y+S[1]}`,p.sob||p.cabelo,ex=='bravo'?13:11)}
 if(p.oculos)for(const k of[-1,1]){c.strokeStyle=p.oculos;c.lineWidth=7;c.beginPath();c.arc(k*47+f,-6,37,0,7);c.stroke();c.fillStyle='rgba(255,255,255,.1)';c.fill();L(c,`M${k*84+f} -10 L${k*114} -14`,p.oculos,6)}
 P(c,`M${f*1.3+2} 2 L${f*1.3+18} 48 Q${f*1.3} 58 ${f*1.3-16} 48Z`,esc(pl,.24));
 // boca
 const m=o.fala||0,mx=f*1.15,my=96;
 if(!o.semBoca){if(m>.12){const h=10+m*36,l=26+m*7,bp=new Path2D(`M${mx-l} ${my-10} Q${mx} ${my-2} ${mx+l} ${my-10} Q${mx+l-4} ${my-10+h} ${mx} ${my-8+h} Q${mx-l+4} ${my-10+h} ${mx-l} ${my-10}Z`);c.fillStyle='#4a1020';c.fill(bp);c.save();c.clip(bp);c.fillStyle='#fff6e8';c.fillRect(mx-22,my-14,44,14);E(c,mx,my+h+2,20,15,'#d9515c');c.restore();if(p.labio){c.strokeStyle=p.labio;c.lineWidth=6;c.stroke(bp)}}
  else if(ex=='malandro'||ex=='riso')L(c,`M${mx-24} ${my} Q${mx+6} ${my+18} ${mx+32} ${my-12}`,p.labio||esc(pl,.6),8);
  else if(ex=='choro'||ex=='pena')L(c,`M${mx-22} ${my+8} Q${mx} ${my-10} ${mx+22} ${my+8}`,p.labio||esc(pl,.6),8);
  else if(ex=='susto')E(c,mx,my+4,13,17,'#4a1020');
  else L(c,`M${mx-20} ${my} Q${mx} ${my+7} ${mx+20} ${my-1}`,p.labio||esc(pl,.6),8)}
 if(o.lagrima)for(const k of[-1,1]){const q=(t*.8+(k>0?.5:0))%1;L(c,`M${k*56+f} 14 V${20+q*80}`,`rgba(150,215,255,${.85*(1-q*.6)})`,9)}
 p.cabFrente&&p.cabFrente(c,v,t)}

/* ---------- guarda-chuva mágico ---------- */
const VI='#a51f3c',OU='#f2b83a';
function estr(c,x,y,r,f,rot=0,n=4,q=.26){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();for(let i=0;i<n*2;i++){const a=i*PI/n-PI/2,k=i%2?r*q:r;c.lineTo(Math.cos(a)*k,Math.sin(a)*k)}c.closePath();c.fillStyle=f;c.fill();c.restore()}
function chuvaAberto(c,x,y,s,o={}){em(c,x,y,s,c=>{const k=o.abre==null?1:o.abre,R=390*lp(.16,1,k),h=lp(330,235,k); // (0,0)=mão
 L(c,'M0 40 V-560','#c08a3e',13);L(c,'M0 30 V96 Q0 140 -38 140 Q-72 140 -70 104','#7a4520',24);E(c,-70,104,14,14,OU);
 const y0=-470,top=y0-h;const pt=i=>-R+i*R/2; // 5 pontos na borda
 P(c,`M${-R} ${y0} Q0 ${y0-70} ${R} ${y0} Q0 ${y0+38} ${-R} ${y0}Z`,esc(VI,.62));
 for(let i=0;i<4;i++){const a=pt(i),b=pt(i+1);P(c,`M0 ${top} C${a*.62} ${top+8} ${a*.98} ${y0-h*.42} ${a} ${y0} Q${(a+b)/2} ${y0-42*k} ${b} ${y0} C${b*.98} ${y0-h*.42} ${b*.62} ${top+8} 0 ${top}Z`,[esc(VI,.36),esc(VI,.12),cla(VI,.06),cla(VI,.2)][i]);
  L(c,`M${a} ${y0} Q${(a+b)/2} ${y0-42*k} ${b} ${y0}`,OU,8)}
 if(k>.6)[[-215,-70,24],[-90,-125,30],[70,-80,27],[205,-95,24],[20,-185,20],[-150,-165,16],[150,-170,15]].forEach(([a,b,r],i)=>estr(c,a,y0+b,r*(1+.12*Math.sin((o.t||0)*4+i)),OU,0,5,.45));
 L(c,`M0 ${top} V${top-40}`,OU,12);E(c,0,top-44,11,11,'#ffe08a')},o.rot||0)}
function chuvaFechado(c,x,y,s,o={}){em(c,x,y,s,c=>{ // (0,0)=mão no cabo, ponta para cima
 L(c,'M0 30 V-90','#7a4520',24);L(c,'M0 30 V80 Q0 130 -42 130 Q-80 130 -78 90','#7a4520',26);E(c,-78,88,16,16,OU);
 P(c,'M-34 -90 C-66 -200 -30 -420 0 -520 C30 -420 66 -200 34 -90 Q0 -64 -34 -90Z',VI);P(c,'M-34 -90 C-66 -200 -30 -420 0 -520 C-14 -380 -20 -200 -8 -78 Q-24 -80 -34 -90Z',esc(VI,.35));
 P(c,'M14 -80 C34 -200 18 -400 0 -520 C30 -420 66 -200 34 -90Z',cla(VI,.18));RR(c,-50,-226,100,26,12,OU);L(c,'M0 -520 V-560',OU,10);
 estr(c,-8,-310,17,OU,0,5,.45);estr(c,14,-160,15,OU,0,5,.45);estr(c,2,-400,12,OU,0,5,.45)},o.rot||0)}
function brilho(c,x,y,r,a=1,rot=0){c.save();c.globalCompositeOperation='lighter';E(c,x,y,r*2.6,r*2.6,RG(c,x,y,r*2.6,`rgba(255,200,80,${.6*a})`,`rgba(255,170,40,${.18*a})`,'rgba(255,160,40,0)'));c.restore();c.save();c.globalAlpha=a;estr(c,x,y,r,'#fffbe6',rot,4,.2);c.restore()}
function faiscas(c,t,x,y,rx,ry,n,a=1,cor='255,214,100'){for(let i=0;i<n;i++){const r=rng(i*77+5),q=(t*(.35+r()*.5)+r())%1,px=x+(r()*2-1)*rx,py=y+(r()*2-1)*ry-q*150;c.fillStyle=`rgba(${cor},${a*Math.sin(q*PI)})`;c.beginPath();c.arc(px,py,3+r()*6,0,7);c.fill()}}

/* ---------- clima e acabamento ---------- */
function chuva(c,t,a=.45,n=110,ang=.16){c.save();c.lineCap='round';for(let i=0;i<n;i++){const r=rng(i*31+9),z=.5+r()*.8,y=((r()*2300+t*2300*z)%2300)-200,x=r()*1300-100-y*ang;c.strokeStyle=`rgba(205,228,245,${a*z*.75})`;c.lineWidth=2.6*z;c.beginPath();c.moveTo(x,y);c.lineTo(x-70*z*ang,y+70*z);c.stroke()}c.restore()}
const VIN=mk(),GRA=mk();(()=>{let c=VIN.getContext('2d');const g=c.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.47,H*.68);g.addColorStop(0,'rgba(12,4,16,0)');g.addColorStop(.6,'rgba(12,4,16,.28)');g.addColorStop(1,'rgba(10,3,14,.74)');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle=G(c,0,H*.7,0,H,'rgba(8,2,12,0)','rgba(8,2,12,.45)');c.fillRect(0,H*.7,W,H*.3);
 c=GRA.getContext('2d');const d=c.createImageData(W,H),r=rng(3);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=r()*255;d.data[i+3]=11}c.putImageData(d,0,0)})();
function acaba(c,t){c.setTransform(1,0,0,1,0,0);for(let i=0;i<26;i++){const r=rng(i*13+1),x=(r()*W+t*(12+r()*26))%W,y=(r()*H+Math.sin(t*.7+i)*30-t*14+H*9)%H;E(c,x,y,2+r()*3,2+r()*3,`rgba(255,240,205,${.18+.3*r()})`)}c.drawImage(VIN,0,0);c.drawImage(GRA,0,0)}

/* ---------- legenda ---------- */
let BL=[];function montaLegenda(){for(const f of TEMPOS.falas){let b=[];const fecha=()=>{if(b.length)BL.push({p:b,a:b[0][1],b:b[b.length-1][2]});b=[]};
  for(const q of f.pal){if(b.length&&(b.length>=3||b.map(x=>x[0]).join(' ').length+q[0].length>15))fecha();b.push(q);if(/[.,!?]$/.test(q[0]))fecha()}fecha()}
 BL.forEach((b,i)=>b.fim=i+1<BL.length?Math.min(BL[i+1].a,b.b+.3):b.b+.4)}
function legenda(c,t){const b=BL.find(b=>t>=b.a-.03&&t<b.fim-.03);if(!b)return;c.save();let z=76;const P_=b.p.map(q=>q[0].toUpperCase().replace(/["“”]/g,'').replace(/,$/,''));c.font=`${z}px AB`;const esp=24;let ws=P_.map(s=>c.measureText(s).width),tot=ws.reduce((a,x)=>a+x,0)+esp*(ws.length-1);
 if(tot>940){z*=940/tot;c.font=`${z}px AB`;ws=P_.map(s=>c.measureText(s).width);tot=ws.reduce((a,x)=>a+x,0)+esp*(ws.length-1)}
 const e=lp(.86,1,back((t-b.a+.03)/.13));c.translate(W/2,1440);c.scale(e,e);c.textAlign='left';c.textBaseline='middle';c.lineJoin='round';let x=-tot/2,at=0;b.p.forEach((q,i)=>{if(t>=q[1]-.02)at=i});
 c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=22;P_.forEach((s,i)=>{c.strokeStyle='#17090f';c.lineWidth=20;c.strokeText(s,x,0);x+=ws[i]+esp});c.shadowBlur=0;c.shadowColor='transparent';x=-tot/2;
 P_.forEach((s,i)=>{c.fillStyle=i==at?'#ffd43b':'#fff';c.fillText(s,x,0);x+=ws[i]+esp});c.restore()}

/* ---------- tempo ---------- */
const w_=(i,j)=>TEMPOS.falas[i].pal[j][1];
function voz(t,i){const f=TEMPOS.falas[i];for(const[p,a,b]of f.pal)if(t>=a&&t<b){const s=Math.max(1,(p.match(/[aeiouáéíóúâêôãõ]+/gi)||[1]).length);return .3+.7*Math.abs(Math.sin((t-a)/(b-a)*PI*s))}return 0}
const FUNDO={};function fundo(n,fn){const a=mk(),c=a.getContext('2d');fn(c);const b=mk(),d=b.getContext('2d');d.filter='blur(13px)';d.drawImage(a,-30,-50,W+60,H+100);FUNDO[n]=a;FUNDO[n+'~']=b}
function cen(c,n,z=1,x=0,y=0,cx=W/2,cy=H*.5){c.save();c.translate(cx+x,cy+y);c.scale(z,z);c.translate(-cx,-cy);c.drawImage(FUNDO[n],0,0);c.restore()}
let TOMADAS=[];const TM=(a,fn)=>TOMADAS.push({a,fn});
const TELA=document.getElementById('c'),ctx=TELA.getContext('2d');
function quadro(t){let i=TOMADAS.length-1;while(i>0&&TOMADAS[i].a>t+.001)i--;const s=TOMADAS[i],b=i+1<TOMADAS.length?TOMADAS[i+1].a:TEMPOS.dur,k=cl((t-s.a)/(b-s.a));
 ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.filter='none';ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
 ctx.save();const z=1.03+.05*ss(k)+.05*Math.pow(1-cl((t-s.a)/.22),3);ctx.translate(W/2,H*.44);ctx.scale(z,z);ctx.translate(-W/2,-H*.44);s.fn(ctx,t,k,t-s.a);ctx.restore();acaba(ctx,t);legenda(ctx,t)}
window.pronto=async()=>{const f=new FontFace('AB','url(/fontes/archivo-black-latin-400-normal.woff2)');await f.load();document.fonts.add(f);montaLegenda();montaCena();TOMADAS.sort((a,b)=>a.a-b.a);return{dur:TEMPOS.dur,cortes:TOMADAS.map(s=>s.a)}};
window.foto=(t,q=.93)=>{quadro(t);return TELA.toDataURL('image/jpeg',q).split(',')[1]};
