// ===================== WENCLEUZA E HIGLOBENTO · PARTE 1 =====================
// falas (J.falas): 0 N era uma vez · 1 N bosque/cavalo · 2 W que cavalo lindo · 3 C profecia · 4 W socorro · 5 N trombou · 6 W desculpa · 7 H frutas
// 8 N piquenique · 9 H prazer · 10 W nome · 11 H sonho · 12 W pé de coco · 13 H coqueiros · 14 W pastor · 15 H cara de Wencleuza · 16 N continua
await document.fonts.load('900 40px Inter');await document.fonts.load('700 40px Inter');await document.fonts.load('italic 700 40px "DejaVu Serif"');
const SC=0.72;
const branco=toon('#fbf6ee'),preto=toon('#1e1c22'),madeira=toon('#8a5a36'),dourado=toon('#f2c03a');
function plano(mat,w,h,x,y,z,ry=0,rx=0,p=S){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.set(rx,ry,0);p.add(m);return m}
function chao(mat,w,l,x,z,ry=0,y=0.012){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;S.add(g);plano(mat,w,l,0,0,0,0,-Math.PI/2,g);return g}
function cone(r,h,m,x,y,z,k=0.04,p=S,s=24){const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.ConeGeometry(r,h,s),m));if(k)g.add(new THREE.Mesh(new THREE.ConeGeometry(r+k,h+2*k,s),INK));g.position.set(x,y,z);p.add(g);return g}
// ---------------- CÉU, LUZ, CHÃO ----------------
S.background=tex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#4aa2e4');g.addColorStop(0.42,'#9ad2f4');g.addColorStop(0.72,'#ffd0e2');g.addColorStop(1,'#ffe4c2');x.fillStyle=g;x.fillRect(0,0,w,h)});
S.fog=new THREE.Fog('#ffd9e6',45,170);
const HEMI=new THREE.HemisphereLight('#fff4ea','#5a8a4a',1.35);S.add(HEMI);
const SOL=new THREE.DirectionalLight('#ffe6c4',1.35);SOL.position.set(-25,30,20);S.add(SOL);
const FILL=new THREE.PointLight('#ffe8d8',0.6,6,1.5);CAM.add(FILL);S.add(CAM);
const MAGIA=new THREE.PointLight('#ff8ae8',0,9,1.3);S.add(MAGIA);
const GRAMA=tex(256,256,(x,w,h)=>{x.fillStyle='#7cc45c';x.fillRect(0,0,w,h);for(let i=0;i<600;i++){x.fillStyle=['#6ab44c','#8cd46c','#5ca444','#a0dc7c'][i%4];x.fillRect(rnd()*w,rnd()*h,3,8)}},[80,80]);
plano(toon({map:GRAMA}),400,400,0,0,0,0,-Math.PI/2);
const TRI=toon({map:tex(128,512,(x,w,h)=>{x.fillStyle='#ecd4a2';x.fillRect(0,0,w,h);for(let i=0;i<70;i++){x.fillStyle=['#dcbe8c','#f6e4bc','#cdb07a'][i%3];x.beginPath();x.ellipse(rnd()*w,rnd()*h,6+rnd()*10,4+rnd()*6,0,0,7);x.fill()}},[1,8])});
chao(TRI,3.2,54,0,-35);chao(TRI,3.2,15,3.6,-2.6,Math.atan2(7.2,12.4));chao(TRI,3.6,3.6,7.4,4.2,0.4,0.013);
// colinas ao fundo
for(const [x,z,r,c] of [[-60,-120,40,'#8ccc6a'],[10,-135,48,'#7cbc5c'],[70,-115,38,'#94d474'],[-95,-60,36,'#88c866'],[95,-40,40,'#84c464'],[0,120,50,'#8ccc6a']])ball(r,toon(c),x,-r*0.62,z,0,S,40);
// nuvens
const NUV=toon({color:'#ffffff',fog:false});
for(const [x,y,z,s] of [[-40,34,-150,6],[30,42,-160,7],[75,30,-130,5],[-85,38,-110,6],[5,30,-175,5],[-20,40,120,6],[60,35,100,5]]){const g=new THREE.Group();g.position.set(x,y,z);S.add(g);
  for(let i=0;i<6;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(s*(0.6+0.4*Math.sin(i*2.3)**2),16,12),NUV);b.position.set((i-2.5)*s*0.7,Math.sin(i*1.7)*s*0.25,Math.cos(i)*s*0.3);b.scale.y=0.7;g.add(b)}}
// ---------------- CASTELO COR-DE-ROSA ----------------
const ROSA=toon('#ffa4ca'),ROSA2=toon('#ffbedb'),TELHA=toon('#b448a0'),PEDRA=toon('#f2d6e2');
const CZ=-66;
box(16,9,8,ROSA,0,4.5,CZ,0.08);
for(let i=0;i<9;i++){box(1,0.9,1,ROSA2,-7.5+i*1.875,9.4,CZ+3.6,0.05);box(1,0.9,1,ROSA2,-7.5+i*1.875,9.4,CZ-3.6,0.05)}
const BAND=[];
function bandeira(x,y,z,c='#ff5aa8'){cyl(0.06,0.06,2.4,branco,x,y+1.2,z,0.02);const g=new THREE.Group();g.position.set(x,y+2.1,z);S.add(g);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(1.3,0.7),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}));m.position.x=0.65;g.add(m);BAND.push(g)}
const JAN=new THREE.MeshBasicMaterial({map:tex(64,128,(x,w,h)=>{x.fillStyle='#5a2a4a';x.beginPath();x.moveTo(0,h);x.lineTo(0,w/2);x.arc(w/2,w/2,w/2,Math.PI,0);x.lineTo(w,h);x.fill();
  x.fillStyle='#fff0b4';x.beginPath();x.moveTo(8,h-8);x.lineTo(8,w/2);x.arc(w/2,w/2,w/2-8,Math.PI,0);x.lineTo(w-8,h-8);x.fill();x.fillStyle='#5a2a4a';x.fillRect(w/2-3,10,6,h);x.fillRect(8,h*0.58,w-16,6)}),transparent:true});
for(const [x,z,r] of [[-8.5,CZ+4.5,2],[8.5,CZ+4.5,2],[-8.5,CZ-4.5,2],[8.5,CZ-4.5,2]]){cyl(r,r+0.1,13,ROSA2,x,6.5,z,0.08,S,28);cyl(r+0.35,r+0.35,0.8,ROSA,x,13.2,z,0.06,S,28);cone(r+0.7,5.6,TELHA,x,16.4,z,0.08,S,28);bandeira(x,19.2,z,x<0?'#ff5aa8':'#ffd84a');
  for(const y of [5,9.6])plano(JAN,0.9,1.6,x,y,z+r+0.02)}
cyl(3,3.1,20,ROSA2,0,10,CZ-1.5,0.08,S,32);cone(3.8,8,TELHA,0,24,CZ-1.5,0.08,S,32);bandeira(0,28,CZ-1.5,'#c86aff');
for(const y of [12,16])plano(JAN,1.1,1.9,0,y,CZ+1.52);
for(const x of [-5.4,-2.9,2.9,5.4])plano(JAN,1.0,1.7,x,5.6,CZ+4.01);
plano(new THREE.MeshBasicMaterial({map:tex(128,128,(x,w,h)=>{x.fillStyle='#ff4a8a';x.beginPath();x.moveTo(64,112);x.bezierCurveTo(-10,60,20,4,64,36);x.bezierCurveTo(108,4,138,60,64,112);x.fill();x.strokeStyle='#ffffff';x.lineWidth=7;x.stroke()}),transparent:true}),1.9,1.9,0,7.2,CZ+4.02);
// portão: arco de pedra, vão escuro e duas folhas de madeira (abrem pra fora)
box(4.4,5.2,0.6,PEDRA,0,2.6,-61.7,0.05);plano(new THREE.MeshBasicMaterial({color:'#2a1424'}),3.0,3.8,0,1.9,-61.39);
const FOLHAS=[];for(const s of [-1,1]){const g=new THREE.Group();g.position.set(s*1.5,0,-61.3);S.add(g);box(1.5,3.7,0.12,madeira,-s*0.75,1.85,0,0.02,g);
  for(const y of [0.8,2.9])box(1.4,0.1,0.04,toon('#4a3020'),-s*0.75,y,0.08,0,g);ball(0.06,dourado,-s*1.25,1.8,0.1,0.01,g);FOLHAS.push(g)}
for(const x of [-6,-4.2,4.2,6]){const g=ball(0.7,toon('#4ca040'),x,0.5,-61.3,0.04);for(let k=0;k<6;k++)ball(0.11,toon(['#ff5a8a','#ffffff','#ff9ac8'][k%3]),x+0.5*Math.cos(k),0.6+0.35*Math.sin(k*1.7),-60.8+0.2*Math.sin(k),0.01)}
// ---------------- BOSQUE ----------------
const TRONCO=toon('#8a5a3a'),FOLHA=[toon('#5cb04a'),toon('#6cc458'),toon('#4c9c40')],IPE=[toon('#ff9ccc'),toon('#ffb8dc'),toon('#ff86c0')],AMAR=[toon('#ffd24a'),toon('#ffe07a'),toon('#ffc83a')];
function arvore(x,z,s=1,tipo=0){const g=new THREE.Group();g.position.set(x,0,z);S.add(g);cyl(0.22*s,0.34*s,3*s,TRONCO,0,1.5*s,0,0.05,g,10);
  const m=tipo===1?IPE:tipo===2?AMAR:FOLHA;
  for(let i=0;i<4;i++){const a=i*2.1+x;ball((1.15-i*0.12)*s,m[i%3],i?Math.cos(a)*0.75*s:0,(3.2+i*0.3)*s,i?Math.sin(a)*0.75*s:0,0.06,g,16)}return g}
const LIVRE=(x,z)=>{if(Math.abs(x)<4&&z<-8)return false;const dx=x-3.6,dz=z+2.6;if(Math.hypot(dx,dz)<8.5)return false;
  if(Math.hypot(x-9,z-8)<7)return false;if(Math.hypot(x+9,z+42)<7.5)return false;if(Math.abs(x)<16&&z<-55)return false;if(Math.hypot(x+15,z+51.5)<4)return false;if(Math.hypot(x-3,z+46)<6)return false;return true};
{let k=0;while(k<95){const x=(rnd()-0.5)*100,z=-58+rnd()*100;if(!LIVRE(x,z))continue;arvore(x,z,0.8+rnd()*0.6,rnd()<0.22?1:rnd()<0.12?2:0);k++}}
arvore(-9.6,-45.2,1.55,0);arvore(14,10,1.1,1);arvore(3.2,15,1.0,2);
for(let k=0;k<40;k++){const x=(rnd()-0.5)*80,z=-55+rnd()*85;if(!LIVRE(x,z))continue;const s=0.5+rnd()*0.5;for(let i=0;i<3;i++)ball(s*(1-i*0.2),FOLHA[i%3],x+i*s*0.6,s*0.6,z+Math.sin(i)*0.3,0.03,S,14)}
// flores (instanciadas): espalhadas e bem densas na clareira, no portão e no piquenique
{const N=4200,I=new THREE.InstancedMesh(new THREE.SphereGeometry(0.085,8,6),toon('#ffffff'),N),T=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.012,0.012,0.2,4),toon('#3c8a30'),N);
  const M4=new THREE.Matrix4(),C=new THREE.Color(),CORES=['#ff6aa8','#ffd84a','#ffffff','#b07aff','#ff8a4a','#7ac8ff','#ff4a6a','#ffb0d8'];let k=0;
  const zonas=[[0,0,50,0.45],[9,8,7,0.2],[4,1,6,0.12],[-9,-42,6,0.08],[0,-55,7,0.08],[-3,-48,6,0.07]];
  while(k<N){const r=rnd();let acc=0,zz=zonas[0];for(const z of zonas){acc+=z[3];if(r<acc){zz=z;break}}
    const a=rnd()*7,d=Math.sqrt(rnd())*zz[2];const x=zz[0]+Math.cos(a)*d*(zz===zonas[0]?1:1),z=(zz===zonas[0]?-12:zz[1])+Math.sin(a)*d*(zz===zonas[0]?0.95:1);
    if(Math.abs(x)<1.8&&z<-8&&z>-62)continue;if(Math.hypot(x-9,z-8)<2.2)continue;if(Math.abs(x+9)<1.7&&Math.abs(z+42)<1.3)continue;if(z<-61.5&&Math.abs(x)<16)continue;
    const h=0.16+rnd()*0.12;M4.makeScale(1,0.75,1).setPosition(x,h,z);I.setMatrixAt(k,M4);I.setColorAt(k,C.set(CORES[k%8]));M4.makeScale(1,h/0.2,1).setPosition(x,h/2,z);T.setMatrixAt(k,M4);k++}
  S.add(I);S.add(T)}
// borboletas
const BOR=[];for(let k=0;k<9;k++){const g=new THREE.Group();S.add(g);const m=new THREE.MeshBasicMaterial({color:['#ffcf3a','#7ac8ff','#ff7ac0','#ffffff','#c88aff'][k%5],side:THREE.DoubleSide});
  for(const s of [-1,1]){const w=new THREE.Group();g.add(w);const p=new THREE.Mesh(new THREE.CircleGeometry(0.08,12),m);p.position.x=s*0.065;p.rotation.x=-Math.PI/2;p.scale.set(0.8,1.05,1);w.add(p);w.userData.s=s}BOR.push(g)}
function borboletas(t,cx,cz,cy=0.8){BOR.forEach((g,k)=>{const a=t*0.45+k*0.7;g.position.set(cx+Math.cos(a)*(1.6+k%3)+0.4*Math.sin(t*1.3+k),cy+0.45*Math.sin(t*1.7+k*1.1)+(k%3)*0.35,cz+Math.sin(a*1.1)*(1.6+(k%2)*1.4));
  g.rotation.y=-a;g.children.forEach(w=>w.rotation.z=w.userData.s*(0.2+1.0*Math.abs(Math.sin(t*13+k))))})}
// ---------------- COQUEIROS ----------------
function coqueiro(x,z,h,incl){const g=new THREE.Group();g.position.set(x,0,z);S.add(g);const n=12;let px=0,py=0;
  for(let i=0;i<n;i++){const u=(i+1)/n,nx=incl*u*u*h*0.3,ny=u*h;const c=cyl(0.26-0.08*u,0.3-0.08*u,Math.hypot(nx-px,ny-py)+0.06,toon(i%2?'#a8804e':'#8e6a40'),(px+nx)/2,(py+ny)/2,0,0.04,g,10);c.rotation.z=-Math.atan2(nx-px,ny-py);px=nx;py=ny}
  const tp=new THREE.Group();tp.position.set(px,py,0);g.add(tp);
  for(let k=0;k<9;k++){const f=new THREE.Group();f.rotation.y=k*Math.PI*2/9;tp.add(f);const a=new THREE.Group();a.rotation.x=-0.25+0.15*(k%2);f.add(a);box(0.55,0.05,1.7,toon(k%2?'#48a838':'#5cc04a'),0,0,0.85,0.03,a);
    const b=new THREE.Group();b.position.z=1.65;b.rotation.x=0.65;a.add(b);box(0.45,0.05,1.5,toon(k%2?'#48a838':'#5cc04a'),0,0,0.72,0.03,b)}
  for(let k=0;k<6;k++)ball(0.24,toon('#7a4a24'),Math.cos(k*1.1)*0.32,-0.32-(k%2)*0.12,Math.sin(k*1.1)*0.32,0.03,tp);return {g,tp}}
const COQ1=coqueiro(-16.5,-50.5,9.5,1),COQ2=coqueiro(-13.2,-53.5,11,-0.7);
// ---------------- PIQUENIQUE ----------------
const PQ=new THREE.Group();PQ.position.set(-9,0,-42);S.add(PQ);
plano(toon({map:tex(256,256,(x,w,h)=>{x.fillStyle='#ffffff';x.fillRect(0,0,w,h);x.fillStyle='rgba(230,50,70,0.55)';for(let i=0;i<8;i+=2){x.fillRect(i*32,0,32,h);x.fillRect(0,i*32,w,32)}},[1,1])}),3.4,2.4,0,0.02,0,0,-Math.PI/2,PQ);
const FRU={};
{const pr=(x,z)=>{cyl(0.24,0.2,0.03,branco,x,0.035,z,0.01,PQ,20)};
  pr(-0.45,-0.55);for(let i=0;i<9;i++)ball(0.038,toon('#e01a2a'),-0.45+0.1*Math.cos(i*0.7)*(i%3?1:0.4),0.08+(i%2)*0.03,-0.55+0.1*Math.sin(i*0.7)*(i%3?1:0.4),0.008,PQ,12);
  pr(0.45,-0.55);for(let i=0;i<6;i++){const c=cone(0.05,0.1,toon('#e8283a'),0.45+0.11*Math.cos(i),0.1,-0.55+0.11*Math.sin(i),0.008,PQ,10);c.rotation.x=Math.PI;cone(0.04,0.03,toon('#3ca838'),0.45+0.11*Math.cos(i),0.155,-0.55+0.11*Math.sin(i),0,PQ,6)}
  for(let i=0;i<3;i++)ball(0.08,toon('#a8d050'),-0.3+i*0.17,0.08,0.55,0.012,PQ,14);{const g=new THREE.Mesh(new THREE.SphereGeometry(0.08,14,8,0,Math.PI*2,0,Math.PI/2),toon('#ff7a8a'));g.position.set(0.2,0.04,0.55);PQ.add(g)}
  for(let i=0;i<4;i++)ball(0.08,toon('#ff8a1a'),0.5+0.12*(i%2),0.08+(i>1?0.1:0),0.4+0.12*Math.floor(i/2)-(i>1?0.06:0),0.012,PQ,14);
  const ab=ball(0.1,toon({map:tex(64,64,(x,w,h)=>{x.fillStyle='#e8b030';x.fillRect(0,0,w,h);x.strokeStyle='#9a6a18';x.lineWidth=3;for(let i=-64;i<128;i+=14){x.beginPath();x.moveTo(i,0);x.lineTo(i+64,64);x.stroke();x.beginPath();x.moveTo(i+64,0);x.lineTo(i,64);x.stroke()}})}),0,0.16,0,0.012,PQ,16);ab.scale.y=1.5;
  for(let k=0;k<7;k++){const c=cone(0.035,0.2,toon('#3cb04a'),0.04*Math.cos(k),0.36,0.04*Math.sin(k),0.006,PQ,6);c.rotation.set(0.35*Math.sin(k),0,0.35*Math.cos(k))}
  cyl(0.28,0.22,0.28,toon('#c8904a'),0.95,0.14,-0.85,0.015,PQ,16);const al=new THREE.Mesh(new THREE.TorusGeometry(0.24,0.025,6,20,Math.PI),toon('#a8763a'));al.position.set(0.95,0.28,-0.85);PQ.add(al);
  for(let i=0;i<4;i++)ball(0.08,toon(['#ff8a1a','#a8d050','#e8283a','#ffd84a'][i]),0.95+0.1*Math.cos(i*1.6),0.3,-0.85+0.1*Math.sin(i*1.6),0.01,PQ,12)}
// ---------------- PERSONAGENS (inspirados nas fotos que o usuário mandou) ----------------
function criar(o,fx){const P=pessoa(o);P.G.scale.setScalar(SC);P.G.rotation.order='YXZ';if(fx)fx(P);P.G.visible=false;
  for(const s of [-1,1])ball(0.018,new THREE.MeshBasicMaterial({color:'#ffffff'}),s*0.13+0.02,0.06,0.372,0,P.HD);return P}
const JAQ=toon('#1c1a20');
const WEN=criar({pele:'#f6cdb2',roupaMat:JAQ,calca:'#f6cdb2',cabelo:'#17100e',tenis:'#1c1a20'},P=>{
  {const v=box(0.1,0.1,0.03,branco,0,1.47,0.225,0.006,P.G);v.rotation.set(-0.2,0,Math.PI/4)}
  for(const s of [-1,1]){const g=box(0.17,0.1,0.07,JAQ,s*0.14,1.54,0.19,0.012,P.G);g.rotation.z=s*0.5}
  P.saia=cyl(0.24,0.5,0.5,toon('#ff8ab8'),0,0.66,0,0.02,P.G,24);
  const cab=toon('#17100e');const tr=ball(0.4,cab,0,-0.12,-0.15,0.02,P.HD);tr.scale.set(1.06,1.15,0.75);
  for(const s of [-1,1])for(let i=0;i<6;i++)ball(0.125-i*0.006,cab,s*(0.33+0.035*Math.sin(i*1.9)),-0.06-i*0.12,0.03-i*0.035,0.014,P.HD);
  for(let i=0;i<5;i++)ball(0.15,cab,-0.26+i*0.13,-0.6-0.04*Math.sin(i*2),-0.2,0.014,P.HD);
  for(const s of [-1,1]){const b=ball(0.065,new THREE.MeshBasicMaterial({color:'#ff8f98',transparent:true,opacity:0.5}),s*0.2,-0.09,0.28,0,P.HD);b.scale.set(1,0.6,0.4)}
  for(let i=0;i<5;i++)ball(0.035,toon('#ff6aa8'),0.27+0.045*Math.cos(i*1.26),0.25+0.045*Math.sin(i*1.26),0.2,0.006,P.HD);ball(0.026,dourado,0.27,0.25,0.22,0.005,P.HD);
  P.pup.forEach(p=>p.children[0].material=new THREE.MeshBasicMaterial({color:'#4c6c8e'}));
  for(const s of [-1,1])for(let k=0;k<3;k++){const c=box(0.012,0.06,0.012,preto,s*(0.13+0.045*(k-1)+0.03),0.19,0.32,0,P.HD);c.rotation.z=-s*(k-0.2)*0.45}
  P.BOCA.children[0].material=new THREE.MeshBasicMaterial({color:'#c4283a'})});
const CAMISA=toon('#1e1e26');
const HIG=criar({pele:'#8c5536',roupaMat:CAMISA,calca:'#3a4256',cabelo:'#120c0a',tenis:'#5a3a22'},P=>{
  for(let i=0;i<4;i++)ball(0.018,toon('#5a5a64'),0,1.4-i*0.14,0.258,0.004,P.G);
  for(const s of [-1,1]){const g=box(0.15,0.08,0.06,CAMISA,s*0.09,1.56,0.19,0.01,P.G);g.rotation.z=s*0.6}
  const cor=new THREE.Mesh(new THREE.TorusGeometry(0.17,0.011,6,32,Math.PI),toon('#e0e0e8'));cor.position.set(0,1.52,0.25);cor.rotation.set(-0.25,0,Math.PI);P.G.add(cor);
  box(0.034,0.15,0.02,dourado,0,1.27,0.29,0.006,P.G);box(0.095,0.032,0.02,dourado,0,1.3,0.29,0.006,P.G);
  box(0.13,0.13,0.02,toon('#7a5a3a'),-0.14,1.0,0.25,0.006,P.G);box(0.11,0.11,0.03,toon('#a07a4a'),0,-0.34,0.09,0.005,P.pernas[1]);
  box(0.15,0.028,0.02,toon('#1a1210'),0,-0.105,0.335,0,P.HD);const cv=ball(0.042,toon('#1a1210'),0,-0.27,0.3,0,P.HD);cv.scale.set(1.2,0.8,0.6);
  const CH=new THREE.Group();CH.position.set(0,0.3,0);CH.rotation.x=-0.1;P.HD.add(CH);const pr=toon('#141216');
  cyl(0.3,0.37,0.36,pr,0,0.18,0,0.02,CH,20);ball(0.3,pr,0,0.36,0,0.02,CH,20).scale.set(1,0.25,1);
  const aba=ball(0.74,pr,0,0,0,0.02,CH,32);aba.scale.set(1,0.045,0.86);
  for(const s of [-1,1]){const l=ball(0.42,pr,s*0.6,0.08,0,0.02,CH,20);l.scale.set(0.32,0.08,0.95);l.rotation.z=s*0.8}
  cyl(0.375,0.378,0.06,toon('#3a3438'),0,0.05,0,0,CH,20);const pe=box(0.05,0.2,0.02,toon('#8a2a2a'),-0.33,0.14,0.14,0.006,CH);pe.rotation.set(0,-0.5,0.5);
  const rm=box(0.13,0.11,0.02,toon('#8a6a4a'),0.14,0.2,0.31,0.006,CH);rm.rotation.y=0.42;
  for(const [x,r] of [[-0.06,0.3],[0.03,-0.2]]){const tf=new THREE.Mesh(new THREE.ConeGeometry(0.045,0.16,5),toon('#120c0a'));tf.position.set(x,0.44,0.03);tf.rotation.z=r;CH.add(tf)}
  P.chapeu=CH;
  const TX=new THREE.Group();TX.position.set(0.18,1.55,-0.22);TX.rotation.set(0.3,0,-0.7);P.G.add(TX);cyl(0.022,0.022,1.2,madeira,0,0.3,0,0.01,TX,8);
  ball(0.2,toon({map:tex(64,64,(x,w,h)=>{x.fillStyle='#e8e0d0';x.fillRect(0,0,w,h);x.fillStyle='rgba(60,110,200,0.6)';for(let i=0;i<64;i+=16){x.fillRect(i,0,8,h);x.fillRect(0,i,w,8)}})}),0,0.92,-0.08,0.015,TX,16);P.trouxa=TX});
// ---------------- CAVALO BRANCO MÁGICO ----------------
const CAVA=(()=>{const G=new THREE.Group();S.add(G);const pelo=toon('#fdfaf6'),cr1=toon('#f4b4e4'),cr2=toon('#c8a0f0'),casco=toon('#f0c860');
  const corpo=ball(0.5,pelo,0,0.55,0,0.03,G,28);corpo.scale.set(0.95,0.88,1.65);
  for(const [x,z,r] of [[-0.42,0.45,0.15],[0.42,0.45,-0.15],[-0.42,-0.5,0.25],[0.42,-0.5,-0.25]]){const p=new THREE.Group();p.position.set(x,0.16,z);p.rotation.y=r;G.add(p);
    const c=cyl(0.11,0.1,0.62,pelo,0,0,0.26,0.02,p,10);c.rotation.x=Math.PI/2;ball(0.12,casco,0,0,0.6,0.015,p).scale.set(1,0.8,0.9)}
  for(let i=0;i<8;i++)ball(0.13-i*0.007,i%2?cr1:cr2,0.07*Math.sin(i),0.72-i*0.085,-0.82-i*0.1,0.015,G);
  const NK=new THREE.Group();NK.position.set(0,0.8,0.62);G.add(NK);cyl(0.22,0.32,0.72,pelo,0,0.3,0,0.025,NK,16);
  for(let i=0;i<6;i++)ball(0.12,i%2?cr1:cr2,0,0.02+i*0.12,-0.22,0.015,NK);
  const CB=new THREE.Group();CB.position.set(0,0.66,0);NK.add(CB);
  ball(0.3,pelo,0,0.02,0.08,0.025,CB,28).scale.set(0.85,0.82,1.4);ball(0.25,toon('#ffe2ea'),0,-0.14,0.44,0.022,CB,24).scale.set(0.95,0.78,0.9);
  for(const s of [-1,1])ball(0.03,new THREE.MeshBasicMaterial({color:'#7a3a4a'}),s*0.09,-0.03,0.64,0,CB);
  const BOCA=ball(0.09,new THREE.MeshBasicMaterial({color:'#6a1a2a'}),0,-0.23,0.53,0.008,CB);BOCA.scale.set(1.3,0.25,0.5);
  const palp=[],fech=[];for(const s of [-1,1]){const e=ball(0.1,toon('#ffffff'),s*0.15,0.19,0.3,0.014,CB);e.scale.set(1,1.15,0.6);
    ball(0.052,new THREE.MeshBasicMaterial({color:'#4a3a8a'}),s*0.15,0.18,0.36,0,CB);ball(0.03,new THREE.MeshBasicMaterial({color:'#1a1430'}),s*0.15,0.18,0.378,0,CB);ball(0.016,new THREE.MeshBasicMaterial({color:'#ffffff'}),s*0.15+0.022,0.21,0.39,0,CB);
    const p=new THREE.Mesh(new THREE.SphereGeometry(0.108,14,8,0,Math.PI*2,0,Math.PI/2),pelo);p.position.set(s*0.15,0.19,0.3);p.rotation.x=Math.PI/2;p.scale.set(1,0.66,1.17);CB.add(p);palp.push(p);
    const f=box(0.15,0.016,0.01,preto,s*0.15,0.17,0.37,0,CB);f.rotation.z=s*0.12;fech.push(f);
    for(let k=0;k<3;k++){const c=box(0.012,0.07,0.012,preto,s*(0.15+0.045*(k-1)),0.32,0.33,0,CB);c.rotation.z=-s*(k-1)*0.4}
    const o=cone(0.08,0.22,pelo,s*0.14,0.33,-0.06,0.014,CB,8);o.rotation.z=-s*0.25}
  for(let i=0;i<3;i++)ball(0.085,i%2?cr1:cr2,(i-1)*0.07,0.36,-0.02,0.012,CB);
  G.position.set(9,0,8);G.rotation.y=-Math.PI/2;return {G,NK,CB,BOCA,palp,fech,corpo}})();
function cavPose(t,u,pitch=0,yaw=0,olhos=[1,1]){CAVA.NK.rotation.x=lerp(1.95,0.85,u);CAVA.CB.rotation.x=-CAVA.NK.rotation.x+lerp(0.45,0.05,u)+pitch;CAVA.CB.rotation.y=yaw;
  CAVA.corpo.scale.y=0.88*(1+0.02*Math.sin(t*(u>0.5?2.4:1.3)));CAVA.palp.forEach((p,k)=>p.visible=olhos[k]<0.5);CAVA.fech.forEach((p,k)=>p.visible=olhos[k]<0.5);
  const a=amp('Cavalo',t);CAVA.BOCA.scale.set(1.3+a*0.3,0.25+a*1.5,0.5)}
// ---------------- MOVIMENTO ----------------
const TODOS=[WEN,HIG];
const NOME=new Map([[WEN,'Wencleuza'],[HIG,'Higlobento']]);
const LIVRES=new Map([[WEN,[0,1]],[HIG,[0,1]]]);
const ang=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
const wrap=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a};
const P2=(x,z)=>V(x,0,z);
function zera(){for(const P of TODOS){P.G.visible=false;P.G.position.set(0,0,0);P.G.rotation.set(0,0,0);P.pernas.forEach(p=>p.rotation.set(0,0,0));
    P.bracos[0].rotation.set(0,0,0.1);P.bracos[1].rotation.set(0,0,-0.1);P.HD.rotation.set(0,0,0);P.palp.forEach(p=>p.visible=false);P.BOCA.scale.set(1.2,0.35,0.6);
    P.olhos.forEach(o=>o.scale.set(1,1.15,0.6));P.pup.forEach(p=>p.scale.set(1,1,1))}
  HIG.chapeu.position.set(0,0.3,0);HIG.chapeu.rotation.set(-0.1,0,0);MAGIA.intensity=0;FOLHAS.forEach(f=>f.rotation.y=0)}
function por(P,x,z,ry=0,y=0){P.G.visible=true;P.G.position.set(x,y,z);P.G.rotation.y=ry}
function trilha(P,pts,t0,vel,t,corre=false){
  let L=0;const seg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);L+=d}
  let s=cl((t-t0)*vel,0,L);const movendo=t>t0&&(t-t0)*vel<L;let i=0;while(i<seg.length-1&&s>seg[i]){s-=seg[i];i++}
  const a=pts[i],b=pts[i+1],u=seg[i]?cl(s/seg[i]):1;P.G.visible=true;P.G.position.set(lerp(a[0],b[0],u),0,lerp(a[1],b[1],u));P.G.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]);
  if(movendo){const f=corre?14:8,am=corre?0.85:0.5;P.pernas.forEach((p,k)=>p.rotation.x=am*Math.sin(t*f+k*Math.PI));
    for(const k of LIVRES.get(P))P.bracos[k].rotation.x=-am*0.8*Math.sin(t*f+k*Math.PI);P.G.position.y=(corre?0.05:0.02)*Math.abs(Math.sin(t*f))}
  return {chegou:!movendo&&t>=t0,movendo,fim:t0+L/vel}}
function cabeca(P){P.G.updateMatrixWorld(true);const w=V(0,0,0);P.HD.getWorldPosition(w);return w}
function cabCav(){CAVA.G.updateMatrixWorld(true);const w=V(0,0,0);CAVA.CB.getWorldPosition(w);return w}
function olhar(P,alvo,k=1){const c=cabeca(P);const d=wrap(ang(c,alvo)-P.G.rotation.y);P.HD.rotation.y=cl(d,-1.2,1.2)*k}
function vira(P,alvo,k=1){const a=ang(P.G.position,alvo);P.G.rotation.y=P.G.rotation.y+wrap(a-P.G.rotation.y)*k}
function gesto(P,t){const a=amp(NOME.get(P),t);if(a<0.05)return a;const ph=NOME.get(P).length;
  for(const k of LIVRES.get(P))P.bracos[k].rotation.set(-0.35-0.4*Math.abs(Math.sin(t*3.1+k*1.7+ph)),0,(k?-1:1)*(0.15+0.1*Math.sin(t*2.3+k)));return a}
function boca(P,t){const a=amp(NOME.get(P),t),ph=NOME.get(P).length*0.37;P.BOCA.scale.set(1.2+a*0.3,0.35+a*1.6,0.6);
  if(!P.dorme)P.palp.forEach(p=>p.visible=p.visible||((t+ph)%3.7)<0.12);P.HD.rotation.x+=0.035*Math.sin(t*1.3+ph);P.HD.rotation.z+=0.035*Math.sin(t*1.7+ph)}
// sentado no chão (pernas pra frente); u=0 deitado de costas, u=1 sentado
function sentado(P,x,z,ry,u=1){P.G.visible=true;P.G.position.set(x,lerp(0.19,-0.43,u),z);P.G.rotation.y=ry;P.G.rotation.x=-Math.PI/2*(1-u);P.pernas.forEach(p=>p.rotation.x=-Math.PI/2*u);
  P.bracos[0].rotation.set(-0.45*u,0,0.2);P.bracos[1].rotation.set(-0.45*u,0,-0.2)}
function caindo(P,x,z,ry,u){P.G.visible=true;P.G.position.set(x,0.19*u,z);P.G.rotation.y=ry;P.G.rotation.x=-Math.PI/2*u;P.bracos[0].rotation.set(-2.4*Math.sin(Math.PI*u),0,0.5);P.bracos[1].rotation.set(-2.4*Math.sin(Math.PI*u),0,-0.5);
  P.pernas[0].rotation.x=-0.6*Math.sin(Math.PI*u)}
function arregala(P,k=1.3){P.olhos.forEach(o=>o.scale.set(k,1.15*k,0.6))}
function desconfia(P){P.olhos.forEach(o=>o.scale.set(1,0.55,0.6));P.pup.forEach(p=>p.scale.set(1,0.7,1))}
function surpresa(P){P.BOCA.scale.set(0.9,1.3,0.6)}
const n_=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z]/g,'');
const PAL=(w,depois=0)=>{for(const p of J.palavras)if(p.ini>=depois-0.01&&n_(p.p)===n_(w))return p.ini;return depois};
let K={};
function chaves(){K={um:PAL('Um',FI(0)),cav:PAL('cavalo',FI(1)),feio:PAL('feio',FI(3)),rico:PAL('rico',FI(3)),tromba:PAL('trombou',FI(5)),
  frutas:['acerola','goiaba','morango','abacaxi','laranja'].map(w=>PAL(w,FI(7))),eai:PAL('aí',PAL('laranja',FI(7))),dois:PAL('dois',FI(13)),cara:PAL('sabe',FI(15)),nunca:PAL('nunca',FI(16))}}
// ---------------- CÂMERA ----------------
function shake(v,t,k){return v.clone().add(V(k*Math.sin(t*41),k*Math.sin(t*37+1),k*Math.sin(t*29+2)))}
const PQW=[-10.45,-42],PQH=[-7.55,-42];
const WPOS=[6.7,7.35];
function picnic(t){sentado(WEN,PQW[0],PQW[1],Math.PI/2);sentado(HIG,PQH[0],PQH[1],-Math.PI/2);HIG.trouxa.visible=false;olhar(WEN,cabeca(HIG),0.6);olhar(HIG,cabeca(WEN),0.6);gesto(WEN,t);gesto(HIG,t)}
function cena(t){
  const acorda=E2('acorda');
  // 1. castelo + título
  if(t<K.um-0.35){const u=sm(0,K.um,t);return {eye:V(lerp(7,2.5,u),lerp(10,5.2,u),lerp(-6,-34,u)),tg:V(0,lerp(10,7.5,u),-64),fov:48,bor:[0,-40,3]}}
  // 2. sai escondida pelo portão e corre pro bosque
  if(t<E2('bosque')){const t0=K.um;const k=sm(t0-0.2,t0+0.9,t);FOLHAS[0].rotation.y=-1.5*k;FOLHAS[1].rotation.y=1.5*k;
    const r=trilha(WEN,[[0,-61.6],[0,-60.2]],t0+0.35,0.9,t);WEN.G.visible=t>t0+0.25;
    if(r.chegou){const t1=r.fim;WEN.HD.rotation.y=0.9*Math.sin(cl((t-t1)/1.4)*Math.PI*2);if(t>t1+1.5)trilha(WEN,[[0,-60.2],[0.4,-52],[1.2,-44]],t1+1.5,4.2,t,true)}
    else{WEN.G.rotation.x=0.18;WEN.bracos[0].rotation.set(-0.5,0,0.6);WEN.bracos[1].rotation.set(-0.5,0,-0.6);WEN.pernas.forEach((p,i)=>p.rotation.x=0.35*Math.sin(t*5+i*Math.PI))}
    const h=cabeca(WEN);return {eye:V(4.2,1.7,-53.5),tg:V(lerp(0.3,h.x,0.6),1.4,lerp(-60,h.z,0.5)),fov:46,bor:[1,-55]}}
  // 3. rodopiando no meio das flores
  if(t<K.cav-0.15){por(WEN,3.2,-0.6,(t-E2('bosque'))*3.2);WEN.bracos[0].rotation.set(0,0,1.25);WEN.bracos[1].rotation.set(0,0,-1.25);WEN.G.position.y=0.04*Math.abs(Math.sin(t*6.4));WEN.HD.rotation.x=-0.15;
    const a=(t-E2('bosque'))*0.25+0.6;return {eye:V(3.2+3.4*Math.sin(a),1.25,-0.6+3.4*Math.cos(a)),tg:V(3.2,0.95,-0.6),fov:48,bor:[3.2,-0.6]}}
  // 4. o cavalo deitado; ela chega devagar
  if(t<E2('carinho')){const t0=K.cav;trilha(WEN,[[4,4.6],[WPOS[0],WPOS[1]]],t0+0.3,0.9,t);if(t>t0+0.3+3.5)vira(WEN,cabCav());olhar(WEN,cabCav(),0.8);
    const u=sm(t0-0.2,E2('carinho'),t);return {eye:V(lerp(3.4,4.4,u),1.5,lerp(12.5,11.4,u)),tg:V(7.2,0.7,7.9),fov:44,bor:[5,10],zzz:true}}
  // 5. carinho no cavalo
  if(t<acorda){por(WEN,WPOS[0],WPOS[1]);vira(WEN,cabCav());olhar(WEN,cabCav());WEN.HD.rotation.z=0.18;
    WEN.bracos[0].rotation.set(-1.25+0.18*Math.sin(t*4),0,0.35+0.12*Math.sin(t*4));gesto(WEN,t);WEN.bracos[0].rotation.set(-1.25+0.18*Math.sin(t*4),0,0.35+0.12*Math.sin(t*4));
    return {eye:V(5.7,1.2,10.4),tg:V(7.25,0.85,7.7),fov:40,bor:[5,11],zzz:true}}
  // 6. o cavalo acorda e faz a profecia
  if(t<E2('susto')){por(WEN,WPOS[0],WPOS[1]);vira(WEN,cabCav());olhar(WEN,cabCav());arregala(WEN,1.15+0.15*sm(K.feio,K.feio+0.3,t));MAGIA.intensity=2.5+1.2*Math.sin(t*5);
    WEN.bracos[0].rotation.set(-1.25*(1-sm(acorda+0.6,acorda+1.2,t)),0,0.3);
    if(t>K.feio-0.1&&t<K.rico-0.1){surpresa(WEN);WEN.bracos[1].rotation.set(-2.1,0,-0.4);WEN.bracos[0].rotation.set(-2.1,0,0.4);
      return {eye:V(6.2,1.35,9.3),tg:V(6.75,1.15,7.35),fov:42,bor:[4,11],magia:true}}
    const z=sm(K.rico-0.1,E2('susto'),t);const tp=t<K.feio?sm(acorda,acorda+2.5,t):1;
    return {eye:shake(V(lerp(5.0,5.9,z*0.6+tp*0.4),1.35,lerp(9.2,8.6,z)),t,0.004),tg:V(7.85,lerp(0.7,1.2,sm(acorda,acorda+1.3,t)),8.0),fov:lerp(42,30,z),bor:[4,11],magia:true}}
  // 7. susto! socorro!
  if(t<E2('corre')){const t0=E2('susto');const u=sm(t0,t0+0.5,t);por(WEN,lerp(WPOS[0],5.4,u),lerp(WPOS[1],6.7,u));WEN.G.position.y=0.45*Math.sin(Math.PI*u);vira(WEN,cabCav());olhar(WEN,cabCav());
    arregala(WEN,1.35);surpresa(WEN);WEN.bracos[0].rotation.set(-2.8,0,0.5+0.2*Math.sin(t*18));WEN.bracos[1].rotation.set(-2.8,0,-0.5-0.2*Math.sin(t*18));MAGIA.intensity=1.5;
    return {eye:shake(V(4.0,1.6,12.2),t,0.05*(1-sm(t0+0.4,t0+1.6,t))),tg:V(6.6,0.95,7.6),fov:48,bor:[4,11]}}
  // 8. corre pelo bosque
  if(t<K.tromba-2.3){const r=trilha(WEN,[[5.4,6.7],[4.4,4.2],[0.8,-6],[0,-16]],E2('corre')+0.2,5.2,t,true);arregala(WEN,1.25);surpresa(WEN);
    const ry=WEN.G.rotation.y,p=WEN.G.position;const f=V(Math.sin(ry),0,Math.cos(ry)),d=V(Math.cos(ry),0,-Math.sin(ry));
    return {eye:p.clone().add(f.clone().multiplyScalar(3.6)).add(d.multiplyScalar(1.3)).add(V(0,1.4,0)),tg:p.clone().add(V(0,1.0,0)),fov:50,bor:[p.x,p.z]}}
  // 9. pertinho do castelo... TROMBA no mendigo e os dois caem
  if(t<E2('chao')){const tb=K.tromba;HIG.trouxa.visible=true;
    if(t<tb){trilha(WEN,[[0,-41],[0,-49.75]],tb-8.75/5.2,5.2,t,true);arregala(WEN,1.25);trilha(HIG,[[0.2,-56],[0,-50.25]],tb-5.75/1.25,1.25,t);HIG.HD.rotation.x=0.25}
    else{const u=sm(tb,tb+0.5,t);caindo(WEN,0,lerp(-49.75,-49.1,u),Math.PI,u);caindo(HIG,0,lerp(-50.25,-50.9,u),0,u);WEN.palp.forEach(p=>p.visible=true);HIG.palp.forEach(p=>p.visible=true);HIG.chapeu.position.y=0.3+0.5*Math.sin(Math.PI*sm(tb,tb+0.7,t));HIG.chapeu.rotation.z=1.2*sm(tb,tb+0.7,t)}
    return {eye:shake(V(4.4,1.35,-44.2),t,t>tb?0.06*(1-sm(tb,tb+0.6,t)):0),tg:V(-0.3,0.85,-51),fov:46,bor:[1,-48]}}
  // 10. "Ai! Desculpa, moço!": ela senta, ele ainda tonto no chão
  if(t<FI(7)){const u=sm(E2('chao')-0.1,E2('chao')+0.5,t);sentado(WEN,0,-49.1,Math.PI,u);sentado(HIG,0,-50.9,0,0);HIG.palp.forEach(p=>p.visible=true);HIG.chapeu.position.set(0.15,0.35,0.15);HIG.chapeu.rotation.z=0.5;
    if(u>0.9){olhar(WEN,cabeca(HIG),0.6);gesto(WEN,t);WEN.bracos[0].rotation.set(-2.6,0,0.6)}
    return {eye:V(3.5,1.0,-50.2),tg:V(0,0.35,-50.6),fov:46,tontos:[WEN,HIG],bor:[3,-46]}}
  // 11. "Ai, que fome..." (balão das frutas)
  if(t<E2('piquenique')){sentado(WEN,0,-49.1,Math.PI);const u=sm(FI(7)-0.1,FI(7)+0.5,t);sentado(HIG,0,-50.9,0,u);HIG.chapeu.position.set(0.15*(1-u),0.3+0.05*(1-u),0.15*(1-u));HIG.chapeu.rotation.z=0.5*(1-u);
    olhar(WEN,cabeca(HIG),0.5);if(u>0.9){gesto(HIG,t);HIG.bracos[1].rotation.set(-0.7,0,-0.55)}HIG.HD.rotation.x-=0.18*(1-sm(K.frutas[0],K.frutas[0]+0.6,t));
    if(t>K.eai-0.1){HIG.HD.rotation.z=0.25;HIG.bracos[0].rotation.set(-1.0,0,0.9)}
    return {eye:V(1.7,0.95,-49.2),tg:V(-0.2,0.82,-50.9),fov:40,balao:true,bor:[3,-46]}}
  // 12. piquenique debaixo da árvore
  if(t<FI(9)){picnic(t);const u=sm(E2('piquenique'),FI(9),t);
    return {eye:V(lerp(-6.5,-8.2,u),lerp(2.4,1.7,u),lerp(-35.5,-37.2,u)),tg:V(-9.3,0.65,-42.6),fov:46,bor:[-9,-41]}}
  // 13. conversa no piquenique
  const cuH={eye:V(-9.5,1.05,-40.95),tg:V(-7.55,0.92,-42.1),fov:36,bor:[-9,-41]},cuW={eye:V(-8.5,1.05,-40.95),tg:V(-10.45,0.92,-42.1),fov:36,bor:[-9,-41]};
  if(t<FI(10)){picnic(t);const u=sm(FI(9)-0.1,FI(9)+0.5,t)*(1-sm(PAL('E',FI(9)+1)-0.4,PAL('E',FI(9)+1),t));HIG.chapeu.position.set(0,0.3+0.35*u,0.12*u);HIG.chapeu.rotation.x=-0.1-0.4*u;
    HIG.bracos[0].rotation.set(-2.7*u+(-0.45)*(1-u),0,0.3);return cuH}
  if(t<FI(11)){picnic(t);WEN.HD.rotation.z+=0.22;WEN.bracos[1].rotation.set(-0.9,0,-0.7);return cuW}
  if(t<FI(12)){picnic(t);HIG.HD.rotation.x-=0.25;HIG.HD.rotation.z+=0.15;HIG.bracos[0].rotation.set(-1.3,0,0.8);HIG.bracos[1].rotation.set(-1.3,0,-0.8);
    const u=sm(FI(11),FI(12),t);return {eye:V(lerp(-9.5,-9.0,u),1.05,lerp(-40.95,-41.3,u)),tg:V(-7.55,1.0,-42.1),fov:lerp(36,30,u),coracoes:true,bor:[-9,-41]}}
  if(t<E2('coqueiros')+0.2){picnic(t);WEN.bracos[0].rotation.set(-0.2,0,2.4+0.15*Math.sin(t*6));WEN.bracos[1].rotation.set(-0.2,0,-2.4-0.15*Math.sin(t*6));WEN.HD.rotation.x-=0.1;
    return {eye:V(-8.2,1.2,-40.3),tg:V(-10.45,0.85,-42.1),fov:44,bor:[-9,-41]}}
  if(t<FI(14)){picnic(t);HIG.bracos[0].rotation.set(-2.3,0,-0.1);HIG.bracos[1].rotation.set(-0.45,0,-0.2);olhar(HIG,V(-15,6,-51),0.9);olhar(WEN,V(-15,6,-51),0.9);arregala(WEN,1.2);
    if(t<K.dois-0.1)return {eye:V(-6.4,1.1,-39.6),tg:V(-9.2,0.9,-43.4),fov:46,bor:[-9,-41]};
    const u=sm(K.dois-0.1,FI(14)-0.2,t);return {eye:V(lerp(-10.5,-11.2,u),lerp(0.8,0.5,u),lerp(-44.5,-45.4,u)),tg:V(-14.8,lerp(3,9,u),-51.8),fov:52,bor:[-12,-47,2.5]}}
  if(t<FI(15)){picnic(t);WEN.bracos[0].rotation.set(-1.45,0,0.95);WEN.bracos[1].rotation.set(-1.45,0,-0.95);WEN.HD.rotation.x-=0.15;WEN.HD.rotation.y-=0.3;return cuW}
  if(t<E2('pisca')){picnic(t);
    if(t<PAL('Wencleuza',FI(15))+0.6){desconfia(HIG);HIG.G.rotation.x=0.12;HIG.HD.rotation.z+=0.2*Math.sin(cl((t-FI(15))/1.2)*Math.PI);const u=sm(K.cara,FF(15),t);return {...cuH,fov:lerp(36,28,u)}}
    arregala(WEN,1.35);surpresa(WEN);WEN.bracos[0].rotation.set(-1.9,0,0.8);WEN.bracos[1].rotation.set(-1.9,0,-0.8);return {...cuW,fov:32}}
  // 14. lá longe no bosque... o cavalo pisca
  {const u=sm(E2('pisca'),E2('continua'),t);return {eye:V(lerp(3.2,5.1,u),lerp(1.9,1.8,u),lerp(9.6,8.6,u)),tg:V(7.8,1.15,8.0),fov:lerp(46,32,u),bor:[7,9],magia:t>K.nunca-0.2,pisca:true}}}
const E2=k=>J.eventos[k];
// ---------------- 2D ----------------
function rr(x,y,w,h,r,fill,lw=5){O.beginPath();O.roundRect(x,y,w,h,r);if(fill){O.fillStyle=fill;O.fill()}if(lw){O.lineWidth=lw;O.strokeStyle='#1a1210';O.stroke()}}
function txt(s,x,y,size,col,peso=900,lw=0.18,al='center',fam='Inter'){O.font=`${peso} ${size}px ${fam}`;O.textAlign=al;O.lineJoin='round';if(lw){O.lineWidth=size*lw;O.strokeStyle='#1a1210';O.strokeText(s,x,y)}O.fillStyle=col;O.fillText(s,x,y)}
function tela(v){const p=v.clone().project(CAM);return {x:(p.x+1)/2*W,y:(1-p.y)/2*H,ok:p.z<1&&Math.abs(p.x)<1.3&&Math.abs(p.y)<1.3}}
function estrela(x,y,r,cor,a=1,rot=0){O.save();O.globalAlpha=a;O.translate(x,y);O.rotate(rot);O.fillStyle=cor;O.beginPath();for(let i=0;i<8;i++){const rr2=i%2?r*0.28:r;const an=i*Math.PI/4;O.lineTo(Math.cos(an)*rr2,Math.sin(an)*rr2)}O.closePath();O.fill();O.restore()}
function brilhos(t,c,n=14,raio=170,forca=1){const p=tela(c);if(!p.ok)return;for(let k=0;k<n;k++){const ph=(t*0.55+k/n)%1;const a=k*2.4+t*0.4;const x=p.x+Math.cos(a)*raio*(0.4+ph),y=p.y+Math.sin(a)*raio*0.7*(0.4+ph)-ph*40;
  estrela(x,y,6+10*Math.sin(ph*Math.PI),['#ffffff','#ffe27a','#ffb0f0'][k%3],Math.sin(ph*Math.PI)*forca,t*2+k)}}
function coracao(x,y,s,cor,a){O.save();O.globalAlpha=a;O.fillStyle=cor;O.translate(x,y);O.scale(s,s);O.beginPath();O.moveTo(0,8);O.bezierCurveTo(-22,-8,-12,-26,0,-14);O.bezierCurveTo(12,-26,22,-8,0,8);O.fill();O.lineWidth=2.5/s;O.strokeStyle='#1a1210';O.stroke();O.restore()}
function fruta(nome,x,y,r){O.save();O.translate(x,y);O.lineWidth=3;O.strokeStyle='#1a1210';
  const bola=(bx,by,br,c)=>{O.fillStyle=c;O.beginPath();O.arc(bx,by,br,0,7);O.fill();O.stroke();O.fillStyle='rgba(255,255,255,0.6)';O.beginPath();O.arc(bx-br*0.35,by-br*0.35,br*0.22,0,7);O.fill()};
  if(nome==='acerola'){O.strokeStyle='#3a8a2a';O.beginPath();O.moveTo(0,-r);O.lineTo(0,-r*0.3);O.stroke();O.strokeStyle='#1a1210';bola(-r*0.4,r*0.1,r*0.42,'#e8202e');bola(r*0.4,r*0.15,r*0.42,'#e8202e');bola(0,-r*0.25,r*0.42,'#ff3a40')}
  if(nome==='goiaba'){bola(0,0,r*0.8,'#b4d450');O.fillStyle='#ff7a8a';O.beginPath();O.arc(r*0.15,r*0.1,r*0.45,0,7);O.fill();O.fillStyle='#ffd0a0';for(let i=0;i<5;i++){O.beginPath();O.arc(r*0.15+r*0.22*Math.cos(i*1.25),r*0.1+r*0.22*Math.sin(i*1.25),3,0,7);O.fill()}}
  if(nome==='morango'){O.fillStyle='#ee2a3a';O.beginPath();O.moveTo(-r*0.75,-r*0.35);O.quadraticCurveTo(0,-r*0.7,r*0.75,-r*0.35);O.quadraticCurveTo(r*0.6,r*0.5,0,r*0.95);O.quadraticCurveTo(-r*0.6,r*0.5,-r*0.75,-r*0.35);O.fill();O.stroke();
    O.fillStyle='#ffe27a';for(let i=0;i<9;i++){O.beginPath();O.arc(-r*0.4+(i%3)*r*0.4,-r*0.1+Math.floor(i/3)*r*0.3,2.5,0,7);O.fill()}O.fillStyle='#3cb04a';for(let i=0;i<5;i++){O.beginPath();O.ellipse(-r*0.3+i*r*0.15,-r*0.55,r*0.12,r*0.3,(i-2)*0.5,0,7);O.fill()}}
  if(nome==='abacaxi'){O.fillStyle='#3cb04a';for(let i=0;i<5;i++){O.beginPath();O.moveTo(-r*0.25+i*r*0.12,-r*0.4);O.lineTo((i-2)*r*0.28,-r*1.25);O.lineTo(-r*0.12+i*r*0.12,-r*0.4);O.fill()}
    O.fillStyle='#f2b830';O.beginPath();O.ellipse(0,r*0.2,r*0.55,r*0.78,0,0,7);O.fill();O.stroke();O.save();O.clip();O.strokeStyle='#a8701c';O.lineWidth=2;for(let i=-3;i<4;i++){O.beginPath();O.moveTo(i*r*0.3-r,-r);O.lineTo(i*r*0.3+r,r*1.4);O.stroke();O.beginPath();O.moveTo(i*r*0.3+r,-r);O.lineTo(i*r*0.3-r,r*1.4);O.stroke()}O.restore()}
  if(nome==='laranja'){bola(0,0,r*0.8,'#ff8c1a');O.fillStyle='#3cb04a';O.beginPath();O.ellipse(r*0.25,-r*0.8,r*0.28,r*0.12,-0.5,0,7);O.fill()}
  O.restore()}
function balaoFrutas(t){const a=sm(FI(7)+0.2,FI(7)+0.7,t)*(1-sm(E2('piquenique')-0.5,E2('piquenique')-0.1,t));if(a<=0)return;const p=tela(cabeca(HIG));if(!p.ok)return;
  O.save();O.globalAlpha=a;const bx=Math.min(W-290,p.x+340),by=Math.max(130,p.y-170);
  for(const [k,r] of [[0.25,10],[0.5,16]]){O.fillStyle='#ffffff';O.beginPath();O.arc(lerp(p.x+40,bx-150,k),lerp(p.y-70,by+60,k),r,0,7);O.fill();O.lineWidth=4;O.strokeStyle='#1a1210';O.stroke()}
  O.fillStyle='#ffffff';O.beginPath();for(let i=0;i<10;i++){const an=i/10*Math.PI*2;O.moveTo(bx+Math.cos(an)*250+50,by+Math.sin(an)*95);O.arc(bx+Math.cos(an)*250,by+Math.sin(an)*95,50,0,7)}O.fill();
  O.beginPath();O.ellipse(bx,by,268,112,0,0,7);O.fill();O.lineWidth=4;O.strokeStyle='#1a1210';O.stroke();
  const N=['acerola','goiaba','morango','abacaxi','laranja'];N.forEach((f,i)=>{const t0=K.frutas[i]-0.05;const s=sm(t0,t0+0.25,t);if(s<=0)return;const x=bx-200+i*100,y=by-10;
    O.save();O.translate(x,y);const k=s*(1+0.25*Math.sin(Math.PI*cl((t-t0)/0.35)));O.scale(k,k);fruta(f,0,0,34);O.restore();txt(f.toUpperCase(),x,y+68,17,'#1a1210',900,0)});O.restore()}
const TAGS=()=>[[PAL('Higlobento',FI(9))-0.1,FF(9)+0.3,'HIGLOBENTO','o mendigo sonhador','#ffd27a'],[FI(10)-0.1,FF(10)+0.9,'WENCLEUZA','a moça do castelo cor-de-rosa','#ff8ac0']];
function tagNome(t){for(const [a,b,n,s,c] of TAGS()){const k=sm(a,a+0.35,t)*(1-sm(b-0.35,b,t));if(k<=0)continue;const x=lerp(-460,48,k);
  O.save();rr(x,150,410,100,22,'rgba(40,14,40,0.86)',0);O.fillStyle=c;O.fillRect(x,150,10,100);txt(n,x+32,198,44,'#ffffff',900,0,'left');txt(s,x+32,232,23,c,700,0,'left');estrela(x+385,170,12,'#ffe27a',1,t);O.restore()}}
function titulo(t){const a=0.5,b=K.um-0.5;const k=sm(a,a+0.8,t)*(1-sm(b-0.6,b,t));if(k>0){O.save();O.globalAlpha=k;O.translate(W/2,250);const s=0.92+0.08*sm(a,a+1.2,t)+0.02*sm(a,b,t);O.scale(s,s);
    const g=O.createRadialGradient(0,20,40,0,20,460);g.addColorStop(0,'rgba(255,240,250,0.55)');g.addColorStop(1,'rgba(255,240,250,0)');O.fillStyle=g;O.fillRect(-520,-200,1040,420);
    O.lineJoin='round';const L=(s2,y,sz,c1,c2)=>{O.font=`italic 700 ${sz}px "DejaVu Serif"`;O.textAlign='center';O.lineWidth=sz*0.2;O.strokeStyle='#5a1a4a';O.strokeText(s2,0,y);const gr=O.createLinearGradient(0,y-sz,0,y);gr.addColorStop(0,c1);gr.addColorStop(1,c2);O.fillStyle=gr;O.fillText(s2,0,y)};
    L('Wencleuza',-40,104,'#ffe0f0','#ff5aa8');L('e',22,46,'#fff4c0','#ffc83a');L('Higlobento',112,104,'#fff4c0','#ffb02a');
    rr(-125,150,250,46,23,'#ff5aa8',4);txt('PARTE 1',0,183,28,'#ffffff',900,0);O.restore();
    for(let i=0;i<16;i++){const ph=(t*0.4+i/16)%1;estrela(W/2+Math.cos(i*2.4)*(330+60*ph),250+Math.sin(i*1.7)*150-ph*30,5+9*Math.sin(ph*Math.PI),['#ffffff','#ffe27a','#ffb0f0'][i%3],k*Math.sin(ph*Math.PI),t+i)}}}
function fades(t){let b=1-sm(0,0.7,t);for(const c of [K.um-0.35,E2('bosque'),E2('piquenique'),E2('pisca')])b=Math.max(b,0.85*(1-Math.abs(t-c)/0.28));const f=E2('continua');b=Math.max(b,sm(f-0.2,f+0.6,t));
  if(b>0){O.fillStyle=`rgba(20,6,20,${cl(b)})`;O.fillRect(0,0,W,H)}
  const c=sm(f+0.7,f+1.2,t);if(c>0){O.save();O.globalAlpha=c;O.font='italic 700 84px "DejaVu Serif"';O.textAlign='center';O.lineWidth=16;O.lineJoin='round';O.strokeStyle='#5a1a4a';O.strokeText('Continua...',W/2,330);O.fillStyle='#ff8ac8';O.fillText('Continua...',W/2,330);
    txt('WENCLEUZA E HIGLOBENTO · PARTE 2',W/2,400,30,'#ffe27a',900,0.15);O.restore();for(let i=0;i<10;i++){const ph=(t*0.4+i/10)%1;estrela(W/2+Math.cos(i*2.4)*(330+40*ph),330+Math.sin(i*1.7)*100,5+8*Math.sin(ph*Math.PI),'#ffe27a',c*Math.sin(ph*Math.PI),t+i)}}}
function vinheta(){const g=O.createRadialGradient(W/2,H/2,H*0.45,W/2,H/2,H*0.98);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(70,20,50,0.38)');O.fillStyle=g;O.fillRect(0,0,W,H)}
// ---------------- QUADRO ----------------
window.setDados=(j,a)=>{J=j;AMP=a;chaves()};
window.draw=function(t){
  zera();for(const P of TODOS)P.dorme=false;HIG.trouxa.visible=true;
  const ac=E2('acorda');const u=sm(ac+0.3,ac+1.6,t);let ol=t<ac+0.15?[0,0]:[1,1];if(t>ac+0.6&&t<ac+0.75)ol=[0,0];
  let yaw=0;if(t>=E2('pisca')){yaw=0.35*sm(E2('pisca')+0.5,E2('pisca')+2,t);if(t>K.nunca&&t<K.nunca+0.6)ol=[1,0]}
  cavPose(t,u,t>=E2('pisca')?-0.08:0,yaw,ol);
  const c=cena(t);
  for(const P of TODOS)if(P.G.visible)boca(P,t);
  BAND.forEach((g,k)=>g.rotation.y=0.35*Math.sin(t*2.2+k));
  const bo=c.bor||[0,-40];borboletas(t,bo[0],bo[1],bo[2]||0.8);
  if(c.magia){MAGIA.position.copy(cabCav()).add(V(-0.6,0.4,0));MAGIA.intensity=Math.max(MAGIA.intensity,2+Math.sin(t*5))}
  BOR.forEach(g=>g.visible=g.position.distanceTo(c.eye)>3.2);CAM.position.copy(c.eye);CAM.up.set(0,1,0);CAM.lookAt(c.tg);if(CAM.fov!==c.fov){CAM.fov=c.fov;CAM.updateProjectionMatrix()}
  R.render(S,CAM);O.drawImage(R.domElement,0,0);
  // efeitos 2D
  if(c.zzz){const p=tela(cabCav().add(V(0,0.4,0)));if(p.ok)for(let k=0;k<3;k++){const ph=(t*0.5+k/3)%1;O.save();O.globalAlpha=Math.sin(ph*Math.PI);txt('z',p.x+ph*50+k*8,p.y-ph*80,20+k*9+ph*10,'#ffffff',900,0.2);O.restore()}}
  if(c.magia)brilhos(t,cabCav(),16,190,t>=E2('pisca')?sm(K.nunca-0.2,K.nunca+0.3,t):sm(ac,ac+0.8,t));
  if(t>K.tromba-0.05&&t<K.tromba+0.75){const p=tela(V(0,1.1,-50));const k=sm(K.tromba-0.05,K.tromba+0.1,t)*(1-sm(K.tromba+0.5,K.tromba+0.75,t));O.save();O.globalAlpha=k;O.translate(p.x,p.y-60);O.rotate(-0.12);O.scale(0.8+0.4*k,0.8+0.4*k);
    O.fillStyle='#ffe23a';O.beginPath();for(let i=0;i<24;i++){const r=i%2?60:120;O.lineTo(Math.cos(i*Math.PI/12)*r*1.3,Math.sin(i*Math.PI/12)*r)}O.closePath();O.fill();O.lineWidth=6;O.strokeStyle='#1a1210';O.stroke();txt('POF!',0,22,70,'#ff3a5a',900,0.16);O.restore()}
  if(c.tontos)for(const P of c.tontos){const p=tela(cabeca(P).add(V(0,0.3,0)));if(!p.ok)continue;for(let k=0;k<4;k++){const an=t*4+k*Math.PI/2;estrela(p.x+Math.cos(an)*55,p.y+Math.sin(an)*14-10,11,'#ffe23a',1,t*3)}}
  if(c.balao)balaoFrutas(t);
  if(c.coracoes){const p=tela(cabeca(HIG));for(let k=0;k<7;k++){const ph=(t*0.5+k/7)%1;coracao(p.x-140+k*45+12*Math.sin(t*2+k),p.y-60-ph*190,1.0+0.5*Math.sin(ph*Math.PI),['#ff4a7a','#ff9ad8','#ff6aa8'][k%3],Math.sin(ph*Math.PI)*sm(FI(11),FI(11)+0.5,t))}}
  if(c.pisca&&t>K.nunca&&t<K.nunca+1.0){const p=tela(cabCav().add(V(0,0.15,0.15)));estrela(p.x-40,p.y-60,26*Math.sin(Math.PI*cl((t-K.nunca)/1.0)),'#ffffff',1,t*2)}
  vinheta();tagNome(t);titulo(t);fades(t);
  return OUT.toDataURL('image/jpeg',0.92)};
window.READY=true;
</script></body></html>
