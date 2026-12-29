// Godoizinhos, 3ª versão: traço macio, contorno da cor de cada parte, olhinhos pretos. Pés em (0,0).
let RISCO=false,CHAPADO=false;const AZUL='#24439B'; // RISCO = desenho só em linha branca (começo da intro)
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const mix=(a,b,k)=>{const x=hex(a),y=hex(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const esc=(c,k=.2)=>mix(c,'#4A0E3A',k),cla=(c,k=.3)=>mix(c,'#FFFFFF',k);
const lum=c=>{const[r,g,b]=hex(c);return(r*.3+g*.59+b*.11)/255};
const CT=c=>RISCO?'#FFF':lum(c)>.93?'#9DB0CF':lum(c)<.2?mix(c,'#8A6BB5',.45):esc(c,.42); // cor do contorno
const F=c=>RISCO?AZUL:c,SW=w=>RISCO?Math.min(w,5):w;
const st=(c,w=6)=>`stroke="${CT(c)}" stroke-width="${SW(w)}" stroke-linejoin="round" stroke-linecap="round"`;
const P_=(d,c,w=6,x='')=>`<path d="${d}" fill="${F(c)}" ${st(c,w)} ${x}/>`;
const TURMA=[
 {id:'ryan',nome:'Ryan',pele:'#FFCB9A',cab:'#8A5230',roupa:'#FF5B4D',baixo:'#3B6FC4',tenis:'#FFC928',tipo:'espetado',det:'raio'},
 {id:'rayane',nome:'Rayane',pele:'#FFDCC0',cab:'#7A4A30',mecha:'#E3B064',roupa:'#FFD23F',baixo:'#FFD23F',tenis:'#FF7DB0',tipo:'liso',vv:1,det:'flor',menina:1,saia:1,g:1},
 {id:'fernanda',nome:'Fernanda',pele:'#FFDABB',cab:'#2E2638',roupa:'#FFF6DC',baixo:'#3FB97A',tenis:'#FFFFFF',tipo:'rabo',det:'jardineira',menina:1,g:.89},
 {id:'alessandra',nome:'Alessandra',pele:'#FFD6B4',cab:'#6B3F2B',mecha:'#D79C58',roupa:'#B98BF2',baixo:'#5A4BB0',tenis:'#FF7DB0',tipo:'ondas',vv:1,curto:1,det:'gola',menina:1,g:.89},
 {id:'helena',nome:'Helena',pele:'#FFDDBE',cab:'#FFD257',roupa:'#FF8FC0',baixo:'#FF8FC0',tenis:'#A77BE8',tipo:'ondas',det:'coracao',menina:1,saia:1},
 {id:'debora',nome:'Débora',pele:'#FFD0A6',cab:'#84502F',roupa:'#45CFC4',baixo:'#45CFC4',tenis:'#FF5B4D',tipo:'liso',laco:1,det:'bolso',menina:1,saia:1},
 {id:'mayara',nome:'Mayara',pele:'#FFDABB',cab:'#744730',mecha:'#DDA65E',roupa:'#FF9A4D',baixo:'#4C7BD9',tenis:'#FFFFFF',tipo:'trancas',det:'listra',menina:1,g:1.07},
 {id:'ailton',nome:'Ailton',pele:'#FFD3AE',cab:'#2B2433',roupa:'#4CC25A',baixo:'#3D4F86',tenis:'#FFFFFF',tipo:'curto',det:'sete',barba:.92,g:1.08},
 {id:'adriel',nome:'Adriel',pele:'#FFD0A8',cab:'#2F2836',roupa:'#4FA8F5',baixo:'#8A6A4C',tenis:'#FF5B4D',tipo:'cachinhos',det:'moletom',barba:.8,g:1},
 {id:'ruan',nome:'Ruan',pele:'#CF9468',cab:'#3F2A2A',roupa:'#FFFFFF',baixo:'#46588F',tenis:'#45CFC4',tipo:'cachos',det:'jaqueta',jaq:'#F2603C',oculos:'#33405E',g:1.04}];
const T_EXTRA=[{id:'noe',nome:'Noé',pele:'#F2BE94',cab:'#EFEAF6',roupa:'#7C8FE0',baixo:'#7C8FE0',tenis:'#A06C3C',tipo:'cachinhos',det:'tunica',barbao:1,saia:1,g:1.16},
 {id:'pedro',nome:'Pedro',pele:'#E9B083',cab:'#4A3022',roupa:'#2FA7A0',baixo:'#2FA7A0',tenis:'#A8703A',tipo:'curto',det:'tunica',barba:.95,saia:1,g:1.12},
 {id:'davi',nome:'Davi',pele:'#E9B083',cab:'#7B3F20',roupa:'#8E5BD6',baixo:'#8E5BD6',tenis:'#A8703A',tipo:'cachinhos',det:'tunica',barba:.95,saia:1,g:1.1}];
const mechas=(c,ds,w=9)=>c.mecha&&!RISCO?ds.map(d=>`<path d="${d}" fill="none" stroke="${c.mecha}" stroke-width="${w}" stroke-linecap="round"/>`).join(''):'';
const T_=Object.fromEntries([...TURMA,...T_EXTRA].map(c=>[c.id,c]));
const rd=a=>a*Math.PI/180,ang=(x,y,a,l)=>[x+Math.sin(rd(a))*l,y+Math.cos(rd(a))*l];
const cachos=(b,c,w=6)=>{const s=b.map(v=>`<circle cx="${v[0]}" cy="${v[1]}" r="${v[2]}"/>`).join('');return`<g fill="${F(c)}" stroke="${CT(c)}" stroke-width="${RISCO?7:w*2}">${s}</g><g fill="${F(c)}">${s}</g>`};
const tubo=(d,c,w)=>`<path d="${d}" fill="none" stroke="${CT(c)}" stroke-width="${w+(RISCO?9:11)}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${F(c)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
function mao(e,a,pele,tipo,lado){ // tipo: aberta | fechada
 if(tipo=='fechada')return`<g transform="translate(${e}) rotate(${-a})">`+P_('M-15 -4 C-18 14 -10 24 2 23 C16 23 19 8 15 -5Z',pele,5)+(RISCO?'':`<path d="M-3 22 q-1 -8 -1 -11 M6 21 q1 -7 0 -10" fill="none" ${st(pele,3.5)}/>`)+'</g>';
 const f=[[-26,25],[-4,30],[18,26]].map(([k,l])=>ang(0,6,k,l)),t=ang(0,2,lado*-72,24),L=[...f,t].map(q=>`M0 6 L${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('');
 return`<g transform="translate(${e}) rotate(${-a})"><path d="${L}" stroke="${CT(pele)}" stroke-width="${RISCO?16:20}" stroke-linecap="round"/><ellipse cy="6" rx="15" ry="14" fill="${F(pele)}" ${st(pele,RISCO?6:9)}/><path d="${L}" stroke="${F(pele)}" stroke-width="${RISCO?10:11}" stroke-linecap="round"/><ellipse cy="6" rx="14" ry="13" fill="${F(pele)}"/></g>`}
const sapato=(e,a,c,v)=>`<g transform="translate(${e}) rotate(${a}) scale(${v<0?-1:1},1)">${P_('M-17 -13 C-24 8 -20 15 -12 15 H34 C46 14 42 -4 24 -6 C16 -8 14 -12 13 -15Z',c,5)}<path d="M-17 9 H38" fill="none" ${st(c,4)}/></g>`;
const espelha=(c,x)=>c.vv?`<g transform="scale(-1,1)">${x}</g>`:x;
function cabeloTras(c,sw,v){const h=c.cab,H=esc(h,.12),g=(s,x=0,y=-60)=>`<g transform="translate(${-v*10},0) rotate(${sw} ${x} ${y})">${s}</g>`;
 switch(c.tipo){
 case'black':{const b=[];for(let i=0;i<15;i++){const a=rd(140+i*260/14);b.push([Math.cos(a)*112,-38+Math.sin(a)*98,40])}b.push([0,-40,105]);return g(cachos(b,h),0,0)}
 case'rabo':return g(P_('M60 -104 C120 -170 206 -120 188 -30 C182 18 162 44 138 58 C146 20 128 -14 70 -58Z',H)+(RISCO?'':`<path d="M112 -112 C158 -96 160 -40 150 4" fill="none" ${st(H,4)}/>`)+`<circle cx="72" cy="-84" r="17" fill="${F('#FFD23F')}" ${st('#FFD23F',5)}/>`,66,-80);
 case'channel':return g(P_('M-104 -30 C-122 30 -122 60 -108 88 C-60 100 60 100 108 88 C122 60 122 30 104 -30Z',H));
 case'liso':return g(P_('M-102 -30 C-116 50 -118 100 -114 152 Q-86 164 -60 154 H60 Q86 164 114 152 C118 100 116 50 102 -30Z',H)+(RISCO?'':`<path d="M-92 60 V140 M92 60 V140" ${st(H,4)}/>`)+mechas(c,['M-103 50 V142','M-78 70 V146','M103 50 V142','M78 70 V146']));
 case'ondas':return `<g transform="translate(0,${c.curto?-8:0}) scale(1,${c.curto?.72:1})">`+g(P_('M-100 -40 C-140 -10 -104 24 -126 48 C-150 74 -108 92 -128 118 C-140 156 -84 166 -62 144 H62 C84 166 140 156 128 118 C108 92 150 74 126 48 C104 24 140 -10 100 -40Z',H)+(RISCO?'':`<path d="M-112 30 C-126 62 -92 82 -106 122 M112 30 C126 62 92 82 106 122" fill="none" ${st(H,4)}/>`)+mechas(c,['M-122 52 C-136 76 -106 92 -118 124','M-96 60 C-104 84 -82 100 -88 134','M122 52 C136 76 106 92 118 124','M96 60 C104 84 82 100 88 134'],8))+'</g>';
 case'trancas':return[-1,1].map(k=>g(P_(`M${k*138-10} 128 L${k*140-14} 162 H${k*142+14} L${k*140+10} 128Z`,h,5)+[3,2,1,0].map(i=>`<ellipse cx="${k*(108+i*9)}" cy="${26+i*30}" rx="${25-i*2}" ry="21" fill="${F(h)}" ${st(h,5)}/>`+mechas(c,[`M${k*(108+i*9)-11} ${22+i*30} q10 12 20 0`],7)).join('')+`<circle cx="${k*139}" cy="134" r="12" fill="${F('#45CFC4')}" ${st('#45CFC4',5)}/>`,k*100,10)).join('');
 }return''}
function cabeloFrente(c){const h=c.cab,p=(d)=>P_(d,h),br=d=>RISCO||CHAPADO?'':`<path d="${d}" fill="none" stroke="${cla(h,.28)}" stroke-width="10" stroke-linecap="round" opacity=".8"/>`;
 // calota larga: costeleta pontuda dos dois lados, franja muda de um para outro
 const cap='M-86 40 L-110 -16 C-126 -96 -74 -132 -14 -124 C70 -142 128 -96 110 -16 L86 40 L76 -16 ';
 switch(c.tipo){
 case'espetado':return p('M-86 38 L-110 -14 C-124 -74 -96 -108 -66 -118 L-74 -146 L-38 -128 L-22 -162 L2 -130 L30 -156 L38 -124 C100 -122 124 -72 110 -14 L86 38 L76 -14 L52 -26 L34 -8 L14 -30 L-8 -8 L-30 -28 L-50 -10 L-76 -14Z')+br('M-72 -90 Q-46 -108 -14 -108');
 case'black':{const b=[];for(let i=0;i<9;i++)b.push([-84+i*21,-62-Math.sin(i/8*Math.PI)*22,20]);return cachos(b,h,5).replace(/stroke="[^"]+"/,`stroke="${F(h)}"`)+P_('M-104 -58 C-70 -122 70 -122 104 -58 L98 -36 C64 -96 -64 -96 -98 -36Z','#FF7DB0',5)+`<g transform="translate(66,-90)">${[0,72,144,216,288].map(a=>`<circle cx="${Math.cos(rd(a))*13}" cy="${Math.sin(rd(a))*13}" r="10" fill="${F('#FFF6DC')}" ${st('#FFFFFF',4)}/>`).join('')}<circle r="8" fill="${F('#FFC928')}"/></g>`}
 case'rabo':return p(cap+'Q62 -34 58 -52 Q0 4 -76 -14Z')+br('M-74 -84 Q-46 -108 -10 -104');
 case'channel':return p('M-84 70 C-114 40 -116 0 -110 -16 C-126 -96 -74 -132 0 -128 C74 -132 126 -96 110 -16 C116 0 114 40 84 70 L78 -18 L40 -14 L36 -28 L30 -14 L-22 -14 L-28 -28 L-34 -14 L-78 -18Z')+br('M-74 -84 Q-46 -108 -6 -106');
 case'liso':return espelha(c,p('M-84 78 C-112 40 -116 0 -110 -16 C-126 -96 -74 -130 0 -126 C74 -130 126 -96 110 -16 C116 0 112 40 84 78 L78 -10 Q66 -54 26 -72 Q-6 -20 -78 -8Z')+mechas(c,['M14 -84 Q-18 -38 -84 -22','M40 -88 Q82 -56 92 8 L90 50','M-98 -4 C-100 22 -96 40 -88 58','M60 -100 Q100 -70 102 -10'],8)+br('M-74 -80 Q-46 -106 -10 -104'))+(!c.laco?'':`<g transform="translate(74,-104) rotate(22)">${P_('M0 0 C-14 -26 -40 -28 -42 -4 C-42 22 -16 22 0 0 C14 -26 40 -28 42 -4 C42 22 16 22 0 0Z','#FF5B4D',5)}<circle r="10" fill="${F('#FF5B4D')}" ${st('#FF5B4D',5)}/></g>`);
 case'ondas':return espelha(c,p('M-82 62 C-116 50 -92 22 -110 -16 C-126 -96 -74 -130 -10 -124 C74 -134 126 -96 110 -16 C92 22 116 50 82 62 C68 40 86 14 74 -12 C74 -44 40 -34 34 -66 C14 -20 -34 -44 -46 -14 C-60 -26 -70 -18 -76 -10 C-88 20 -66 40 -82 62Z')+mechas(c,['M22 -82 C2 -46 -38 -58 -58 -32','M46 -92 C62 -56 88 -46 92 -8','M-96 -4 C-86 18 -100 34 -88 50','M94 6 C82 24 100 38 88 52'],8)+br('M-74 -82 Q-46 -108 -8 -104'));
 case'trancas':return p('M-88 34 L-110 -10 C-124 -90 -72 -126 0 -122 C72 -126 124 -90 110 -10 L88 34 Q82 -34 0 -80 Q-82 -34 -88 34Z')+(RISCO?'':`<path d="M0 -120 V-82" ${st(h,4)}/>`)+mechas(c,['M-14 -96 Q-76 -66 -94 2','M14 -96 Q76 -66 94 2','M34 -106 Q92 -84 104 -24'],8)+br('M-74 -72 Q-52 -98 -22 -104');
 case'cachinhos':return p('M-90 24 L-100 -20 C-108 -74 -92 -112 -58 -118 Q0 -130 58 -118 C92 -112 108 -74 100 -20 L90 24 L80 -28 Q0 -60 -80 -28Z')+cachos([[-62,-66,21],[-34,-84,25],[2,-90,27],[38,-84,25],[64,-66,21],[-46,-112,25],[-6,-124,28],[36,-116,26],[-16,-56,18],[22,-56,19]],h,5)+(RISCO?'':[[-44,-90],[-8,-100],[26,-88],[-26,-122],[18,-128]].map(q=>`<path d="M${q[0]} ${q[1]} q9 -13 20 -1 q2 9 -8 9" fill="none" stroke="${cla(h,.3)}" stroke-width="4.5" stroke-linecap="round"/>`).join(''));
 case'curto':return p('M-90 20 L-98 -20 C-106 -78 -92 -124 -58 -126 Q0 -140 58 -126 C92 -124 106 -78 98 -20 L90 20 L80 -30 Q70 -46 56 -44 Q0 -56 -56 -44 Q-70 -46 -80 -30Z')+br('M-66 -96 Q-40 -110 -6 -110');
 case'cachos':return cachos([[-90,-22,26],[90,-22,26],[-92,-62,30],[92,-62,30],[-64,-98,33],[64,-98,33],[-24,-116,33],[24,-118,33],[-54,-42,24],[-16,-50,25],[24,-44,26],[60,-46,22],[0,-80,46]],h)+(RISCO?'':[[-60,-84],[-10,-104],[44,-88],[14,-60],[-40,-50]].map(q=>`<path d="M${q[0]} ${q[1]} q8 -14 22 -4" fill="none" ${st(h,4)}/>`).join(''));
 case'topete':return p('M-86 36 L-106 -14 C-114 -62 -98 -88 -86 -94 C-92 -140 -20 -164 48 -146 C96 -140 130 -110 104 -84 C114 -60 112 -34 106 -14 L86 36 L78 -22 Q72 -44 54 -48 Q0 -34 -54 -56 Q-74 -44 -78 -22Z')+br('M-58 -106 Q-20 -138 36 -126');
 }}
const estrelaD=(r,n=5,k=.45)=>{let d='';for(let i=0;i<n*2;i++){const a=rd(i*180/n-90),q=i%2?r*k:r;d+=(i?'L':'M')+(Math.cos(a)*q).toFixed(1)+' '+(Math.sin(a)*q).toFixed(1)}return d+'Z'};
/* p: be/bd (braços) e pe/pd (pernas) = [ângulo1, ângulo2] a partir de "para baixo", + = direita; vira -1..1;
   boca: aberta|sorriso|o|grito|sapeca|dentes; olho: normal|susto|tonto|riso|bravo; pisca; sway; inclina; giraCab; mE/mD: 'aberta'|'fechada'; esticaB */
function medidas(c){return c.g?{q:-140,o:-248,hs:.84,a:52,l:62,lb:24,ob:40,base:46}:{q:-74,o:-152,hs:1,a:36,l:31,lb:22,ob:29,base:42}}
function Boneco(c,p={}){const m=medidas(c),be=p.be||[-24,-8],bd=p.bd||[24,8],pe=p.pe||[-5,-2],pd=p.pd||[5,2],v=p.vira||0,eb=p.esticaB||1,g=c.g||1,mc=c.jaq||c.roupa,longa=c.barbao||c.det=='moletom'||c.det=='jaqueta';let s=`<g transform="scale(${g})">`;
 const hx=v*7,hy=m.o-(c.g?60:70)+(p.cabY||0),cab=`translate(${hx},${hy}) rotate(${p.giraCab||0} 0 70) scale(${m.hs})`,tr=`rotate(${p.inclina||0} 0 ${m.q})`;
 const perna=(x,a)=>{const j=ang(x,m.q-4,a[0],m.l),e=ang(...j,a[1],m.l+3),k=.42,meio=[j[0]+(e[0]-j[0])*k,j[1]+(e[1]-j[1])*k];let r='';
  const d=`M${x} ${m.q-4} L${j} L${ang(...j,a[1],m.l-7)}`,calca=c.g&&!c.saia;
  r+=tubo(d,calca?c.baixo:c.pele,m.lb-(calca?0:2));
  if(!calca){r+=tubo(`M${ang(...j,a[1],c.g?36:16)} L${ang(...j,a[1],m.l-8)}`,'#FFFFFF',m.lb-2);if(!c.saia){const f=ang(x,m.q-4,a[0],m.l*.8);r+=`<path d="M${x} ${m.q-4} L${f}" stroke="${CT(c.baixo)}" stroke-width="${m.lb+22}"/><path d="M${x} ${m.q-4} L${ang(x,m.q-4,a[0],m.l*.8-(RISCO?4:5))}" stroke="${F(c.baixo)}" stroke-width="${m.lb+(RISCO?15:12)}"/>`}}
  return r+sapato([e[0],e[1]-4],p.pes?-a[1]*.75:0,c.tenis,p.pes?(v<0?-1:1):(x<0&&!v?-1:v<0?-1:1))};
 const braco=(x,a,tp,L)=>{const y=m.o+16,j=ang(x,y,a[0],m.a*eb),e=ang(...j,a[1],m.a*eb),d=`M${x} ${y} C${j} ${j} ${e}`;
  let r=tubo(d,longa?mc:c.pele,longa?m.lb+2:m.lb-3)+mao(e,a[1],c.pele,tp||'aberta',L);
  if(!longa){const l=c.g?44:36,w0=c.g?17:14,w1=c.g?25:23;r+=`<g transform="translate(${x},${y}) rotate(${-a[0]})">${P_(`M${-w0} -6 L${-w1} ${l} Q0 ${l+7} ${w1} ${l} L${w0} -6 Q0 -20 ${-w0} -6Z`,mc,5)}</g>`}
  return r};
 const cE=Math.abs(be[0])>95,cD=Math.abs(bd[0])>95,bE=()=>braco(-m.ob+4,be,p.mE,-1),bD=()=>braco(m.ob-4,bd,p.mD,1),longe=v>.4?'D':v<-.4?'E':'';
 s+=`<g transform="${tr}"><g transform="${cab}">${cabeloTras(c,p.sway||0,v)}</g>`+(!cE&&longe=='E'?bE():'')+(!cD&&longe=='D'?bD():'')+'</g>';
 s+=v<0?perna(-13,pe)+perna(13,pd):perna(13,pd)+perna(-13,pe);
 s+=`<g transform="${tr}">`+tubo(`M0 ${m.o-12} V${m.o+8}`,c.pele,20);
 // short/quadril
 if(!c.saia)s+=P_(`M${-m.base+7} ${m.q-22} L${-m.base+5} ${m.q+(c.g?8:4)} Q0 ${m.q+16} ${m.base-5} ${m.q+(c.g?8:4)} L${m.base-7} ${m.q-22}Z`,c.baixo,5);
 const o=m.o,b=m.q-(c.g?4:2),B=m.base,X=m.ob;
 const tor=c.saia?`M${-X} ${o+8} Q0 ${o-8} ${X} ${o+8} L${X+1} ${o+(b-o)*.55} L${B+24} ${b+(c.g?52:24)} Q0 ${b+(c.g?70:40)} ${-B-24} ${b+(c.g?52:24)} L${-X-1} ${o+(b-o)*.55}Z`:`M${-X} ${o+8} Q0 ${o-8} ${X} ${o+8} L${B-3} ${b} Q0 ${b+12} ${-B+3} ${b}Z`;
 const id='t'+c.id+(p.uid||'');s+=P_(tor,c.roupa,6);
 if(!RISCO){s+=`<clipPath id="${id}"><path d="${tor}"/></clipPath><g clip-path="url(#${id})">`;const my=o+(b-o)*.55;
 s+={raio:()=>`<path transform="translate(0,${my})" d="M6 -26 L-18 6 H-2 L-8 28 L18 -6 H2Z" fill="#FFD23F"/>`,
  tunica:()=>P_(`M-16 ${o-10} L-40 ${b+80} H40 L16 ${o-10}Z`,'#F4E3B8',5)+`<path d="M-80 ${my+16} Q0 ${my+30} 80 ${my+16}" stroke="#C98A3A" stroke-width="17" fill="none"/>`,
  flor:()=>[[-28,o+40],[22,o+26],[-6,o+88],[36,o+104],[-44,o+126],[2,o+142],[52,o+148]].map(q=>`<g transform="translate(${q})">${[0,72,144,216,288].map(a=>`<circle cx="${Math.cos(rd(a))*7}" cy="${Math.sin(rd(a))*7}" r="6" fill="#FFF"/>`).join('')}<circle r="4" fill="#FF7DB0"/></g>`).join(''),
  jardineira:()=>P_(`M-60 ${b+14} V${my+14} H-28 V${o+34} H28 V${my+14} H60 V${b+14}Z`,c.baixo,5)+`<path d="M-24 ${o+36} L-32 ${o-4} M24 ${o+36} L32 ${o-4}" stroke="${c.baixo}" stroke-width="13"/><circle cx="-22" cy="${o+44}" r="5" fill="#FFD23F"/><circle cx="22" cy="${o+44}" r="5" fill="#FFD23F"/>`,
  gola:()=>`<path d="M-24 ${o-4} Q0 ${o+26} 24 ${o-4}" fill="none" ${st(c.roupa,5)}/><path d="M-20 ${o-4} Q0 ${o+16} 20 ${o-4}" fill="none" stroke="${cla(c.roupa,.5)}" stroke-width="8"/>`,
  sete:()=>`<path d="M-24 ${o-4} L0 ${o+22} L24 ${o-4}" fill="none" stroke="#FFF" stroke-width="9"/><text y="${o+86}" text-anchor="middle" font-family="T" font-size="60" fill="#FFF">7</text>`,
  coracao:()=>`<path transform="translate(0,${my-10}) scale(1.35)" d="M0 14 C-26 -4 -14 -20 0 -8 C14 -20 26 -4 0 14Z" fill="#FFF"/><path d="M-80 ${b+20} Q0 ${b+36} 80 ${b+20}" stroke="#FFF" stroke-width="8" fill="none"/>`,
  bolso:()=>`<path d="M-26 ${o-2} Q0 ${o+30} 26 ${o-2}Z" fill="#FFF"/><path d="M-60 ${my+4} Q0 ${my+14} 60 ${my+4}" stroke="#FF5B4D" stroke-width="11" fill="none"/>`,
  listra:()=>[26,54,82].map(y=>`<path d="M-60 ${o+y} Q0 ${o+y+10} 60 ${o+y}" stroke="#FFF1D6" stroke-width="13" fill="none"/>`).join(''),
  moletom:()=>`<path d="M-26 ${b-6} L-20 ${my+10} H20 L26 ${b-6}Z" fill="${esc(c.roupa,.14)}" ${st(c.roupa,4)}/><path d="M-11 ${o} V${o+34} M11 ${o} V${o+28}" stroke="#FFF" stroke-width="5" stroke-linecap="round"/>`,
  jaqueta:()=>P_(`M-70 ${o-14} H-10 L-19 ${b+16} H-70Z`,c.jaq,5)+P_(`M70 ${o-14} H10 L19 ${b+16} H70Z`,c.jaq,5)}[c.det]()+`</g><path d="${tor}" fill="none" ${st(c.jaq||c.roupa,6)}/>`}
 if(!cE&&longe!='E')s+=bE();if(!cD&&longe!='D')s+=bD();
 s+=`<g transform="${cab}">${Cabeca(c,p)}</g>`+(cE?bE():'')+(cD?bD():'');
 return s+'</g></g>'}
function Cabeca(c,p={}){const P=c.pele,v=p.vira||0,f=v*21,O=p.olho||'normal';let s='';
 const orelha=(k,x)=>`<g transform="translate(${x},24)">${`<ellipse rx="23" ry="31" fill="${F(P)}" ${st(P,6)}/>`}${RISCO?'':`<path d="M${k*5} -14 q${k*11} 14 ${-k*2} 26" fill="none" ${st(P,4)}/>`}</g>`;
 const cobre=['channel','liso','ondas','black'].includes(c.tipo);if(v<.45&&(cobre||v>-.45))s+=orelha(1,98);if(v>-.45&&(cobre||v<.45))s+=orelha(-1,-98);
 s+=P_('M-92 -20 C-104 44 -64 82 0 83 C64 82 104 44 92 -20 C90 -92 -90 -92 -92 -20Z',P);
 if(c.barba&&!RISCO)s+=`<path d="M-93 14 C-92 60 -56 84 0 85 C56 84 92 60 93 14 C82 30 74 36 58 34 C40 26 -40 26 -58 34 C-74 36 -82 30 -93 14Z" fill="${c.cab}" opacity="${c.barba}"/>`;
 if(c.barbao)s+=P_('M-97 0 C-112 60 -86 116 -50 132 Q-34 158 -4 166 Q30 160 48 134 C86 116 112 60 97 0 C86 28 70 30 46 28 Q0 18 -46 28 C-70 30 -86 28 -97 0Z',c.cab,6)+`<path d="M-52 78 Q-46 108 -28 122 M52 78 Q46 108 28 122 M0 96 V136" fill="none" ${st(c.cab,4)}/>`;
 for(const k of[-1,1]){const x=k*37+f,y=12;
  if(!RISCO)s+=`<ellipse cx="${k*(c.barba?62:63)+f*.8}" cy="${c.barba?32:42}" rx="17" ry="11" fill="#FF6A6A" opacity="${c.barba?.25:.42}"/>`;
  const R1=RISCO?'#FFF':'#160E16';
  if(p.pisca===true||p.pisca===k||O=='riso')s+=`<path d="M${x-14} ${y+5} Q${x} ${y-14} ${x+14} ${y+5}" fill="none" stroke="${R1}" stroke-width="${SW(7)}" stroke-linecap="round"/>`;
  else if(O=='susto')s+=`<ellipse cx="${x}" cy="${y-4}" rx="21" ry="28" fill="${RISCO?AZUL:'#FFF'}" stroke="${R1}" stroke-width="4"/><circle cx="${x+v*6}" cy="${y}" r="6" fill="${R1}"/>`;
  else if(O=='tonto')s+=`<path d="M${x-13} ${y-13} L${x+13} ${y+13} M${x+13} ${y-13} L${x-13} ${y+13}" stroke="${R1}" stroke-width="7" stroke-linecap="round"/>`;
  else s+=`<ellipse cx="${x}" cy="${y}" rx="12" ry="14.5" fill="${R1}"/><circle cx="${x+4+v*2}" cy="${y-6}" r="4.4" fill="${RISCO?AZUL:'#FFF'}"/>`+(c.menina?`<path d="M${x+k*7} ${y-10} q${k*8} -2 ${k*15} -8" fill="none" stroke="${R1}" stroke-width="5" stroke-linecap="round"/>`:'');
  const br=O=='bravo'?[-17,-5]:O=='susto'?[-46,-42]:p.boca=='sapeca'?(k<0?[-14,-9]:[-24,-22]):[-20,-15],bc=RISCO?'#FFF':mix(c.cab,'#160E16',.35);
  s+=`<path d="M${x-k*12} ${y+br[0]+(O=='bravo'?8:0)} Q${x+k*2} ${y+br[0]-(O=='bravo'?1:7)} ${x+k*14} ${y+br[1]-(O=='bravo'?8:0)}" fill="none" stroke="${bc}" stroke-width="${SW(O=='bravo'?8:5.5)}" stroke-linecap="round"/>`;
  if(c.oculos)s+=`<circle cx="${x}" cy="${y}" r="29" fill="${RISCO?'none':'#FFF'}" fill-opacity=".1" ${st(c.oculos,4)}/><circle cx="${x}" cy="${y}" r="27" fill="none" stroke="${F(c.oculos)}" stroke-width="6"/>`+(k>0?`<path d="M${f-9} ${y-2} q9 -8 18 0" fill="none" stroke="${RISCO?'#FFF':c.oculos}" stroke-width="${SW(7)}"/>`:'')}
 if(c.sardas&&!RISCO)s+=[-1,1].map(k=>[[0,0],[10,5],[-8,6]].map(q=>`<circle cx="${k*55+f+q[0]}" cy="${33+q[1]}" r="2.6" fill="#D4743E"/>`).join('')).join('');
 s+=`<path d="M${f*1.15-5} 29 q5 5 10 0" fill="none" ${st(P,4.5)}/>`;
 const b=p.boca||'aberta',L=RISCO?'#FFF':'#8E2C5A',M={aberta:'M-25 41 Q0 46 25 39 C26 60 14 70 1 70 C-13 70 -25 60 -25 41Z',grito:'M-34 38 Q0 30 34 36 C38 66 20 78 1 78 C-20 78 -36 66 -34 38Z',o:'M0 42 C13 42 14 66 0 66 C-14 66 -13 42 0 42Z',dentes:'M-28 42 Q0 50 28 42 Q30 62 0 64 Q-30 62 -28 42Z'}[b],id='m'+c.id+(p.uid||'')+(RISCO?'r':'');
 if(M)s+=`<g transform="translate(${f*1.1},0)"><path d="${M}" fill="${RISCO?AZUL:b=='dentes'?'#FFF':'#96305F'}" stroke="${L}" stroke-width="4" stroke-linejoin="round"/>`+(RISCO?'':b=='dentes'?`<path d="M-14 45 V62 M0 47 V64 M14 45 V62 M-28 53 H28" stroke="#C9B8C6" stroke-width="3"/>`:`<clipPath id="${id}"><path d="${M}"/></clipPath><ellipse clip-path="url(#${id})" cx="2" cy="${b=='grito'?76:69}" rx="17" ry="13" fill="#FF6D9E"/>`)+'</g>';
 else s+=`<path transform="translate(${f*1.1},0)" d="${b=='sapeca'?'M-20 50 Q8 64 26 40':'M-20 46 Q0 62 20 46'}" fill="none" stroke="${RISCO?'#FFF':esc(P,.6)}" stroke-width="${SW(6)}" stroke-linecap="round"/>`;
 if(p.lingua)s+=`<g transform="translate(${f*1.1},58)">${p.lingua}</g>`;
 s+=`<g transform="translate(${v*7},0)">${cabeloFrente(c)}</g>`;
 if(p.fant)s+=`<g transform="translate(${v*7},0)">${FANT[p.fant]}</g>`;
 if(Math.abs(v)>=.45&&!cobre){const k=v>0?-1:1;s+=orelha(k,k*68)}
 return s}
const corre=(f,d=1)=>{const a=Math.sin(f),b=Math.cos(f);return{pe:[d*a*58,d*(a*58-14-Math.max(0,b)*82)],pd:[-d*a*58,d*(-a*58-14-Math.max(0,-b)*82)],be:[-d*a*62,d*(-a*62+80)],bd:[d*a*62,d*(a*62+80)],mE:'fechada',mD:'fechada',pes:1,inclina:d*10,vira:d,cabY:Math.abs(b)*-7}};
const PEGA=d=>d>0?{be:[80,95],bd:[92,84],mE:'aberta',mD:'aberta'}:{be:[-92,-84],bd:[-80,-95],mE:'aberta',mD:'aberta'};

// tiaras de bicho para as crianças imitarem
const FANT={
 leao:`<path d="M-104 -52 Q0 -168 104 -52" fill="none" stroke="#8F4312" stroke-width="20" stroke-linecap="round"/>`+cachos([[-108,-50,24],[-92,-88,26],[-62,-118,27],[-22,-134,27],[22,-134,27],[62,-118,27],[92,-88,26],[108,-50,24]],'#E0812F',5)+[-1,1].map(k=>`<circle cx="${k*78}" cy="-132" r="22" fill="#FFC65A" ${st('#FFC65A',5)}/><circle cx="${k*78}" cy="-130" r="10" fill="#E0812F"/>`).join(''),
 gato:`<path d="M-104 -52 Q0 -160 104 -52" fill="none" stroke="#6F63A8" stroke-width="12" stroke-linecap="round"/>`+[-1,1].map(k=>P_(`M${k*96} -66 L${k*92} -168 L${k*26} -118Z`,'#B9AEE6',5)+`<path d="M${k*84} -88 L${k*82} -140 L${k*48} -114Z" fill="#FFB3CF"/>`).join(''),
 cachorro:`<path d="M-104 -52 Q0 -160 104 -52" fill="none" stroke="#6B3A1E" stroke-width="12" stroke-linecap="round"/>`+[-1,1].map(k=>P_(`M${k*50} -122 C${k*110} -160 ${k*156} -90 ${k*140} -10 C${k*132} 22 ${k*100} 10 ${k*98} -30 C${k*96} -70 ${k*80} -90 ${k*50} -122Z`,'#9A5C34',5)).join(''),
 sapo:`<path d="M-104 -52 Q0 -160 104 -52" fill="none" stroke="#2F7F3A" stroke-width="12" stroke-linecap="round"/>`+[-1,1].map(k=>`<circle cx="${k*54}" cy="-138" r="34" fill="#74D163" ${st('#74D163',5)}/><circle cx="${k*54}" cy="-140" r="21" fill="#FFF"/><circle cx="${k*54}" cy="-138" r="10" fill="#160E16"/>`).join(''),
 tigre:`<path d="M-104 -52 Q0 -160 104 -52" fill="none" stroke="#6B3A1E" stroke-width="12" stroke-linecap="round"/>`+[-1,1].map(k=>`<circle cx="${k*74}" cy="-128" r="32" fill="#FF9E3D" ${st('#FF9E3D',5)}/><circle cx="${k*74}" cy="-126" r="16" fill="#FFF3DC"/><path d="M${k*30} -128 V-108 M${k*50} -116 V-98" stroke="#6B3A1E" stroke-width="8" stroke-linecap="round"/>`).join(''),
 coroa:P_('M-84 -92 L-100 -176 L-52 -138 L0 -196 L52 -138 L100 -176 L84 -92 Q0 -116 -84 -92Z','#FFD23F',6)+`<circle cx="-100" cy="-178" r="11" fill="#FF5B4D" ${st('#FF5B4D',4)}/><circle cx="0" cy="-198" r="12" fill="#45CFC4" ${st('#45CFC4',4)}/><circle cx="100" cy="-178" r="11" fill="#FF5B4D" ${st('#FF5B4D',4)}/><circle cx="0" cy="-130" r="10" fill="#FF5B4D"/><circle cx="-48" cy="-120" r="7" fill="#FFF"/><circle cx="48" cy="-120" r="7" fill="#FFF"/>`};
