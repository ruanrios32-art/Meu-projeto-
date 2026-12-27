// "Quem vem pra arca?", versão curta e chapada: fundo liso, poucos personagens e bem grandes, logo no canto. Usa também os ajudantes de clipe.js.
// Cada cena recebe t = tempo da música ORIGINAL; MAPA diz qual trecho dela toca em cada momento do vídeo: [de, até, onde entra]
CHAPADO=true;
// outra música: um arquivo carregado antes define window.TP3 (MAPA, LETRA e os tempos fixos das cenas)
const TP=window.TP3||{corre:22.38,regra:[25.95,28.12,29.95,31.72],ouvido:33.5,jogo:36.78,jogoFim:49.29,passos:52.42,entra:0};
const MAPA=TP.MAPA||[[0.95, 4.876, 0.95], [12.0367, 44.071, 4.876], [49.29, 81.34, 36.9103], [127.803, 135.279, 68.9603], [140.3938, 144.2, 76.4363]];

const FIM2=MAPA[MAPA.length-1][2]+MAPA[MAPA.length-1][1]-MAPA[MAPA.length-1][0]+.05+.7;
const paraMusica=v=>{const x=v-OFF;let i=0;while(i<MAPA.length-1&&x>=MAPA[i+1][2])i++;return x-MAPA[i][2]+MAPA[i][0]};
let nG=0;const fundo=(cs,rad)=>{const id='fg'+(nG++),st_=cs.map((c,i)=>`<stop offset="${i/(cs.length-1)}" stop-color="${c}"/>`).join('');return(rad?`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="960" cy="520" r="1100">${st_}</radialGradient>`:`<linearGradient id="${id}" x2="0" y2="1">${st_}</linearGradient>`)+`<rect width="1920" height="1080" fill="url(#${id})"/>`};
// estúdio claro com faixa de luz no chão
const palco=(a,b)=>fundo(['#FFFFFF',a,'#FFFFFF',b,a]);
const arv=(x,y,e,c,b=0)=>{const d=mix(c,'#6A3A10',.24),B=[[-92,-250,70],[-40,-320,84],[48,-318,82],[100,-244,68],[0,-240,96]];return`<g transform="translate(${x},${y}) scale(${e}) rotate(${b})"><g fill="${d}">${B.map(q=>`<circle cx="${q[0]}" cy="${q[1]+22}" r="${q[2]}"/>`).join('')}</g><g fill="${c}">${B.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]-3}"/>`).join('')}</g><g fill="${d}" opacity=".55">${[[-90,-270,17,11],[-50,-350,22,14],[20,-360,14,9],[66,-330,25,15],[108,-262,18,12],[-20,-290,16,10],[40,-262,20,12],[-62,-220,24,13]].map(q=>`<ellipse cx="${q[0]}" cy="${q[1]}" rx="${q[2]}" ry="${q[3]}"/>`).join('')}</g><path d="M-13 0 Q-6 -110 -5 -240 M13 0 Q8 -110 5 -240 M0 0 V-250 M0 -130 Q-40 -170 -62 -232 M2 -150 Q36 -180 58 -238" fill="none" stroke="#8A6A2C" stroke-width="12" stroke-linecap="round"/></g>`};
const cachoV=(x,y,e,o=.5)=>`<path transform="translate(${x},${y}) scale(${e})" d="M-190 26 Q-60 -18 40 14 C110 34 150 -10 112 -34 C84 -50 58 -20 82 -6 M-120 50 Q10 26 96 52" fill="none" stroke="#FFF" stroke-width="11" stroke-linecap="round" opacity="${o}"/>`;
const nuvD=(x,y,e,c='#FFFFFF',l='#A9C6D8')=>`<g transform="translate(${x},${y}) scale(${e})"><path d="M-150 44 C-196 40 -190 -16 -140 -18 C-136 -70 -66 -84 -44 -46 C-20 -104 76 -92 78 -34 C120 -50 154 -16 136 12 C168 22 156 46 130 44Z" fill="${c}" stroke="${l}" stroke-width="6" stroke-linejoin="round"/><path d="M-118 14 C-128 -14 -88 -24 -84 0 C-84 14 -102 12 -100 2 M6 -8 C-2 -48 58 -50 54 -14 C50 8 24 2 32 -12" fill="none" stroke="${l}" stroke-width="6" stroke-linecap="round"/></g>`;
const campo=(t,{a='#4DBDF5',b='#D9F5FF',v=['#7CC043','#9BE052','#6DB33A'],y=760,vel=0,arvs=1,nc}={})=>{const m=(x,k,L)=>((x-t*vel*k)%L+L)%L;let o=fundo([a,b]);
 for(let i=0;i<3;i++)o+=cachoV(m(300+i*800+t*8,.12,2500)-250,110+i%2*110,1.1-.2*(i%2),nc?.25:.5);
 for(let i=0;i<3;i++)o+=nuvD(m(130+i*820+t*14,.2,2560)-300,170+(i*97)%190,.8+.25*(i%2),nc,nc&&mix(nc,'#4A5A80',.4));
 o+=`<path d="M0 ${y-70} Q480 ${y-200} 1000 ${y-80} T1920 ${y-120} V1080 H0Z" fill="${v[0]}"/>`;
 if(arvs)[['#FFB52E',180,.95],['#F58A6E',560,.6],['#FFCF3F',1480,.72],['#F79A2E',1780,1.05]].forEach((q,i)=>o+=arv(vel?m(q[1]*1.25,.5,2500)-260:q[1],y-40,q[2],nc?mix(q[0],'#6F86A8',.3):q[0],Math.sin(t*1.6+i)*1.4));
 return o+`<path d="M0 ${y+40} Q560 ${y-90} 1130 ${y+10} T1920 ${y} V1080 H0Z" fill="${v[1]}"/><path d="M0 ${y+30} Q300 ${y-46} 620 ${y+24} Q300 ${y+10} 0 ${y+130}Z M1920 ${y+20} Q1560 ${y-20} 1250 ${y+90} Q1600 ${y+50} 1920 ${y+130}Z" fill="${v[0]}" opacity=".6"/><path d="M0 1010 Q900 930 1920 1000 V1080 H0Z" fill="${v[2]}"/>`};
// rosto vivo: pisca sozinho e canta com a música
const vivo=(n,t)=>({boca:canta(t),pisca:fr(t*.31+n.length*.37)<.035});
/* da cintura para cima: cabeça grande na tela. y = altura do quadril */
const meio=(n,x,e,t,p={},y=1010,h=16)=>{const d=n=='noe'?162:74;return pes(n,x,y+d*e-pul(t,p.k||0,h),e,{uid:'m',...vivo(n,t),...p})};
const inteiro=(n,x,y,e,t,p={},h=30)=>{const j=pul(t,p.k||0,h);return sombra(x,y+6,92*e*(1-j/220),.16)+pes(n,x,y-j,e,{uid:'i',...vivo(n,t),...p})};
// pose que troca na batida com molinha
const troca=(t,L,per=2,k=0)=>{const b=bf(t)/per+k,i=Math.floor(b),m=mola((b-i)*per*.43,1.5,7),A=L[((i-1)%L.length+L.length)%L.length],B=L[(i%L.length+L.length)%L.length],o={};for(const c of['be','bd','pe','pd'])if(B[c]||A[c]){const x=A[c]||B[c],y=B[c]||A[c];o[c]=[lerp(x[0],y[0],m),lerp(x[1],y[1],m)]}for(const c of['giraCab','inclina','vira','sway'])o[c]=lerp(A[c]||0,B[c]||0,m);return o};
const D1=[{be:[-120,-160],bd:[50,-70],giraCab:-9,inclina:-4,sway:9,pe:[-16,-4],pd:[6,2]},{be:[-50,70],bd:[120,160],giraCab:9,inclina:4,sway:-9,pe:[-6,-2],pd:[16,4]}],D2=[{be:[-70,-130],bd:[70,130],giraCab:-7,sway:8,pe:[-14,-3],pd:[14,3]},{be:[-40,-15],bd:[40,15],giraCab:7,sway:-8,pe:[-5,-2],pd:[5,2]}],D3=[{be:[-110,-160],bd:[110,160],giraCab:6,sway:9},{be:[-95,-30],bd:[95,30],giraCab:-6,sway:-9}];
const palma=(t,v=2)=>{const u=fr(bf(t)*v/2),k=u<.22?u/.22:u>.8?(u-.8)/.2*0+ (1-(u-.8)/.2):1;return{be:[lerp(18,-52,k),lerp(112,-120,k)],bd:[lerp(-18,52,k),lerp(-112,120,k)]}};
const guarda=(x,y,e,r)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${e})"><path d="M0 -330 V24 Q0 52 26 46" fill="none" stroke="#7A4520" stroke-width="17" stroke-linecap="round"/>${P_('M-250 -200 C-236 -330 -120 -404 0 -404 C120 -404 236 -330 250 -200 Q208 -238 166 -200 Q124 -238 83 -200 Q42 -238 0 -200 Q-42 -238 -83 -200 Q-124 -238 -166 -200 Q-208 -238 -250 -200Z','#FF5B4D',8)}<path d="M-83 -200 C-80 -300 -40 -370 0 -404 C40 -370 80 -300 83 -200 Q42 -238 0 -200 Q-42 -238 -83 -200Z" fill="#FFD23F" ${st('#FF5B4D',6)}/><path d="M0 -404 V-424" ${st('#FF5B4D',12)}/></g>`;
// ponta da mão, para segurar coisas
const ondeMao=(x,y,e,lado,a,eb)=>{const s=[lado*25,-136],j=ang(...s,a[0],36*eb),q=ang(...j,a[1],36*eb+10);return[x+q[0]*e,y+q[1]*e]};
/* ---------- cenas ---------- */
function cIntro(t){const v=t+OFF;if(v<1.5){q0(tD+v);return S.innerHTML.replace(/<defs>.*?<\/defs>/,'')}
 const g=v-1.5,b=1+.12*Math.exp(-g*6)*Math.cos(g*26);let o=fundo(['#29B9F2','#1B7FE0','#1A4FB5'],1)+circulos(t,['#3FC6F7','#1FA2EA'],.35);
 o+=logo(960,330,.98*b,i=>`translate(0,${-Math.abs(Math.sin((g*2.3-i*.07)*3.14))*18*Math.exp(-g*.6)})`)+confete(g,960,330,60);
 [['ryan',960,0],['helena',1420,.1],['debora',500,.2]].forEach(q=>{const u=g-q[2],k=mola(u,1.5,6);if(u>0)o+=inteiro(q[0],q[1],lerp(1500,1010,k),1.25,t,{...troca(t,D3,1,q[2]*5),boca:'grito'},46)});return o}
const circulos=(t,cs,o=1)=>{const f=bf(t)/2,n=Math.floor(f);let s='';for(let i=6;i>=0;i--)s+=`<circle cx="960" cy="520" r="${((i+f-n)*190).toFixed(1)}" fill="${cs[((n-i)%cs.length+cs.length)%cs.length]}"/>`;return`<g opacity="${o}">${s}</g>`};
// 1. Seu Noé fez um barco gigante
function cNoe(t){const tt=t<5?t:t-7.16,p=lerp(.05,1,K(tt,3,7.25)),fim=t>14.3,u=fr(bf(t)),mr=lerp(-60,46,u<.75?1-sv(u/.75):Math.pow((u-.75)/.25,2));let o=campo(t,{y:800})+arca(1220,925,1.02,{prog:p+.012*bate(t),jan:fim?[jan('leao',t),jan('gato',t),jan('cachorro',t)]:[]});
 const x=430,e=1.62,bd=fim?[118,160]:[72-mr*.4,120-mr*.75];o+=meio('noe',x,e,t,{be:fim?[-118,-160]:[-28,-30],bd,mD:fim?'aberta':'fechada',vira:fim?0:.45,giraCab:fim?Math.sin(t*9)*5:mr*.06,boca:t<12?'sorriso':canta(t)},1040,fim?26:6);
 if(!fim){const j=[x+(36+Math.sin(rd(bd[0]))*52)*e*1.16,1040+162*e+(-232+Math.cos(rd(bd[0]))*52)*e*1.16],m=[j[0]+Math.sin(rd(bd[1]))*62*e*1.16,j[1]+Math.cos(rd(bd[1]))*62*e*1.16];o+=martelo(m[0]+4,m[1],mr+20,1.7)}
 return o+confete(t-14.3,1220,430,50)}
// 2. Cabe até tromba de elefante
function cTromba(t){const u=t-W0(1,2),k=mola(u,1.1,4),e=2.35,x=700,y=1045-pul(t,0,10),T=lerp(8,104,k)+(u>0?Math.sin(u*5)*5:0);let o=fundo(['#FFF3B0','#FFFDF0','#FFE27A'],1);o+=sombra(x,1040,260,.14)+bi('elefante',x,y,e,{tromba:T,trL:lerp(1.1,2.5,k),boca:u>0?.5:.1,olho:u>0?'riso':'',sway:Math.sin(bf(t)*3.14)*9,be:[-40,-20],bd:[30,10]});const q=Bicho.tr,tx=x+q[0]*e,ty=y+(q[1]-208)*e;
 if(u<0)o+=inteiro('helena',1390,1000,2,t,{...troca(t,D2,2),vira:-.6},20);else{const v=sv(cl(u/.45)),hx=lerp(1390,tx+30,v),hy=lerp(1000,ty+74*1.3,v)-Math.sin(v*3.14)*150;o+=pes('helena',hx,hy,lerp(2,1.35,v),{uid:'i',pe:[-50,-5],pd:[50,5],...troca(t,D3,1),boca:'grito',olho:u>.35?'riso':'',sway:Math.sin(u*5)*18,inclina:Math.sin(u*5)*6})}return o}
// 3. Deus avisou que a chuva vem
function cAviso(t){const c=W0(2,4),u=t-c,k=sv(cl(u/.4)),e=2.25,x=960,y=1030+74*e-pul(t,0,12);let o=fundo(['#FFD9F2','#FFF6D6','#FFEFA0']);if(k<1)o+=`<path d="M860 -20 H1060 L1420 1080 H500Z" fill="#FFF" opacity="${.65*(1-k)}"/>`;if(k>0)o+=`<g opacity="${k}">${fundo(['#7F93C9','#C8D6F2'])+nuvD(420,170,1.7,'#DDE6F7','#7F93C9')+nuvD(1560,150,1.9,'#DDE6F7','#7F93C9')+chuva(t,60)}</g>`;
 const a=[62,152],eb=1.5;if(u<.05)o+=pes('debora',x,y,e,{uid:'m',...vivo('debora',t),...troca(t,[{be:[-30,-10],bd:[112,168],giraCab:5,sway:6},{be:[-34,-20],bd:[116,150],giraCab:9,sway:-6}],2),mD:'aberta'});
 else{const m=ondeMao(x,y,e,1,a,eb),z=mola(u,1.6,6);o+=guarda(m[0]-30,m[1]+30,2.05*z,-13+Math.sin(t*4)*3)+pes('debora',x,y,e,{uid:'m',...vivo('debora',t),be:[-60,-125+Math.sin(t*8)*14],bd:a,esticaB:eb,livre:1,mD:'fechada',giraCab:Math.sin(bf(t)*3.14)*6,sway:Math.sin(bf(t)*3.14)*8})}return o}
// 4. Corre, bichinho, vem também
function cCorre(t){const f=bf(t)*3.1416,u=t-TP.corre;let o=campo(t,{a:'#7F97CF',b:'#DCE7F7',v:['#6FB04B','#8CCB55','#5FA03C'],vel:620,nc:'#E6EDF9',y:780});const an=(k,x,e,d)=>{const q=f+d,a=Math.sin(q)*42;return sombra(x,990,110*e,.18)+bi(k,x,985-Math.abs(Math.sin(q))*46,e,{gira:7,pe:[-a,-a-20],pd:[a,a-20],be:[a*1.2,a+60],bd:[-a*1.2,-a+60],boca:.6,olho:k=='gato'?'riso':'',sway:Math.sin(q*2)*8})};
 o+=an('leao',330+u*30,1.45,0)+an('gato',850+u*26,1.3,1)+sombra(1420,990,140,.18)+pes('ryan',1420+Math.sin(t*2)*30,985-Math.abs(Math.cos(f))*30,1.65,{uid:'i',...corre(f),boca:canta(t),olho:'normal'});return o+chuva(t,70,.8)}
// 5. a regra: uma criança grande imita o bicho
const FB={leao:['#FF9A3D','#FFD27A'],gato:['#A98BF0','#EBD9FF'],cachorro:['#46AEF7','#CDEEFF'],sapo:['#4CC46A','#DDF7A8']};
function cRegra(t){const L=[['leao',4,TP.regra[0],'ryan'],['sapo',5,TP.regra[1],'debora'],['gato',6,TP.regra[2],'helena'],['cachorro',7,TP.regra[3],'ryan']],i=L.findLastIndex(z=>t>=z[2]),[k,l,c,n]=L[Math.max(i,0)],s=W0(l,k=='cachorro'?2:4),im=t>=s-.05,lado=i%2?-1:1,u=t-c,en=mola(u,1.5,7);
 let o=fundo(FB[k]);const a=im?.5+.5*Math.sin((t-s)*16):.15;o+=sombra(960-lado*430,1010,190,.14)+bi(k,960-lado*430,1000-pul(t,0,im?40:14),2.2*en,{...BIACAO[k](t,im?a:0)});
 const P=IMITA[k](t);o+=meio(n,960+lado*lerp(1100,400,en),2.5,t,im?{...P,...(k=='leao'?{be:[-105,-165],bd:[105,165]}:{}),mE:P.mE,mD:P.mD}:{...troca(t,D2),fant:k},1010,im&&k=='sapo'?70:16);return o}
// 6. abre o ouvido / vou misturar
function cOuvido(t){const u=t-TP.ouvido,s=Math.sin(bf(t)*3.14);let o=fundo(['#FFC4E3','#FFF3D0']);o+=meio('helena',960,2.55,t,{be:[-72,-158+s*6],bd:[34,-55],esticaB:1.2,livre:1,vira:-.25,giraCab:-9+s*3,sway:s*8,inclina:-3});for(const i of[0,1,2]){const k=fr(u*1.5+i/3);o+=`<path transform="translate(${650-k*230},560) scale(${.7+k})" d="M0 -80 Q-46 0 0 80" fill="none" stroke="#FF5FA8" stroke-width="18" stroke-linecap="round" opacity="${1-k}"/>`}return o}
function cMistura(t){const u=t-35.2,n=bf(t),m=sv(cl(fr(n)*1.7)),q=Math.floor(n),ks=['leao','sapo','gato','cachorro'];let o=fundo(['#6E7BF2','#D7C9FF']);const X=i=>[330,750,1170,1590][((i%4)+4)%4];ks.forEach((k,i)=>{const a=X(i+q),b=X(i+q+1),w=b<a,x=lerp(a,b,m),j=Math.sin(m*3.14)*(w?230:70);o+=sombra(x,935,130,.15)+bi(k,x,930-j,1.72,{boca:.6,olho:i%2?'riso':'',be:[-110,-160],bd:[110,160],gira:Math.sin(m*3.14)*(w?-10:8)})});return o}
// 7. brincadeira: bicho de um lado, criança do outro
const JG=[['leao',10,'debora'],['gato',12,'ryan'],['cachorro',14,'helena'],['sapo',16,'ryan'],['leao',24,'todos']];
function cJogo(t){const i=Math.max(0,JG.findLastIndex(z=>t>=(z[1]==10?TP.jogo:z[1]==24?TP.jogoFim-.09:W0(z[1],0)-.05))),[k,l,n]=JG[i],c=i==0?TP.jogo:i==4?TP.jogoFim:W0(l,0)-.05,r=W0(l+1,0),im=t>=r-.03,u=t-c,w=t-r,en=mola(u,1.6,7);let o=fundo(FB[k],1)+circulos(t,[FB[k][0],mix(FB[k][0],FB[k][1],.4)],.55);
 const a=im?(k=='cachorro'?Math.abs(Math.sin(w*13)):Math.max(0,1-w*.7)):0,erra=i==1;
 if(n=='todos'){['debora','ryan','helena'].forEach((q,z)=>{const P=IMITA.leao(t+z*.1);o+=inteiro(q,480+z*480,985,1.55,t,im?{...P,k:z*.3}:{...troca(t,D2,2,z),fant:'leao'},im?46:20)})}
 else{o+=sombra(560,985,200,.16)+bi(k,560,980-pul(t,0,im&&k=='sapo'?150:16),1.85*en,BIACAO[k](t,a));
  if(erra&&im&&w>.12){const P=IMITA.cachorro(t);o+=inteiro('ryan',1370,985,1.95,t,{...P,olho:w>.5?'susto':'',boca:w>.5?'o':'grito'},14)}else o+=inteiro(n,1370,985,1.95*Math.max(.01,en),t,im?IMITA[k](t):{...troca(t,D2),fant:erra?'cachorro':k},im?(k=='sapo'?120:24):16)}
 o+=grita(NOMB[k],n=='todos'?960:1000,130,150,'#FFF',u-.02,-3);if(im)o+=n=='todos'?grita(SOM[k],960,975,140,'#FFE24A',w,3):erra?grita('AU AU?',1000,968,135,'#FFE24A',w,6):grita(SOM[k],960,968,135,'#FFE24A',w,3);return o}
// 8. dois passinhos, entrou no barco
function cPassos(t){let o=campo(t,{a:'#8AA3D6',b:'#E1EAF8',v:['#6FB04B','#8CCB55','#5FA03C'],nc:'#E6EDF9',arvs:0,y:790});o+=arca(1330,900,1.55,{porta:.6,jan:[jan('leao',t),jan('elefante',t),jan('ovelha',t)]});const b0=bf(TP.passos);
 ['helena','ryan','debora'].map((n,i)=>{const e0=W0(26,2)+TP.entra+i*.42,u=cl((t-e0)/.5),b=Math.max(0,bf(t)-b0),pa=Math.floor(b/1)+sv(cl(fr(b)*1.8)),x0=700-i*330+Math.min(pa,3+i)*62,x=lerp(x0,1330,sv(u)),y=lerp(1000,905,sv(u))-Math.sin(u*3.14)*160-(u?0:Math.abs(Math.sin(b*3.14))*22),e=lerp(1.5,.8,sv(u));return u>=1?'':`<g opacity="${u>.8?(1-u)*5:1}">`+sombra(x,y+6,80*e,.15)+pes(n,x,y,e,{uid:'i',...anda(b*3.14,1.2),boca:canta(t),...(u?{be:[-110,-160],bd:[110,160],boca:'grito'}:{})})+'</g>'}).reverse().forEach(z=>o+=z);return o+chuva(t,60,.75)}
// 9. olha pro céu, cadê o arco?
function cCeu(t){const q=t>W0(27,3)-.05,s=Math.sin(bf(t)*3.14);let o=fundo(['#7F93C9','#CBD8F2'])+nuvD(330,190,1.9,'#E3EAF8','#8A9CCB')+nuvD(1000,120,1.6,'#E3EAF8','#8A9CCB')+nuvD(1640,200,2,'#E3EAF8','#8A9CCB')+chuva(t,50,.7);
 o+=meio('debora',420,1.85,t,q?{be:[-58,-128],bd:[58,128],giraCab:-9+s*2,boca:'o'}:{be:[-30,-10],bd:[30,10],bd:[112,165],giraCab:9+s*3,vira:.3},1030)+meio('helena',1500,1.85,t,q?{be:[-58,-128],bd:[58,128],giraCab:9-s*2,boca:'o'}:{be:[-112,-165],bd:[30,10],giraCab:-9+s*3,vira:-.3},1030)+meio('ryan',960,2.05,t,q?{be:[-62,-125],bd:[62,125],giraCab:s*8,boca:'o'}:{be:[-30,-14],bd:[114,172],giraCab:s*5},1050);
 if(q)[[420,-12],[960,4],[1500,12]].forEach((p,i)=>o+=grita('?',p[0]+(i==1?0:i?-200:200),i==1?205:330,170,'#FFE24A',t-W0(27,3)-i*.14,p[1]));return o}
// 10. refrão
function cQuem(t,l){const eu=W0(l+1,0)-.05,e2=W0(l+1,2)-.03,r=t>=eu,B=l==28?['#FFFFFF','#BFEFFF']:l==70?['#FFFFFF','#FFD9EC']:['#FFFFFF','#FFE9A8'];let o=l==28?campo(t,{y:760})+arca(960,840,.92,{porta:1,jan:[jan('leao',t),jan('gato',t),jan('cachorro',t)]}):palco(B[1],mix(B[1],'#8A5BD0',.18));const tt=t>=e2?t-e2:t-eu,j=r?Math.sin(cl(tt/.62)*3.14)*170:0;
 if(l==70){const K2=['leao','gato'];K2.forEach((k,i)=>o+=sombra(i?1520:400,985,150,.13)+bi(k,i?1520:400,980-pul(t,.5,40),1.75,{boca:canta(t)=='sorriso'?.1:.6,be:[-100,-160],bd:[100,160],sway:Math.sin(bf(t)*3.14)*8,giraCab:Math.sin(bf(t)*3.14)*7}))}
 (l==70?[['ryan',960]]:[['debora',480],['ryan',960],['helena',1440]]).forEach((q,i)=>{const p=r?{be:[-116,-158],bd:[116,158],boca:'grito',olho:tt<.5?'riso':'',pe:[-34,-10],pd:[34,10]}:troca(t,[D1,D2,D3][(i+(l>70))%3],2,i);o+=inteiro(q[0],q[1],1000-j,l==28?1.42:l==70?1.85:1.62,t,p,r?0:34)});return o}
// 11. foi Deus quem chamou
function cDeus(t){const ch=t>=W0(31,0)-.05,s=Math.sin(bf(t)*3.14);let o=fundo(['#FFF9D8','#FFE48A','#FFC45A']);o+=[...Array(9).keys()].map(i=>`<path transform="rotate(${i*22-88+t*5} 960 -120)" d="M930 -120 L820 1500 H1100 L990 -120Z" fill="#FFF" opacity=".34"/>`).join('');
 if(!ch)return o+meio('debora',960,2.3,t,{...troca(t,[{be:[-114,-168],bd:[114,168],giraCab:-6,sway:7},{be:[-116,-150],bd:[116,150],giraCab:6,sway:-7}],2)});
 return o+meio('ryan',560,2.05,t,{be:[-30,-60],bd:[108,160+s*12],vira:.25,giraCab:s*7,sway:s*8})+meio('helena',1360,2.05,t,{be:[-108,-160+s*12],bd:[30,60],vira:-.25,giraCab:-s*7,sway:s*8,k:.5})}
// 12. choveu, choveu, e Deus cuidou
function barco(x,y,e,r,t,p){let o=`<g transform="translate(${x},${y}) rotate(${r}) scale(${e})">`+P_('M-300 -590 H300 V-270 H-300Z','#E0AE6C',8)+P_('M-372 -574 L-285 -690 Q0 -712 285 -690 L372 -574 Q0 -600 -372 -574Z','#E8574A',8);['debora','ryan','helena'].forEach((n,i)=>o+=pes(n,-330+i*330,-205-pul(t,i*.5,14),1.12,{uid:'b',...vivo(n,t),...p(n,i)}));
 return o+P_(CASCO,'#B9773F',9)+`<clipPath id="cb"><path d="${CASCO}"/></clipPath><g clip-path="url(#cb)"><path d="M-700 -300 H700 V-248 Q0 -226 -700 -248Z" fill="#E0AE6C"/><path d="M-700 -90 Q0 -30 700 -90 V20 H-700Z" fill="#9A5C2C"/><path d="M-560 -180 q120 26 250 6 M-120 -150 q140 22 300 -2 M330 -190 q90 16 190 -4 M-400 -110 q100 18 200 4" fill="none" stroke="#8A4F28" stroke-width="8" stroke-linecap="round"/></g></g>`}
function cChuva(t){const c=t-W0(33,0)+.08,k=sv(cl(c/.6)),s=t*2.4;let o=fundo(['#6F86C2','#C3D2F0'])+nuvD(380,170,1.8,'#DDE6F7','#7F93C9')+nuvD(1500,150,2,'#DDE6F7','#7F93C9');if(k>0)o+=`<g opacity="${k}">${fundo(['#FFE48A','#FFF9E0'])}${raiosLuz(t)}</g>`;
 o+=mar(t,770,k>.5?'#5CC4EA':'#5B84C9',26)+barco(960+Math.sin(t*1.7)*24,985+Math.sin(s)*22,1.12,Math.sin(t*2.1)*(k>.5?2:5),t,(n,i)=>k<.5?{be:[-60,-125],bd:[60,125],boca:canta(t),giraCab:Math.sin(s+i)*8}:{be:[-114,-160],bd:[114,160],giraCab:Math.sin(s+i)*8,olho:i==1?'riso':''});
 o+=mar(t+1,925,k>.5?'#38A9DA':'#3D67B0',24,1.2);if(k<1)o+=chuva(t,100,.85*(1-k));return o}
// 13. o arco-íris Ele pintou: a turma escorrega nele
function cArco(t){const a=W0(34,1)-.1,k=sv(cl((t-a)/1.0));let o=fundo(['#5CC8F7','#E4F8FF'])+cachoV(420,140,1.2)+cachoV(1500,210,1);const cx=960,cy=1130,r=670;o+=arcoiris(cx,cy,r,k,50);
 [['ryan',0],['helena',.3],['debora',.6]].forEach(([n,d])=>{const u=(t-a-.25-d)/1.6;if(u<=0)return;const g=lerp(-74,62,Math.pow(cl(u),1.15)),R0=r+24;o+=`<g transform="translate(${cx+Math.sin(rd(g))*R0},${cy-Math.cos(rd(g))*R0}) rotate(${g*.8}) scale(1.3) translate(0,62)">${Boneco(T_[n],{uid:'a',pe:[56,74],pd:[68,84],be:[-100,-150],bd:[100,150],esticaB:1.6,boca:'grito',olho:n=='helena'?'riso':'',vira:.35,sway:-14,pes:1})}</g>`});
 return o+nuvD(170,960,2.6)+nuvD(1760,970,2.7)}
// 14. Godoizinhos! Ei! Ei!
function cGrito(t){const f=W0(40,0),g=t-f,pal=t>=W0(39,0)-.1&&t<W0(39,2)-.05,pu=t>=W0(39,2)-.05&&t<f-.05,C=[['#FFD23F','#FFE57A'],['#45CFC4','#7FE3DA'],['#FF8FC0','#FFB5D6'],['#7FB8FF','#A9D0FF']][Math.floor(bf(t)/8)%4],ei=[W0(36,0),W0(36,1),W0(38,0),W0(38,1)],e=ei.findLast(z=>t>=z-.03),h=e!=undefined&&t-e<.45?Math.sin((t-e+.03)/.48*3.14):0;
 let o=circulos(t,C);const z=1+.07*bate(t,6)+(g>0?.14*Math.exp(-g*5):0);o+=logo(960,262,.8*z,i=>`translate(0,${-Math.max(0,Math.sin((bf(t)-i*.12)*3.14))*13})`);
 [['debora',470],['ryan',960],['helena',1450]].forEach((q,i)=>{const p=pal?palma(t):pu?{be:[-116,-158],bd:[116,158],pe:[-34,-10],pd:[34,10]}:h||g>0?{be:[-116,-160],bd:[116,160],boca:'grito',giraCab:Math.sin(t*12+i)*6}:troca(t,[D1,D2,D3][i],2,i);o+=inteiro(q[0],q[1],1005-h*60-(pu?pul(t,0,130):0)-(g>0?pul(t,i*.5,60):0),1.36,t,p,pu||g>0?0:24)});return o+confete(g,960,300,80)}
// 15. fim
function cFim(t){const tt=t<136?t:t-5.115,k=tt-134.9;let o=campo(t,{y:770})+arcoiris(960,860,840,sv(cl(k/1)),44)+arca(960,845,.95,{porta:1,jan:[janc('noe',t,150,.5),jan('leao',t),jan('elefante',t)]});
 [['debora',500],['ryan',960],['helena',1420]].forEach((q,i)=>o+=inteiro(q[0],q[1],1015,1.42,t,t>142.2?{be:[-116,-158],bd:[116,158],boca:'grito',olho:i==1?'':'riso'}:{...troca(t,[D1,D2,D3][i],2,i),boca:'aberta'},t>142.2?44*Math.max(0,1-(t-142.2)):36));return o+confete(t-142.2,960,420,90)}
const CENAS2=[[-1,cIntro],[3.05,cNoe,'novelo'],[15.3,cTromba,'chicote'],[18.75,cAviso],[22.42,cCorre,'chicote'],[25.95,cRegra,'novelo'],[33.5,cOuvido],[35.2,cMistura,'chicote'],[36.78,cJogo],[52.35,cPassos,'novelo'],[55.62,cCeu],[59.22,t=>cQuem(t,28),'iris'],[62.42,cDeus],[66,cChuva,'onda'],[69.8,cArco],[72,cGrito,'novelo'],[100,t=>cQuem(t,70),'corte'],[131.5,t=>cQuem(t,72)],[134.75,cFim,'chicote']];
/* legenda: amarela, maiúscula, sombra dura; o novelo pula de sílaba em sílaba */
const SIL=w=>Math.max(1,(w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/qu(?=[aeio])/g,'q').replace(/gu(?=[ei])/g,'g').match(/[aeo]?[iu](?![aeo])|[aeo]|[iu]/g)||[1]).length),LETRA=(TP.LETRA||[0,1,2,3,4,5,6,7,8,9,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,70,71,72,73]).map(i=>PAL[i]);
function legenda2(t){for(let n=0;n<LETRA.length;n++){const w=LETRA[n],ini=Math.max(w[0][1]-.22,!TP.MAPA&&n==25?127.8:0),pr=LETRA[n+1]?LETRA[n+1][0][1]-.23:1e9,fim=Math.min(w[w.length-1][2]+.4,pr);if(t<ini||t>=fim)continue;cvL.font='86px T';const T=w.map(q=>q[0].toUpperCase()),ws=T.map(q=>cvL.measureText(q).width),sp=30,tot=ws.reduce((a,b)=>a+b)+sp*(w.length-1),z=Math.min(1,1560/tot),y=1032;let x=960-tot/2,P=[],o=`<g transform="translate(960,${y}) scale(${z}) translate(-960,${-y})" font-family="T" font-size="86">`,tx='';
 w.forEach((q,i)=>{const s=SIL(q[0]),d=Math.min(q[2]-q[1],.2*s+.12);for(let k=0;k<s;k++)P.push([x+ws[i]*(k+.5)/s,q[1]+d*k/s]);tx+=`<tspan x="${x.toFixed(1)}">${T[i]}</tspan>`;x+=ws[i]+sp});
 o+=`<text x="0" y="${y}" transform="translate(-6,8)" fill="#1B1430" stroke="#1B1430" stroke-width="9" stroke-linejoin="round">${tx}</text><text x="0" y="${y}" fill="#FFEE2E" stroke="#1B1430" stroke-width="7" stroke-linejoin="round" paint-order="stroke">${tx}</text>`;
 let a=-1;P.forEach((p,i)=>{if(t>=p[1])a=i});const A=P[Math.max(a,0)],B=P[Math.min(a+1,P.length-1)],D=Math.min(.17,Math.max(.06,B[1]-A[1])),k=a<0?cl((t-ini)/Math.max(.05,P[0][1]-ini)):B==A?0:cl((t-(B[1]-D))/D),X=a<0?lerp(A[0]-140,A[0],k):lerp(A[0],B[0],k),H=Math.sin(k*3.1416)*(a<0?70:78),am=a>=0&&k==0?Math.exp(-(t-A[1])*16)*.42:0;
 return o+`<g transform="translate(${X},${y-108-H+am*24}) scale(${1+am*.6},${1-am})"><g transform="rotate(${k*180+a*180})">${novelo(28)}</g></g></g>`}return''}
// logo pequena no canto de cima, o clipe inteiro (some quando a logo grande aparece)
const cantinho=(v,t)=>`<g transform="translate(176,122) rotate(-3) scale(${.3*(1+.03*bate(t,6))})"><path d="${OV}" fill="none" stroke="#FFF" stroke-width="44" stroke-linejoin="round"/>${logo(0,0,1,()=>'')}</g>`;
const LIMPA=[cIntro]; // cenas sem logo no canto e sem legenda
window.clipe=v=>{if(!DEFB){q0(0);DEFB=S.innerHTML.match(/<defs>(.*?)<\/defs>/)[1]}nA=0;nG=0;const t=paraMusica(v);let i=0;while(i<CENAS2.length-1&&t>=CENAS2[i+1][0])i++;let o=CENAS2[i][1](t);const gr=CENAS2[i][1];
 if(!LIMPA.includes(gr)){if(gr!=cGrito)o+=cantinho(v,t);o+=legenda2(t)}
 for(const j of[i,i+1]){const c=CENAS2[j];if(c&&c[2]&&c[2]!='corte'){const h=c[2]=='novelo'?.3:.18;o+=passagem(c[2],(t-c[0])/h)}}
 const f=v-(FIM2-.95);if(f>0){const k=1-sv(cl(f/.7));o+=k<=.002?`<rect width="1920" height="1080" fill="${AZUL}"/>`:iris(k*1200,960,520).replace('#1B1430',AZUL)}
 S.innerHTML=`<defs>${DEFB}${DEFS}</defs>`+o};window.DURA=FIM2;
