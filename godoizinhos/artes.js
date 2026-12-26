// Artes paradas do canal: foto de perfil e capa do clipe. Usa os desenhos de turma.js, bichos.js, clipe.js e clipe2.js.
const raioSol=(cx,cy,c,n=16,o=.5)=>`<g fill="${c}" opacity="${o}">${[...Array(n).keys()].map(i=>{const a=i/n*6.283,b=a+3.1416/n;return`<path d="M${cx} ${cy} L${cx+Math.cos(a)*2600} ${cy+Math.sin(a)*2600} L${cx+Math.cos(b)*2600} ${cy+Math.sin(b)*2600}Z"/>`}).join('')}</g>`;
const titulo=(s,x,y,f,c='#FFE92E',r=0)=>`<g transform="translate(${x},${y}) rotate(${r})" font-family="T" font-size="${f}" text-anchor="middle" stroke-linejoin="round"><text y="${f*.09}" fill="#0B2C7A" stroke="#0B2C7A" stroke-width="${f*.3}">${s}</text><text fill="#FFF" stroke="#FFF" stroke-width="${f*.27}">${s}</text><text fill="${c}" stroke="#D3202B" stroke-width="${f*.11}" paint-order="stroke">${s}</text></g>`;
const placa=(x,y,e)=>`<g transform="translate(${x},${y}) scale(${e})"><path d="${OV}" fill="none" stroke="#FFF" stroke-width="42" stroke-linejoin="round"/></g>`+logo(x,y,e,()=>'');
const ARTES={
 perfil:{w:1080,h:1080,f(){const p=(n,x,y,e,q)=>pes(n,x,y,e,{uid:'pf'+n,boca:'aberta',...q});return`<rect width="1080" height="1080" fill="#29B5F2"/>`+raioSol(540,470,'#6FD3FB')
  +p('debora',256,752,1.47,{giraCab:-7,sway:4,be:[-20,-8],bd:[20,8]})+p('helena',824,752,1.47,{giraCab:7,sway:-4,be:[-20,-8],bd:[20,8]})+p('ryan',540,704,1.54,{boca:'grito'})+placa(540,774,.91)}},
 capa:{w:1920,h:1080,f(){return campo(1,{y:800})+raioSol(960,560,'#FFF',18,.16)+arca(1000,820,1.17,{jan:[bi('leao',0,60,.6,{boca:.7}),bi('gato',0,60,.6,{boca:.6}),bi('cachorro',0,60,.6,{boca:.6})]})
  +sombra(1560,1020,230,.18)+bi('elefante',1560,1015,1.7,{tromba:20,trL:1.1,boca:.6,olho:'riso',be:[-40,-20],bd:[40,20]})
  +[['debora',270],['helena',1070],['ryan',670]].map(([n,x])=>sombra(x,1045,150,.18)+pes(n,x,1040,n=='ryan'?1.62:1.55,{uid:'cp',boca:'grito',olho:n=='helena'?'riso':'',be:[-116,-158],bd:[116,158],giraCab:n=='debora'?-6:n=='helena'?6:0})).join('')
  +titulo('QUEM VEM PRA ARCA?',1130,172,124,'#FFE92E',-2)+placa(222,158,.42)}},
 'capa-vertical':{w:1080,h:1920,f(){return`<g transform="translate(-420,560)">${campo(1,{y:800})}</g><rect width="1080" height="562" fill="#4DBDF5"/>`+raioSol(540,1100,'#FFF',18,.16)+nuvD(880,420,1,'#FFF')+arca(540,1370,.82,{jan:[bi('leao',0,60,.6,{boca:.7}),bi('elefante',0,60,.6,{}),bi('gato',0,60,.6,{boca:.6})]})
  +[['debora',215],['helena',865],['ryan',540]].map(([n,x])=>sombra(x,1585,130,.18)+pes(n,x,1580,n=='ryan'?1.6:1.4,{uid:'cv',boca:'grito',olho:n=='helena'?'riso':'',be:[-116,-158],bd:[116,158],giraCab:n=='debora'?-6:n=='helena'?6:0})).join('')
  +titulo('QUEM VEM',540,590,158,'#FFE92E',-2)+titulo('PRA ARCA?',540,780,158,'#FFE92E',-2)+placa(540,290,.56)}}};
window.arte=n=>{clipe(20);nA=0;nG=0;const a=ARTES[n];S.setAttribute('width',a.w);S.setAttribute('height',a.h);S.setAttribute('viewBox',`0 0 ${a.w} ${a.h}`);S.innerHTML=`<defs>${DEFB}${DEFS}</defs>`+a.f();return[a.w,a.h]};
