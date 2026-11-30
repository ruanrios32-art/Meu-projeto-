import * as D from './desenho.js';
const {destaque,seta,W,H,cl,lerp,sm,rr,circ,elip,linha,texto,forma,pessoa,sonho,ceu,nuvem,casas,calcada,arvore,poste,raios,estrela,seed,rnd,TINTA}=D;
export let P=[]; export function setPalavras(p){P=p}
const T=i=>P[i].ini, TF=i=>P[i].fim;
const ap=(i,t,d=0.3)=>sm(T(i)-0.08,T(i)-0.08+d,t);                   // aparece na palavra i
const back=u=>u<=0?0:u>=1?1:1+2.7*Math.pow(u-1,3)+1.7*Math.pow(u-1,2); // easeOutBack
export function falando(quem,t){for(const w of P){if(w.quem===quem&&t>=w.ini-0.03&&t<=w.fim+0.03)return 0.35+0.65*Math.abs(Math.sin(t*17))}return 0}
const falaIdx=(a,b,t)=>{for(let i=a;i<=b;i++)if(t>=T(i)-0.03&&t<=TF(i)+0.03)return 0.35+0.65*Math.abs(Math.sin(t*17));return 0};
const pisca=(t,f=0)=>((t+f)%3.7)<0.13;
// personagens
const DUDU={dudu:true,tipo:'cacheado',cabelo:'#1f1610',oculos:true,pele:'#b07a52',calca:'#b9bcc2',sapato:'#1a1a1a',crianca:true};
const MAE={tipo:'coque',cabelo:'#2a1a12',pele:'#a8714b',roupa:'#d9534f',gola:true,cracha:true,calca:'#4a4f6a',sapato:'#5a3a2a'};
const MAEJ={tipo:'rabo',cabelo:'#2a1a12',pele:'#a8714b',roupa:'#f0b6c8',calca:'#6a7aa0',gravida:true};
const MAEF={tipo:'coque',cabelo:'#2a1a12',pele:'#a8714b',roupa:'#f2c94c',gola:true,calca:'#4a4f6a',sapato:'#5a3a2a',mochila:true};
const ARL={tipo:'careca',cabelo:'#dcdcdc',bigode:'#e8e8e8',pele:'#e0b08a',roupa:'#7a9a6a',oculos:true,calca:'#6a5a4a'};
const d=(o,e)=>Object.assign({},o,e);
const PROF={cor:'#c9b8f0',oculos:true,chapeu:'giz'};
const PLACAS=['ASTRONAUTA','CANTORA','PADARIA','PINTORA','JOGADOR','BAILARINA','MÉDICA','PILOTO','ESCRITOR','MÚSICO','ATRIZ','INVENTOR','VETERINÁRIA','SURFISTA','POETA','DESIGNER'];
const CORES=['#f7c873','#a8d8ea','#f4a7b9','#b8e0a8','#ffd3a5','#c9b8f0','#9fd8d3','#f6e3a1'];
// ---------- auxiliares ----------
function balao(c,x,y,txt,size=46,cauda=-1,pensa=false){c.font=`900 ${size}px Inter`;const w=c.measureText(txt).width+70,h=size+56;
  if(pensa){circ(c,x+cauda*60,y+h/2+40,16,'#fff',5);circ(c,x+cauda*90,y+h/2+80,10,'#fff',4)}
  else forma(c,()=>{c.moveTo(x+cauda*20,y+h/2-4);c.lineTo(x+cauda*70,y+h/2+50);c.lineTo(x+cauda*60,y+h/2-4)},'#fff',6);
  rr(c,x-w/2,y-h/2,w,h,h/2,'#fff',6);c.fillStyle='#fff';c.fillRect(x+cauda*20-(cauda<0?40:0),y+h/2-12,40,10);texto(c,txt,x,y+2,size,TINTA,900)}
function cartaz(c,x,y,linhas,esc=1,fundo='#fffaf0',cor=TINTA,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(esc,esc);let w=0;c.font='900 64px Inter';for(const l of linhas)w=Math.max(w,c.measureText(l).width);
  const h=linhas.length*82+50;rr(c,-w/2-50,-h/2,w+100,h,26,fundo,8);linhas.forEach((l,i)=>texto(c,l,0,-h/2+66+i*82,64,cor,900));c.restore()}
function fila(c,x0,y,n,esp,s,t,o={}){seed(o.semente||11);const arr=[];for(let i=0;i<n;i++){arr.push({x:x0+i*esp,cor:CORES[(i*3+(o.semente||0))%CORES.length],placa:PLACAS[(i*5+(o.semente||0))%PLACAS.length],velho:o.velhos?i<o.velhos:false,fase:rnd()*6})}
  for(const a of arr) sonho(c,a.x,y,s,{cor:a.cor,placa:o.semPlaca?null:a.placa,velho:a.velho,t,fase:a.fase,pisca:pisca(t,a.fase)})}
function rua(c,t,o={}){ceu(c,o.ceu1||'#bfe3f2',o.ceu2||'#fbefe0');nuvem(c,(120+t*12)%1300-200,260,1.1);nuvem(c,(700+t*8)%1300-200,420,0.8);
  casas(c,o.ofs||0,o.base||1180,o.esc||1,9,o.semente||3);if(o.arvores!==false){arvore(c,180+(o.ofs||0)%400,o.base||1180,1);arvore(c,900+(o.ofs||0)%300,o.base||1180,0.9)}calcada(c,o.base||1180)}
function noite(c,a=0.45){c.fillStyle=`rgba(30,30,90,${a})`;c.fillRect(0,0,W,H)}
function brilho(c,x,y,r,cor='255,240,190',a=0.7){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${cor},${a})`);g.addColorStop(1,`rgba(${cor},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
function cozinha(c,t,o={}){c.fillStyle=o.noite?'#e9d6b8':'#f6e6c8';c.fillRect(0,0,W,H);
  c.strokeStyle='rgba(120,90,60,0.18)';c.lineWidth=3;for(let y=420;y<1100;y+=70){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
  // janela
  rr(c,90,260,380,330,14,o.noite?'#2c3770':'#bfe3f2',8);if(o.noite){circ(c,380,340,40,'#fff6c8',0);for(let i=0;i<9;i++)estrela(c,130+i*37%330,300+(i*53)%250,6)}
  linha(c,[[280,260],[280,590]],TINTA,8);linha(c,[[90,425],[470,425]],TINTA,8);if(o.janela)o.janela(c);rr(c,70,590,420,26,8,'#c98a5a',6);
  // armário e fogão
  rr(c,620,240,400,240,12,'#a8d5ba',7);linha(c,[[820,250],[820,470]],TINTA,6);circ(c,790,360,8,TINTA,0);circ(c,850,360,8,TINTA,0);
  rr(c,640,820,360,300,14,'#f1f1ee',7);rr(c,640,790,360,40,10,'#d8d8d4',6);for(const xx of [720,900])circ(c,xx,960,26,'#555',5);
  rr(c,-20,1100,W+40,H,0,'#d9b48a',7);c.strokeStyle='rgba(90,60,40,0.25)';for(let x=0;x<W;x+=140){c.beginPath();c.moveTo(x,1100);c.lineTo(x-80,H);c.stroke()}
  if(o.noite){brilho(c,540,140,520,'255,220,150',0.5);linha(c,[[540,0],[540,110]],TINTA,5);forma(c,()=>{c.moveTo(470,170);c.lineTo(610,170);c.lineTo(570,110);c.lineTo(510,110)},'#f6d58e',6)}}
function mesa(c,y=1330,cor='#c98a5a'){rr(c,60,y,960,60,12,cor,7);rr(c,110,y+60,40,400,8,cor,6);rr(c,930,y+60,40,400,8,cor,6)}
function caixaReg(c,x,y){rr(c,x,y,200,140,16,'#6c7a89',6);rr(c,x+20,y+20,160,50,8,'#bdf5c8',5);texto(c,'R$ 47,90',x+100,y+46,30,'#2a5a3a',900)}
// ---------- CENAS ----------
export const CENAS=[
[0,'rua',(c,t,u)=>{rua(c,t);fila(c,-40,1300,10,125,0.5,t,{semente:1});poste(c,1000,1310,1);rr(c,860,700,220,70,10,'#2f7a5a',6);texto(c,'FIM DA RUA',970,736,32,'#fff',900);
  brilho(c,540,1150,700,'255,245,210',0.25)}],
[16,'homem',(c,t,u)=>{rua(c,t,{semente:5});const sai=sm(T(26),T(32)+0.4,t);
  pessoa(c,540,2050,2.2,{tipo:'curto',cabelo:'#4a3020',roupa:'#4a5568',gola:true,pele:'#d9a47a',calca:'#3a4050',expr:'triste',pisca:pisca(t),fala:falaIdx(21,25,t)?0:0});
  if(t>T(20)) balao(c,320,420,'"Isso não é pra mim"',44,1);
  if(sai>0){c.globalAlpha=0.6+0.4*sai;sonho(c,540+sai*120,1250-sai*420,1.0,{cor:'#b8e0a8',placa:'JOGADOR',triste:true,t,pisca:pisca(t)});c.globalAlpha=1}}],
[33,'senha',(c,t,u)=>{rua(c,t,{semente:7});rr(c,620,700,260,520,30,'#e05d5d',8);rr(c,650,740,200,90,12,'#fff',6);texto(c,'SENHA',750,786,44,'#e05d5d',900);rr(c,700,880,100,16,6,'#333',4);
  const s2=sm(T(33),T(35)+0.3,t);c.save();c.translate(750,895+s2*70);rr(c,-70,0,140,90,8,'#fff6d8',5);texto(c,'0813',0,45,40,TINTA,900);c.restore();
  sonho(c,380,1320,1.0,{cor:'#b8e0a8',placa:'JOGADOR',triste:true,t,pisca:pisca(t)})}],
[36,'anda',(c,t,u)=>{rua(c,t,{semente:9,ofs:-u*200});fila(c,-160,1300,6,125,0.5,t,{semente:4});const x=lerp(1000,640,u);
  sonho(c,x,1300+Math.abs(Math.sin(t*6))*-14,0.62,{cor:'#b8e0a8',placa:'JOGADOR',triste:true,senha:'0813',t,pisca:pisca(t)});
  rr(c,560,620,330,80,14,'#fffaf0',6);texto(c,'FINAL DA FILA →',725,660,34,TINTA,900)}],
[42,'tipos',(c,t,u)=>{rua(c,t,{semente:2});const L=[[45,'ASTRONAUTA','astronauta','#a8d8ea',290],[47,'CANTORA','mic','#f4a7b9',540],[49,'PADARIA','chef','#ffd3a5',790]];
  for(const [i,pl,ch,cor,x] of L){const a=back(ap(i,t,0.4));if(a<=0)continue;sonho(c,x,1330,0.72*a,{cor,placa:pl,chapeu:ch,t,fase:x,pisca:pisca(t,x)})}}],
[52,'praia',(c,t,u)=>{rua(c,t,{semente:6});fila(c,700,1250,4,140,0.45,t,{semente:8});
  forma(c,()=>{c.moveTo(250,620);c.quadraticCurveTo(450,480,650,620)},'#f4a7a0',7);linha(c,[[450,560],[450,1300]],TINTA,8);
  sonho(c,450,1180,1.0,{cor:'#f6e3a1',placa:'PINTORA',velho:true,t,pisca:true});
  forma(c,()=>{c.moveTo(300,1180);c.lineTo(600,1180);c.lineTo(640,1320);c.lineTo(260,1320)},'#7ec8e3',7);for(let i=0;i<4;i++){c.fillStyle='#fff';c.fillRect(320+i*80,1186,36,128)}
  linha(c,[[280,1320],[250,1420]],TINTA,8);linha(c,[[620,1320],[650,1420]],TINTA,8);texto(c,'z',560,880+Math.sin(t*2)*10,60,'#fff',900,10);texto(c,'z',610,820+Math.sin(t*2+1)*10,44,'#fff',900,8)}],
[60,'marmita',(c,t,u)=>{rua(c,t,{semente:8});fila(c,-60,1250,3,140,0.45,t,{semente:3});sonho(c,620,1350,1.15,{cor:'#a8d8ea',placa:'PILOTO',t,pisca:pisca(t)});
  rr(c,560,1170,170,110,24,'#d0d4da',7);rr(c,560,1130,170,46,16,'#e8ebef',6);for(let i=0;i<3;i++){const y=1100-((t*60+i*40)%120);linha(c,[[600+i*40,y],[610+i*40,y-30]],'rgba(255,255,255,0.8)',6)}}],
[63,'banca',(c,t,u)=>{rua(c,t,{semente:4});rr(c,180,620,720,640,20,'#5f9e7c',8);rr(c,150,560,780,110,20,'#e9c46a',8);texto(c,'BANCA DO ARLINDO',540,616,52,TINTA,900);
  rr(c,230,720,620,300,12,'#2f4f3f',6);for(let i=0;i<6;i++)rr(c,250+i*100,740,80,110,6,CORES[i],4);
  pessoa(c,540,1470,1.15,d(ARL,{expr:'feliz',pisca:pisca(t)}));rr(c,180,1110,720,170,14,'#4f8e6c',8);
  const a=back(ap(76,t,0.5));if(a>0)cartaz(c,800,430,['DESDE','1987'],a,'#fffaf0','#c8302a',0.08)}],
[82,'esconde',(c,t,u)=>{rua(c,t,{semente:4});sonho(c,230,1300,0.9,{cor:'#f6e3a1',placa:'GOLEIRO',sub:'DESDE 1987',velho:true,acena:true,t,pisca:pisca(t)});
  pessoa(c,700,1700,1.4,d(ARL,{expr:'surpreso',olhar:-1,braco:'camera'}));c.save();c.translate(700,1700-1.4*360);c.rotate(Math.sin(t*3)*0.03);rr(c,-230,-160,460,300,10,'#f4f1ea',7);
  texto(c,'JORNAL',0,-110,54,TINTA,900);for(let i=0;i<5;i++)linha(c,[[-190,-50+i*36],[190-((i*37)%90),-50+i*36]],'#9a9a9a',8);c.restore();
  forma(c,()=>{c.moveTo(860,1000);c.quadraticCurveTo(840,1040,860,1050);c.quadraticCurveTo(880,1040,860,1000)},'#9fd8f0',4)}],
[87,'regra',(c,t,u)=>{raios(c,t,'#f6c7c0','#f9d9d0');for(const [x,f] of [[220,0],[540,1],[860,2]])pessoa(c,x,1600,0.85,{tipo:['curto','coque','rabo'][f],cabelo:'#3a2618',roupa:['#7fb3d5','#e07a5f','#81b29a'][f],pele:['#d9a47a','#b07a52','#f0c8a0'][f],expr:'surpreso',pisca:pisca(t,f)});
  if(t<T(95)){texto(c,'?',540,560+Math.sin(t*4)*10,200,'#fff',900,16)}
  const a=back(ap(95,t,0.45));if(a>0)cartaz(c,540,560,['NÃO SE OLHA','A FILA DOS','OUTROS'],a,'#fffaf0','#c8302a',-0.04);
  const b=back(ap(102,t,0.4));if(b>0){c.save();c.translate(540,940);c.rotate(0.06);c.scale(b,b);rr(c,-330,-50,660,100,20,'#c8302a',7);texto(c,'FALTA DE EDUCAÇÃO',0,2,46,'#fff',900);c.restore()}}],
[106,'adultos',(c,t,u)=>{rua(c,t,{semente:12});fila(c,-40,1240,10,125,0.42,t,{semente:6});
  [[0,'#4a5568','curto',0],[1,'#e07a5f','coque',260],[2,'#81b29a','rabo',520]].forEach(([k,r,tp,o])=>{const x=((t*160+o)%1500)-260;pessoa(c,x,1700,0.95,{tipo:tp,cabelo:'#3a2618',roupa:r,pele:['#d9a47a','#b07a52','#f0c8a0'][k],expr:'triste',olhar:0,pisca:true,anda:t*9+k,rot:0.04})})}],
[113,'mercado',(c,t,u)=>{c.fillStyle='#fdf3e1';c.fillRect(0,0,W,H);for(let r=0;r<4;r++){rr(c,-20,260+r*230,W+40,24,6,'#c98a5a',6);for(let i=0;i<9;i++)rr(c,10+i*120,160+r*230,90,100,10,CORES[(i+r*2)%8],5)}
  rr(c,0,1150,W,60,0,'#e05d5d',0);texto(c,'MERCADO BOM PREÇO',540,1180,40,'#fff',900);
  pessoa(c,560,1820,1.55,d(MAE,{expr:'feliz',pisca:pisca(t)}));rr(c,-20,1420,W+40,500,0,'#8a95a8',8);rr(c,-20,1420,W+40,50,0,'#2f3440',6);
  for(let i=0;i<4;i++){const x=((t*140+i*300)%1300)-160;rr(c,x,1340,110,90,14,CORES[i*2],6)}caixaReg(c,760,1260);
  const bp=(t*1.3)%1;if(bp<0.3)texto(c,'BIP!',860,1200-bp*100,52,'#fff',900,10)}],
[126,'cansada',(c,t,u)=>{cozinha(c,t,{noite:true});pessoa(c,760,1950,1.65,d(MAE,{braco:'cozinha',expr:'triste',pisca:pisca(t)||((t%2)<0.5)}));
  rr(c,700,900,170,100,14,'#9aa4b2',6);for(let i=0;i<3;i++){const y=880-((t*50+i*35)%110);linha(c,[[730+i*40,y],[740+i*40,y-30]],'rgba(255,255,255,0.9)',6)}
  noite(c,0.18);if(t>T(133))balao(c,420,700,'...',60,1)}],
[138,'maefala',(c,t,u)=>{cozinha(c,t,{noite:true});c.fillStyle='rgba(255,235,200,0.35)';c.fillRect(0,0,W,H);
  pessoa(c,540,1970,2.6,d(MAE,{expr:'feliz',fala:falando('Mae',t),pisca:pisca(t),olhar:0.3}))}],
[144,'boletos',(c,t,u)=>{cozinha(c,t,{noite:true});pessoa(c,540,1700,1.25,d(MAE,{expr:'triste',braco:'boca',pisca:pisca(t)}));mesa(c,1330);
  const B=[['LUZ',260,1250,-0.2],['ÁGUA',470,1270,0.1],['ALUGUEL',700,1245,-0.08],['BOLETO',880,1265,0.15],['GÁS',360,1200,0.25]];
  B.forEach(([l,x,y,r],k)=>{const a=k<3?1:back(ap(156,t,0.35));if(a<=0)return;c.save();c.translate(x,y);c.rotate(r);c.scale(a,a);rr(c,-90,-60,180,120,8,'#fffaf0',5);texto(c,l,0,-26,30,'#c8302a',900);for(let j=0;j<3;j++)linha(c,[[-60,8+j*20],[60,8+j*20]],'#aaa',5);c.restore()});
  pessoa(c,120,1550,0.6,d(DUDU,{expr:'triste',pisca:pisca(t,1)}));noite(c,0.12)}],
[158,'fotografo',(c,t,u)=>{raios(c,t,'#a8d8ea','#c4e6f2');const fl=sm(T(161),T(161)+0.1,t)*(1-sm(T(161)+0.15,T(161)+0.6,t));
  for(let i=0;i<5;i++){c.save();c.translate(540+Math.cos(i*1.26+t*0.4)*380,820+Math.sin(i*1.26+t*0.4)*330);c.rotate(Math.sin(i)*0.3);rr(c,-80,-90,160,180,6,'#fff',5);rr(c,-66,-76,132,120,4,CORES[i],0);c.restore()}
  pessoa(c,540,1800,1.6,d(DUDU,{braco:'camera',expr:'feliz',pisca:pisca(t)}));c.fillStyle=`rgba(255,255,255,${fl})`;c.fillRect(0,0,W,H);
  const a=back(ap(160,t,0.4));if(a>0)cartaz(c,540,330,['FOTÓGRAFO'],a,'#fffaf0','#3a5a8a')}],
[162,'escola',(c,t,u)=>{c.fillStyle='#f3e6d0';c.fillRect(0,0,W,H);rr(c,80,220,920,480,14,'#3f6b52',10);texto(c,'2 + 2 = 4',540,400,70,'#f4f1ea',800);
  for(let i=0;i<5;i++)rr(c,i*220-20,780,200,420,8,'#a9c8ec',6);rr(c,-20,1200,W+40,H,0,'#d9c7a8',6);
  const ri=t>T(175)-0.1;pessoa(c,300,1750,1.1,d(DUDU,{braco:'aponta',expr:ri?'triste':'feliz',pisca:pisca(t)}));c.save();c.translate(470,1080);c.rotate(-0.1);rr(c,-70,-80,140,160,6,'#fff',5);rr(c,-56,-66,112,100,4,'#f4a7b9',0);c.restore();
  pessoa(c,800,1750,1.05,{tipo:'curto',cabelo:'#c9a050',roupa:'#e07a5f',pele:'#f0c8a0',calca:'#5a6a8a',expr:'feliz',fala:ri?0.9+0.1*Math.sin(t*30):0,crianca:true,vira:true});
  if(ri){texto(c,'HAHAHA',800,560+Math.sin(t*20)*6,80,'#fff',900,14)}}],
[176,'sonhosai',(c,t,u)=>{raios(c,t,'#8fa3c8','#a3b5d6');pessoa(c,540,1900,1.7,d(DUDU,{expr:'triste',pisca:pisca(t),camera:false}));
  const s=sm(T(178),T(185)+0.3,t),f=sm(T(186),T(188)+0.4,t);c.globalAlpha=0.85;sonho(c,540+f*420,1250-s*420-f*200,0.85,{cor:'#ffd3a5',chapeu:'camera',placa:'FOTÓGRAFO',triste:true,t,pisca:pisca(t)});c.globalAlpha=1}],
[189,'corre',(c,t,u)=>{c.save();rua(c,t,{ofs:-((t*700)%1500),semente:3,arvores:false});c.restore();
  pessoa(c,380,1560,1.0,d(DUDU,{anda:t*14,expr:'surpreso',braco:'baixo',rot:0.12,pisca:false}));sonho(c,820,900+Math.sin(t*5)*40,0.7,{cor:'#ffd3a5',chapeu:'camera',placa:'FOTÓGRAFO',t,acena:true});
  for(let i=0;i<4;i++)linha(c,[[60,1000+i*70],[200-i*20,1000+i*70]],'rgba(255,255,255,0.8)',8)}],
[199,'ninguem',(c,t,u)=>{rua(c,t,{semente:13});fila(c,560,1250,5,130,0.45,t,{semente:9});pessoa(c,220,1620,0.75,{tipo:'curto',cabelo:'#333',roupa:'#4a5568',pele:'#d9a47a',expr:'triste',pisca:true,anda:t*8});
  pessoa(c,420,1650,0.9,d(DUDU,{expr:'desconfiado',olhar:1,pisca:pisca(t)}))}],
[209,'olhei',(c,t,u)=>{raios(c,t,'#fbe3a0','#fdeec0');pessoa(c,540,2050,2.4,d(DUDU,{expr:'surpreso',olhar:0.4,pisca:false}));for(let i=0;i<6;i++)estrela(c,540+Math.cos(i+t)*450,600+Math.sin(i*2+t)*200,18)}],
[213,'enorme',(c,t,u)=>{ceu(c,'#ffd7b0','#fbefe0');circ(c,540,640,120,'#fff2c0',0);forma(c,()=>{c.moveTo(0,760);c.lineTo(W,700);c.lineTo(W,H);c.lineTo(0,H)},'#cfe3b8',0);
  forma(c,()=>{c.moveTo(380,H);c.quadraticCurveTo(300,1100,560,740);c.lineTo(600,740);c.quadraticCurveTo(450,1100,760,H)},'#e6dccd',6);
  const N=34;for(let i=N-1;i>=0;i--){const k=i/N, s=lerp(0.85,0.05,Math.pow(k,0.6));const x=lerp(580,575,k)+Math.sin(k*5)*lerp(120,10,k), y=lerp(1880,750,Math.pow(k,0.55));sonho(c,x,y,s,{cor:CORES[i%8],t,fase:i,pisca:pisca(t,i)})}}],
[220,'anos',(c,t,u)=>{rua(c,t,{semente:14});const L=[[224,'10 ANOS',false,290],[225,'20 ANOS',false,540],[226,'30 ANOS',true,790]];
  for(const [i,pl,v,x] of L){const a=back(ap(i,t,0.35));if(a<=0)continue;sonho(c,x,1330,0.72*a,{cor:CORES[i%8],placa:pl,velho:v,bengala:v,t,fase:x,pisca:pisca(t,x)})}}],
[228,'velhos',(c,t,u)=>{rua(c,t,{semente:15,ofs:-u*300});c.save();c.translate(-u*520,0);const anos=['2019','2011','2003','1995','1988','1979','1971','1964'];
  anos.forEach((a,i)=>sonho(c,200+i*230,1320,0.7,{cor:CORES[i%8],placa:a,velho:i>=3,bengala:i>=5,oculos:i>=4,t,fase:i,pisca:pisca(t,i)}));c.restore()}],
[237,'frente',(c,t,u)=>{raios(c,t,'#3a3a6a','#4a4a80');brilho(c,700,1000,600,'255,240,190',0.6);
  sonho(c,700,1350,1.25,{cor:'#c9b8f0',chapeu:'giz',oculos:true,t,pisca:pisca(t)});fila(c,960,1300,2,200,0.6,t,{semente:2,semPlaca:true});
  pessoa(c,200,1700,0.8,d(DUDU,{expr:'surpreso',pisca:false,olhar:1}));const g=ap(249,t,0.3);if(g>0)for(let i=0;i<5;i++)estrela(c,800+Math.cos(i*1.3+t*3)*60,1250+Math.sin(i*1.3+t*3)*60,14*g)}],
[250,'placa',(c,t,u)=>{raios(c,t,'#c9b8f0','#d8cbf5');sonho(c,540,1900,2.2,{cor:'#c9b8f0',chapeu:'giz',oculos:true,t,pisca:pisca(t)});
  rr(c,140,320,800,560,30,'#fffaf0',10);linha(c,[[540,880],[540,1000]],TINTA,12);
  [[254,'PROFESSORA',440,96,'#3a5a8a'],[255,'SÔNIA',590,110,'#c8302a'],[256,'17 ANOS',740,96,TINTA]].forEach(([i,txt,y,sz,cor])=>{const a=back(ap(i,t,0.35));if(a<=0)return;c.save();c.translate(540,y);c.scale(a,a);texto(c,txt,0,0,sz,cor,900);c.restore()})}],
[258,'choque',(c,t,u)=>{raios(c,t,'#7ab3d8','#93c4e2');pessoa(c,540,2100,2.5,d(DUDU,{expr:'surpreso',pisca:false}));
  const a=back(ap(261,t,0.4));if(a>0){c.save();c.translate(800,330);c.scale(a,a);circ(c,0,0,170,'#fff',8);c.restore();circ(c,640,560,26*a,'#fff',5);
   c.save();c.beginPath();c.arc(800,330,160*a,0,7);c.clip();pessoa(c,800,330+0.9*410+0.9*80,0.9*a,d(MAE,{expr:'feliz',pisca:pisca(t)}));c.restore()}
  texto(c,'!',140,480+Math.sin(t*12)*8,180,'#fff',900,14)}],
[263,'dialogo',(c,t,u)=>{raios(c,t,'#3a3a6a','#4a4a80');brilho(c,720,1100,600);pessoa(c,300,1750,1.1,d(DUDU,{expr:'surpreso',olhar:1,pisca:pisca(t)}));
  sonho(c,740,1500,1.35,{cor:'#c9b8f0',chapeu:'giz',oculos:true,placa:'PROFESSORA',sub:'SÔNIA · 17 ANOS',fala:falando('Sonho',t),t,pisca:pisca(t,2)})}],
[272,'pergunta',(c,t,u)=>{raios(c,t,'#3a3a6a','#4a4a80');brilho(c,300,1200,600);sonho(c,260,1450,0.95,{cor:'#c9b8f0',chapeu:'giz',oculos:true,t,pisca:pisca(t,2)});
  pessoa(c,700,2000,2.0,d(DUDU,{expr:'triste',olhar:-1,pisca:pisca(t),vira:true}))}],
[278,'sepia',(c,t,u)=>{c.fillStyle='#f6e6c8';c.fillRect(0,0,W,H);rr(c,700,260,240,280,10,'#fff',6);texto(c,'1999',820,330,52,'#c8302a',900);for(let i=0;i<9;i++)rr(c,730+(i%3)*65,390+Math.floor(i/3)*45,50,34,4,'#eee',3);
  rr(c,-20,1250,W+40,H,0,'#d9b48a',6);pessoa(c,420,1650,1.2,d(MAEJ,{expr:'triste',braco:'caderno',segura:'caderno',pisca:pisca(t)}));
  rr(c,640,1290,330,240,10,'#c9a072',7);forma(c,()=>{c.moveTo(640,1290);c.lineTo(600,1200);c.lineTo(930,1200);c.lineTo(970,1290)},'#d8b088',6);
  texto(c,'ESCOLA',805,1410,44,TINTA,900);if(t>T(284))cartaz(c,540,820,['ELA PRECISAVA','TRABALHAR'],0.8,'#fffaf0',TINTA,-0.03)},'sepia(0.85) contrast(0.95)'],
[287,'no',(c,t,u)=>{raios(c,t,'#5a6a90','#66779c');const lev=sm(T(293)-0.3,T(293),t);pessoa(c,540,2000,2.2,d(DUDU,{expr:lev?'surpreso':'triste',fala:falaIdx(293,295,t),pisca:pisca(t),olhar:0}));
  if(!lev){forma(c,()=>{c.ellipse(540,520,150,70,0,0,7)},'#8f96a8',6);for(let i=0;i<6;i++)linha(c,[[440+i*40,620],[425+i*40,700]],'#b0c8ea',5)}}],
[296,'nunca',(c,t,u)=>{raios(c,t,'#c9b8f0','#d8cbf5');c.save();c.translate(540,1700);c.rotate(Math.sin(t*10)*0.08*(1-u));sonho(c,0,0,2.0,{cor:'#c9b8f0',chapeu:'giz',oculos:true,pisca:true,fala:falando('Sonho',t),t});c.restore()}],
[297,'longe',(c,t,u)=>{rua(c,t,{semente:16,ceu1:'#26305e',ceu2:'#4a4f86'});noite(c,0.4);for(let i=0;i<20;i++)estrela(c,(i*157)%W,80+(i*97)%500,6+Math.sin(t*3+i)*3);circ(c,860,240,60,'#fff6c8',0);
  poste(c,300,1300,1.1);brilho(c,370,860,420,'255,230,160',0.55);fila(c,620,1290,4,140,0.5,t,{semente:5,semPlaca:true});sonho(c,700,1290,0.62,{cor:'#c9b8f0',chapeu:'giz',oculos:true,acena:t>T(309),t});
  pessoa(c,lerp(120,260,sm(0,0.6,u)),1720,0.9,d(MAE,{expr:'triste',olhar:1,anda:u<0.6?t*8:0,pisca:pisca(t)}))}],
[318,'segredo',(c,t,u)=>{raios(c,t);sonho(c,700,1500,1.2,{cor:'#c9b8f0',chapeu:'giz',oculos:true,fala:0,t});pessoa(c,300,1700,0.9,d(DUDU,{expr:'surpreso',olhar:1,pisca:pisca(t)}));
  const a=back(ap(330,t,0.4));if(a>0)cartaz(c,540,420,['SONHO NA FILA','NÃO MORRE.'],a,'#fff6d8','#5a3f9a',-0.03);const b=back(ap(335,t,0.4));if(b>0)cartaz(c,540,780,['SÓ ESPERA ALGUÉM','CHAMAR PELO NOME'],b*0.78,'#fffaf0','#c8302a',0.03)}],
[343,'casa',(c,t,u)=>{ceu(c,'#26305e','#4a4f86');for(let i=0;i<20;i++)estrela(c,(i*157)%W,80+(i*97)%600,6);rr(c,180,700,720,620,10,'#f2c6a0',8);forma(c,()=>{c.moveTo(130,700);c.lineTo(540,420);c.lineTo(950,700)},'#c96a5a',8);
  rr(c,240,820,200,180,8,'#ffe9a8',6);brilho(c,340,910,260,'255,230,160',0.6);rr(c,600,960,180,360,8,'#8a5a3a',6);rr(c,-20,1320,W+40,H,0,'#6d7a6a',6);
  pessoa(c,lerp(900,690,sm(0,0.7,u)),1720,0.9,d(DUDU,{segura:'caderno',braco:'caderno',anda:u<0.7?t*9:0,expr:'feliz',pisca:pisca(t)}))}],
[358,'pede',(c,t,u)=>{cozinha(c,t,{noite:true});pessoa(c,780,1800,1.3,d(MAE,{braco:'cozinha',expr:'surpreso',olhar:-1,pisca:pisca(t)}));
  pessoa(c,280,1800,1.15,d(DUDU,{segura:'caderno',braco:'caderno',fala:falaIdx(358,361,t),expr:'feliz',pisca:pisca(t,1)}));balao(c,330,600,'Me ensina matemática?',44,1)}],
[362,'desconfia',(c,t,u)=>{cozinha(c,t,{noite:true});pessoa(c,540,1970,2.5,d(MAE,{expr:'desconfiado',olhar:-0.8,pisca:false}))}],
[366,'cadeira',(c,t,u)=>{cozinha(c,t,{noite:true});const x=lerp(820,600,sm(T(367),T(369)+0.3,t));c.save();c.translate(x,1500);rr(c,-80,-300,30,300,8,'#a0703a',6);rr(c,-90,-60,180,30,8,'#a0703a',6);rr(c,-80,-30,24,200,6,'#a0703a',5);rr(c,56,-30,24,200,6,'#a0703a',5);c.restore();
  pessoa(c,840,1800,1.2,d(MAE,{expr:'feliz',braco:'aponta',pisca:pisca(t)}));pessoa(c,260,1800,1.1,d(DUDU,{segura:'caderno',braco:'caderno',expr:'feliz',pisca:pisca(t,1)}))}],
[370,'brilho',(c,t,u)=>{cozinha(c,t,{noite:true,janela:(c)=>{c.save();c.beginPath();c.rect(90,260,380,330);c.clip();sonho(c,380,560,0.25,{cor:'#c9b8f0',acena:true,t});fila(c,150,560,3,60,0.2,t,{semPlaca:true});c.restore()}});
  pessoa(c,700,1700,1.4,d(MAE,{expr:'feliz',braco:'giz',pisca:false}));for(const s2 of [-1,1])estrela(c,700+s2*34*1.4+12,1700-1.4*404,16+6*Math.sin(t*8));
  mesa(c,1420);pessoa(c,250,1700,1.0,d(DUDU,{expr:'feliz',pisca:pisca(t)}));['2+3','x','÷','7'].forEach((s,i)=>texto(c,s,300+i*170,820+Math.sin(t*2+i)*20,60,'#fff',900,10))}],
[383,'criancas',(c,t,u)=>{cozinha(c,t,{});mesa(c,1420);pessoa(c,540,1680,1.0,d(MAE,{braco:'giz',expr:'feliz',pisca:pisca(t)}));
  const K=[[388,170,{tipo:'curto',cabelo:'#2a1a12',roupa:'#81b29a',pele:'#8a5a3a'},'BIEL'],[391,910,{tipo:'trancas',cabelo:'#2a1a12',roupa:'#f4a7b9',pele:'#8a5a3a'},'IRMÃ'],[395,330,{tipo:'rabo',cabelo:'#c9a050',roupa:'#f6d58e',pele:'#f0c8a0'}],[395,760,{tipo:'cacheado',cabelo:'#5a3a2a',roupa:'#a9c8ec',pele:'#b07a52'}],[396,60,{tipo:'curto',cabelo:'#111',roupa:'#e07a5f',pele:'#d9a47a'}],[396,1020,{tipo:'coque',cabelo:'#6a3a1a',roupa:'#d7b8e8',pele:'#f0c8a0'}]];
  for(const [i,x,o,nome] of K){const a=back(ap(i,t,0.35));if(a<=0)continue;pessoa(c,x,1780+(1-a)*300,0.85,d(o,{crianca:true,expr:'feliz',calca:'#5a6a8a',pisca:pisca(t,x)}));if(nome)texto(c,nome,x,1320,44,'#fff',900,9)}
  pessoa(c,160,1820,0.7,d(DUDU,{expr:'feliz',pisca:pisca(t),camera:true}))}],
[398,'aula',(c,t,u)=>{cozinha(c,t,{});rr(c,600,300,420,800,16,'#f1f1ee',8);rr(c,630,340,360,420,10,'#3f6b52',8);texto(c,'½ + ½ = 1',810,460,52,'#fff',800);texto(c,'3 × 4 = 12',810,580,48,'#fff',800);
  texto(c,'SALA DE AULA',810,700,30,'#f6d58e',900);pessoa(c,440,1620,1.15,d(MAE,{braco:'giz',segura:'giz',expr:'feliz',fala:0,pisca:pisca(t)}));
  for(let i=0;i<5;i++)pessoa(c,120+i*210,1980,0.75,{crianca:true,tipo:['curto','trancas','rabo','cacheado','coque'][i],cabelo:['#2a1a12','#2a1a12','#c9a050','#5a3a2a','#6a3a1a'][i],roupa:CORES[i],pele:['#8a5a3a','#8a5a3a','#f0c8a0','#b07a52','#d9a47a'][i],braco:i%2?'mao_levantada':'baixo',t,pisca:pisca(t,i)})}],
[404,'volta',(c,t,u)=>{rua(c,t,{semente:17,ofs:-u*400});fila(c,-80,1250,4,130,0.45,t,{semente:3,semPlaca:true});const sai=sm(T(409),T(411),t),anda=sm(T(412),TF(415)+0.5,t);
  sonho(c,lerp(lerp(420,520,sai),760,anda),1330-sai*40,0.9,{cor:'#c9b8f0',chapeu:'giz',oculos:true,placa:'PROFESSORA',t,acena:anda>0.1});for(let i=0;i<8;i++)estrela(c,200+i*110,1000+Math.sin(i*2+t*3)*40,10*sai)}],
[416,'entra',(c,t,u)=>{cozinha(c,t,{});const e=sm(T(416),T(424)+0.2,t);brilho(c,540,1100,800*e+100,'255,240,190',0.4+0.5*e);
  pessoa(c,540,1900,1.8,d(MAE,{expr:'feliz',pisca:e>0.6}));c.globalAlpha=1-sm(0.85,1,e);sonho(c,lerp(1000,540,e),lerp(1100,1300,e),lerp(0.9,0.15,e),{cor:'#c9b8f0',chapeu:'giz',oculos:true,t});c.globalAlpha=1;
  for(let i=0;i<10;i++)estrela(c,540+Math.cos(i*0.63+t)*300*e,1250+Math.sin(i*0.63+t)*300*e,14*e)}],
[425,'faculdade',(c,t,u)=>{ceu(c,'#bfe3f2','#fbefe0');nuvem(c,100,250,1);rr(c,120,560,840,700,10,'#f4f1ea',8);forma(c,()=>{c.moveTo(80,560);c.lineTo(540,340);c.lineTo(1000,560)},'#e6dccd',8);
  for(let i=0;i<5;i++)rr(c,170+i*170,640,60,560,6,'#fffaf0',6);rr(c,180,600,720,0,0,null,0);rr(c,200,760,680,110,10,'#c8302a',7);texto(c,'PEDAGOGIA · CALOUROS',540,815,46,'#fff',900);
  rr(c,-20,1260,W+40,H,0,'#cfe3b8',6);pessoa(c,lerp(300,560,sm(0,0.6,u)),1750,1.1,d(MAEF,{expr:'feliz',anda:u<0.6?t*8:0,pisca:pisca(t)}));
  const a=back(ap(434,t,0.4));if(a>0)cartaz(c,820,1080,['41 ANOS'],a,'#f6d58e','#c8302a',0.1)}],
[438,'turma',(c,t,u)=>{c.fillStyle='#efe3cf';c.fillRect(0,0,W,H);rr(c,100,180,880,420,14,'#3f6b52',10);texto(c,'PEDAGOGIA · AULA 1',540,330,52,'#fff',800);
  for(let i=0;i<4;i++)pessoa(c,140+i*270,1460,0.7,{tipo:['curto','rabo','cacheado','trancas'][i],cabelo:['#111','#c9a050','#5a3a2a','#2a1a12'][i],roupa:CORES[i+3],pele:['#f0c8a0','#f0c8a0','#8a5a3a','#b07a52'][i],expr:'feliz',pisca:pisca(t,i)});
  rr(c,-20,1340,W+40,80,0,'#c98a5a',6);const lev=t>T(446)-0.2;pessoa(c,540,2050,1.5,d(MAEF,{braco:lev?'mao_levantada':'baixo',t,expr:'feliz',pisca:pisca(t)}));rr(c,-20,1780,W+40,200,0,'#c98a5a',8);
  if(lev)texto(c,'?',760,760+Math.sin(t*6)*12,150,'#fff',900,14)}],
[452,'leio',(c,t,u)=>{rua(c,t,{semente:18,ceu1:'#ffc9a0',ceu2:'#fde8d0',ofs:-u*200});c.save();c.translate(-u*300,0);fila(c,200,1290,8,190,0.55,t,{semente:7});c.restore();
  pessoa(c,lerp(140,300,u),1780,0.9,d(DUDU,{expr:'feliz',olhar:1,anda:t*7,pisca:pisca(t)}))}],
[472,'foto',(c,t,u)=>{raios(c,t,'#ffd7b0','#ffe4c8');const fl=(t%2.2)<0.12?1:0;pessoa(c,770,1800,1.2,d(MAEF,{expr:'feliz',braco:'acena',t,pisca:pisca(t)}));
  pessoa(c,300,1800,1.15,d(DUDU,{braco:'camera',expr:'feliz',pisca:pisca(t),vira:true}));brilho(c,440,1300,220,'255,240,190',0.9);sonho(c,440,1360,0.34,{cor:'#ffd3a5',chapeu:'camera',t});
  c.fillStyle=`rgba(255,255,255,${fl*0.8})`;c.fillRect(0,0,W,H)}],
[480,'final',(c,t,u)=>{ceu(c,'#f7a072','#fcd5b0');circ(c,540,1000,190,'#fff0c0',0);casas(c,0,1180,1,9,3);calcada(c,1180);c.fillStyle='rgba(255,150,90,0.18)';c.fillRect(0,0,W,H);
  fila(c,560,1260,5,120,0.45,t,{semente:7});pessoa(c,300,1700,0.9,d(MAEF,{expr:'feliz',pisca:pisca(t)}));pessoa(c,470,1720,0.8,d(DUDU,{expr:'feliz',pisca:pisca(t,1)}));brilho(c,560,1330,140);sonho(c,560,1380,0.24,{cor:'#ffd3a5',chapeu:'camera',t});
  for(let i=0;i<12;i++){const y=1250-((t*60+i*130)%1200);estrela(c,100+(i*173)%880,y,10)}
  const f=sm(TF(488)+0.6,TF(488)+1.4,t);if(f>0){c.fillStyle=`rgba(40,30,60,${0.55*f})`;c.fillRect(0,0,W,H);c.globalAlpha=f;cartaz(c,540,760,['A FILA','DOS SONHOS'],1.15,'#fffaf0','#5a3f9a',-0.03);texto(c,'@dudu.aventuras_',540,1020,48,'#fff',900,10);c.globalAlpha=1}}],
];

// destaques animados (círculo tracejado e setas, como nas referências)
export const EXTRAS={
 senha:(c,t)=>destaque(c,750,940,120,t,sm(T(34),T(35),t)),
 esconde:(c,t)=>seta(c,300,980,540,1080,t,sm(T(83),T(84),t)),
 banca:(c,t)=>destaque(c,540,830,150,t,sm(T(70),T(72),t)),
 placa:(c,t)=>destaque(c,540,590,230,t,sm(T(255),T(255)+0.3,t)),
 frente:(c,t)=>destaque(c,700,1180,190,t,sm(T(244),T(246),t)),
 longe:(c,t)=>seta(c,330,1300,640,1150,t,sm(T(304),T(306),t)),
 brilho:(c,t)=>destaque(c,380,520,70,t,sm(T(377),T(379),t)),
 escola:(c,t)=>seta(c,700,1000,520,1060,t,sm(T(173),T(174),t)),
 boletos:(c,t)=>destaque(c,540,1250,330,t,sm(T(156),T(157),t)),
 faculdade:(c,t)=>seta(c,820,1160,620,1350,t,sm(T(435),T(436),t)),
};
