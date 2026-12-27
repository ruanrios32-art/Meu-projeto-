// "Alegria da Arca" (corinho animado): reaproveita as cenas de clipe2.js no tempo da música nova e troca o começo, o grito da turma e o fim
const TODOS=[['debora',480],['ryan',960],['helena',1440]],UPA={be:[-116,-158],bd:[116,158],boca:'grito',pe:[-34,-10],pd:[34,10]};
const salto=(t,a,h=150,d=.42)=>{const u=(t-a)/d;return u<0||u>1?0:Math.sin(u*Math.PI)*h};
const raiosC=(t,a,b)=>fundo([a,b],1)+[...Array(12).keys()].map(i=>`<path transform="rotate(${i*30+t*14} 960 540)" d="M960 540 L820 -900 H1100Z" fill="#FFF" opacity=".2"/>`).join('');
// 1, 2, 1, 2, 3 e... GODOIZINHOS!
function cAbre(t){const c=PAL[80].map(w=>w[1]),n=c.findLastIndex(x=>t>=x),G=W0(81,0)-.06,g=t-G,C=[['#FFD23F','#FF9F2E'],['#4FD0F5','#1F8FE6'],['#FF8FC0','#F0559A'],['#6FDC86','#2FB45E'],['#A98BF0','#7356D6'],['#FFD23F','#FF7A3D']][Math.max(n,0)];let o;
 if(g<0){o=fundo(C,1)+circulos(t,['#FFFFFF',C[0]],.18);const e=n==5;TODOS.forEach((q,i)=>{const u=t-[.42,.1,.74][i],k=mola(u,1.5,6);if(u<=0)return;const h=n>=0&&!e?salto(t,c[n],80,.3):0;o+=inteiro(q[0],q[1],lerp(1600,1010,k)-h+(e?16:0),1.42,t,n<0?{be:[-60,-130],bd:[60,130+Math.sin(t*14+i)*18],boca:'aberta',giraCab:Math.sin(t*7+i)*6}:e?{be:[-40,30],bd:[40,-30],boca:'dentes',mE:'fechada',mD:'fechada',cabY:10}:{be:[-116,-158],bd:[116,158],boca:'grito'},n<0?20:0)});
  if(n>=0)o+=grita(['1','2','1','2','3','E...'][n],960,245,n==5?250:360,'#FFF',t-c[n]+.03,n%2?6:-6);return o}
 o=raiosC(t,'#29B9F2','#1A4FB5');const b=1+.16*Math.exp(-g*5)*Math.cos(g*24);
 TODOS.forEach((q,i)=>o+=inteiro(q[0],q[1],1025-salto(t,G,i==1?30:150,.5),1.16,t,{...UPA,giraCab:Math.sin(t*12+i)*6,olho:i==1?'riso':''},g>.5?(i==1?20:50):0));
 return o+logo(960,268,.9*b,i=>`translate(0,${-Math.abs(Math.sin((g*2.6-i*.07)*3.14))*20*Math.exp(-g*.5)})`)+confete(g,960,330,90)}
// quem tá alegre / quem ama Jesus grita...: uma criança puxa, a turma e dois bichos respondem gritando
function chama(t,n,l,bichos,txt,A,B){const a=W0(l,0)-.05,b=W0(l,1)-.05,s=Math.sin(bf(t)*3.14);if(t<a){return fundo(A)+circulos(t,['#FFFFFF',A[0]],.2)+meio(n,960,2.45,t,{...troca(t,[{be:[-60,-125],bd:[112,165],giraCab:-6,sway:7},{be:[-112,-165],bd:[60,125],giraCab:6,sway:-7}],2)})}
 let o=raiosC(t,...B);const u=t-a,w=t-b;if(w>0)bichos.forEach((k,i)=>{const m=mola(w,1.5,7);o+=sombra(i?1660:260,1000,150,.14)+bi(k,i?1660:260,lerp(1500,990,m)-pul(t,i*.5,40),1.65,{boca:.9,olho:'riso',be:[-105,-160],bd:[105,160],sway:s*8})});
 [['debora',620],['ryan',960],['helena',1300]].forEach((q,i)=>o+=inteiro(q[0],q[1],1010-salto(t,a,60)-salto(t,b,80),1.36,t,{...UPA,giraCab:Math.sin(t*11+i)*6,olho:i==1?'riso':''},18));
 return o+(w<0?grita(txt,1000,165,175,'#FFF',u,-3):grita(txt,1000,165,200,'#FFE24A',w,2))+confete(w,960,330,70)}
const cGloria=t=>chama(t,'debora',83,['leao','gato'],'GLÓRIA!',['#FFE48A','#FFB347'],['#FFB52E','#F0663A']),cAleluia=t=>chama(t,'ryan',85,['cachorro','sapo'],'ALELUIA!',['#BFEFFF','#4FB8F2'],['#7C6BF0','#4A3BC0']);
// tira o pé do chão! Ei! Ei! Ei!
function cPulo(t){const e=PAL[87].map(w=>w[1]-.05),n=e.findLastIndex(x=>t>=x),ch=W0(86,4)-.05,h=n>=0?salto(t,e[n],n==2?170:120,n==2?.6:.38):salto(t,ch,110,.4);let o=campo(t,{y:800});
 TODOS.forEach((q,i)=>{const no=h>4;o+=sombra(q[1],1006,130*(1-h/420),.18)+pes(q[0],q[1],1000-h-(n<0&&t<ch?pul(t,i*.33,40):0),1.46,{uid:'i',...vivo(q[0],t),...(no?{...UPA,pe:[-46,10],pd:[46,-10],giraCab:Math.sin(t*10+i)*7}:troca(t,[D3,D2,D1][i],1,i))})});
 return o+(n>=0?grita('EI!',[720,1200,960][n],[135,135,130][n],[190,190,230][n],'#FFE24A',t-e[n]+.02,[-8,8,-3][n]):'')+(n==2?confete(t-e[2],960,360,60):'')}
// 1. Seu Noé fez um barco gigante (o barco cresce inteiro no verso)
function cNoe(t){const f=W0(0,5),p=lerp(.05,1,K(t,17.9,f)),fim=t>f,u=fr(bf(t)/2),mr=lerp(-60,46,u<.75?1-sv(u/.75):Math.pow((u-.75)/.25,2)),x=430,e=1.62,bd=fim?[118,160]:[72-mr*.4,120-mr*.75];
 let o=campo(t,{y:800})+arca(1220,925,1.02,{prog:p,jan:fim?[jan('leao',t),jan('gato',t),jan('cachorro',t)]:[]})+meio('noe',x,e,t,{be:fim?[-118,-160]:[-28,-30],bd,mD:fim?'aberta':'fechada',vira:fim?0:.45,giraCab:fim?Math.sin(t*9)*5:mr*.06,boca:fim?'grito':'aberta'},1040,fim?26:6);
 if(!fim){const j=[x+(36+Math.sin(rd(bd[0]))*52)*e*1.16,1040+162*e+(-232+Math.cos(rd(bd[0]))*52)*e*1.16],m=[j[0]+Math.sin(rd(bd[1]))*62*e*1.16,j[1]+Math.cos(rd(bd[1]))*62*e*1.16];o+=martelo(m[0]+4,m[1],mr+20,1.7)}
 return o+confete(t-f,1220,430,50)}
// 14. Godoizinhos! Glória! Godoizinhos! Aleluia!
function cGrito(t){const f=W0(40,0)-.05,g=t-f,p0=W0(39,0)-.1,p1=W0(39,2)-.05,pal=t>=p0&&t<p1,pu=t>=p1&&t<f,go=[W0(35,0)-.05,W0(37,0)-.05,f].findLast(z=>t>=z),re=[W0(36,0),W0(38,0)].findLast(z=>t>=z-.05),h=re!=undefined&&t-re<.6?salto(t,re-.05,120,.55):0,gr=re!=undefined&&t-re<1&&t<p0,C=[['#FFD23F','#FFE57A'],['#45CFC4','#7FE3DA'],['#FF8FC0','#FFB5D6'],['#7FB8FF','#A9D0FF']][Math.floor(bf(t)/8)%4],b=t-(go||0);
 let o=circulos(t,C)+logo(960,262,.8*(1+.05*bate(t,6)+.16*Math.exp(-b*5)),i=>`translate(0,${-Math.max(0,Math.sin((bf(t)-i*.12)*3.14))*13})`);
 TODOS.forEach((q,i)=>{const p=pal?palma(t,1):pu||gr||g>0||b<.9?{...UPA,giraCab:Math.sin(t*12+i)*6,olho:gr&&i==1?'riso':''}:troca(t,[D1,D2,D3][i],2,i);o+=inteiro(q[0],q[1],1005-h-(pu?pul(t,0,130):0)-(g>0?pul(t,i*.5,60):0),1.36,t,p,pu||g>0||h?0:24)});
 return o+confete(g,960,300,80)+(gr?confete(t-re,960,300,50):'')}
// 15. fim: GODOIZINHOS! GLÓRIA!
function cFim(t){const a=W0(74,0)-.05,b=W0(75,0)-.05,h=salto(t,a,130,.5)+salto(t,b,190,.6);let o=campo(t,{y:770})+arcoiris(960,860,840,sv(cl((t-86.5)/.7)),44)+arca(960,845,.95,{porta:1,jan:[janc('noe',t,150,.5),jan('leao',t),jan('elefante',t)]});
 TODOS.forEach((q,i)=>o+=inteiro(q[0],q[1],1015-h,1.42,t,{...UPA,giraCab:Math.sin(t*9+i)*6,olho:i==1?'':'riso'},h||t>90.2?0:40));return o+confete(t-a,960,420,60)+confete(t-b,960,380,100)}
LIMPA.push(cAbre);
CENAS2.length=0;CENAS2.push([-1,cAbre],[6.9,cGloria,'novelo'],[10.3,cAleluia,'chicote'],[14.4,cPulo,'novelo'],[17.75,cNoe,'chicote'],[21.2,cTromba,'chicote'],[24.15,cAviso],[27.1,cCorre,'chicote'],[29.55,cRegra,'novelo'],[36.85,cOuvido],[39.8,cMistura,'chicote'],[42.6,cJogo],[50.6,cPassos,'novelo'],[53.45,cCeu],[56.35,t=>cQuem(t,28),'iris'],[59.35,cDeus],[62.05,cChuva,'onda'],[65.55,cArco],[68.15,cGrito,'novelo'],[80.3,t=>cQuem(t,70),'corte'],[83.65,t=>cQuem(t,72)],[86.5,cFim,'chicote']);
