// ===================== A CASA DO DUDU · EPISÓDIO 1 "A CHEGADA" =====================
// falas (índice em J.falas): 0 Casa abertura · 1-3 Dudu chega/sofá/confess. · 4 Casa · 5 Rayssa · 6 Dudu · 7 Rayssa · 8 Dudu confess. · 9 Gabriel · 10 Rayssa · 11 Gabriel
// 12 Dudu coxinha · 13 Gabriel shhh · 14 Lari · 15 Casa · 16 Lari · 17 Dudu · 18 Murilo · 19 Dudu · 20 Murilo · 21 Casa · 22 Murilo corram · 23 Rayssa camas · 24-25 Dudu
// 26 Rayssa · 27 Gabriel dormindo · 28 Rayssa · 29 Lari · 30 Dudu confess. noite · 31 Casa gancho · 32 Dudu no chão
const SC=0.7;
const HEMI=new THREE.HemisphereLight('#ffffff','#9a8a7a',1.4);S.add(HEMI);
const SOL=new THREE.DirectionalLight('#fff4e0',1.3);SOL.position.set(-8,20,10);S.add(SOL);
const FILL=new THREE.PointLight('#ffe2c8',0.7,5,1.5);CAM.add(FILL);S.add(CAM);
// teto de todos os cômodos (forro claro por dentro) e laje/telhado por fora
const FORRO=toon({map:tex(256,256,(x,w,h)=>{x.fillStyle='#f7f1e8';x.fillRect(0,0,w,h);x.strokeStyle='rgba(180,160,140,0.35)';x.lineWidth=3;for(let i=0;i<=w;i+=64){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}},[15,6])});
box(30.4,0.14,12.4,FORRO,-2,2.67,3,0.03);
box(31.0,0.16,13.0,toon('#c8604a'),-2,2.82,3,0.04);box(31.0,0.3,0.2,toon('#a84a3a'),-2,3.05,-3.4,0.02);box(31.0,0.3,0.2,toon('#a84a3a'),-2,3.05,9.4,0.02);box(0.2,0.3,13.0,toon('#a84a3a'),-17.4,3.05,3,0.02);box(0.2,0.3,13.0,toon('#a84a3a'),13.4,3.05,3,0.02);
for(const [x,z] of [[-0.5,1.6],[9,1.0],[-12.5,0],[7.6,7],[0,7],[-12.5,6]])cyl(0.35,0.35,0.04,toon('#fffbe8'),x,2.59,z,0.01);
const CEU_DIA=new THREE.Color('#8fd0f2'),CEU_NOITE=new THREE.Color('#0b0f2a');
const LUZCONF=S.children.filter(o=>o.isPointLight&&o.color.getHexString()==='ff6ad8')[0];
// janela do quarto doce (a "cama da janela")
const JAN=new THREE.MeshBasicMaterial({color:'#bfe8ff'});plano(JAN,1.6,1.0,-16.9,1.55,-1.9,Math.PI/2);
for(const y of [1.03,2.07])box(0.06,0.07,1.7,madeira,-16.88,y,-1.9,0.01);for(const z of [-2.75,-1.05,-1.9])box(0.06,1.1,0.07,madeira,-16.88,1.55,z,0.01);
// porta da geladeira (abre pra frente)
const GEL=new THREE.Group();GEL.position.set(12.9,0,-2.0);S.add(GEL);GEL.rotation.y=Math.PI;
box(1.0,2.05,0.06,toon('#ff6aa8'),0.5,1.05,-0.03,0.02,GEL);box(0.05,0.55,0.05,branco,0.88,1.2,-0.08,0.008,GEL);
plano(new THREE.MeshBasicMaterial({map:tex(128,256,(x,w,h)=>{x.fillStyle='#f4fbff';x.fillRect(0,0,w,h);x.fillStyle='#cfe4ee';for(let i=1;i<5;i++)x.fillRect(0,i*50,w,5);
  const C=['#e84a3a','#f2c84a','#6ac86a','#ff8a3a','#a86ae8','#3a8ae8'];for(let i=0;i<14;i++){x.fillStyle=C[i%6];const r=i%5;x.fillRect(8+((i*37)%96),r*50+18,18,30)}})}),0.92,1.95,12.4,1.05,-2.035);
// pacotinhos de salgadinho na cama da janela
const SALG=new THREE.Group();S.add(SALG);for(let k=0;k<7;k++){const b=box(0.16,0.04,0.22,toon(['#f2c84a','#e84a3a','#3a8ae8','#ff8a3a'][k%4]),-15.9+Math.cos(k*2.1)*0.42,0.6,-1.9+Math.sin(k*1.7)*0.6,0.006,SALG);b.rotation.y=k}
// travesseiro do Dudu no chão
const TRAV=box(0.55,0.1,0.32,toon('#ffffff'),-12.6,0.05,-0.07,0.01);TRAV.visible=false;
// celular que voa (confiscado)
const CELV=new THREE.Group();S.add(CELV);box(0.07,0.13,0.012,toon('#ff9ad8'),0,0,0,0.006,CELV);CELV.visible=false;
// ---------------- PERSONAGENS ----------------
const xadrez=tex(128,128,(x,w,h)=>{x.fillStyle='#ece4d6';x.fillRect(0,0,w,h);x.fillStyle='rgba(150,140,130,0.4)';x.fillRect(0,40,w,26);x.fillRect(40,0,26,h);x.fillStyle='rgba(170,80,70,0.65)';x.fillRect(0,92,w,8);x.fillRect(92,0,8,h)},[3,3]);
function criar(o,fx){const P=pessoa(o);P.G.scale.setScalar(SC);P.G.rotation.order='YXZ';if(fx)fx(P);P.G.visible=false;return P}
const DUDU=criar({pele:'#b07a52',roupaMat:toon({map:xadrez}),calca:'#b9bcc2',cabelo:'#1f1610',cabeloTipo:'bagunca',oculos:true,tenis:'#2a2420'},P=>{
  const cam=toon('#a7dad3');box(0.2,0.64,0.06,cam,0,1.12,0.235,0.012,P.G).rotation.x=-0.05;for(const s of [-1,1])box(0.04,0.66,0.07,toon('#d8cfc0'),s*0.12,1.12,0.235,0.006,P.G);
  for(const b of P.bracos)cyl(0.072,0.072,0.07,cam,0,-0.58,0,0.012,b,10)});
const RAY=criar({pele:'#e0a878',roupa:'#8a3ad0',calca:'#2a2a44',cabelo:'#4a2414',cabeloTipo:'coque',tenis:'#ffffff'},P=>{
  box(0.15,0.19,0.02,branco,0.11,1.28,0.255,0.008,P.G);box(0.11,0.03,0.025,toon('#e84a7a'),0.11,1.33,0.262,0,P.G);
  for(const s of [-1,1]){const c=box(0.018,0.32,0.018,toon('#e84a3a'),s*0.07,1.33,0.25,0,P.G);c.rotation.z=s*0.3}
  const ap=cyl(0.03,0.03,0.1,dourado,0,1.17,0.275,0.008,P.G);ap.rotation.z=Math.PI/2;
  const rb=ball(0.12,toon('#4a2414'),0,-0.02,-0.4,0.015,P.HD);rb.scale.set(0.9,1.7,0.9);
  const pr=new THREE.Group();pr.position.set(0,-0.72,0.1);P.bracos[1].add(pr);box(0.3,0.4,0.025,madeira,0,0,0,0.01,pr);box(0.26,0.34,0.01,branco,0,-0.02,0.016,0,pr);
  box(0.12,0.04,0.03,toon('#c0c0c8'),0,0.19,0.016,0.004,pr);for(let k=0;k<4;k++)box(0.18,0.012,0.005,preto,0,0.08-k*0.06,0.023,0,pr)});
const GAB=criar({pele:'#8a5a3a',roupa:'#e8302a',calca:'#2a3a6a',cabelo:'#141010',tenis:'#f2c03a'},P=>{
  P.tronco.scale.set(1.3,1,1.25);P.bracos.forEach((b,i)=>b.position.x=(i?1:-1)*0.38);
  const gola=new THREE.Mesh(new THREE.TorusGeometry(0.17,0.03,8,24),branco);gola.rotation.x=Math.PI/2;gola.position.y=1.52;P.G.add(gola);
  cyl(0.372,0.372,0.07,branco,0,0.16,0,0.008,P.HD);
  const cx=new THREE.Group();cx.position.set(0.15,0.82,-0.33);cx.rotation.x=-0.5;P.G.add(cx);const co=new THREE.Mesh(new THREE.ConeGeometry(0.075,0.18,12),toon('#e0902a'));co.position.y=0.1;cx.add(co);
  const ci=new THREE.Mesh(new THREE.ConeGeometry(0.09,0.21,12),INK);ci.position.y=0.1;cx.add(ci);ball(0.08,toon('#e0902a'),0,0,0,0.012,cx);P.coxinha=cx});
{const n=new THREE.Mesh(new THREE.PlaneGeometry(0.3,0.3),new THREE.MeshBasicMaterial({map:tex(128,128,(x,w,h)=>{x.font='900 96px Inter';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ffffff';x.fillText('10',w/2,h/2+6)}),transparent:true}));n.position.set(0,1.2,-0.34);n.rotation.y=Math.PI;GAB.G.add(n)}
const LARI=criar({pele:'#f2cfae',roupa:'#ff5ab8',calca:'#6a8ad0',cabelo:'#f0c858',tenis:'#ffffff'},P=>{
  const cab=toon('#f0c858');box(0.64,0.7,0.2,cab,0,-0.22,-0.2,0.015,P.HD);for(const s of [-1,1])box(0.1,0.55,0.14,cab,s*0.34,-0.2,0.08,0.012,P.HD);
  for(const s of [-1,1]){const o=ball(0.1,toon('#2a2a30'),s*0.13,0.33,0.16,0.01,P.HD);o.scale.set(1,0.6,0.4);o.rotation.x=-0.6}
  const ce=new THREE.Group();ce.position.set(0,-0.78,0.03);ce.rotation.x=0.9;P.bracos[0].add(ce);box(0.12,0.22,0.02,toon('#ff9ad8'),0,0,0,0.008,ce);
  box(0.1,0.19,0.005,new THREE.MeshBasicMaterial({color:'#7ad0ff'}),0,0,0.012,0,ce);P.cel=ce});
const MUR=criar({pele:'#e8b896',roupa:'#ffffff',calca:'#3a4a6a',cabelo:'#c0582a',oculos:true,tenis:'#5a3a2a',sardas:true},P=>{
  for(const s of [-1,1])box(0.2,0.42,0.03,branco,s*0.13,0.62,0.22,0.01,P.G);box(0.13,0.3,0.03,toon('#8ab8e8'),0,1.32,0.25,0.006,P.G);
  const gb=new THREE.Group();gb.position.set(0,1.53,0.24);P.G.add(gb);for(const s of [-1,1]){const c=new THREE.Mesh(new THREE.ConeGeometry(0.06,0.12,4),toon('#e83a3a'));c.rotation.z=s*Math.PI/2;c.position.x=s*0.06;gb.add(c)}ball(0.03,toon('#c82a2a'),0,0,0,0.006,gb);
  const ca=new THREE.Group();ca.position.set(0,-0.74,0.08);P.bracos[1].add(ca);box(0.17,0.25,0.035,toon('#5a5a68'),0,0,0,0.01,ca);
  const tela=new THREE.Mesh(new THREE.PlaneGeometry(0.14,0.065),new THREE.MeshBasicMaterial({map:tex(128,64,(x,w,h)=>{x.fillStyle='#b8e0a0';x.fillRect(0,0,w,h);x.fillStyle='#1a2a1a';x.font='900 46px Inter';x.textAlign='right';x.textBaseline='middle';x.fillText('98%',w-8,h/2+3)})}));
  tela.position.set(0,0.07,0.019);ca.add(tela);for(let i=0;i<3;i++)for(let j=0;j<3;j++)box(0.03,0.025,0.01,toon('#e8e8f0'),-0.045+i*0.045,-0.01-j*0.04,0.02,0,ca);P.calc=ca});
const TODOS=[DUDU,RAY,GAB,LARI,MUR];
const NOME=new Map([[DUDU,'Dudu'],[RAY,'Rayssa'],[GAB,'Gabriel'],[LARI,'Lari'],[MUR,'Murilo']]);
const LIVRES=new Map([[DUDU,[0,1]],[RAY,[0]],[GAB,[0,1]],[LARI,[1]],[MUR,[0]]]);
// ---------------- MOVIMENTO ----------------
const ang=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
const wrap=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a};
const P2=(x,z)=>V(x,0,z);
function zera(){for(const P of TODOS){P.G.visible=false;P.G.position.set(0,0,0);P.G.rotation.set(0,0,0);P.pernas.forEach(p=>p.rotation.set(0,0,0));
    P.bracos[0].rotation.set(0,0,0.1);P.bracos[1].rotation.set(0,0,-0.1);P.HD.rotation.set(0,0,0);P.palp.forEach(p=>p.visible=false);P.BOCA.scale.set(1.2,0.35,0.6)}
  RAY.bracos[1].rotation.set(-0.8,0,-0.15);MUR.bracos[1].rotation.set(-0.9,0,-0.1);TRAV.visible=false;CELV.visible=false}
function por(P,x,z,ry=0,y=0){P.G.visible=true;P.G.position.set(x,y,z);P.G.rotation.y=ry}
function trilha(P,pts,t0,vel,t,corre=false){
  let L=0;const seg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);L+=d}
  let s=cl((t-t0)*vel,0,L);const movendo=t>t0&&(t-t0)*vel<L;let i=0;while(i<seg.length-1&&s>seg[i]){s-=seg[i];i++}
  const a=pts[i],b=pts[i+1],u=seg[i]?cl(s/seg[i]):1;P.G.visible=true;P.G.position.set(lerp(a[0],b[0],u),0,lerp(a[1],b[1],u));P.G.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]);
  if(movendo){const f=corre?14:8,am=corre?0.8:0.5;P.pernas.forEach((p,k)=>p.rotation.x=am*Math.sin(t*f+k*Math.PI));
    for(const k of LIVRES.get(P))P.bracos[k].rotation.x=-am*0.8*Math.sin(t*f+k*Math.PI);P.G.position.y=(corre?0.05:0.02)*Math.abs(Math.sin(t*f))}
  return {chegou:!movendo&&t>=t0,movendo,fim:t0+L/vel}}
function cabeca(P){P.G.updateMatrixWorld(true);const w=V(0,0,0);P.HD.getWorldPosition(w);return w}
function olhar(P,alvo,k=1){const c=cabeca(P);const d=wrap(ang(c,alvo)-P.G.rotation.y);P.HD.rotation.y=cl(d,-1.2,1.2)*k}
function vira(P,alvo,k=1){const a=ang(P.G.position,alvo);P.G.rotation.y=P.G.rotation.y+wrap(a-P.G.rotation.y)*k}
function gesto(P,t){const a=amp(NOME.get(P),t);if(a<0.05)return a;const ph=NOME.get(P).length;
  for(const k of LIVRES.get(P))P.bracos[k].rotation.set(-0.35-0.4*Math.abs(Math.sin(t*3.1+k*1.7+ph)),0,(k?-1:1)*(0.15+0.1*Math.sin(t*2.3+k)));return a}
function boca(P,t){const a=amp(NOME.get(P),t),ph=NOME.get(P).length*0.37;P.BOCA.scale.set(1.2+a*0.3,0.35+a*1.6,0.6);
  if(!P.dorme)P.palp.forEach(p=>p.visible=((t+ph)%3.7)<0.12);else P.palp.forEach(p=>p.visible=true);
  P.HD.rotation.x+=0.035*Math.sin(t*1.3+ph);P.HD.rotation.z+=0.035*Math.sin(t*1.7+ph)}
function deitado(P,x,zp,y=0.74){P.G.visible=true;P.G.position.set(x,y,zp);P.G.rotation.set(-Math.PI/2,0,0);P.bracos[0].rotation.set(0,0,0.25);P.bracos[1].rotation.set(0,0,-0.25);P.dorme=true}
const maoBoca=(P,k)=>P.bracos[k].rotation.set(-2.2,0,k?-0.47:0.47);
// ---------------- CÂMERAS ----------------
const CAM01={l:'CAM 01 · SALA',e:V(-0.9,2.5,4.85),g:V(-0.4,0.5,-0.4)};
const CAM02={l:'CAM 02 · SALA',e:V(4.6,2.45,-2.6),g:V(-1.4,0.45,2.8)};
const CAM03={l:'CAM 03 · COZINHA',e:V(5.4,2.45,4.6),g:V(10.6,0.55,-1.0)};
const CAM03B={l:'CAM 03 · COZINHA',e:V(12.6,2.45,4.6),g:V(10.4,0.6,-1.0)};
const CAM04={l:'CAM 04 · QUARTO DOCE',e:V(-8.4,2.45,2.6),g:V(-13.0,0.35,-1.0)};
const CAM05={l:'CAM 05 · CORREDOR',e:V(-7,2.45,8.6),g:V(-7,0.4,-0.8)};
const CAM06={l:'CAM 06 · QUARTO DO LÍDER',e:V(9.6,2.45,5.4),g:V(5.4,0.5,8)};
const CAM09={l:'CAM 09 · PISCINA',e:V(6.5,3.6,-14.5),g:V(-1,0,-7)};
function cam(c,t,o={}){return {tipo:'cam',label:c.l,eye:c.e.clone(),tg:(o.tg||c.g.clone()).add(V(0.35*Math.sin(t*0.33),0,0.2*Math.cos(t*0.27))),fov:o.fov||64,...o}}
const FORA=[-0.5,-4.6];
const E=k=>J.eventos[k];
const PORTAS=()=>[E('entrada')+0.45,E('rayssa_entra')-0.15,E('gabriel'),E('lari')-0.05,E('murilo')-0.05];
let NOITE=false;
function cena(t){
  // 1. abertura: casa vazia nas câmeras
  if(t<E('titulo')){const L=[CAM09,CAM02,CAM03,CAM06];return cam(L[Math.min(3,Math.floor(t/3.36))],t)}
  // 2. título: drone por cima da casa
  if(t<E('entrada')){const u=(t-E('titulo'))/(E('entrada')-E('titulo'));const a=-2.35+u*0.8;return {tipo:'drone',eye:V(-1+30*Math.sin(a),18-3*u,-2+30*Math.cos(a)),tg:V(-1.5,0,-1.5),fov:46}}
  // 3. o Dudu chega (primeira pessoa)
  if(t<E('sofa')){const t0=E('entrada');const w=sm(t0+1.0,t0+2.8,t);const eye=V(-0.5,1.41,lerp(-5.4,0.4,w));eye.y+=0.03*Math.abs(Math.sin(t*9))*(w>0&&w<1?1:0);
    const tg=V(-0.5,1.1,4);const o=FI(1);tg.lerp(V(-5,1.7,2.5),sm(o+0.3,o+1.2,t)*(1-sm(o+1.5,o+2.3,t)));tg.lerp(V(4,1.7,2.8),sm(o+1.7,o+2.5,t));
    return {tipo:'pov',eye,tg,fov:64}}
  // 4. pulando no sofá
  if(t<E('conf1')){por(DUDU,-0.5,3.72,Math.PI);const j=Math.abs(Math.sin((t-E('sofa'))*5.2));DUDU.G.position.y=0.5+0.38*j;
    DUDU.bracos[0].rotation.set(-2.6+0.5*j,0,0.35);DUDU.bracos[1].rotation.set(-2.6+0.5*j,0,-0.35);DUDU.pernas.forEach(p=>p.rotation.x=-0.35*(1-j));olhar(DUDU,CAM02.e,0.6);
    return cam(CAM02,t,{tg:V(-0.8,0.7,3.2),fov:52})}
  // 5. confessionário
  if(t<E('rayssa'))return conf(t,false,false);
  // 6. a Coordenadora
  if(t<E('conf2')){const t0=E('rayssa_entra');const r=trilha(RAY,[FORA,[-0.5,0.2]],t0,2.4,t);RAY.G.visible=t>t0-0.2;if(r.chegou)vira(RAY,P2(-0.5,1.6));
    gesto(RAY,t);por(DUDU,-0.5,1.6,Math.PI);if(RAY.G.visible)olhar(DUDU,cabeca(RAY));
    if(t>t0-0.1&&t<t0+0.5)maoBoca(RAY,0);   // apito
    const co=sm(FI(7)-0.1,FI(7)+0.3,t)*(1-sm(FF(7)-0.2,FF(7)+0.3,t));if(co>0)RAY.bracos[0].rotation.set(-1.5+0.3*Math.sin(t*10),0,0.3);
    if(t>FI(6)-0.2&&t<FF(6)+0.3){DUDU.bracos[0].rotation.set(-0.5,0,0.7);DUDU.bracos[1].rotation.set(-0.5,0,-0.7)}
    const ca=FI(5)+4.5,cb=FI(6)-0.15;
    if(t>ca&&t<cb)return cam(CAM02,t,{tg:V(-0.5,0.6,0.9),fov:46});
    const tg=V(-0.5,1.0,-3).lerp(cabeca(RAY),sm(t0+0.3,t0+1.2,t));return {tipo:'pov',eye:V(-0.5,1.41,1.6),tg,fov:58}}
  // 7. confessionário (cochichando)
  if(t<E('gabriel'))return conf(t,false,true);
  // 8. o Gabigol
  if(t<E('coxinha')){const t0=E('gabriel'),ge=E('geladeira');
    const g=trilha(GAB,[FORA,[-0.5,-1.0],[4.4,1.0],[6.2,1.0],[10.6,0.3],[11.75,-0.6],[11.75,-1.3]],t0+0.15,4.4,t,true);gesto(GAB,t);
    if(t<t0+3.4){por(RAY,-1.7,1.0,0);olhar(RAY,cabeca(GAB));por(DUDU,0.7,2.1,Math.PI);olhar(DUDU,cabeca(GAB));return cam(CAM01,t)}
    if(g.chegou)GAB.G.rotation.y=Math.PI;
    if(t>ge-0.1&&t<FI(11)-0.2){GAB.bracos[1].rotation.set(-1.4,0,0.15);GAB.HD.rotation.x=0.15}
    const r=trilha(RAY,[[5.4,1.0],[9.4,0.5]],ge+0.05,3.0,t);RAY.G.visible=t>ge+0.05;if(r.chegou)vira(RAY,GAB.G.position);gesto(RAY,t);
    if(t>ge+0.05&&t<ge+0.55)maoBoca(RAY,0);else if(t>FI(10)+0.3&&t<FF(10))RAY.bracos[0].rotation.set(-1.5,0,0.05);
    const vr=sm(FI(10)+0.5,FI(10)+1.0,t);if(vr>0){const a=ang(GAB.G.position,RAY.G.position);GAB.G.rotation.y=Math.PI+wrap(a-Math.PI)*vr}
    const d=trilha(DUDU,[[5.4,1.6],[7.4,1.2]],ge+0.6,1.8,t);DUDU.G.visible=t>ge+0.6;if(d.chegou){vira(DUDU,GAB.G.position);olhar(DUDU,cabeca(GAB))}
    return cam(CAM03B,t,{fov:58})}
  // 9. a coxinha no bolso (primeira pessoa)
  if(t<E('lari')){por(GAB,11.75,-1.3,Math.PI);GAB.HD.rotation.x=0.15;GAB.bracos[1].rotation.set(-1.3,0,0.15);
    const sh=FI(13);const v=sm(sh-0.35,sh+0.05,t);GAB.G.rotation.y=Math.PI+Math.PI*v;if(v>0.5){maoBoca(GAB,0);GAB.HD.rotation.x=0;GAB.bracos[1].rotation.set(0,0,-0.1)}gesto(GAB,t);if(v>0.5)maoBoca(GAB,0);
    GAB.G.updateMatrixWorld(true);const pk=V(0,0,0);GAB.coxinha.getWorldPosition(pk);
    const z=sm(FI(12)-0.2,FI(12)+0.8,t)*(1-v);const tg=pk.clone().lerp(cabeca(GAB),v);tg.y+=0.02*Math.sin(t*1.3);
    return {tipo:'pov',eye:V(11.55,1.41,0.35),tg,fov:58-24*z}}
  // 10. a Influencer
  if(t<E('murilo')){const t0=E('lari'),voo=E('celular')+1.4;const l=trilha(LARI,[FORA,[-0.5,0.2]],t0+0.1,1.8,t);if(l.chegou)vira(LARI,P2(1.4,1.6),sm(l.fim,l.fim+0.5,t));
    LARI.cel.visible=t<voo;if(t<voo)LARI.bracos[0].rotation.set(-2.0,0,0.3);
    por(DUDU,1.4,1.6,ang(P2(1.4,1.6),LARI.G.position));olhar(DUDU,cabeca(LARI));por(RAY,-2.4,1.4,ang(P2(-2.4,1.4),LARI.G.position));olhar(RAY,cabeca(LARI));
    gesto(LARI,t);if(t<voo)LARI.bracos[0].rotation.set(-2.0,0,0.3);
    if(t>voo-0.05){LARI.G.updateMatrixWorld(true);const p=V(0,0,0);LARI.cel.getWorldPosition(p);const u=sm(voo,voo+1.3,t);CELV.visible=u<1;CELV.position.copy(p).add(V(0,4.5*u*u,0));CELV.rotation.set(t*6,t*9,0);
      const up=sm(voo+0.1,voo+0.5,t)*(1-sm(FF(16)-0.2,FF(16)+0.4,t));if(up>0){LARI.bracos[0].rotation.set(-2.9*up,0,0.3);LARI.bracos[1].rotation.set(-2.9*up,0,-0.3);LARI.HD.rotation.x=-0.4*up}}
    const cA=t0+3.0,cB=E('celular')-0.2,cC=FI(17)-0.2;
    if(t>cA&&t<cB){LARI.G.updateMatrixWorld(true);const p=V(0,0,0);LARI.cel.getWorldPosition(p);const h=cabeca(LARI);LARI.cel.visible=false;
      const ry=LARI.G.rotation.y;return {tipo:'cel',eye:h.clone().add(V(Math.sin(ry)*0.95,0.12,Math.cos(ry)*0.95)),tg:h.clone().add(V(0,-0.05,0)),fov:62}}
    if(t>=cC){if(t>FI(17)){LARI.HD.rotation.x=0.2;LARI.bracos[0].rotation.set(0,0,0.4);LARI.bracos[1].rotation.set(0,0,-0.4)}return {tipo:'pov',eye:V(1.4,1.41,1.6),tg:cabeca(LARI).add(V(0,-0.1,0)),fov:56}}
    return cam(CAM01,t,{fov:54})}
  // 11. o Professor Pardal
  if(t<E('corrida')){const t0=E('murilo'),tr=E('tropeca');const m=trilha(MUR,[FORA,[-0.5,-0.4]],t0+0.1,1.6,t);if(m.chegou&&t<tr)vira(MUR,P2(1.8,2.0),sm(m.fim,m.fim+0.5,t));
    por(DUDU,1.8,2.0,0);vira(DUDU,MUR.G.position);por(RAY,-2.4,1.4,0);vira(RAY,MUR.G.position);por(LARI,-1.7,2.3,0);vira(LARI,MUR.G.position);
    gesto(MUR,t);if(t>t0+0.6&&t<t0+1.5)MUR.bracos[0].rotation.set(-2.4,0,0.45);
    const sh=sm(FI(18)+6.3,FI(18)+6.8,t)*(1-sm(tr-0.4,tr,t));if(sh>0)MUR.bracos[1].rotation.set(lerp(-0.9,-1.55,sh),0,-0.1);
    // tropeço
    if(t>=tr){const w=sm(tr,tr+0.4,t);MUR.G.position.set(lerp(-0.5,-0.2,w),0,lerp(-0.4,0.1,w));MUR.G.rotation.y=ang(P2(-0.5,-0.4),P2(1.8,2.0));
      const q=sm(tr+0.35,tr+0.7,t)*(1-sm(FI(20)+1.2,FI(20)+2.0,t));MUR.G.rotation.x=1.5*q;MUR.G.position.y=0.13*q;if(q>0.5){MUR.bracos[0].rotation.set(-2.8,0,0.3);MUR.bracos[1].rotation.set(-2.8,0,-0.3);MUR.HD.rotation.x=-0.7*sm(FI(20)-0.4,FI(20),t)}
      if(t>tr+0.4&&t<tr+0.9)MUR.pernas[0].rotation.x=-0.6}
    for(const P of [DUDU,RAY,LARI])olhar(P,cabeca(MUR));
    if(t<t0+4.9)return cam(CAM01,t,{fov:56});
    if(t<tr)return {tipo:'pov',eye:V(1.8,1.41,2.0),tg:cabeca(MUR).add(V(0,-0.15,0)).lerp(V(1.0,0.75,1.2),sh*0.6),fov:56-10*sh};
    if(t<tr+1.3)return cam(CAM02,t,{tg:V(0.4,0.4,1.0),fov:50});
    return {tipo:'pov',eye:V(1.8,1.41,2.0),tg:cabeca(MUR).add(V(0,0.1,0)),fov:58}}
  // 12. a corrida dos quartos
  if(t<E('quarto')){const t0=E('corrida'),go=FF(22)-0.5;const meio=[[-5.3,1.2],[-7.3,1.2],[-7.3,0.0],[-8.7,0.0]];
    const G1=trilha(GAB,[[5.6,1.0],[2.8,0.4]],t0+0.1,1.6,t);if(G1.chegou&&t<go+0.1){vira(GAB,MUR.G.position);if(t<FI(22))GAB.bracos[0].rotation.set(-2.0-0.3*Math.abs(Math.sin(t*6)),0,0.45)}
    const corre=[[MUR,[-0.2,0.1],go,4.2,[[-10.6,1.3]]],[GAB,[2.8,0.4],go+0.1,5.6,[[-14.5,-0.6],[-15.6,-1.0]]],[RAY,[-2.4,1.4],go+0.4,4.2,[[-12.5,1.6]]],[LARI,[-1.7,2.3],go+0.55,4.0,[[-14.0,1.4]]],[DUDU,[1.8,2.0],go+0.75,4.2,[[-12.5,-0.25]]]];
    for(const [P,ini,s,v,fim] of corre){if(t<s){if(P!==GAB||G1.chegou)por(P,ini[0],ini[1],P.G.rotation.y);vira(P,MUR.G.position);continue}
      const r=trilha(P,[ini,...meio,...fim],s,v,t,true);if(r.chegou&&P===GAB){deitado(GAB,-15.9,-0.95)}else if(r.chegou)vira(P,P2(-12.5,0.6))}
    if(t<go)gesto(MUR,t);
    const vz=sm(FI(21),FI(21)+0.4,t)*(1-sm(FF(21),FF(21)+0.4,t));if(vz>0)for(const P of TODOS)P.HD.rotation.x=-0.4*vz;
    if(t>FI(22)-0.2&&t<go)for(const P of [DUDU,RAY,LARI,GAB])olhar(P,cabeca(MUR));
    SALG.visible=t>go+3.0;
    const c0=E('correm');
    if(t<FI(22)-0.2)return cam(CAM01,t,{fov:60});
    if(t<c0)return {tipo:'pov',eye:V(1.8,1.41,2.0),tg:MUR.G.visible?cabeca(MUR):V(-5,1,1),fov:56};
    if(t<c0+1.2)return cam(CAM02,t,{tg:V(-2.5,0.5,1.6),fov:64});
    if(t<c0+2.4)return cam(CAM05,t,{tg:V(-7.2,0.4,0.2),fov:56});
    return cam(CAM04,t,{fov:66})}
  // 13. no quarto: a Rayssa distribui as camas
  SALG.visible=t<E('noite');
  if(t<E('noite')){const gc=E('gabriel_cama'),lb=E('lari_briga');
    deitado(GAB,-15.9,-0.95);por(RAY,-12.5,1.6,Math.PI);por(MUR,-10.6,1.3,0);vira(MUR,P2(-12.5,0.6));por(LARI,-14.0,1.4,0);vira(LARI,P2(-12.5,0.6));por(DUDU,-12.5,-0.25,0);
    gesto(RAY,t);
    if(t<gc){olhar(MUR,cabeca(RAY));olhar(LARI,cabeca(RAY));
      const ap=sm(FI(23)+1.0,FI(23)+1.4,t)*(1-sm(FF(23)-0.3,FF(23),t));if(ap>0)RAY.bracos[0].rotation.set(-1.45,0,lerp(0.1,-0.5,sm(FI(23)+2.6,FI(23)+3.4,t)));
      const qu=sm(FI(26)-0.1,FI(26)+0.2,t);if(qu>0){RAY.bracos[0].rotation.set(0.25,0,1.0*qu);RAY.bracos[1].rotation.set(0.25,0,-1.0*qu);RAY.HD.rotation.x=-0.2*qu}
      const ch=sm(FI(24)-0.2,FI(24)+0.1,t)*(1-sm(FF(24)+0.15,FF(24)+0.45,t));
      return {tipo:'pov',eye:V(-12.5,1.41,-0.25),tg:cabeca(RAY).add(V(0,-0.08,0)).lerp(V(-12.5,0,0.5),ch),fov:58}}
    // todo mundo vira pra cama da janela
    for(const P of [RAY,MUR,LARI,DUDU]){vira(P,GAB.G.position);olhar(P,cabeca(GAB))}
    const r=trilha(RAY,[[-12.5,1.6],[-14.6,-0.2]],FI(28)-0.4,2.6,t);if(r.chegou)vira(RAY,cabeca(GAB));if(t>FI(28)-0.4){gesto(RAY,t);if(t<FF(28)+0.6)RAY.bracos[0].rotation.set(-1.5,0,0.1)}
    if(t>FF(28)+0.3){RAY.bracos[0].rotation.set(-1.0+0.5*Math.sin(t*8),0,0.4);RAY.bracos[1].rotation.set(-1.0+0.5*Math.sin(t*8+2),0,-0.4)}   // briga
    if(t>lb-0.3){const l=trilha(LARI,[[-14.0,1.4],[-9.25,2.05]],lb-0.3,3.2,t);if(l.chegou){vira(LARI,CAM04.e);LARI.HD.rotation.x=-0.45;maoBoca(LARI,1)}}
    const zl=sm(lb+0.6,lb+1.5,t);return cam(CAM04,t,{tg:CAM04.g.clone().lerp(V(-10.2,0.85,1.2),zl),fov:66-6*zl})}
  // 14. confessionário de noite
  if(t<E('gancho'))return conf(t,true,false);
  // 15. todo mundo dormindo (visão noturna) e o gancho
  for(const [P,x] of [[GAB,-15.9],[RAY,-13.7],[MUR,-11.5],[LARI,-9.3]])deitado(P,x,-0.95);
  deitado(DUDU,-12.6,1.32,0.3);DUDU.G.rotation.z=0;TRAV.visible=true;
  if(t<E('pov_chao')){const g0=E('gancho');
    if(t<g0+5.4){const u=sm(g0,g0+5.4,t);return cam(CAM04,t,{tg:CAM04.g.clone().lerp(V(-12.6,0.25,0.4),u),fov:66-20*u,noite:true,visao:true})}
    return cam(CAM09,t,{noite:true,visao:true,fov:60})}
  // 16. no chão, olhando pra câmera de segurança
  const o=FI(32);const u=sm(o+1.2,o+2.2,t);const tg=V(-15.6,0.9,-1.4).lerp(V(-16.8,2.4,-2.8),u);
  return {tipo:'pov',eye:V(-12.6,0.45,0.0),tg,fov:62-24*sm(o+2.0,FF(32)+0.5,t),noite:true}}
function conf(t,noite,coch){por(DUDU,0,8.3,Math.PI,-0.08);DUDU.pernas.forEach(p=>p.rotation.x=-Math.PI/2);gesto(DUDU,t);
  if(coch){DUDU.HD.rotation.x=0.12;DUDU.HD.rotation.y=-0.25;DUDU.bracos[1].rotation.set(-2.3,0,-0.12)}if(noite){DUDU.HD.rotation.x=0.1;DUDU.bracos[1].rotation.set(-0.25,0,-0.05);if(amp('Dudu',t)<0.05)DUDU.bracos[0].rotation.set(-0.25,0,0.05)}
  return {tipo:'conf',eye:V(0,1.12,6.6),tg:V(coch?0.1:0,coch?1.2:1.05,8.3),fov:coch?32:40,noite}}
// ---------------- 2D ----------------
function rr(x,y,w,h,r,fill,lw=5){O.beginPath();O.roundRect(x,y,w,h,r);if(fill){O.fillStyle=fill;O.fill()}if(lw){O.lineWidth=lw;O.strokeStyle='#1a1210';O.stroke()}}
function txt(s,x,y,size,col,peso=900,lw=0.18,al='center'){O.font=`${peso} ${size}px Inter`;O.textAlign=al;O.lineJoin='round';if(lw){O.lineWidth=size*lw;O.strokeStyle='#1a1210';O.strokeText(s,x,y)}O.fillStyle=col;O.fillText(s,x,y)}
const XAD=(()=>{const p=document.createElement('canvas');p.width=p.height=40;const x=p.getContext('2d');x.fillStyle='#ece4d6';x.fillRect(0,0,40,40);x.fillStyle='rgba(150,140,130,0.4)';x.fillRect(0,12,40,8);x.fillRect(12,0,8,40);x.fillStyle='rgba(170,80,70,0.65)';x.fillRect(0,29,40,3);x.fillRect(29,0,3,40);return O.createPattern(p,'repeat')})();
function mao(x,y,rot,esq,tipo='aberta',s=1){const pele='#b07a52';O.save();O.translate(x,y);O.rotate(rot);O.scale(esq?-s:s,s);
  O.beginPath();O.moveTo(-60,320);O.lineTo(-50,60);O.lineTo(52,60);O.lineTo(64,320);O.closePath();O.fillStyle=XAD;O.fill();O.lineWidth=6;O.strokeStyle='#1a1210';O.stroke();
  rr(-58,40,116,34,12,'#a7dad3',5);
  if(tipo==='aponta'){rr(-52,-40,104,92,40,pele);for(let k=1;k<4;k++)rr(-46+k*24,-50,22,34,11,pele,4);rr(-46,-140,24,110,12,pele,4);rr(-66,-6,26,44,13,pele,4)}
  else{rr(-48,-50,96,100,36,pele);for(const [fx,fh] of [[-38,58],[-13,66],[12,62],[34,50]])rr(fx,-50-fh+34,22,fh,11,pele,4);rr(-66,-14,26,54,13,pele,4)}
  O.restore()}
const RUIDO=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=320;c.height=180;const x=c.getContext('2d');const d=x.createImageData(320,180);for(let i=0;i<d.data.length;i+=4){const v=rnd()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);return c});
const dd=n=>String(Math.floor(n)).padStart(2,'0');
function hora(t,noite){const s=(noite?23*3600+41*60:8*3600+2*60)+t-(noite?150:0);return `${dd(s/3600%24)}:${dd(s/60%60)}:${dd(s%60)}`}
function sombra(on){O.shadowColor=on?'rgba(0,0,0,0.75)':'transparent';O.shadowBlur=on?6:0}
function overlayCam(t,c){
  O.save();O.globalAlpha=c.visao?0.16:0.09;O.imageSmoothingEnabled=false;O.drawImage(RUIDO[Math.floor(t*30)%4],0,0,W,H);O.restore();
  O.fillStyle='rgba(0,0,0,0.07)';for(let y=0;y<H;y+=4)O.fillRect(0,y,W,1);
  const g=O.createRadialGradient(W/2,H/2,H*0.4,W/2,H/2,H*0.95);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.45)');O.fillStyle=g;O.fillRect(0,0,W,H);
  sombra(true);O.strokeStyle='rgba(255,255,255,0.9)';O.lineWidth=4;const m=24,l=44;for(const [x,y,sx,sy] of [[m,m,1,1],[W-m,m,-1,1],[m,H-m,1,-1],[W-m,H-m,-1,-1]]){O.beginPath();O.moveTo(x,y+sy*l);O.lineTo(x,y);O.lineTo(x+sx*l,y);O.stroke()}
  if(Math.floor(t*1.6)%2===0){O.fillStyle='#ff2a2a';O.beginPath();O.arc(62,62,10,0,7);O.fill()}
  O.fillStyle='#ffffff';O.textAlign='left';O.font='800 26px Inter';O.fillText('REC',80,71);O.font='700 22px Inter';O.fillText(c.label,52,104);
  O.textAlign='right';O.font='700 22px Inter';O.fillText('DIA 1  ·  '+hora(t,c.noite),W-52,71);if(c.visao){O.fillText('VISÃO NOTURNA',W-52,104)}sombra(false)}
function overlayConf(t,c){const g=O.createRadialGradient(W/2,H/2,H*0.4,W/2,H/2,H*0.9);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,c.noite?'rgba(10,0,20,0.6)':'rgba(30,0,30,0.35)');O.fillStyle=g;O.fillRect(0,0,W,H);
  rr(40,36,300,50,25,'rgba(20,8,24,0.85)',0);O.lineWidth=3;O.strokeStyle='#ff4ad8';O.beginPath();O.roundRect(40,36,300,50,25);O.stroke();
  if(Math.floor(t*1.6)%2===0){O.fillStyle='#ff2a2a';O.beginPath();O.arc(66,61,8,0,7);O.fill()}O.fillStyle='#ffffff';O.font='900 24px Inter';O.textAlign='left';O.fillText('CONFESSIONÁRIO',84,70)}
function overlayCel(t){const t0=E('celular')-0.2-4.67;
  O.fillStyle='rgba(0,0,0,0.25)';O.fillRect(0,0,W,90);
  rr(40,26,150,42,10,'#ff2a4a',0);txt('● AO VIVO',115,56,22,'#ffffff',900,0);
  rr(205,26,140,42,10,'rgba(0,0,0,0.5)',0);txt((1180+Math.floor((t-t0)*213)).toLocaleString('pt-BR')+' online',275,56,20,'#ffffff',800,0);
  txt('@lari.influencer',W-40,58,24,'#ffffff',800,0.12,'right');
  const com=[['fã_da_lari','RAINHAAA!!'],['joao_12','kkkkk cadê o Dudu?'],['bia.s','manda beijo!!'],['tio_ze','isso é ao vivo?']];
  for(let i=0;i<com.length;i++){const a=sm(0.4+i*1.0,0.7+i*1.0,t-(E('lari')+3.0));if(a<=0)continue;O.save();O.globalAlpha=a;const y=330+i*52;rr(36,y,330,42,21,'rgba(0,0,0,0.45)',0);
    O.textAlign='left';O.font='900 19px Inter';O.fillStyle='#ffd84a';O.fillText(com[i][0],54,y+28);const w=O.measureText(com[i][0]).width;O.font='700 19px Inter';O.fillStyle='#ffffff';O.fillText(com[i][1],62+w,y+28);O.restore()}
  for(let k=0;k<7;k++){const ph=((t*0.7+k*0.37)%1);const x=W-90+18*Math.sin(t*3+k*2),y=H-120-ph*420;O.save();O.globalAlpha=(1-ph)*0.95;O.fillStyle=['#ff4a7a','#ff9ad8','#ffd84a'][k%3];O.translate(x,y);O.scale(1+0.3*(1-ph),1+0.3*(1-ph));
    O.beginPath();O.moveTo(0,8);O.bezierCurveTo(-22,-8,-12,-26,0,-14);O.bezierCurveTo(12,-26,22,-8,0,8);O.fill();O.restore()}}
const TAGS=()=>[[FI(3)+0.4,FI(3)+4.6,'DUDU','O ESPIÃO','#ffe27a'],[FI(5)+0.6,FI(5)+4.4,'RAYSSA','A COORDENADORA','#c88aff'],[FI(9)+0.6,FI(9)+4.6,'GABRIEL','O GABIGOL DA COZINHA','#ff6a5a'],
  [FI(14)+0.6,FI(14)+4.6,'LARI','A INFLUENCER','#ff8ad8'],[FI(18)+1.0,FI(18)+5.0,'MURILO','O PROFESSOR PARDAL','#7ad0ff']];
function tagNome(t){for(const [a,b,n,s,c] of TAGS()){const k=sm(a,a+0.35,t)*(1-sm(b-0.35,b,t));if(k<=0)continue;const x=lerp(-420,48,k);
  O.save();rr(x,140,380,96,18,'rgba(20,12,28,0.88)',0);O.fillStyle=c;O.fillRect(x,140,10,96);txt(n,x+30,186,44,'#ffffff',900,0,'left');txt(s,x+30,220,22,c,800,0,'left');O.restore()}}
function vozCasa(t){let on=0;for(const f of J.falas)if(f.quem==='Casa')on=Math.max(on,sm(f.ini-0.3,f.ini,t)*(1-sm(f.fim,f.fim+0.3,t)));if(on<=0)return;
  const a=amp('Casa',t);O.save();O.globalAlpha=on;const x=W/2-130,y=30;rr(x,y,260,52,26,'rgba(20,12,28,0.88)',0);O.lineWidth=3;O.strokeStyle='#ffd84a';O.beginPath();O.roundRect(x,y,260,52,26);O.stroke();
  O.fillStyle='#ffd84a';O.beginPath();O.moveTo(x+24,y+20);O.lineTo(x+32,y+20);O.lineTo(x+42,y+12);O.lineTo(x+42,y+40);O.lineTo(x+32,y+32);O.lineTo(x+24,y+32);O.closePath();O.fill();
  for(let k=0;k<5;k++){const h=6+26*a*(0.5+0.5*Math.abs(Math.sin(t*17+k*1.9)));O.fillRect(x+52+k*9,y+26-h/2,5,h)}
  txt('VOZ DA CASA',x+168,y+35,22,'#ffffff',900,0);O.restore()}
function zzz(t,c){if(!c.label.includes('QUARTO')||!GAB.G.visible||!GAB.dorme)return;const p=cabeca(GAB).add(V(0,0.35,0)).project(CAM);if(p.z>1||Math.abs(p.x)>1.1||Math.abs(p.y)>1.1)return;
  const x=(p.x+1)/2*W,y=(1-p.y)/2*H;for(let k=0;k<3;k++){const ph=(t*0.6+k/3)%1;O.save();O.globalAlpha=Math.sin(ph*Math.PI);txt('z',x+ph*40+k*6,y-ph*70,18+k*8+ph*10,'#ffffff',900,0.2);O.restore()}}
function maos2D(t){
  const t0=E('entrada');const em=sm(t0+0.05,t0+0.4,t)*(1-sm(t0+1.0,t0+1.4,t));if(em>0){const p=sm(t0+0.4,t0+0.9,t);mao(400+40*p,lerp(900,480-40*p,em),0.18,true,'aberta',0.95+0.15*p);mao(880-40*p,lerp(900,480-40*p,em),-0.18,false,'aberta',0.95+0.15*p)}
  const es=sm(FI(6)-0.2,FI(6)+0.15,t)*(1-sm(FF(6)+0.4,FF(6)+0.8,t));if(es>0){mao(360,lerp(900,520,es),0.6,true);mao(920,lerp(900,520,es),-0.6,false)}
  const cx=sm(FI(12)+0.1,FI(12)+0.5,t)*(1-sm(FF(12)+0.2,FF(12)+0.6,t));if(cx>0)mao(860,lerp(900,560,cx),-0.35,false,'aponta',0.95);
  const pa=sm(FI(17)+0.3,FI(17)+0.7,t)*(1-sm(FF(17)+0.2,FF(17)+0.6,t));if(pa>0)mao(880,lerp(900,540,pa),-0.9,false,'aponta',0.95);
  const pq=sm(FI(25)-0.1,FI(25)+0.2,t)*(1-sm(FF(25)+0.4,FF(25)+0.8,t));if(pq>0){mao(380,lerp(900,540,pq),0.55,true);mao(900,lerp(900,540,pq),-0.55,false)}}
function titulo(t){const a=E('titulo'),b=E('entrada');const k=sm(a+0.3,a+0.9,t)*(1-sm(b-0.6,b-0.1,t));if(k>0){O.save();O.globalAlpha=k;
    const s=1+0.04*sm(a,b,t);O.translate(W/2,300);O.scale(s,s);txt('A CASA',0,-60,96,'#ffffff');txt('DO DUDU',0,40,110,'#ff6ab8');txt('EPISÓDIO 1 · A CHEGADA',0,110,38,'#ffe27a');O.restore()}
  let b2=0;for(const c of [a,b,E('noite'),E('gancho')])b2=Math.max(b2,1-Math.abs(t-c)/0.3);b2=Math.max(b2,1-sm(0,0.6,t));const f=E('continua');b2=Math.max(b2,sm(f-0.2,f+0.5,t));
  if(b2>0){O.fillStyle=`rgba(0,0,0,${cl(b2)})`;O.fillRect(0,0,W,H)}
  const c=sm(f+0.6,f+1.1,t);if(c>0){O.save();O.globalAlpha=c;txt('CONTINUA...',W/2,290,84,'#ffffff');txt('NO EPISÓDIO 2: CHEGAM OS OUTROS 5',W/2,360,32,'#ff6ab8');txt('@dudu.aventuras_',W/2,415,28,'#ffe27a');O.restore()}}
// ---------------- QUADRO ----------------
window.setDados=(j,a)=>{J=j;AMP=a};
window.draw=function(t){
  zera();for(const P of TODOS)P.dorme=false;SALG.visible=t>E('correm')+2.8&&t<E('noite')+0.01;
  let c=cena(t);NOITE=!!c.noite;
  if(c.tipo==='pov')DUDU.G.visible=false;
  for(const P of TODOS)if(P.G.visible)boca(P,t);
  // portas
  let k=0;for(const a of PORTAS())k=Math.max(k,sm(a,a+0.45,t)*(1-sm(a+2.4,a+3.0,t)));PF1.rotation.y=-1.25*k;PF2.rotation.y=Math.PI+1.25*k;
  const ge=E('geladeira');GEL.rotation.y=Math.PI+1.15*sm(ge,ge+0.35,t)*(1-sm(FI(13)-0.3,FI(13)+0.1,t));
  // luz
  if(NOITE){HEMI.color.set('#4a5aa8');HEMI.groundColor.set('#141428');HEMI.intensity=c.tipo==='pov'?0.8:0.55;SOL.intensity=0.1;S.background=CEU_NOITE;JAN.color.set('#1a2a5a')}
  else{HEMI.color.set('#ffffff');HEMI.groundColor.set('#9a8a7a');HEMI.intensity=1.4;SOL.intensity=1.3;S.background=CEU_DIA;JAN.color.set('#bfe8ff')}
  if(LUZCONF)LUZCONF.intensity=c.tipo==='conf'?(NOITE?4:3):1.5;FILL.intensity=c.tipo==='conf'?1.1:(NOITE?0.35:0.7);
  CAM.position.copy(c.eye);CAM.up.set(0,1,0);CAM.lookAt(c.tg);if(CAM.fov!==c.fov){CAM.fov=c.fov;CAM.updateProjectionMatrix()}
  R.render(S,CAM);
  O.filter=c.visao?'grayscale(1) brightness(1.9) contrast(1.15) sepia(1) hue-rotate(55deg) saturate(2.4)':c.tipo==='cam'?'saturate(0.85) contrast(1.06)':'none';O.drawImage(R.domElement,0,0);O.filter='none';
  if(c.tipo==='pov'){maos2D(t);const g=O.createRadialGradient(W/2,H/2,H*0.45,W/2,H/2,H*0.95);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,NOITE?'rgba(5,5,20,0.6)':'rgba(10,8,20,0.28)');O.fillStyle=g;O.fillRect(0,0,W,H)}
  if(c.tipo==='cam'){zzz(t,c);overlayCam(t,c)}
  if(c.tipo==='conf')overlayConf(t,c);
  if(c.tipo==='cel')overlayCel(t);
  tagNome(t);vozCasa(t);titulo(t);
  return OUT.toDataURL('image/jpeg',0.92)};
window.READY=true;
</script></body></html>
