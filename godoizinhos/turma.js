// Godoizinhos: os 10 personagens, desenhados por código. Pés em (0,0); para cima é negativo.
const LN='#2A1640';
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const mix=(a,b,k)=>{const x=hex(a),y=hex(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const esc=(c,k=.2)=>mix(c,'#3A1050',k),cla=(c,k=.3)=>mix(c,'#FFFFFF',k);
const O=(w=6)=>`stroke="${LN}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const TURMA=[
 {id:'ryan',nome:'Ryan',pele:'#F2B98C',cab:'#5A3220',olho:'#7A4A22',roupa:'#FF4D4D',baixo:'#2F6BE0',tenis:'#FFD02E',tipo:'espetado',det:'listra',esc:.88,fundo:'#FFC71F',sardas:1},
 {id:'rayane',nome:'Rayane',pele:'#8A5230',cab:'#2E1A1E',olho:'#4A2A16',roupa:'#FFC91F',baixo:'#FFC91F',tenis:'#FF5DA2',tipo:'black',det:'flor',menina:1,saia:1,esc:1,fundo:'#FF6FB0'},
 {id:'fernanda',nome:'Fernanda',pele:'#FBCFAE',cab:'#D4502A',olho:'#2E8B57',roupa:'#FFFFFF',baixo:'#2FAE66',tenis:'#FF8A2B',tipo:'rabo',det:'macacao',menina:1,esc:1.04,fundo:'#38C878',sardas:1},
 {id:'alessandra',nome:'Alessandra',pele:'#EDB48C',cab:'#241A34',olho:'#3D2B1F',roupa:'#A56BF0',baixo:'#5B3BB5',tenis:'#FFFFFF',tipo:'franja',det:'estrela',menina:1,oculos:'#FF4D7D',esc:1.06,fundo:'#A56BF0'},
 {id:'helena',nome:'Helena',pele:'#FFDCC2',cab:'#FFCB45',olho:'#2D8FD6',roupa:'#FF7FB6',baixo:'#FF7FB6',tenis:'#A56BF0',tipo:'ondas',det:'coracao',menina:1,saia:1,esc:.85,fundo:'#4FC3FF'},
 {id:'debora',nome:'Débora',pele:'#F8CBA6',cab:'#7B4524',olho:'#5B8C3A',roupa:'#1FC7BE',baixo:'#1FC7BE',tenis:'#FF4D4D',tipo:'liso',det:'laco',menina:1,saia:1,esc:.86,fundo:'#FF8A3C'},
 {id:'mayara',nome:'Mayara',pele:'#B9774A',cab:'#3A2018',olho:'#4A2A16',roupa:'#FF8A2B',baixo:'#3D5AFE',tenis:'#38C878',tipo:'trancas',det:'listra',menina:1,esc:.98,fundo:'#1FC7BE'},
 {id:'ailton',nome:'Ailton',pele:'#6E3F26',cab:'#1E1418',olho:'#3A2012',roupa:'#4CD137',baixo:'#26324F',tenis:'#FFFFFF',tipo:'alto',det:'numero',esc:1.1,fundo:'#FFD02E'},
 {id:'adriel',nome:'Adriel',pele:'#D9976A',cab:'#4A2A1A',olho:'#5A3A1C',roupa:'#2D8FE8',baixo:'#6B4A3A',tenis:'#FF4D4D',tipo:'cachos',det:'moletom',esc:.96,fundo:'#FF5A5A'},
 {id:'ruan',nome:'Ruan',pele:'#E3A578',cab:'#1C1626',olho:'#3D2B1F',roupa:'#FFFFFF',baixo:'#454B66',tenis:'#1FC7BE',tipo:'topete',det:'jaqueta',jaq:'#FF5A2B',fone:'#1FC7BE',esc:1.08,fundo:'#5A6BFF'}];
const rd=a=>a*Math.PI/180,ang=(x,y,a,l)=>[x+Math.sin(rd(a))*l,y+Math.cos(rd(a))*l];
// membro com 2 partes; ângulos a partir de "para baixo", positivo = direita
function membro(x,y,a1,a2,l1,l2,cor,w=24,manga,mcor){const j=ang(x,y,a1,l1),e=ang(...j,a2,l2),d=`M${x} ${y} L${j} L${e}`,m=manga?ang(x,y,a1,l1*manga):0;
 let s=`<path d="${d}" fill="none" ${O(w+12)}/><path d="${d}" fill="none" stroke="${cor}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 if(m)s+=`<path d="M${x} ${y} L${m}" stroke="${LN}" stroke-width="${w+22}" stroke-linecap="butt"/><path d="M${x} ${y} L${ang(x,y,a1,l1*manga-6)}" stroke="${mcor}" stroke-width="${w+10}"/>`;
 return{s,e,j}}
function mao(e,a,cor,aberta){let s='';const g=aberta?[-48,-16,16,48]:[];const f=g.map(k=>ang(...e,a+k,25));
 s+=f.map(q=>`<path d="M${e} L${q}" ${O(22)}/>`).join('')+`<circle cx="${e[0]}" cy="${e[1]}" r="${aberta?17:19}" fill="${cor}" ${O(6)}/>`+f.map(q=>`<path d="M${e} L${q}" stroke="${cor}" stroke-width="11" stroke-linecap="round"/>`).join('');return s}
const sapato=(e,a,cor)=>`<g transform="translate(${e}) rotate(${a})"><path d="M-19 -16 Q-22 16 -18 18 H40 Q46 -2 20 -6 L14 -18Z" fill="${cor}" ${O()}/><path d="M-20 13 H43" stroke="#FFF" stroke-width="9"/><path d="M-20 19 H43" ${O(5)}/><path d="M12 -8 L22 -2" ${O(4)}/></g>`;
function cabeloTras(c,sw){const h=c.cab,g=(s,x=0,y=-60)=>`<g transform="rotate(${sw} ${x} ${y})">${s}</g>`,p=d=>`<path d="${d}" fill="${esc(h,.18)}" ${O()}/>`;
 switch(c.tipo){
 case'black':{let b='';for(let i=0;i<13;i++){const a=(135+i*22.5);b+=`<circle cx="${Math.cos(rd(a))*96}" cy="${-34+Math.sin(rd(a))*92}" r="42"/>`}return g(`<g fill="${h}" ${O(12)}>${b}</g><g fill="${h}">${b}<circle cy="-34" r="100"/></g>`,0,0)}
 case'rabo':return g(p('M50 -84 C110 -150 190 -110 176 -20 C172 30 150 60 128 78 C136 30 110 -10 62 -44Z')+`<circle cx="66" cy="-70" r="17" fill="#FFC91F" ${O()}/>`,60,-70);
 case'franja':return g(p('M-98 -20 C-108 50 -106 120 -98 150 H98 C106 120 108 50 98 -20Z'));
 case'liso':return g(p('M-94 -30 C-108 40 -110 100 -112 138 Q-60 156 -30 138 H30 Q60 156 112 138 C110 100 108 40 94 -30Z'));
 case'ondas':return g(p('M-92 -40 C-130 -20 -96 20 -118 44 C-140 72 -102 86 -122 114 C-134 146 -76 160 -56 134 H56 C76 160 134 146 122 114 C102 86 140 72 118 44 C96 20 130 -20 92 -40Z'));
 case'trancas':return[-1,1].map(k=>g([0,1,2,3].map(i=>`<ellipse cx="${k*(104+i*7)}" cy="${20+i*31}" rx="${23-i*2}" ry="20" fill="${h}" ${O()}/>`).join('')+`<circle cx="${k*132}" cy="140" r="13" fill="#FFC91F" ${O()}/><path d="M${k*132-9} 150 Q${k*134} 184 ${k*136+9} 150Z" fill="${h}" ${O()}/>`,k*96,0)).join('');
 }return''}
function cabeloFrente(c){const h=c.cab,p=(d,x='')=>`<path d="${d}" fill="${h}" ${O()} ${x}/>`,br=d=>`<path d="${d}" fill="none" stroke="${cla(h,.38)}" stroke-width="8" stroke-linecap="round"/>`,topo='M-95 6 C-104 -62 -70 -104 0 -105 C70 -104 104 -62 95 6 ';
 switch(c.tipo){
 case'espetado':return p('M-93 4 C-100 -34 -94 -58 -82 -72 L-100 -106 L-56 -100 L-52 -140 L-12 -108 L16 -146 L36 -106 L82 -122 L76 -78 C96 -56 98 -28 93 4 L80 -8 Q80 -34 62 -44 L42 -26 L22 -50 L-2 -28 L-22 -50 L-48 -26 L-60 -44 Q-80 -34 -80 -8Z')+br('M-62 -76 Q-40 -92 -14 -92');
 case'black':return p('M-91 0 C-94 -60 -60 -98 0 -98 C60 -98 94 -60 91 0 Q70 -58 0 -60 Q-70 -58 -91 0Z','stroke-opacity="0"')+`<path d="M-88 -34 Q0 -104 88 -34 L86 -58 Q0 -130 -86 -58Z" fill="#FF5DA2" ${O()}/><circle cx="58" cy="-82" r="12" fill="#FFF" ${O(4)}/>`;
 case'rabo':return p(topo+'Q84 -30 66 -50 Q10 -20 -50 -58 Q-80 -40 -95 6Z')+br('M-60 -72 Q-30 -92 6 -92');
 case'franja':return p(topo+'L82 10 Q84 -10 78 -22 Q0 -34 -78 -22 Q-84 -10 -82 10Z')+br('M-64 -66 Q0 -92 64 -66');
 case'liso':return p(topo+'Q90 40 98 70 L78 74 Q86 -20 0 -74 Q-86 -20 -78 74 L-98 70 Q-90 40 -95 6Z')+br('M30 -84 Q64 -70 74 -40')+`<g transform="translate(-62,-78) rotate(-24)"><path d="M0 0 L-30 -18 V18Z M0 0 L30 -18 V18Z" fill="#FF4D4D" ${O()}/><circle r="9" fill="#FF4D4D" ${O(5)}/></g>`;
 case'ondas':return p(topo+'C84 26 116 40 96 68 C70 56 88 22 74 0 C78 -34 34 -36 14 -70 C-6 -34 -70 -40 -74 0 C-88 22 -70 56 -96 68 C-116 40 -84 26 -95 6Z')+br('M34 -82 Q62 -72 76 -46')+br('M-70 -52 Q-56 -76 -30 -84');
 case'trancas':return p(topo+'Q84 -40 0 -76 Q-84 -40 -95 6Z')+br('M-66 -60 Q-46 -82 -20 -88')+`<path d="M0 -104 V-78" ${O(4)}/>`;
 case'alto':return p('M-90 -2 C-96 -40 -92 -70 -88 -100 Q-92 -156 -40 -152 Q0 -164 40 -152 Q92 -156 88 -100 C92 -70 96 -40 90 -2 L80 -8 Q80 -44 66 -52 Q0 -62 -66 -52 Q-80 -44 -80 -8Z')+br('M-62 -122 Q-40 -136 -10 -134');
 case'cachos':{const b=[[-84,-34,28],[84,-34,28],[-74,-76,32],[74,-76,32],[-38,-106,34],[38,-106,34],[0,-116,34],[-46,-56,24],[46,-56,24],[0,-64,27]].map(v=>`<circle cx="${v[0]}" cy="${v[1]}" r="${v[2]}"/>`).join('');return`<g fill="${h}" ${O(12)}>${b}</g><g fill="${h}">${b}<ellipse cy="-84" rx="66" ry="28"/></g>`+br('M-60 -92 q8 -14 22 -10')+br('M-8 -128 q14 -8 24 4')+br('M52 -84 q14 -8 22 6')}
 case'topete':return p('M-91 2 C-98 -40 -88 -70 -74 -82 C-78 -128 -20 -150 40 -138 C88 -130 112 -98 92 -74 C98 -50 96 -20 91 2 L80 -6 Q82 -34 68 -48 Q10 -34 -56 -58 Q-78 -40 -80 -6Z')+br('M-46 -100 Q-6 -126 44 -114')+br('M-30 -78 Q10 -92 50 -84');
 }}
const estrelaD=(r,n=5,k=.45)=>{let d='';for(let i=0;i<n*2;i++){const a=rd(i*180/n-90),q=i%2?r*k:r;d+=(i?'L':'M')+(Math.cos(a)*q).toFixed(1)+' '+(Math.sin(a)*q).toFixed(1)}return d+'Z'};
// p: be/bd/pe/pd = [ângulo1, ângulo2] dos braços e pernas; vira (-1..1) lado do rosto; olha [x,y]; boca: sorriso|aberta|o|sapeca; sobr; pisca; sway; inclina; giraCab
function Boneco(c,p={}){
 const be=p.be||[-22,-8],bd=p.bd||[22,8],pe=p.pe||[-6,-3],pd=p.pd||[6,3],v=p.vira||0,ol=p.olha||[v*.6,0],P=c.pele,mang=c.det=='jaqueta'||c.det=='moletom'?1:.62,mc=c.jaq||c.roupa,ya=c.jaq?c.jaq:c.det=='moletom'?c.roupa:P;let s='';
 const cid='c'+c.id+(p.uid||'');
 const perna=(x,a,k)=>{const m=membro(x,-122,a[0],a[1],50,52,c.saia?P:P,24,c.saia?0:.8,c.baixo);return`${sapato([m.e[0],m.e[1]-1],(p.pes?-a[1]*.7:0),c.tenis)}`&&m.s+sapato([m.e[0],m.e[1]-1],p.pes?-a[1]*.8:0,c.tenis)};
 const braco=(x,a)=>{const m=membro(x,-196,a[0],a[1],54*(p.estica||1),54*(p.estica||1),ya,21,mang==1?0:mang,mc);return m.s+mao(m.e,a[1],P,p.maos!==0)};
 s+=`<g transform="rotate(${p.inclina||0} 0 -122)">`;
 const cab=`translate(${v*8},${-292+(p.cabY||0)}) rotate(${p.giraCab||0} 0 70)`;
 s+=`<g transform="${cab}">${cabeloTras(c,p.sway||0)}</g></g>`;
 s+=perna(-19,pe)+perna(19,pd)+`<g transform="rotate(${p.inclina||0} 0 -122)">`;
 const cimaE=Math.abs(be[0])>100,cimaD=Math.abs(bd[0])>100;if(!cimaE)s+=braco(-38,be);
 s+=`<path d="M-13 -222 V-196 H13 V-222Z" fill="${esc(P,.22)}" ${O()}/>`;
 const tor=c.saia?'M-36 -206 Q0 -196 36 -206 Q46 -170 40 -152 L70 -100 Q36 -84 0 -92 Q-36 -84 -70 -100 L-40 -152 Q-46 -170 -36 -206Z':'M-38 -206 Q0 -196 38 -206 Q48 -160 40 -112 Q0 -102 -40 -112 Q-48 -160 -38 -206Z';
 s+=`<clipPath id="${cid}"><path d="${tor}"/></clipPath><path d="${tor}" fill="${c.roupa}"/><g clip-path="url(#${cid})">`;
 const D={listra:()=>[-186,-160,-134].map(y=>`<path d="M-60 ${y} Q0 ${y+10} 60 ${y}" stroke="#FFF" stroke-width="11" fill="none"/>`).join(''),
  flor:()=>[[-20,-172],[22,-150],[-34,-120],[8,-110],[46,-112]].map(q=>`<g transform="translate(${q})">${[0,72,144,216,288].map(a=>`<circle cx="${Math.cos(rd(a))*7}" cy="${Math.sin(rd(a))*7}" r="6" fill="#FFF"/>`).join('')}<circle r="4.5" fill="#FF5DA2"/></g>`).join(''),
  macacao:()=>`<path d="M-50 -100 V-138 H-26 V-172 H26 V-138 H50 V-100Z" fill="${c.baixo}" ${O(5)}/><path d="M-22 -170 L-32 -212 M22 -170 L32 -212" stroke="${c.baixo}" stroke-width="12"/><circle cx="-20" cy="-163" r="5" fill="#FFC91F"/><circle cx="20" cy="-163" r="5" fill="#FFC91F"/><path d="M-14 -150 H14 V-136 Q0 -126 -14 -136Z" fill="${esc(c.baixo)}"/>`,
  estrela:()=>`<path transform="translate(0,-156)" d="${estrelaD(25)}" fill="#FFD84A"/>`,
  coracao:()=>`<path transform="translate(0,-166) scale(1.2)" d="M0 14 C-26 -4 -14 -20 0 -8 C14 -20 26 -4 0 14Z" fill="#FFF"/><path d="M-80 -104 Q0 -84 80 -104" stroke="#FFF" stroke-width="9" fill="none"/>`,
  laco:()=>`<path d="M-50 -152 H50" stroke="#FFF" stroke-width="12"/><path d="M-20 -206 Q0 -184 20 -206" stroke="#FFF" stroke-width="10" fill="none"/>`,
  numero:()=>`<text y="-138" text-anchor="middle" font-family="T" font-size="46" fill="#FFF">7</text>`,
  moletom:()=>`<path d="M-28 -140 H28 L36 -112 H-36Z" fill="${esc(c.roupa)}"/><path d="M-10 -198 V-172 M10 -198 V-176" stroke="#FFF" stroke-width="5" stroke-linecap="round"/>`,
  jaqueta:()=>`<path d="M-60 -214 H-14 L-20 -100 H-60Z M60 -214 H14 L20 -100 H60Z" fill="${c.jaq}" ${O(5)}/>`}[c.det];
 s+=D()+`<path d="M34 -210 Q28 -150 32 -90 H80 V-210Z" fill="${LN}" opacity=".1"/></g><path d="${tor}" fill="none" ${O()}/>`;
 if(!cimaD)s+=braco(38,bd);
 return s+`<g transform="${cab}">${Cabeca(c,p)}</g>${cimaE?braco(-38,be):''}${cimaD?braco(38,bd):''}</g>`}
function Cabeca(c,p={}){const P=c.pele,v=p.vira||0,ol=p.olha||[v*.6,0],f=v*20,id='h'+c.id+(p.uid||'');let s='';
 s+=[-1,1].map(k=>`<ellipse cx="${k*90-v*10}" cy="14" rx="17" ry="21" fill="${P}" ${O()}/><path d="M${k*91-v*10} 6 q${k*7} 8 0 16" fill="none" stroke="${esc(P,.4)}" stroke-width="4" stroke-linecap="round"/>`).join('');
 const F='M-88 -8 C-90 -96 90 -96 88 -8 C92 44 52 84 0 86 C-52 84 -92 44 -88 -8Z';
 s+=`<path d="${F}" fill="${P}" ${O()}/><clipPath id="${id}"><path d="${F}"/></clipPath><g clip-path="url(#${id})"><path d="M-100 20 C-80 90 80 90 100 20 V110 H-100Z" fill="${esc(P,.22)}" opacity=".55" transform="translate(0,26)"/><path d="M-100 -52 Q0 -22 100 -52 V-100 H-100Z" fill="${esc(P,.3)}" opacity=".5"/></g>`;
 for(const k of[-1,1]){const x=k*35+f,y=4,w=1-Math.max(0,k*v)*.14;
  s+=`<ellipse clip-path="url(#${id})" cx="${k*60+f*.7}" cy="42" rx="15" ry="10" fill="#FF4D6D" opacity=".38"/>`;
  if(p.pisca===true||p.pisca===k)s+=`<path d="M${x-22} ${y+8} Q${x} ${y-20} ${x+22} ${y+8}" fill="none" ${O(8)}/>`;
  else{const ix=x+ol[0]*10*w,iy=y+3+ol[1]*13;s+=`<ellipse cx="${x}" cy="${y}" rx="${26*w}" ry="33" fill="#FFF" ${O(5)}/><circle cx="${ix}" cy="${iy}" r="${p.susto?11:17}" fill="${c.olho}"/><circle cx="${ix}" cy="${iy}" r="${p.susto?6:10.5}" fill="#160B22"/><circle cx="${ix+6}" cy="${iy-7}" r="${p.susto?3:6}" fill="#FFF"/><circle cx="${ix-6}" cy="${iy+7}" r="2.6" fill="#FFF" opacity=".8"/><path d="M${x-26*w} ${y-10} Q${x} ${y-46} ${x+26*w} ${y-10}" fill="none" ${O(8)}/>`}
  if(c.menina)s+=`<path d="M${x+k*24*w} ${y-12} l${k*13} -9 M${x+k*20*w} ${y-22} l${k*10} -12" ${O(5)}/>`;
  const b=p.sobr=='sapeca'?[k<0?6:-10,k<0?8:-6]:p.susto?[-12,-k*0]:p.sobr=='brava'?[4,12]:[-2,-12];
  s+=`<path d="M${x-k*18} ${-46+b[0]+b[1]} Q${x+k*4} ${-58+b[0]} ${x+k*24} ${-46+b[0]}" fill="none" stroke="${mix(c.cab,LN,.45)}" stroke-width="9" stroke-linecap="round"/>`;
  if(c.oculos)s+=`<rect x="${x-34}" y="${y-36}" width="68" height="74" rx="30" fill="#FFF" fill-opacity=".12" stroke="${LN}" stroke-width="14"/><rect x="${x-34}" y="${y-36}" width="68" height="74" rx="30" fill="none" stroke="${c.oculos}" stroke-width="7"/>`}
 s+=`<path d="M${f*1.25-8} 33 Q${f*1.25+v*6} 44 ${f*1.25+9} 33" fill="none" stroke="${esc(P,.5)}" stroke-width="6" stroke-linecap="round"/>`;
 if(c.sardas)s+=[-1,1].map(k=>[[0,0],[10,5],[-8,7]].map(q=>`<circle cx="${k*50+f+q[0]}" cy="${32+q[1]}" r="2.8" fill="${esc(P,.45)}"/>`).join('')).join('');
 const bx=f*1.1,B=p.boca||'aberta',D={aberta:`M-31 50 Q0 60 31 50 Q30 82 0 83 Q-30 82 -31 50Z`,o:`M0 50 C16 50 17 82 0 82 C-17 82 -16 50 0 50Z`}[B];
 if(D)s+=`<g transform="translate(${bx},-2)"><clipPath id="b${id}"><path d="${D}"/></clipPath><path d="${D}" fill="#7A1230"/><g clip-path="url(#b${id})">${B=='aberta'?`<rect x="-34" y="46" width="68" height="16" fill="#FFF"/>`:''}<ellipse cx="2" cy="84" rx="19" ry="13" fill="#FF6B86"/></g><path d="${D}" fill="none" ${O(5)}/></g>`;
 else s+=`<path transform="translate(${bx},0)" d="${B=='sapeca'?'M-20 58 Q8 72 26 48':'M-26 52 Q0 74 26 52'}" fill="none" ${O(7)}/>`;
 s+=cabeloFrente(c);
 if(c.fone)s+=`<path d="M-98 6 C-112 -168 112 -168 98 6" fill="none" ${O(20)}/><path d="M-98 6 C-112 -168 112 -168 98 6" fill="none" stroke="${c.fone}" stroke-width="10"/>`+[-1,1].map(k=>`<rect x="${k*100-17}" y="-14" width="34" height="56" rx="16" fill="${c.fone}" ${O()}/>`).join('');
 return s}
const corre=(f,k=1)=>{const a=Math.sin(f),b=Math.cos(f);return{pe:[a*52*k,a*52*k-12-Math.max(0,b)*80],pd:[-a*52*k,-a*52*k-12-Math.max(0,-b)*80],be:[-a*58,-a*58+82],bd:[a*58,a*58+82],pes:1,inclina:9,vira:1,maos:0}};
const SEGURA={be:[-125,-200],bd:[125,200],estica:2.1,maos:1}; // braços de borracha segurando algo na cabeça
