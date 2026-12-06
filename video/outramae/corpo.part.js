const PAI=pessoa({pele:'#b07a52',roupa:'#7a9ad0',calca:'#3a3f4a',cabelo:'#1f1610',oculos:true,tenis:'#2f63c8'});
const MAE=pessoa({pele:'#a8714b',roupa:'#e0a15a',calca:'#4a4f6a',cabelo:'#2a1a12',cabeloTipo:'coque'});
const OMAE=pessoa({pele:'#a8714b',roupa:'#d8486a',calca:'#7a2a4a',cabelo:'#2a1a12',cabeloTipo:'coque',tenis:'#f2c84a'});
const OPAI=pessoa({pele:'#b07a52',roupa:'#f0a03a',calca:'#7a4ab0',cabelo:'#1f1610',oculos:true,tenis:'#f07a1a'});
function sentar(P){P.pernas.forEach(p=>p.rotation.x=-Math.PI/2)}
function emPe(P){P.pernas.forEach(p=>p.rotation.x=0)}
// olhos de bolinha de gude da Outra Mãe
const gudeT=tex(128,128,(x,w,h)=>{const g=x.createRadialGradient(54,50,4,64,64,64);g.addColorStop(0,'#eaf8ff');g.addColorStop(0.45,'#5ab0e8');g.addColorStop(1,'#1a2a7a');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.lineWidth=7;for(let i=0;i<5;i++){x.strokeStyle=['#ffffff','#3ad8c8','#1a3a9a','#a8f0ff','#2a8ad8'][i];x.globalAlpha=0.7;x.beginPath();for(let a=0;a<6;a+=0.1){const r=8+a*8;x.lineTo(64+r*Math.cos(a+i*1.25),64+r*Math.sin(a+i*1.25))}x.stroke()}});
const GUDE=new THREE.MeshPhongMaterial({map:gudeT,shininess:120,specular:'#ffffff'});
OMAE.olhos.forEach(o=>{o.children[0].material=GUDE;o.scale.set(1.05,1.08,0.95)});OMAE.pup.forEach(p=>p.visible=false);
for(const s of [-1,1])ball(0.022,new THREE.MeshBasicMaterial({color:'#ffffff'}),s*0.13-0.035,0.09,0.385,0,OMAE.HD);
const LUVA=toon('#fbfbf6');
function luvas(P,on){for(const b of P.bracos){const m=b.children[1].children[0];if(!m.userData.pele)m.userData.pele=m.material;m.material=on?LUVA:m.userData.pele}}
// ---------- texturas ----------
const piso=(c1,c2,n)=>tex(256,256,(x,w,h)=>{const s=w/8;for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=(i+j)%2?c1:c2;x.fillRect(i*s,j*s,s,s)}},[n,n]);
const tabua=tex(256,256,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=['#a8784e','#9a6c44','#b2835a'][i%3];x.fillRect(0,i*32,w,32);x.fillStyle='rgba(60,30,10,0.35)';x.fillRect(0,i*32,w,2);x.fillRect((i*97)%w,i*32,2,32)}},[4,4]);
const papelParede=tex(256,256,(x,w,h)=>{x.fillStyle='#e9c9c4';x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,0.35)';for(let i=0;i<w;i+=32)x.fillRect(i,0,10,h);
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){const cx=i*64+(j%2)*32+16,cy=j*64+20;x.fillStyle='#c98a96';for(let k=0;k<5;k++){x.beginPath();x.arc(cx+6*Math.cos(k*1.256),cy+6*Math.sin(k*1.256),4,0,7);x.fill()}x.fillStyle='#e8c46a';x.beginPath();x.arc(cx,cy,3,0,7);x.fill();x.fillStyle='#8aa07a';x.fillRect(cx-1,cy+8,2,12)}},[6,2]);
const listraParede=(c,d)=>tex(128,256,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);x.fillStyle=d;x.fillRect(0,h*0.62,w,h*0.38);x.fillStyle='#fbf6ee';x.fillRect(0,h*0.6,w,8)},[4,1]);
const estrelaParede=(c,d)=>tex(256,256,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);x.fillStyle=d;for(let i=0;i<14;i++){const cx=(i*73)%w,cy=(i*131)%h;x.beginPath();for(let k=0;k<10;k++){const r=k%2?6:15,a=k*Math.PI/5-Math.PI/2;x.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a))}x.fill()}},[4,2]);
// vistas das janelas
const vNoite=new THREE.MeshBasicMaterial({map:tex(256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a1030');g.addColorStop(1,'#1a2a4a');x.fillStyle=g;x.fillRect(0,0,w,h);
  for(let i=0;i<40;i++){x.fillStyle=`rgba(255,255,255,${0.4+rnd()*0.6})`;x.fillRect(rnd()*w,rnd()*h*0.7,2,2)}x.fillStyle='#f4f0d8';x.beginPath();x.arc(180,70,28,0,7);x.fill();x.fillStyle='#0a1030';x.beginPath();x.arc(194,62,24,0,7);x.fill();
  x.fillStyle='#0c1a22';for(let i=0;i<9;i++){x.beginPath();x.arc(i*32,h*0.9,28+rnd()*20,0,7);x.fill()}})});
const vDia=new THREE.MeshBasicMaterial({map:tex(256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8ac8f0');g.addColorStop(1,'#d8eef8');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.fillStyle='rgba(255,255,255,0.9)';for(const [cx,cy] of [[60,50],[90,45],[180,80],[205,75]]){x.beginPath();x.arc(cx,cy,22,0,7);x.fill()}x.filter='blur(5px)';for(let i=0;i<9;i++){x.fillStyle=['#4a8a54','#5a9a60','#3a7a48'][i%3];x.beginPath();x.arc(i*32+rnd()*20,h*0.85+rnd()*20,32+rnd()*20,0,7);x.fill()}x.filter='none'})});
const vRoxa=new THREE.MeshBasicMaterial({map:tex(256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3a1a6a');g.addColorStop(1,'#c86a9a');x.fillStyle=g;x.fillRect(0,0,w,h);
  for(let i=0;i<50;i++){x.fillStyle=`rgba(255,240,200,${0.5+rnd()*0.5})`;x.beginPath();x.arc(rnd()*w,rnd()*h*0.6,1+rnd()*2,0,7);x.fill()}x.fillStyle='#2a1a3a';for(let i=0;i<9;i++){x.beginPath();x.arc(i*32,h*0.92,26+rnd()*18,0,7);x.fill()}})});
const gotasT=tex(128,256,(x,w,h)=>{for(let i=0;i<70;i++){const px=rnd()*w,py=rnd()*h,l=10+rnd()*30;x.strokeStyle=`rgba(225,235,255,${0.35+rnd()*0.4})`;x.lineWidth=1+rnd()*1.5;x.beginPath();x.moveTo(px,py);x.lineTo(px-2,py+l);x.stroke()}},[2,1]);
const gotas=new THREE.MeshBasicMaterial({map:gotasT,transparent:true,depthWrite:false,opacity:0});
const madeira=toon('#8a5a36'),branco=toon('#fbf6ee'),preto=toon('#2a2a30');
const JANELAS=[];
function janela(x,y,z,w,h,ry,vista,chuva=false){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;S.add(g);
  const v=new THREE.Mesh(new THREE.PlaneGeometry(w,h),vista.clone());g.add(v);if(chuva){const r=new THREE.Mesh(new THREE.PlaneGeometry(w,h),gotas);r.position.z=0.01;g.add(r)}
  box(w+0.16,0.08,0.1,branco,0,h/2,0.03,0.02,g);box(w+0.16,0.08,0.18,branco,0,-h/2,0.06,0.02,g);box(0.08,h,0.1,branco,-w/2,0,0.03,0.02,g);box(0.08,h,0.1,branco,w/2,0,0.03,0.02,g);box(0.05,h,0.06,branco,0,0,0.03,0.01,g);box(w,0.05,0.06,branco,0,0,0.03,0.01,g);
  JANELAS.push(v.material);return v.material}
function sala(cx,cz,w,d,h,mp,mf,pular=[],teto='#f4efe6'){
  const f=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mf);f.rotation.x=-Math.PI/2;f.position.set(cx,0,cz);S.add(f);
  const c=new THREE.Mesh(new THREE.PlaneGeometry(w,d),toon(teto));c.rotation.x=Math.PI/2;c.position.set(cx,h,cz);S.add(c);
  const P=[['n',w,0,cx,cz-d/2],['s',w,Math.PI,cx,cz+d/2],['o',d,Math.PI/2,cx-w/2,cz],['l',d,-Math.PI/2,cx+w/2,cz]];
  for(const [k,L,ry,x,z] of P){if(pular.includes(k))continue;const m=new THREE.Mesh(new THREE.PlaneGeometry(L,h),mp);m.position.set(x,h/2,z);m.rotation.y=ry;S.add(m);
    box(L,0.12,0.03,toon('#f4efe6'),x,0.06,z,0,S).rotation.y=ry}}
function paredeVao(x0,x1,z,h,a0,a1,ah,mp,ry=0){const g=new THREE.Group();S.add(g);g.rotation.y=ry;
  const add=(xa,xb,ya,yb)=>{if(xb-xa<0.001||yb-ya<0.001)return;const m=new THREE.Mesh(new THREE.PlaneGeometry(xb-xa,yb-ya),mp);m.position.set((xa+xb)/2,(ya+yb)/2,z);g.add(m)};
  add(x0,a0,0,h);add(a1,x1,0,h);add(a0,a1,ah,h);return g}
function cadeira(x,z,ry,cor=madeira){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;S.add(g);box(0.5,0.05,0.5,cor,0,0.47,0,0.02,g);box(0.5,0.6,0.05,cor,0,0.8,-0.25,0.02,g);for(const [a,b] of [[-0.22,-0.22],[0.22,-0.22],[-0.22,0.22],[0.22,0.22]])box(0.04,0.46,0.04,cor,a,0.23,b,0.01,g);return g}
function caneca(x,y,z,c){cyl(0.05,0.045,0.11,toon(c),x,y+0.055,z,0.01);const a=new THREE.Mesh(new THREE.TorusGeometry(0.03,0.01,6,12),toon(c));a.position.set(x+0.06,y+0.06,z);S.add(a);cyl(0.042,0.042,0.005,toon('#5a3a1a'),x,y+0.105,z,0)}
// ================= COZINHA DE VERDADE (0,0), de manhã =================
const mpK=toon({map:listraParede('#cfe3cf','#9fc4a8'),side:THREE.DoubleSide});
sala(0,0,7,7,2.8,mpK,toon({map:piso('#f2ece0','#c9b49a',3)}));
janela(0.25,1.62,-3.48,1.7,1.25,0,vDia);
box(1.9,0.05,0.24,branco,0.25,0.98,-3.38,0.02);for(const [x,c] of [[-0.35,'#c86a4a'],[0.25,'#d0805a'],[0.85,'#c86a4a']]){cyl(0.11,0.08,0.18,toon(c),x,1.1,-3.36,0.015);for(let k=0;k<3;k++){const s=cyl(0.008,0.008,0.14,toon('#7a6a3a'),x+(k-1)*0.03,1.25,-3.36,0.004);s.rotation.z=(k-1)*0.4}}
box(1.6,0.06,0.9,madeira,0,0.75,-0.55,0.03);for(const [x,z] of [[-0.72,-0.92],[0.72,-0.92],[-0.72,-0.18],[0.72,-0.18]])box(0.06,0.72,0.06,madeira,x,0.36,z,0.015);
cadeira(0,-1.4,0);cadeira(-1.15,-0.55,Math.PI/2);
caneca(0.05,0.78,-0.85,'#e86a5a');caneca(-0.6,0.78,-0.5,'#4a7ad8');caneca(0.45,0.78,-0.3,'#f2c84a');cyl(0.1,0.1,0.02,branco,0.1,0.79,-0.6,0.01);
box(0.6,0.9,3.2,toon('#e8dcc8'),-3.18,0.45,0.2,0.03);box(0.64,0.05,3.24,toon('#8a7a6a'),-3.18,0.92,0.2,0.02);box(0.4,0.7,3.2,toon('#e8dcc8'),-3.28,2.0,0.2,0.03);
for(const z of [-1.0,-0.2,0.6,1.4])ball(0.025,preto,-2.86,0.6,z,0);cyl(0.1,0.12,0.22,toon('#d04a3a'),-3.15,1.06,-0.5,0.015);ball(0.16,toon('#e8b24a'),-3.1,1.0,0.9,0.02).scale.y=0.5;
box(0.85,1.85,0.75,toon('#f4f4f0'),-2.95,0.93,-2.9,0.03);box(0.03,0.4,0.03,toon('#9a9a9a'),-2.5,1.3,-2.5,0.01);
box(0.06,2.1,1.0,toon('#7a5236'),3.47,1.05,1.6,0.02);box(0.25,0.9,1.4,madeira,3.35,1.5,-1.2,0.02);
const luzK=new THREE.PointLight('#fff4e0',5,9,1.3);luzK.position.set(0,2.6,0.4);S.add(luzK);cyl(0.3,0.2,0.1,branco,0,2.74,0.4,0.015);
// ================= QUARTO DE VERDADE (QX) =================
const QX=-30;
sala(QX,0,5,5,2.7,toon({map:listraParede('#a8c0dc','#6a88b0'),side:THREE.DoubleSide}),toon({map:tabua}),['l']);
paredeVao(-2.5,2.5,0,2.7,0.75,1.65,2.1,toon({map:listraParede('#a8c0dc','#6a88b0'),side:THREE.DoubleSide}),-Math.PI/2).position.set(QX+2.5,0,0);
box(0.05,2.1,0.9,toon('#0a0a12'),QX+3.0,1.05,1.2,0);
box(1.1,0.4,2.1,madeira,QX-1.4,0.2,0.0,0.03);box(1.0,0.16,2.0,toon('#e8eef8'),QX-1.4,0.48,0.0,0.02);box(1.04,0.06,1.35,toon('#e07a5a'),QX-1.4,0.58,0.35,0.02);
box(0.6,0.12,0.35,toon('#fbfbfb'),QX-1.4,0.62,-0.75,0.02);box(1.1,0.9,0.08,madeira,QX-1.4,0.6,-1.06,0.02);
box(0.45,0.5,0.4,madeira,QX-0.55,0.25,-1.9,0.02);cyl(0.06,0.06,0.2,toon('#f2c84a'),QX-0.55,0.6,-1.9,0.01);
const vQ=janela(QX+0.6,1.55,-2.48,1.2,1.1,0,vNoite);
for(const [x,c] of [[QX-2.47,'#e84a3a'],[QX-2.47,'#3a8ae8']]){}
{const q=box(0.6,0.8,0.02,toon('#3a8ae8'),QX-2.48,1.7,0.6,0.01);q.rotation.y=Math.PI/2;const q2=box(0.5,0.5,0.02,toon('#e84a3a'),QX-2.48,1.6,-0.4,0.01);q2.rotation.y=Math.PI/2}
box(1.0,0.6,0.45,toon('#c8a070'),QX+1.6,0.3,-2.2,0.02);ball(0.15,toon('#e84a3a'),QX+1.4,0.75,-2.2,0.02);
const luzQ=new THREE.PointLight('#bcd0ff',1.2,6,1.4);luzQ.position.set(QX+0.6,1.6,-1.6);S.add(luzQ);
const solQ=new THREE.PointLight('#fff0c8',0,8,1.2);solQ.position.set(QX+0.4,2.2,-1.4);S.add(solQ);
// ================= CORREDOR (HX), à noite =================
const HX=60;
sala(HX,-0.5,2.4,15,2.8,toon({map:listraParede('#efe0c8','#c9a87e'),side:THREE.DoubleSide}),toon({map:tabua}));
{const tp=new THREE.Mesh(new THREE.PlaneGeometry(1.1,12),toon('#3a6ac8'));tp.rotation.x=-Math.PI/2;tp.position.set(HX,0.005,-0.5);S.add(tp)}
const corPorta=['#e6d6bf','#e6d6bf','#3a6ac8','#e6d6bf','#c9a87e'];
[[HX-1.19,4.2,1],[HX+1.19,2.0,-1],[HX-1.19,-1.0,1],[HX+1.19,-3.4,-1],[HX-1.19,-5.8,1]].forEach(([x,z,s],i)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=s*Math.PI/2;S.add(g);
  box(0.9,2.05,0.04,toon(corPorta[i]),0,1.03,0,0.02,g);box(1.02,0.08,0.06,madeira,0,2.1,0,0.015,g);box(0.07,2.1,0.06,madeira,-0.48,1.05,0,0.015,g);box(0.07,2.1,0.06,madeira,0.48,1.05,0,0.015,g);ball(0.035,toon('#d8b24a'),0.33,1.0,0.04,0.01,g)});
janela(HX,1.55,-7.97,1.2,1.2,0,vNoite);
cyl(0.12,0.12,0.5,toon('#2f63c8'),HX-0.95,0.25,-3.0,0.015);
const luzH=new THREE.PointLight('#a8c0ff',1.4,9,1.2);luzH.position.set(HX,2.3,-5);S.add(luzH);
// ================= SALA DE ESTAR (LX), à noite, com a PORTINHA e o TÚNEL =================
const LX=90;
const mpL=toon({map:papelParede,side:THREE.DoubleSide});
sala(LX,0,8,8,2.9,mpL,toon({map:tabua}),['l','n']);
{const g=paredeVao(-4,4,0,2.9,-0.5,0.5,2.1,mpL);g.rotation.y=-Math.PI/2;g.position.set(LX+4,0,0)}
{box(0.05,2.1,1.0,toon('#1e1a22'),LX+4.6,1.05,0,0);box(0.08,0.08,1.12,madeira,LX+4,2.14,0,0.015);box(0.12,2.14,0.07,madeira,LX+4,1.07,0.53,0.015);box(0.12,2.14,0.07,madeira,LX+4,1.07,-0.53,0.015)}
const PX=LX-1.5;
paredeVao(LX-4,LX+4,-4,2.9,PX-0.25,PX+0.25,0.78,mpL);
box(0.62,0.06,0.05,madeira,PX,0.81,-3.99,0.012);box(0.06,0.84,0.05,madeira,PX-0.28,0.42,-3.99,0.012);box(0.06,0.84,0.05,madeira,PX+0.28,0.42,-3.99,0.012);
const PORTINHA=new THREE.Group();PORTINHA.position.set(PX-0.25,0,-4.0);S.add(PORTINHA);
{const pm=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.78,0.03),toon({map:papelParede}));pm.position.set(0.25,0.39,0);PORTINHA.add(pm);const pk=new THREE.Mesh(new THREE.BoxGeometry(0.53,0.81,0.05),INK);pk.position.set(0.25,0.39,0);PORTINHA.add(pk);
 ball(0.025,toon('#d8b24a'),0.42,0.4,0.03,0.008,PORTINHA)}
// túnel: tecido azul e roxo em espiral, com outra portinha lá no fundo
const TL=5.6,TZ0=-4.06,TZ1=TZ0-TL;
const tunelT=tex(512,256,(x,w,h)=>{const C=['#1e1a6a','#3a3ab8','#6a4ad8','#9a6ae8','#4a8ae8','#2a2a90','#5a3ac8','#3a6ad8'];const n=16,bw=w/n;
  for(let i=-4;i<n+4;i++){x.fillStyle=C[(i+16)%C.length];x.beginPath();x.moveTo(i*bw,0);x.lineTo(i*bw+bw,0);x.lineTo(i*bw+bw+w*0.25,h);x.lineTo(i*bw+w*0.25,h);x.closePath();x.fill()}
  x.strokeStyle='rgba(200,220,255,0.45)';x.lineWidth=3;for(let i=-4;i<n+4;i++){x.beginPath();x.moveTo(i*bw+bw*0.5,0);x.lineTo(i*bw+bw*0.5+w*0.25,h);x.stroke()}},[2,3]);
const TUN=new THREE.Mesh(new THREE.CylinderGeometry(0.44,0.44,TL+0.7,48,1,true),new THREE.MeshBasicMaterial({map:tunelT,side:THREE.BackSide}));TUN.rotation.x=Math.PI/2;TUN.position.set(PX,0.39,(TZ0+TZ1-0.7)/2);S.add(TUN);
const ANEIS=[];for(let k=0;k<9;k++){const a=new THREE.Mesh(new THREE.TorusGeometry(0.43,0.03,8,40),new THREE.MeshBasicMaterial({color:'#b8a0ff'}));a.position.set(PX,0.39,TZ0-0.4-k*0.6);S.add(a);ANEIS.push(a)}
{const sh=new THREE.Shape();sh.absarc(0,0,0.47,0,Math.PI*2);const ho=new THREE.Path();ho.moveTo(-0.21,-0.33);ho.lineTo(0.21,-0.33);ho.lineTo(0.21,0.33);ho.lineTo(-0.21,0.33);ho.closePath();sh.holes.push(ho);
 const d=new THREE.Mesh(new THREE.ShapeGeometry(sh,40),new THREE.MeshBasicMaterial({color:'#1a0f3a',side:THREE.DoubleSide}));d.position.set(PX,0.39,TZ1);S.add(d)}
const LUZFUNDO=new THREE.Mesh(new THREE.CircleGeometry(0.5,40),new THREE.MeshBasicMaterial({color:'#fff8ee'}));LUZFUNDO.position.set(PX,0.39,TZ1-0.68);S.add(LUZFUNDO);
const PORTA2=new THREE.Group();PORTA2.position.set(PX-0.21,0.06,TZ1+0.015);S.add(PORTA2);
{const pm=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.66,0.02),new THREE.MeshBasicMaterial({color:'#3a2a5a'}));pm.position.set(0.21,0.33,0);PORTA2.add(pm);
 const ff=new THREE.Mesh(new THREE.BoxGeometry(0.44,0.68,0.015),new THREE.MeshBasicMaterial({color:'#120a22'}));ff.position.set(0.21,0.33,-0.004);PORTA2.add(ff);
 const mq=new THREE.Mesh(new THREE.SphereGeometry(0.02,10,8),new THREE.MeshBasicMaterial({color:'#e8c24a'}));mq.position.set(0.35,0.33,0.02);PORTA2.add(mq)}
const LUZPORT=new THREE.PointLight('#6a8aff',0,4,1.2);LUZPORT.position.set(PX,0.4,-3.7);S.add(LUZPORT);
// móveis da sala
box(2.2,0.45,0.9,toon('#7a4a5a'),LX-3.45,0.25,0.4,0.03).rotation.y=Math.PI/2;box(2.2,0.6,0.25,toon('#6a3a4a'),LX-3.85,0.65,0.4,0.03).rotation.y=Math.PI/2;
box(1.0,0.4,0.6,madeira,LX-1.8,0.2,0.6,0.025);box(2.6,0.01,1.8,toon('#b25a4a'),LX-2.0,0.006,0.5,0);
box(0.9,0.45,0.9,toon('#5a7a6a'),LX+1.8,0.25,-2.6,0.03);box(0.9,0.6,0.22,toon('#4a6a5a'),LX+1.8,0.75,-3.0,0.03);
janela(LX-3.97,1.65,-2.2,1.2,1.2,Math.PI/2,vNoite);
for(const [x,y] of [[LX-0.2,1.7],[LX+0.9,1.95],[LX+0.9,1.45]]){box(0.45,0.36,0.03,toon('#c9a87e'),x,y,-3.97,0.015);box(0.37,0.28,0.02,toon(['#6a8ab0','#8ab07a','#d8a07a'][Math.floor(rnd()*3)]),x,y,-3.95,0)}
const luzL=new THREE.PointLight('#a8c0ff',1.6,10,1.2);luzL.position.set(LX-3,2.2,-2.2);S.add(luzL);
// rato
const RATO=new THREE.Group();S.add(RATO);{const c=toon('#8a8a96');ball(0.07,c,0,0.06,0,0.012,RATO).scale.set(0.9,0.75,1.5);const hd=ball(0.045,c,0,0.07,0.11,0.01,RATO);hd.scale.set(0.9,0.9,1.3);ball(0.012,toon('#e88a9a'),0,0.07,0.17,0.004,RATO);
  for(const s of [-1,1]){ball(0.025,toon('#c8a0a8'),s*0.035,0.12,0.09,0.008,RATO).scale.set(1,1,0.4);ball(0.008,new THREE.MeshBasicMaterial({color:'#000'}),s*0.022,0.09,0.15,0,RATO)}
  const r=cyl(0.008,0.004,0.22,toon('#e8a0a8'),0,0.04,-0.2,0.004,RATO);r.rotation.x=Math.PI/2+0.25}
// ================= OUTRA COZINHA (OK), quentinha e colorida =================
const OK=130;
sala(OK,0,7,7,2.8,toon({map:listraParede('#ffe2a8','#ff9a7a'),side:THREE.DoubleSide}),toon({map:piso('#fff2d8','#f08a8a',3)}),[],'#fff4e0');
const vOK=janela(OK+0.25,1.62,-3.48,1.7,1.25,0,vRoxa,true);
box(0.9,0.9,0.65,branco,OK-1.0,0.45,-3.15,0.03);for(const [a,b] of [[-0.2,-0.12],[0.2,-0.12],[-0.2,0.15],[0.2,0.15]])cyl(0.11,0.11,0.01,preto,OK-1.0+a,0.905,-3.15+b,0.005);
cyl(0.16,0.14,0.14,toon('#c84a3a'),OK-1.2,0.98,-3.0,0.015);box(0.25,0.03,0.04,preto,OK-1.45,1.0,-3.0,0.01);
box(0.9,0.05,0.6,toon('#f4efe6'),OK-1.0,1.9,-3.2,0.02);
box(0.6,0.9,3.2,toon('#ffd8c0'),OK-3.18,0.45,0.2,0.03);box(0.64,0.05,3.24,toon('#c86a5a'),OK-3.18,0.92,0.2,0.02);for(let k=0;k<4;k++)cyl(0.08,0.08,0.18,toon(['#f2c84a','#6ac86a','#e86a8a','#6aa8f0'][k]),OK-3.1,1.04,-0.8+k*0.5,0.012);
box(0.85,1.85,0.75,toon('#ff9ab0'),OK-2.95,0.93,-2.9,0.03);
box(2.0,0.06,1.1,toon('#c87a4a'),OK,0.75,-0.6,0.03);for(const [x,z] of [[-0.92,-1.08],[0.92,-1.08],[-0.92,-0.12],[0.92,-0.12]])box(0.06,0.72,0.06,toon('#a85a3a'),OK+x,0.36,z,0.015);
{const tl=new THREE.Mesh(new THREE.PlaneGeometry(2.1,1.2),toon({map:piso('#ffffff','#f28a8a',1)}));tl.rotation.x=-Math.PI/2;tl.position.set(OK,0.785,-0.6);S.add(tl)}
cadeira(OK,-1.6,0,toon('#e86a5a'));cadeira(OK-1.55,-0.6,Math.PI/2,toon('#6aa8f0'));cadeira(OK,0.45,Math.PI,toon('#f2c84a'));
const JANTA=new THREE.Group();S.add(JANTA);
{cyl(0.26,0.26,0.02,branco,OK+0.05,0.8,-0.65,0.01,JANTA);const fr=ball(0.17,toon('#d8902a'),OK+0.05,0.9,-0.65,0.018,JANTA);fr.scale.set(1.3,0.75,1);
 for(const s of [-1,1]){const c=cyl(0.04,0.03,0.18,toon('#c87a2a'),OK+0.05+s*0.2,0.93,-0.6,0.012,JANTA);c.rotation.z=s*1.1;ball(0.03,branco,OK+0.05+s*0.29,0.97,-0.6,0.008,JANTA)}
 cyl(0.15,0.15,0.015,branco,OK,0.8,-0.15,0.008,JANTA);const pd=ball(0.06,toon('#d8902a'),OK,0.83,-0.15,0.01,JANTA);pd.scale.set(1.3,0.6,1);ball(0.05,toon('#fff4c8'),OK+0.07,0.83,-0.12,0.008,JANTA);
 for(const [x,z] of [[OK-0.55,-0.9],[OK+0.65,-0.95]]){cyl(0.12,0.08,0.08,toon('#6aa8f0'),x,0.83,z,0.01,JANTA);ball(0.09,toon(x<OK?'#fff4c8':'#6ac86a'),x,0.87,z,0.01,JANTA).scale.y=0.5}
 cyl(0.13,0.13,0.015,branco,OK,0.8,-1.15,0.008,JANTA);cyl(0.13,0.13,0.015,branco,OK-0.8,0.8,-0.6,0.008,JANTA)}
// trenzinho do molho
const TREM=new THREE.Group();S.add(TREM);
{box(0.16,0.09,0.09,toon('#e84a3a'),0,0.065,0,0.01,TREM);cyl(0.04,0.04,0.12,toon('#2a2a30'),0.04,0.07,0,0.01,TREM).rotation.z=Math.PI/2;cyl(0.015,0.02,0.06,preto,0.06,0.13,0,0.006,TREM);box(0.06,0.06,0.09,toon('#f2c84a'),-0.07,0.13,0,0.008,TREM);
 for(const x of [-0.05,0.05])for(const z of [-0.05,0.05]){const w=cyl(0.025,0.025,0.012,preto,x,0.025,z,0.004,TREM);w.rotation.x=Math.PI/2}
 box(0.14,0.04,0.09,toon('#3a8ae8'),-0.19,0.04,0,0.01,TREM);const mb=cyl(0.05,0.035,0.05,branco,-0.19,0.085,0,0.008,TREM);cyl(0.042,0.042,0.005,toon('#8a4a1a'),-0.19,0.11,0,0,TREM)}
const SHAKE=new THREE.Group();S.add(SHAKE);{cyl(0.05,0.04,0.17,new THREE.MeshToonMaterial({gradientMap:grad,color:'#ffb43a'}),0,0.085,0,0.01,SHAKE);ball(0.05,branco,0,0.18,0,0.01,SHAKE).scale.y=0.6;ball(0.015,toon('#e84a3a'),0,0.22,0,0.004,SHAKE);
  const cn=cyl(0.006,0.006,0.16,toon('#e84ab0'),0.02,0.23,0,0.003,SHAKE);cn.rotation.z=-0.3}
const bolT=tex(256,256,(x,w,h)=>{x.fillStyle='#ffe0ec';x.fillRect(0,0,w,h);x.strokeStyle='#ff8ab0';x.lineWidth=10;x.beginPath();x.arc(128,128,118,0,7);x.stroke();
  x.fillStyle='#d8306a';x.textAlign='center';x.font='900 34px Inter';x.fillText('BEM-VINDO',128,112);x.fillText('AO LAR',128,152);for(let i=0;i<10;i++){x.fillStyle=['#6ac8f0','#f2c84a','#6ac86a'][i%3];const a=i*0.628;x.beginPath();x.arc(128+92*Math.cos(a),128+92*Math.sin(a),6,0,7);x.fill()}});
const BOLO=new THREE.Group();S.add(BOLO);{const bm=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.22,0.2,36),[toon('#ff9ab8'),toon({map:bolT}),toon('#ff9ab8')]);bm.position.y=0.1;bm.rotation.y=Math.PI/2;BOLO.add(bm);
  const bk=new THREE.Mesh(new THREE.CylinderGeometry(0.235,0.235,0.22,36),INK);bk.position.y=0.1;BOLO.add(bk);cyl(0.25,0.25,0.015,branco,0,0.005,0,0.008,BOLO);
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2;ball(0.022,branco,0.21*Math.cos(a),0.2,0.21*Math.sin(a),0,BOLO)}}
BOLO.position.set(OK-0.45,0.78,-0.6);
const luzOK=new THREE.PointLight('#ffd8a0',6,10,1.2);luzOK.position.set(OK,2.5,0);S.add(luzOK);cyl(0.3,0.2,0.1,toon('#ffd0e0'),OK,2.74,0,0);
// ================= OUTRO ESCRITÓRIO com o PIANO (OE) =================
const OE=160;
sala(OE,0,6,6,2.8,toon({map:listraParede('#e0d0ff','#a890e0'),side:THREE.DoubleSide}),toon({map:tabua}),[],'#f4f0ff');
box(0.42,1.3,1.6,toon('#2a1a22'),OE-2.65,0.65,-0.6,0.03);box(0.36,0.08,1.6,toon('#2a1a22'),OE-2.25,0.86,-0.6,0.02);box(0.46,0.06,1.64,toon('#3a2a32'),OE-2.65,1.32,-0.6,0.02);
for(const s of [-1,1])box(0.36,0.86,0.06,toon('#2a1a22'),OE-2.25,0.43,-0.6+s*0.78,0.015);
const TECLAS=[];for(let i=0;i<14;i++){const k=box(0.26,0.03,0.095,branco,OE-2.2,0.915,-1.22+i*0.1,0.006);TECLAS.push(k)}
for(let i=0;i<13;i++){if([2,6,9,13].includes(i%7===2||i%7===6?i:-1))continue;if(i%7===2||i%7===6)continue;const k=box(0.16,0.04,0.05,preto,OE-2.25,0.945,-1.17+i*0.1,0.004);TECLAS.push(k)}
TECLAS.forEach(k=>k.userData.y0=k.position.y);
box(0.3,0.02,0.4,toon('#f4efe2'),OE-2.55,1.36,-0.6,0.008);for(let k=0;k<5;k++)cyl(0.04,0.04,0.12,toon(['#f2c84a','#e86a8a'][k%2]),OE-2.6,1.42+0.0,-1.2+k*0.12,0.008);
box(0.45,0.45,0.9,toon('#5a3a4a'),OE-1.45,0.225,-0.6,0.02);
{const q=box(1.0,0.7,0.03,toon('#f4efe2'),OE+0.4,1.7,-2.97,0.015);box(0.8,0.5,0.02,toon('#f0a03a'),OE+0.4,1.7,-2.95,0)}
box(1.2,0.06,0.6,madeira,OE+1.6,0.75,-2.5,0.02);box(0.6,0.4,0.05,preto,OE+1.6,1.0,-2.72,0.01);
cyl(0.22,0.17,0.45,toon('#c86a4a'),OE+2.4,0.22,2.3,0.02);for(let k=0;k<7;k++){const f3=ball(0.22,toon('#6aca5a'),OE+2.4+Math.cos(k)*0.15,0.75+k*0.12,2.3+Math.sin(k*2)*0.15,0.015);f3.scale.set(0.6,1.2,0.35);f3.rotation.y=k}
janela(OE+2.97,1.6,-0.6,1.3,1.1,-Math.PI/2,vRoxa);
const luzOE=new THREE.PointLight('#ffe0c0',5,9,1.2);luzOE.position.set(OE,2.5,0);S.add(luzOE);cyl(0.3,0.2,0.1,branco,OE,2.74,0,0.015);
// ================= OUTRO QUARTO (OQ) com os brinquedos =================
const OQ=190;
sala(OQ,0,5,5,2.7,toon({map:estrelaParede('#c8b8f0','#f2e07a'),side:THREE.DoubleSide}),toon({map:piso('#ffd8e8','#e8a8c8',4)}),[],'#2a2a6a');
box(1.1,0.4,2.1,toon('#f2c84a'),OQ-1.4,0.2,0.0,0.03);box(1.0,0.16,2.0,toon('#ffffff'),OQ-1.4,0.48,0.0,0.02);box(1.04,0.06,1.35,toon('#6ac8f0'),OQ-1.4,0.58,0.35,0.02);
box(0.6,0.12,0.35,toon('#ffe0f0'),OQ-1.4,0.62,-0.75,0.02);box(1.1,1.0,0.08,toon('#e86a8a'),OQ-1.4,0.65,-1.06,0.02);
box(1.8,0.05,0.35,madeira,OQ+0.6,1.05,-2.32,0.015);box(1.8,0.05,0.35,madeira,OQ+0.6,1.65,-2.32,0.015);
const ROBO=new THREE.Group();ROBO.position.set(OQ+0.15,1.08,-2.3);ROBO.rotation.y=-0.35;S.add(ROBO);
{const pr=toon('#b8c0d0');box(0.18,0.2,0.12,pr,0,0.15,0,0.012,ROBO);box(0.15,0.13,0.12,pr,0,0.33,0,0.012,ROBO);ball(0.025,toon('#e84a3a'),0,0.44,0,0.006,ROBO);cyl(0.005,0.005,0.05,preto,0,0.41,0,0,ROBO);
 for(const s of [-1,1]){box(0.05,0.1,0.05,pr,s*0.05,0.03,0,0.008,ROBO);box(0.04,0.14,0.04,pr,s*0.12,0.16,0,0.008,ROBO)}box(0.08,0.025,0.01,toon('#e84a3a'),0,0.29,0.065,0,ROBO);
 const ch=box(0.02,0.06,0.02,toon('#f2c84a'),0,0.18,-0.08,0.005,ROBO);ch.rotation.x=Math.PI/2}
const ROBOOLHO=new THREE.MeshBasicMaterial({color:'#e8c84a'});for(const s of [-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.02,10,8),ROBOOLHO);e.position.set(s*0.035,0.35,0.06);ROBO.add(e)}
const BONECA=new THREE.Group();BONECA.position.set(OQ+0.95,1.08,-2.3);BONECA.rotation.y=-0.5;S.add(BONECA);
{const pn=toon('#58a0e8');box(0.16,0.18,0.1,pn,0,0.16,0,0.012,BONECA);ball(0.09,toon('#f0c8a0'),0,0.34,0,0.012,BONECA);for(let i=0;i<9;i++){const a=Math.PI*(0.1+i/8*0.8);ball(0.03,toon('#e86a2a'),0.09*Math.cos(a),0.36+0.07*Math.sin(a),-0.02,0.006,BONECA)}
 for(const s of [-1,1]){const p=box(0.05,0.12,0.05,toon('#e8b84a'),s*0.04,0.04,0.06,0.008,BONECA);p.rotation.x=1.5;box(0.04,0.13,0.04,pn,s*0.11,0.18,0,0.008,BONECA);
  const x1=box(0.025,0.006,0.005,preto,s*0.032,0.35,0.088,0,BONECA);x1.rotation.z=0.7;const x2=box(0.025,0.006,0.005,preto,s*0.032,0.35,0.088,0,BONECA);x2.rotation.z=-0.7}
 const bc=box(0.05,0.006,0.005,toon('#a83a3a'),0,0.3,0.088,0,BONECA)}
for(let k=0;k<5;k++)box(0.08,0.24,0.18,toon(['#e84a3a','#3a8ae8','#f2c84a','#6ac86a','#a86ae8'][k]),OQ+0.0+k*0.1,1.8,-2.34,0.008);
janela(OQ+2.47,1.6,-0.4,1.1,1.1,-Math.PI/2,vRoxa);
const luzOQ=new THREE.PointLight('#ffd8f0',4,8,1.2);luzOQ.position.set(OQ,2.4,0);S.add(luzOQ);ball(0.15,toon('#fff4a8'),OQ,2.55,0,0.015);
// ---------- luz geral ----------
const HEMI=new THREE.HemisphereLight('#e6ecf6','#7a6a5a',1.15);S.add(HEMI);
const FILL=new THREE.PointLight('#ffe2c8',1.0,4,1.5);CAM.add(FILL);FILL.position.set(0.2,0.3,0);S.add(CAM);
// ---------- TEMPOS ----------
const T_COR=6.4,T_SALA=10.4,T_TUN=14.6,T_OK=20.3;
const cena=t=>{if(t<T_COR)return'quarto';if(t<T_SALA)return'corredor';if(t<T_TUN)return'sala';if(t<T_OK)return'tunel';const e=EV('escritorio')+0.55,j=EV('jantar')+1.0,q=EV('quarto')+1.2;
  if(t<e)return'ocozinha';if(t<j)return'oescr';if(t<q)return'ojantar';if(t<186)return'oquarto';if(t<189.3)return'manhaQ';return'cozinha'};
const angTo=(from,to)=>Math.atan2(to.x-from.x,to.z-from.z);
const lerpV=(a,b,u)=>a.clone().lerp(b,u);
const wrap=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a};
function cab(P){P.G.updateMatrixWorld(true);const w=V(0,0,0);P.HD.getWorldPosition(w);return w}
function ratoPos(t){
  if(t<4.1)return {p:V(QX+0.5,0,-1.7),ry:1.0,v:t>3.6};
  if(t<T_COR){const u=sm(4.2,6.0,t);const a=V(QX+0.5,0,-1.7),b=V(QX+2.7,0,1.2);return {p:lerpV(a,b,u),ry:angTo(a,b),v:u<0.99,anda:u>0&&u<1}}
  if(t<T_SALA){const u=(t-T_COR)/4;return {p:V(HX+0.15*Math.sin(t*3),0,lerp(3.6,-4.5,u)),ry:Math.PI,v:true,anda:true}}
  if(t<T_TUN){const a=V(LX+0.6,0,-0.8),b=V(PX,0,-4.15);const u=sm(T_SALA+0.2,T_SALA+1.5,t);return {p:lerpV(a,b,u),ry:angTo(a,b),v:u<0.97,anda:true}}
  return {v:false}}
function focoJantar(t){   // quem está falando na mesa (com memória de quem falou por último)
  let f='OutraMae';for(const x of J.falas){if(x.ini>t+0.2)break;if(x.quem==='OutraMae'||x.quem==='OutroPai')f=x.quem}return f}
function rig(t){
  let eye,tg,roll=0,fov=58;const br=V(0.01*Math.sin(t*1.1),0.012*Math.sin(t*1.7),0);const c=cena(t);
  if(c==='quarto'||c==='manhaQ'){
    const t0=c==='quarto'?0:186;const deit=V(QX-1.4,0.82,-0.7),sent=V(QX-1.2,1.12,-0.3);
    eye=deit.clone().lerp(sent,sm(t0+(c==='quarto'?3.3:1.2),t0+(c==='quarto'?4.2:2.3),t));tg=V(QX+0.6,1.7,1.2).lerp(V(QX+0.8,0.6,0.4),sm(t0+3.3,t0+4.3,t)*(c==='quarto'?1:0));
    if(c==='manhaQ')tg.lerp(V(QX+0.6,1.5,-2.4),sm(187.5,188.6,t));
    if(c==='quarto'){const r=ratoPos(t);if(r.p&&t>3.6)tg.lerp(r.p.clone().add(V(0,0.1,0)),sm(3.8,4.4,t));eye.lerp(V(QX+0.5,1.42,0.5),sm(5.5,6.4,t))}
  } else if(c==='corredor'){
    const u=(t-T_COR)/4;eye=V(HX,1.42,lerp(6.0,-0.5,sm(0,1,u)*0.9+u*0.1));eye.y+=0.03*Math.abs(Math.sin(t*Math.PI*1.9));const r=ratoPos(t);tg=V(HX,0.25,r.p.z-0.8);
  } else if(c==='sala'||c==='tunel'){
    const t0=T_SALA;eye=V(LX+1.5,1.42,1.6).lerp(V(PX+0.3,1.42,-2.3),sm(t0+0.1,t0+1.6,t));tg=V(PX,0.3,-4.0);
    const ag=sm(t0+1.6,t0+2.2,t);eye.lerp(V(PX+0.05,0.6,-3.15),ag);tg.lerp(V(PX,0.36,-4.4),ag);
    const ol=sm(t0+3.0,t0+3.8,t);eye.lerp(V(PX,0.43,-3.45),ol);tg.lerp(V(PX,0.4,TZ1),ol);
    if(c==='tunel'){const u=sm(T_TUN,T_TUN+5.0,t);eye=V(PX+0.03*Math.sin(t*2),0.42+0.025*Math.abs(Math.sin(t*Math.PI*1.6)),lerp(-3.45,TZ1+0.55,u));tg=V(PX,0.4,TZ1-1);roll=0.05*Math.sin(t*1.3)}
  } else if(c==='ocozinha'){
    eye=V(OK+0.6,1.42,2.5).lerp(V(OK+0.35,1.42,1.15),sm(T_OK+0.6,T_OK+3.6,t));const m=cab(OMAE);tg=m.clone();
    tg.lerp(V(OK-1.0,1.3,-3.1),(1-sm(EV('vira')-0.4,EV('vira')+0.4,t))*0.3);
    const z1=sm(EV('vira')+0.5,EV('vira')+1.1,t)*(1-sm(FI(2)-0.2,FI(2)+0.6,t)),z2=sm(FI(2)+1.6,FI(2)+2.6,t)*(1-sm(FI(3)+0.4,FI(3)+1.2,t));
    fov=58-30*z1-18*z2;tg.add(V(0,0.04*(z1+z2),0));
    tg.lerp(V(OK+3,1.4,0),sm(FF(3)-1.4,FF(3)-0.8,t)*0.5);
  } else if(c==='oescr'){
    const e0=EV('escritorio')+0.55;eye=V(OE+1.5,1.42,3.0).lerp(V(OE-0.9,1.42,1.35),sm(e0+0.1,e0+2.3,t));const p=cab(OPAI);tg=p.clone().add(V(0,-0.1,0));
    tg.lerp(V(OE-2.2,0.95,-0.6),sm(FI(7)+0.3,FI(7)+0.9,t)*(1-sm(FF(7)+0.3,FF(7)+0.9,t))*0.8);    // "o piano me toca": olha pras teclas
    const lv=EV('luvas');tg.lerp(V(OE-2.05,1.0,-0.6),sm(lv+0.1,lv+0.6,t)*(1-sm(lv+1.8,lv+2.4,t))*0.85);
    tg.lerp(V(OE-2.2,0.95,-0.6),sm(FI(8)+5.5,FI(8)+6.3,t)*(1-sm(FI(8)+9.0,FI(8)+9.8,t))*0.6);
    tg.lerp(p.clone().add(V(0,0.4,0.3)),sm(FI(10)+1.4,FI(10)+2.0,t)*0.5);
  } else if(c==='ojantar'){
    eye=V(OK+0.1,1.2,0.78);let s=V(0,0,0);for(let k=0;k<6;k++){const q=focoJantar(t-k*0.1)==='OutroPai'?V(OK-1.5,1.45,-0.6):V(OK,1.5,-1.6);s.add(q)}tg=s.multiplyScalar(1/6);
    tg.lerp(V(OK,1.1,-1.0),sm(FI(13)-0.4,FI(13)+0.4,t)*(1-sm(FF(13)-0.2,FF(13)+0.5,t)));    // oração
    tg.lerp(V(OK,0.8,-0.2),sm(FI(15)-0.3,FI(15)+0.3,t)*(1-sm(FF(15),FF(15)+0.6,t)));   // "tá uma delícia": olha o prato
    const tr=EV('trem');tg.lerp(V(OK+0.45,0.82,-0.15),sm(tr-1.6,tr-1.0,t)*(1-sm(tr+1.4,tr+2.0,t)));
    const bo=EV('bolo');tg.lerp(V(OK+0.25,0.85,0.05),sm(bo+0.05,bo+0.4,t)*(1-sm(bo+0.9,bo+1.3,t)));
    const vb=sm(bo+0.9,bo+1.5,t)*(1-sm(FF(22)+0.5,FF(22)+1.2,t));eye.lerp(V(OK-0.15,1.42,0.4),vb);tg.lerp(V(OK-0.45,0.88,-0.6),vb);
    const ch=sm(FI(31)+1.3,FI(31)+1.9,t)*(1-sm(EV('trovao')+1.4,EV('trovao')+2.0,t));tg.lerp(V(OK+0.25,1.6,-3.4),ch);   // chuva e trovão na janela
    const mo=sm(FF(35)-1.9,FF(35)-1.3,t)*(1-sm(FF(35)+0.6,FF(35)+1.2,t));tg.lerp(V(OK,0.9,0.1),mo);                    // as mãos com urtiga
    const fr=sm(FI(37)-0.1,FI(37)+0.5,t)*(1-sm(FF(37)+0.2,FF(37)+0.9,t));fov=58-14*fr;
  } else if(c==='oquarto'){
    eye=V(OQ-1.25,1.08,0.45);tg=V(OQ+0.15,1.35,-2.3);tg.lerp(V(OQ+0.95,1.4,-2.3),sm(FI(42)-0.3,FI(42)+0.3,t));
    const mo=sm(EV('lama')+0.1,EV('lama')+0.7,t);tg.lerp(V(OQ-1.0,0.3,1.6),mo);fov=58-26*sm(EV('quarto')+1.6,EV('quarto')+2.6,t)*(1-mo);
    const de=sm(FF(43)+0.3,FF(43)+1.2,t);eye.lerp(V(OQ-1.35,0.8,-0.45),de);tg.lerp(V(OQ-0.3,1.75,0.6),de);
  } else {   // cozinha de verdade, de manhã
    eye=V(0.42,1.42,1.45);const mae=V(0,1.6,-1.35),pai=V(-1.1,1.6,-0.55);let s=V(0,0,0);
    for(let k=0;k<6;k++){const tt=t-k*0.1;const p=(tt>FI(48)-0.2&&tt<FI(50))?pai:mae;s.add(p)}tg=s.multiplyScalar(1/6);
    tg.lerp(V(-0.85,0.2,-0.55),sm(FI(49)+0.2,FI(49)+0.8,t)*(1-sm(FI(49)+2.0,FI(49)+2.6,t)));   // "meu chinelo é azul": olha o chinelo
    const h=sm(FF(50)+0.2,FF(50)+1.0,t);tg.lerp(V(0.42,0.3,0.6),h);
  }
  eye.add(br);return {eye,tg,roll,fov};
}
// ---------- 2D: mãos (com urtiga e lama), pálpebras, títulos ----------
const XAD=(()=>{const p=document.createElement('canvas');p.width=p.height=40;const x=p.getContext('2d');x.fillStyle='#3a4a6a';x.fillRect(0,0,40,40);x.fillStyle='rgba(150,170,210,0.35)';x.fillRect(0,12,40,8);x.fillRect(12,0,8,40);x.fillStyle='rgba(230,230,250,0.4)';x.fillRect(0,28,40,3);x.fillRect(28,0,3,40);return O.createPattern(p,'repeat')})();
function rr(x,y,w,h,r,fill,lw=5){O.beginPath();O.roundRect(x,y,w,h,r);if(fill){O.fillStyle=fill;O.fill()}if(lw){O.lineWidth=lw;O.strokeStyle='#1a1210';O.stroke()}}
let VERM=0,LAMA=0;
function mao(x,y,rot,esq,punho=false,s=1){const pele='#b07a52';O.save();O.translate(x,y);O.rotate(rot);O.scale(esq?-s:s,s);
  O.beginPath();O.moveTo(-60,320);O.lineTo(-50,60);O.lineTo(52,60);O.lineTo(64,320);O.closePath();O.fillStyle=XAD;O.fill();O.lineWidth=6;O.strokeStyle='#1a1210';O.stroke();
  rr(-58,40,116,34,12,'#d8e0f0',5);
  if(punho){rr(-52,-60,104,110,40,pele);for(let k=0;k<4;k++)rr(-46+k*24,-70,22,34,11,pele,4);rr(-66,-20,26,46,13,pele,4)}
  else{rr(-48,-50,96,100,36,pele);for(const [fx,fh] of [[-38,58],[-13,66],[12,62],[34,50]])rr(fx,-50-fh+34,22,fh,11,pele,4);rr(-66,-14,26,54,13,pele,4)}
  if(VERM>0.01){O.globalAlpha=VERM*(1-LAMA*0.9);O.fillStyle='#e0403a';for(const [a,b,r] of [[-20,-10,16],[14,8,13],[-4,26,11],[22,-30,9],[-30,20,8],[0,-40,10],[30,30,7]]){O.beginPath();O.ellipse(a,b,r,r*0.8,0.4,0,7);O.fill()}
    O.fillStyle='#ff8a7a';for(const [a,b] of [[-18,-12],[12,6],[-2,24]]){O.beginPath();O.arc(a,b,3,0,7);O.fill()}O.globalAlpha=1}
  if(LAMA>0.01){O.save();O.beginPath();O.rect(-80,-140,160,140+40*LAMA);O.clip();O.globalAlpha=0.92;O.fillStyle='#6a4a2a';O.beginPath();O.ellipse(0,-10,56*LAMA+10,62*LAMA+10,0,0,7);O.fill();
    O.fillStyle='#8a6a3a';for(const [a,b,r] of [[-14,-20,12],[16,4,10],[-4,30,8]]){O.beginPath();O.arc(a,b,r*LAMA,0,7);O.fill()}O.restore();O.globalAlpha=1}
  O.restore()}
function txt(s,x,y,size,col,peso=900,lw=0.18,al='center'){O.font=`${peso} ${size}px Inter`;O.textAlign=al;O.lineJoin='round';if(lw){O.lineWidth=size*lw;O.strokeStyle='#1a1210';O.strokeText(s,x,y)}O.fillStyle=col;O.fillText(s,x,y)}
function palpebra(a){if(a<=0.001)return;O.fillStyle='#050308';const h=a*H*0.56;O.beginPath();O.moveTo(0,0);O.lineTo(W,0);O.lineTo(W,h*0.85);O.quadraticCurveTo(W/2,h*1.15,0,h*0.85);O.closePath();O.fill();
  O.beginPath();O.moveTo(0,H);O.lineTo(W,H);O.lineTo(W,H-h*0.85);O.quadraticCurveTo(W/2,H-h*1.15,0,H-h*0.85);O.closePath();O.fill()}
function overlay2D(t){
  VERM=0;LAMA=0;
  // sala: a mão abre a portinha
  const ab=sm(T_SALA+2.2,T_SALA+2.6,t)*(1-sm(T_SALA+3.3,T_SALA+3.8,t));if(ab>0.01){VERM=1;mao(700-90*sm(T_SALA+2.5,T_SALA+3.2,t),lerp(1000,520,ab),-0.2,false,false,1.0)}
  // túnel: engatinhando
  if(t>T_TUN-0.1&&t<T_OK){VERM=1;const ph=(t-T_TUN)*Math.PI*1.6,e=sm(T_TUN-0.1,T_TUN+0.4,t);const sai=sm(T_OK-1.2,T_OK-0.9,t);for(const [s,x] of [[0,400],[1,880]]){const k=Math.sin(ph+s*Math.PI);mao(x+20*k,lerp(1000,700-50*Math.max(0,k),e*(1-sai)),s?-0.25:0.25,!s,false,0.95)}
    const pz=sm(T_OK-0.9,T_OK-0.5,t);if(pz>0.01)mao(660,lerp(900,430,pz),-0.05,false,false,0.8*pz+0.2)}
  // escritório: levanta a mão junto com o Outro Pai
  const lm=sm(FF(10)-0.8,FF(10)-0.4,t)*(1-sm(FF(12)-0.2,FF(12)+0.4,t));if(lm>0.01){mao(900,lerp(1000,330,lm)+12*Math.sin(t*9),-0.1,false,false,1.05)}
  // jantar: as mãos com urtiga
  const mo=sm(FF(35)-1.7,FF(35)-1.1,t)*(1-sm(FF(35)+0.5,FF(35)+1.0,t));if(mo>0.01){VERM=1;mao(470,lerp(1000,560,mo),0.3,true);mao(810,lerp(1000,560,mo),-0.3,false)}
  // outro quarto: lama nas mãos vermelhas
  const la=sm(EV('lama')+0.3,EV('lama')+0.8,t)*(1-sm(FF(43)+0.2,FF(43)+0.8,t));if(la>0.01){VERM=1;LAMA=sm(EV('lama')+0.9,EV('lama')+2.3,t);mao(470,lerp(1000,540,la),0.3,true);mao(810,lerp(1000,540,la),-0.3,false);
    if(false){const lp=sm(EV('lama')+0.7,EV('lama')+1.0,t)*(1-sm(EV('lama')+2.1,EV('lama')+2.4,t));O.save();O.globalAlpha=lp;O.fillStyle='#a8714b';O.strokeStyle='#1a1210';O.lineWidth=5;const mx=640+120*Math.sin((t-EV('lama'))*4);O.beginPath();O.ellipse(mx,lerp(80,300,lp),70,60,0.3,0,7);O.fill();O.stroke();O.fillStyle='#6a4a2a';O.beginPath();O.ellipse(mx,lerp(80,300,lp)+30,50,30,0,0,7);O.fill();O.restore()}}
  // gancho: a vermelhidão sumiu
  const gh=sm(FF(50)+0.4,FF(50)+1.1,t);if(gh>0.01){const vira=sm(FF(50)+2.0,FF(50)+2.6,t);const sx=Math.cos(vira*Math.PI);O.save();const z=1+0.25*sm(FF(50)+2.8,FF(50)+4.5,t);O.translate(640,560);O.scale(z,z);O.translate(-640,-560);
    mao(470,lerp(1000,560,gh),0.3,true,false,1);mao(810,lerp(1000,560,gh),-0.3,false,false,1);O.restore()}
}
function titulo(t){const a=sm(0.6,1.2,t)*(1-sm(3.4,4.0,t));
  if(a>0){O.save();O.globalAlpha=a;txt('O CASARÃO',W/2,250,78,'#ffffff');txt('COR-DE-ROSA',W/2,335,78,'#f7a8c4');txt('PARTE 3 · A OUTRA MÃE',W/2,405,34,'#ffe27a');O.restore()}
  // cortes com fade preto
  let b=0;for(const c of [T_COR,T_SALA,EV('escritorio')+0.55,EV('jantar')+1.0,EV('quarto')+1.2,189.3])b=Math.max(b,1-Math.abs(t-c)/0.4);
  b=Math.max(b,sm(183.0,184.4,t)*(1-sm(185.6,186.2,t)));b=Math.max(b,1-sm(0,0.8,t));
  const f0=FF(50)+5.0;b=Math.max(b,sm(f0,f0+1.0,t));
  if(b>0){O.fillStyle=`rgba(0,0,0,${cl(b)})`;O.fillRect(0,0,W,H)}
  const fl=sm(T_OK-0.6,T_OK-0.1,t)*(1-sm(T_OK,T_OK+0.9,t));if(fl>0){O.fillStyle=`rgba(255,250,240,${fl})`;O.fillRect(0,0,W,H)}
  const c=sm(f0+1.2,f0+1.8,t);if(c>0){O.save();O.globalAlpha=c;txt('CONTINUA...',W/2,330,84,'#ffffff');txt('@dudu.aventuras_',W/2,400,30,'#ffe27a');O.restore()}}
// ---------- quadro ----------
window.setDados=(j,a)=>{J=j;AMP=a};
function pose(P,t,quem,cfg){const a=amp(quem,t);P.BOCA.scale.set(1.2+a*0.3,0.35+a*1.6,0.6);const pis=((t+cfg.ph)%3.6)<0.12;P.palp.forEach(p=>p.visible=pis&&!cfg.semPiscar);return a}
function andar(P,t,on){P.pernas.forEach((p,i)=>p.rotation.x=on?0.5*Math.sin(t*8+i*Math.PI):0)}
function fala(P,t,quem,ph){const a=pose(P,t,quem,{ph,semPiscar:P===OMAE});const g=a>0.05?1:0;P.bracos[0].rotation.set(-0.2-0.3*g*Math.abs(Math.sin(t*3.3)),0,0.12);P.bracos[1].rotation.set(-0.15-0.25*g*Math.abs(Math.sin(t*2.9+1)),0,-0.12);
  P.HD.rotation.set(0.04*Math.sin(t*1.2),0,0.04*Math.sin(t*1.7));return a}
function riso(P,t,a,b){if(t>a&&t<b){const k=Math.abs(Math.sin((t-a)*14))*sm(a,a+0.2,t)*(1-sm(b-0.3,b,t));P.G.position.y+=0.03*k;P.HD.rotation.x=-0.25*k}}
const HEMIC=new THREE.Color();
window.draw=function(t){
  const c=cena(t),k=rig(t);CAM.position.copy(k.eye);CAM.up.set(Math.sin(k.roll),Math.cos(k.roll),0);CAM.lookAt(k.tg);if(CAM.fov!==k.fov){CAM.fov=k.fov;CAM.updateProjectionMatrix()}
  // luz de cada lugar
  const noite=c==='quarto'||c==='corredor'||c==='sala'||c==='tunel';
  if(noite){HEMI.color.set('#5a6aa8');HEMI.groundColor.set('#1a1a2a');HEMI.intensity=0.55}else if(c==='manhaQ'||c==='cozinha'){HEMI.color.set('#fff4e0');HEMI.groundColor.set('#8a7a6a');HEMI.intensity=1.25}else{HEMI.color.set('#ffe8f0');HEMI.groundColor.set('#a87a6a');HEMI.intensity=1.25}
  FILL.intensity=noite?0.5:1.0;luzQ.intensity=c==='quarto'?1.2:0;solQ.intensity=c==='manhaQ'?5:0;
  vQ.map=(c==='manhaQ'?vDia:vNoite).map;
  // trovão na outra cozinha e "fria" (luz cai)
  const tv=EV('trovao')+0.2,d=t-tv,ra=(d>0&&d<0.5)?(d<0.08?1:d<0.16?0.2:d<0.24?0.8:0)*(1-d*1.5):0;
  gotas.opacity=sm(FI(31)+1.2,FI(31)+2.2,t);gotasT.offset.y=t*0.55;vOK.color.setScalar(1+ra*1.6);
  const fria=sm(FI(37),FI(37)+0.6,t)*(1-sm(FF(37)+0.3,FF(37)+1.0,t));luzOK.intensity=6*(1-0.55*fria)+ra*6;if(c==='ojantar'||c==='ocozinha')HEMI.intensity=1.25*(1-0.45*fria)+ra;
  // portinha e túnel
  const tA=T_SALA+2.5;PORTINHA.rotation.y=0.12+1.35*sm(tA+0.2,tA+0.9,t);LUZPORT.intensity=(c==='sala'||c==='tunel')?2.5+1.5*sm(tA+0.2,tA+0.9,t):0;
  tunelT.offset.set(t*0.05,-t*0.12);ANEIS.forEach((a,i)=>a.scale.setScalar(1+0.03*Math.sin(t*3+i)));
  PORTA2.rotation.y=1.3*sm(T_OK-0.85,T_OK-0.4,t);
  // rato
  const r=ratoPos(t);RATO.visible=!!r.v;if(r.v){RATO.position.copy(r.p);RATO.position.y=r.anda?0.006*Math.abs(Math.sin(t*40)):0;RATO.rotation.y=r.ry}
  // pessoas
  for(const P of [OMAE,OPAI,MAE,PAI]){P.G.visible=false;emPe(P);P.G.position.y=0}
  luvas(OPAI,false);
  if(c==='ocozinha'){const P=OMAE;P.G.visible=true;const v=EV('vira');const a=V(OK-1.0,0,-2.6),b=V(OK-0.35,0,-1.95);
    const u=sm(FI(1)+0.2,FI(1)+1.8,t);P.G.position.copy(lerpV(a,b,u));andar(P,t,u>0&&u<1);fala(P,t,'OutraMae',0);
    const fr=angTo(P.G.position,CAM.position);P.G.rotation.y=lerp(Math.PI,fr+(fr<0?2*Math.PI:0),sm(v-0.1,v+0.7,t));
    if(t<v+0.2){P.bracos[0].rotation.set(-1.0+0.15*Math.sin(t*6),0,0.3);P.bracos[1].rotation.set(-1.1+0.15*Math.sin(t*6+2),0,-0.3);P.HD.rotation.x=0.3}
    riso(P,t,FI(3)+0.6,FI(3)+1.6);
    if(t>FF(3)-1.6)P.bracos[0].rotation.set(-1.5,0,-0.9)}   // aponta pro escritório
  if(c==='oescr'){const P=OPAI;P.G.visible=true;sentar(P);P.G.position.set(OE-1.45,-0.3,-0.6);P.G.rotation.y=-Math.PI/2;const lv=EV('luvas');
    luvas(P,t>lv+0.9);const a=pose(P,t,'OutroPai',{ph:1.1});
    const toca=(t<FI(8)-0.2||t>FF(8)+0.3)?0.35:1;const st=Math.floor(t*(toca>0.5?5:3));
    for(let i=0;i<2;i++){const h=((st*7+i*13)%5)/5;P.bracos[i].rotation.set(-1.22+0.12*h*toca+(t>lv&&t<lv+1.2?-0.25:0),0,(i?-1:1)*(0.08+0.12*((st*3+i)%3)/3))}
    TECLAS.forEach((kk,i)=>kk.position.y=kk.userData.y0-(((st*5+i*3)%7)<(toca>0.5?2:1)?0.012:0));
    const fr=wrap(angTo(cab(P),CAM.position)-P.G.rotation.y);const olha=sm(FI(5)-0.3,FI(5)+0.2,t)*(t<FI(7)+0.4||t>FF(7)+0.6?1:0.2);
    P.HD.rotation.set(0.05*Math.sin(t*1.3),cl(fr,-1.3,1.3)*olha,0.05*Math.sin(t*2.1)*(toca>0.5?1:0.3));
    const sobe=sm(FF(10)-1.0,FF(10)-0.6,t)*(1-sm(FF(12)-0.2,FF(12)+0.4,t));if(sobe>0){P.G.rotation.y=lerp(-Math.PI/2,-Math.PI/2+fr*0.6,sobe);P.bracos[1].rotation.set(-2.7*sobe,0,-0.75*sobe)}
    riso(P,t,FI(11),FF(11)+0.3)}
  if(c==='ojantar'){OMAE.G.visible=OPAI.G.visible=true;sentar(OMAE);sentar(OPAI);OMAE.G.position.set(OK,-0.3,-1.55);OMAE.G.rotation.y=0;OPAI.G.position.set(OK-1.55,-0.3,-0.6);OPAI.G.rotation.y=Math.PI/2;
    fala(OMAE,t,'OutraMae',0);fala(OPAI,t,'OutroPai',1.1);
    for(const P of [OMAE,OPAI]){const fr=wrap(angTo(cab(P),CAM.position)-P.G.rotation.y);P.HD.rotation.y=cl(fr,-1,1)*0.7}
    const or=sm(FI(13)-0.3,FI(13)+0.3,t)*(1-sm(FF(13),FF(13)+0.5,t));if(or>0)for(const P of [OMAE,OPAI]){P.HD.rotation.x=0.45*or;P.bracos[0].rotation.set(-1.0*or,0,-0.45*or);P.bracos[1].rotation.set(-1.0*or,0,0.45*or)}
    riso(OMAE,t,FI(14),FF(14));
    const fria=sm(FI(37),FI(37)+0.6,t)*(1-sm(FF(37)+0.3,FF(37)+1.0,t));if(fria>0){OMAE.HD.rotation.x=-0.05;OMAE.HD.rotation.y=0}}
  if(c==='oquarto'){const de=t>FF(43)-0.3;OMAE.G.visible=OPAI.G.visible=t>EV('lama')-0.5;
    OMAE.G.position.set(OQ-0.35,0,0.15);OPAI.G.position.set(OQ-0.35,0,1.25);for(const P of [OMAE,OPAI]){fala(P,t,P===OMAE?'OutraMae':'OutroPai',0.5);P.G.rotation.y=angTo(P.G.position,CAM.position);P.HD.rotation.x=0.3*sm(FF(43),FF(43)+1,t)}
    luvas(OPAI,true);OMAE.bracos[1].rotation.set(-0.5,0,-0.3);if(t>FI(44)&&t<FF(45)+0.3){OMAE.bracos[0].rotation.set(-1.5+0.2*Math.sin(t*10),0,0.2);OPAI.bracos[1].rotation.set(-1.5+0.2*Math.sin(t*10+1),0,-0.2)}}
  else luvas(OPAI,c==='ojantar');
  const b1=amp('Brinq1',t),b2=amp('Brinq2',t);ROBOOLHO.color.set(b1>0.05?'#fff8a0':'#c8a83a');
  if(c==='cozinha'){MAE.G.visible=PAI.G.visible=true;sentar(MAE);sentar(PAI);MAE.G.position.set(0,-0.3,-1.4);MAE.G.rotation.y=0;PAI.G.position.set(-1.15,-0.3,-0.55);PAI.G.rotation.y=Math.PI/2;
    fala(MAE,t,'Mae',0.3);fala(PAI,t,'Pai',1.1);for(const P of [MAE,PAI]){const fr=wrap(angTo(cab(P),CAM.position)-P.G.rotation.y);P.HD.rotation.y=cl(fr,-1,1)*0.75}
    if(t<FI(47)-0.2){MAE.bracos[1].rotation.set(-1.0,0,-0.3);MAE.HD.rotation.x=0.2}
    if(t>FI(50)-0.3){const fr=wrap(angTo(cab(MAE),cab(PAI))-MAE.G.rotation.y);MAE.HD.rotation.y=fr*0.8*sm(FI(50)-0.3,FI(50),t)}
    const co=sm(FF(49)-2.2,FF(49)-1.6,t)*(1-sm(FF(49)+0.6,FF(49)+1.2,t));if(co>0){PAI.bracos[0].rotation.set(0.4*co,0,(0.6+0.15*Math.sin(t*25))*co);PAI.G.position.y+=0.01*Math.sin(t*25)*co}}
  // jantar: trem, milkshake, bolo
  const tr=EV('trem');TREM.visible=c==='ojantar'&&t>tr-1.6;const ut=sm(tr-1.6,tr+0.2,t);TREM.position.set(lerp(OK+1.05,OK+0.4,ut),0.79,-0.15);TREM.rotation.y=Math.PI;
  TREM.position.y+=ut>0&&ut<1?0.003*Math.sin(t*50):0;
  const bo=EV('bolo');SHAKE.visible=c==='ojantar'&&t>bo+0.05;SHAKE.position.set(OK+0.25,0.79,0.05);SHAKE.scale.setScalar(sm(bo+0.05,bo+0.3,t)*(1+0.15*Math.sin(cl((t-bo-0.05)/0.4)*Math.PI)));
  {const k2=rig(t);CAM.position.copy(k2.eye);CAM.up.set(Math.sin(k2.roll),Math.cos(k2.roll),0);CAM.lookAt(k2.tg)}
  R.render(S,CAM);O.drawImage(R.domElement,0,0);
  overlay2D(t);
  const g=O.createRadialGradient(W/2,H/2,H*0.45,W/2,H/2,H*0.95);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,noite?'rgba(5,5,20,0.55)':'rgba(10,8,20,0.32)');O.fillStyle=g;O.fillRect(0,0,W,H);
  // pálpebras: dorme no outro quarto, acorda de manhã, e no comecinho (acordado no escuro)
  palpebra(Math.max(sm(182.9,184.2,t)*(1-sm(186.0,186.9,t)),0));
  titulo(t);
  return OUT.toDataURL('image/jpeg',0.92);
};
await document.fonts.load('900 40px Inter');await document.fonts.load('italic 600 40px Inter');window.READY=true;
</script></body></html>
