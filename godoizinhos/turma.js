// Turma dos Godoizinhos, desenhada por código. Pés em (0,0), para cima é negativo.
// Marca da família: o mesmo topetinho na cabeça de todos (e no G da logo).
const esc=(h,k=.62)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.substr(i,2),16)*k).toString(16).padStart(2,'0')).join('');
const ln=(c,w=5)=>`stroke="${esc(c)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const TURMA=[
 {id:'dodo',nome:'Dodô',nota:'DÓ',cor:'#FF4B5C',pele:'#8A5533',cab:'#3A2320',tipo:'curto'},
 {id:'rebeca',nome:'Rebeca',nota:'RÉ',cor:'#FF9330',pele:'#F6BE95',cab:'#C4512D',tipo:'cachos',vestido:1},
 {id:'miguel',nome:'Miguel',nota:'MI',cor:'#FFD02E',pele:'#FFD5B0',cab:'#7A4A2A',tipo:'tigela',oculos:1},
 {id:'fafa',nome:'Fafá',nota:'FÁ',cor:'#3FC760',pele:'#A86B42',cab:'#2C2030',tipo:'puffs',vestido:1},
 {id:'solzinho',nome:'Solzinho',nota:'SOL',cor:'#38C6F4',pele:'#FFDDBF',cab:'#F2B43C',tipo:'bebe',esc:.8},
 {id:'lala',nome:'Lalá',nota:'LÁ',cor:'#4C7BF3',tipo:'ovelha',pele:'#5B4A5E',cab:'#FFFFFF',esc:.88},
 {id:'simao',nome:'Simão',nota:'SI',cor:'#A25BEA',tipo:'burro',pele:'#A9A3B8',cab:'#54496B',esc:.95}];
// p: braco 0 (baixo) a 1 (alto), agacha 0..1, boca 0..1, pisca bool, gira graus
function Godoi(c,p={}){
 const b=p.braco??.15,q=p.agacha??0,bo=p.boca??.5,dy=q*26,bicho=c.tipo=='ovelha'||c.tipo=='burro',Y=-228+dy,P=c.pele,id=c.id+(p.uid||'');
 let s='';
 const topete=(cor,x=0,y=Y-84)=>`<path d="M${x-13} ${y+14} Q${x-6} ${y-30} ${x+36} ${y-44} Q${x+40} ${y-8} ${x+15} ${y+16}Z" fill="${cor}" ${ln(cor=='#FFFFFF'?'#C9C4DA':cor)}/>`;
 // cabelo de trás
 const bola=(x,y,r,cor=c.cab)=>`<circle cx="${x}" cy="${Y+y}" r="${r}" fill="${cor}" ${ln(cor=='#FFFFFF'?'#C9C4DA':cor)}/>`;
 if(c.tipo=='cachos')s+=[[-92,-30,38],[92,-30,38],[-106,20,38],[106,20,38],[-92,68,36],[92,68,36]].map(v=>bola(...v)).join('');
 if(c.tipo=='puffs')s+=bola(-92,-68,46)+bola(92,-68,46);
 if(c.tipo=='burro')s+=[-1,1].map(k=>`<g transform="translate(${k*52},${Y-62}) rotate(${k*(16+q*22)})"><ellipse cy="-48" rx="24" ry="62" fill="${P}" ${ln(P)}/><ellipse cy="-44" rx="11" ry="40" fill="#F3B5C8"/></g>`).join('');
 // pernas
 const cp=bicho?P:c.tipo=='bebe'?c.cor:P,pe=bicho?esc(P,.6):c.tipo=='bebe'?'#FFFFFF':esc(c.cor,.72);
 for(const k of[-1,1])s+=`<path d="M${k*27} ${-60+dy} L${k*(29+q*10)} -14" stroke="${esc(cp)}" stroke-width="35" stroke-linecap="round"/><path d="M${k*27} ${-60+dy} L${k*(29+q*10)} -14" stroke="${cp}" stroke-width="25" stroke-linecap="round"/><path d="M${k*(29+q*10)-23} 0 q0 -27 23 -27 t23 27Z" fill="${pe}" ${ln(pe)}/>`;
 // rabo e corpo
 const cc=c.tipo=='ovelha'?'#FFFFFF':c.tipo=='burro'?P:c.cor;
 if(c.tipo=='ovelha')s+=[[-48,96,34],[48,96,34],[-56,136,34],[56,136,34],[-22,156,34],[22,156,34]].map(v=>bola(v[0],v[1],v[2],'#FFFFFF')).join('')+`<ellipse cy="${Y+120}" rx="56" ry="48" fill="#FFF"/>`;
 else s+=c.vestido?`<path d="M-42 ${-160+dy} Q0 ${-174+dy} 42 ${-160+dy} L80 ${-58+dy} Q62 ${-42+dy} 40 ${-54+dy} Q20 ${-40+dy} 0 ${-53+dy} Q-20 ${-40+dy} -40 ${-54+dy} Q-62 ${-42+dy} -80 ${-58+dy}Z" fill="${cc}" ${ln(cc)}/>`:`<path d="M-44 ${-160+dy} Q0 ${-174+dy} 44 ${-160+dy} Q66 ${-100+dy} 57 ${-56+dy} Q0 ${-34+dy} -57 ${-56+dy} Q-66 ${-100+dy} -44 ${-160+dy}Z" fill="${cc}" ${ln(cc)}/>`;
 if(c.tipo=='burro')s+=`<ellipse cy="${-88+dy}" rx="36" ry="34" fill="#D9D4E4"/>`;
 // peito: nota musical da cor clara (crianças) ou lenço (bichos)
 if(!bicho)s+=`<g transform="translate(-3,${-94+dy})" fill="#FFFFFF"><ellipse cx="-7" cy="13" rx="13" ry="10" transform="rotate(-20 -7 13)"/><path d="M0 14 V-26 Q22 -20 20 0 Q14 -10 6 -10 V14Z"/></g>`;
 // braços
 for(const k of[-1,1]){const a=(k<0&&p.braco2!=null?p.braco2:b),an=(100-a*165)*Math.PI/180,x0=k*46,y0=-140+dy,x1=x0+k*Math.cos(an)*66+k*14,y1=y0+Math.sin(an)*66,mx=(x0+x1)/2+k*14,my=(y0+y1)/2+10,m=c.tipo=='bebe'||!bicho?c.cor:P,d=`M${x0} ${y0} Q${mx} ${my} ${x1} ${y1}`;
  s+=`<path d="${d}" fill="none" stroke="${esc(m)}" stroke-width="35" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${m}" stroke-width="25" stroke-linecap="round"/><circle cx="${x1}" cy="${y1}" r="19" fill="${bicho?esc(P,.75):P}" ${ln(P)}/>`}
 if(bicho)s+=`<path d="M-52 ${-152+dy} Q0 ${-118+dy} 52 ${-152+dy} L46 ${-134+dy} Q24 ${-116+dy} 12 ${-114+dy} L0 ${-84+dy} L-12 ${-114+dy} Q-24 ${-116+dy} -46 ${-134+dy}Z" fill="${c.cor}" ${ln(c.cor)}/>`;
 // cabeça
 s+=`<g transform="rotate(${p.gira||0},0,${-150+dy})">`;
 if(c.tipo=='ovelha'){s+=[-1,1].map(k=>`<ellipse cx="${k*100}" cy="${Y+6}" rx="36" ry="19" transform="rotate(${k*(22-q*30)} ${k*100} ${Y+6})" fill="${P}" ${ln(P)}/>`).join('')+[[-70,-34,38],[70,-34,38],[-38,-68,40],[38,-68,40],[0,-80,40],[-78,14,34],[78,14,34]].map(v=>bola(...v)).join('')+`<ellipse cy="${Y-22}" rx="78" ry="62" fill="#FFF"/>`}
 else if(!bicho)s+=[-1,1].map(k=>`<circle cx="${k*101}" cy="${Y+16}" r="19" fill="${P}" ${ln(P)}/>`).join('');
 const rx=c.tipo=='ovelha'?74:104,ry=c.tipo=='ovelha'?70:88,hy=c.tipo=='ovelha'?Y+14:Y;
 s+=`<clipPath id="k${id}"><ellipse cy="${hy}" rx="${rx}" ry="${ry}"/></clipPath><ellipse cy="${hy}" rx="${rx}" ry="${ry}" fill="${P}"/>`;
 if(c.tipo=='burro')s+=`<g clip-path="url(#k${id})"><ellipse cy="${Y+66}" rx="84" ry="52" fill="#E9E4F0"/></g>`;
 const fr={curto:`M-120 ${Y-10} Q-92 ${Y-16} -84 ${Y-42} Q0 ${Y-62} 84 ${Y-42} Q92 ${Y-16} 120 ${Y-10} V${Y-120} H-120Z`,
  tigela:`M-120 ${Y+8} L-88 ${Y+4} Q-88 ${Y-26} -70 ${Y-34} Q-20 ${Y-22} 26 ${Y-38} Q64 ${Y-30} 76 ${Y-28} Q88 ${Y-20} 88 ${Y+4} L120 ${Y+8} V${Y-120} H-120Z`,
  cachos:`M-120 ${Y+10} Q-86 ${Y+2} -84 ${Y-22} Q-56 ${Y-18} -44 ${Y-44} Q-16 ${Y-28} 6 ${Y-48} Q30 ${Y-26} 52 ${Y-42} Q62 ${Y-16} 84 ${Y-22} Q88 ${Y+2} 120 ${Y+10} V${Y-120} H-120Z`,
  puffs:`M-120 ${Y-6} Q-60 ${Y-20} 0 ${Y-66} Q60 ${Y-20} 120 ${Y-6} V${Y-120} H-120Z`}[c.tipo];
 if(fr)s+=`<g clip-path="url(#k${id})"><path d="${fr}" fill="${c.cab}"/><path d="M-62 ${Y-62} Q-30 ${Y-80} 4 ${Y-78}" fill="none" stroke="#FFF" stroke-opacity=".22" stroke-width="9" stroke-linecap="round"/></g>`;
 if(c.tipo=='bebe')s+=`<path d="M-104 ${Y-4} A104 88 0 0 1 104 ${Y-4} Q60 ${Y-46} 0 ${Y-46} Q-60 ${Y-46} -104 ${Y-4}Z" fill="${c.cor}"/>`;
 s+=`<ellipse cy="${hy}" rx="${rx}" ry="${ry}" fill="none" ${ln(P)}/>`;
 if(c.tipo=='puffs')s+=[-1,1].map(k=>`<ellipse cx="${k*78}" cy="${Y-58}" rx="10" ry="17" transform="rotate(${k*-40} ${k*78} ${Y-58})" fill="${c.cor}" ${ln(c.cor)}/>`).join('');
 s+=topete(c.cab,c.tipo=='ovelha'?0:0,c.tipo=='ovelha'?Y-112:Y-84);
 if(c.tipo=='burro')s+=`<path d="M-34 ${Y-82} Q0 ${Y-40} 34 ${Y-82} Q0 ${Y-98} -34 ${Y-82}Z" fill="${c.cab}"/>`;
 // rosto
 const ex=c.tipo=='ovelha'?28:43,ey=hy+(c.tipo=='burro'?-14:6),claro=c.tipo=='ovelha';
 for(const k of[-1,1]){
  s+=p.pisca?`<path d="M${k*ex-17} ${ey+4} Q${k*ex} ${ey-18} ${k*ex+17} ${ey+4}" fill="none" stroke="${claro?'#FFF':'#2A1B2E'}" stroke-width="8" stroke-linecap="round"/>`:
   (claro?`<ellipse cx="${k*ex}" cy="${ey}" rx="21" ry="26" fill="#FFF"/>`:'')+`<ellipse cx="${k*ex}" cy="${ey}" rx="15" ry="21" fill="#2A1B2E"/><circle cx="${k*ex+5}" cy="${ey-8}" r="6.5" fill="#FFF"/><circle cx="${k*ex-5}" cy="${ey+9}" r="3.2" fill="#FFF"/>`;
  s+=`<ellipse cx="${k*(ex+25)}" cy="${ey+29}" rx="15" ry="9.5" fill="#FF6F8B" opacity=".5"/>`;
  if(c.oculos)s+=`<circle cx="${k*ex}" cy="${ey}" r="33" fill="#FFF" fill-opacity=".16" stroke="#2F6FD0" stroke-width="8"/>`}
 if(c.oculos)s+=`<path d="M-10 ${ey-3} Q0 ${ey-10} 10 ${ey-3}" fill="none" stroke="#2F6FD0" stroke-width="8"/>`;
 if(c.tipo=='burro')s+=[-1,1].map(k=>`<ellipse cx="${k*17}" cy="${ey+38}" rx="6" ry="8" fill="${esc(P)}"/>`).join('');
 const my=hy+(c.tipo=='burro'?38:34),mw=c.tipo=='ovelha'?17:23,mh=8+bo*32;
 s+=`<clipPath id="m${id}"><path d="M${-mw} ${my} Q0 ${my+7} ${mw} ${my} Q${mw} ${my+mh} 0 ${my+mh} Q${-mw} ${my+mh} ${-mw} ${my}Z"/></clipPath><g clip-path="url(#m${id})"><rect x="-40" y="${my-5}" width="80" height="60" fill="#8B1E3B"/><ellipse cy="${my+mh}" rx="17" ry="12" fill="#FF7C93"/>${c.tipo=='bebe'?`<rect x="-6" y="${my}" width="12" height="11" rx="3" fill="#FFF"/>`:`<rect x="-30" y="${my-4}" width="60" height="11" fill="#FFF"/>`}</g>`;
 return s+'</g>';
}
