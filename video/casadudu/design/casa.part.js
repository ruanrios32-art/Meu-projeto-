// ---------- A CASA DO DUDU: planta em 3D (casa de bonecas, paredes baixas, muro em volta) ----------
const madeira=toon('#8a5a36'),branco=toon('#fbf6ee'),preto=toon('#2a2a30'),dourado=toon('#f2c03a');
const piso=(c1,c2,n)=>tex(256,256,(x,w,h)=>{const s=w/8;for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=(i+j)%2?c1:c2;x.fillRect(i*s,j*s,s,s)}},[n,n]);
const tabua=(c,n=3)=>tex(256,256,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=c[i%3];x.fillRect(0,i*32,w,32);x.fillStyle='rgba(60,30,10,0.25)';x.fillRect(0,i*32,w,2);x.fillRect((i*97)%w,i*32,2,32)}},[n,n]);
const grama=tex(256,256,(x,w,h)=>{x.fillStyle='#6ab85a';x.fillRect(0,0,w,h);for(let i=0;i<400;i++){x.fillStyle=['#5aa84a','#7ac86a','#4a983a'][i%3];x.fillRect(Math.random()*w,Math.random()*h,3,7)}},[12,12]);
const listra=(a,b,n=3)=>tex(256,256,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?a:b;x.fillRect(i*32,0,32,h)}},[n,n]);
const placa=(txt,cor,fundo,w=512,h=128,fs=72)=>new THREE.MeshBasicMaterial({map:tex(w,h,(x,W2,H2)=>{if(fundo){x.fillStyle=fundo;x.fillRect(0,0,W2,H2)}x.font=`900 ${fs}px Inter`;x.textAlign='center';x.textBaseline='middle';x.shadowColor=cor;x.shadowBlur=18;x.fillStyle=cor;x.fillText(txt,W2/2,H2/2);x.shadowBlur=0;x.fillStyle='#ffffff';x.globalAlpha=0.55;x.fillText(txt,W2/2,H2/2)}),transparent:!fundo});
function plano(mat,w,h,x,y,z,ry=0,rx=0){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.set(rx,ry,0);S.add(m);return m}
const ROOMS=[];
function chao(nome,x0,x1,z0,z1,mat,cor,lx,lz){const f=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0),typeof mat==='string'?toon(mat):toon({map:mat}));f.rotation.x=-Math.PI/2;f.position.set((x0+x1)/2,0.01,(z0+z1)/2);S.add(f);
  if(nome)ROOMS.push({nome,c:V(lx!==undefined?lx:(x0+x1)/2,0.2,lz!==undefined?lz:(z0+z1)/2),cor})}
const WH=1.5,WE=0.16;
function parede(a,b,fixo,eixo,mat,vaos=[],h=WH,e=WE){const pts=[a];for(const [c,l] of [...vaos].sort((p,q)=>p[0]-q[0])){pts.push(c-l/2,c+l/2)}pts.push(b);
  for(let i=0;i<pts.length;i+=2){const p0=pts[i],p1=pts[i+1];if(p1-p0<0.01)continue;const L=p1-p0,m=(p0+p1)/2;if(eixo==='x')box(L,h,e,mat,m,h/2,fixo,0.03);else box(e,h,L,mat,fixo,h/2,m,0.03)}
  for(const [c,l] of vaos){if(eixo==='x'){box(l+0.2,0.14,e+0.04,madeira,c,h-0.07,fixo,0.02)}else box(e+0.04,0.14,l+0.2,madeira,fixo,h-0.07,c,0.02)}}
function porta(x,z,eixo,abre,cor,l=1.0){const g=new THREE.Group();g.position.set(x,0,z);S.add(g);box(l,1.3,0.06,toon(cor),l/2,0.65,0,0.02,g);ball(0.05,dourado,l-0.12,0.65,0.05,0.01,g);
  g.rotation.y=(eixo==='x'?0:Math.PI/2)+abre;return g}
function tapete(x,z,w,d,mat,r=0){const t=new THREE.Mesh(new THREE.PlaneGeometry(w,d),typeof mat==='string'?toon(mat):toon({map:mat}));t.rotation.set(-Math.PI/2,0,r);t.position.set(x,0.02,z);S.add(t);return t}
function planta(x,z,s=1,vaso='#c86a4a'){cyl(0.25*s,0.2*s,0.45*s,toon(vaso),x,0.22*s,z,0.015);for(let k=0;k<6;k++){const f=ball(0.32*s,toon(['#3a9a3a','#4aaa4a'][k%2]),x+Math.cos(k*1.1)*0.18*s,(0.75+k*0.14)*s,z+Math.sin(k*1.1)*0.18*s,0.015);f.scale.set(0.55,1.2,0.35);f.rotation.y=k}}
function luminaria(x,y,z,cor){cyl(0.12,0.22,0.22,toon(cor),x,y,z,0.015);const l=new THREE.PointLight(cor,1.2,3,1.5);l.position.set(x,y-0.2,z);S.add(l)}
function balao(x,y,z,c){cyl(0.005,0.005,y-0.3,toon('#ffffff'),x,y/2,z,0);const b=ball(0.2,toon(c),x,y,z,0.015);b.scale.y=1.2}
// ===================== TERRENO e MURO =====================
{const g=new THREE.Mesh(new THREE.PlaneGeometry(120,120),toon({map:grama}));g.rotation.x=-Math.PI/2;g.position.set(0,-0.01,0);S.add(g)}
const MX0=-19.5,MX1=16.5,MZ0=-15.5,MZ1=11.5;const muroM=toon('#f0d0b8'),muroT=toon('#c8907a');
box(MX1-MX0,2.6,0.4,muroM,(MX0+MX1)/2,1.3,MZ0,0.04);box(0.4,2.6,MZ1-MZ0,muroM,MX0,1.3,(MZ0+MZ1)/2,0.04);
box(MX1-MX0+0.2,0.15,0.55,muroT,(MX0+MX1)/2,2.65,MZ0,0.02);box(0.55,0.15,MZ1-MZ0+0.2,muroT,MX0,2.65,(MZ0+MZ1)/2,0.02);
box(MX1-MX0,0.7,0.4,muroM,(MX0+MX1)/2,0.35,MZ1,0.04);box(0.4,0.7,MZ1-MZ0,muroM,MX1,0.35,(MZ0+MZ1)/2,0.04);
for(let x=MX0+2;x<MX1;x+=3){if(Math.abs(x+1)<4.2)continue;box(0.5,2.8,0.5,muroT,x,1.4,MZ0,0.03)}for(let z=MZ0+2;z<MZ1;z+=3)box(0.5,2.8,0.5,muroT,MX0,1.4,z,0.03);
plano(placa('A CASA DO DUDU','#ff4aa8','#2a1a3a',1024,160,110),7,1.1,-1,1.65,MZ0+0.23);
// ===================== CASA =====================
const CW=toon('#fbf2e6');
chao('SALA',-6,5,-3,5,tabua(['#c8935a','#b8834a','#a8784e']),'#ff6aa8',-0.5,1.6);
chao('COZINHA',5,13,-3,5,piso('#ffffff','#ffcf4a',5),'#ffcf4a',9,2.6);
chao(null,-8,-6,-3,9,tabua(['#e8d0b0','#dcc4a4','#f0d8b8'],2));
chao('QUARTO DOCE',-17,-8,-3,3,listra('#ffd0e8','#ffffff'),'#ff9ac8');
chao('QUARTO SELVA',-17,-8,3,9,tabua(['#7a5a3a','#6a4a2a','#8a6a4a']),'#6ac86a');
chao('BANHEIRO',-6,-2,5,9,piso('#ffffff','#a8e0f0',4),'#7ad0f0');
chao('CONFESSIONÁRIO',-2,2,5,9,'#2a102a','#e84ab0');
chao('QUARTO DO LÍDER',2,10,5,9,'#f6e6b8','#ffd84a');
chao('DESPENSA',10,13,5,9,piso('#e8dcc8','#d8c8b0',3),'#c8a070');
parede(-17,13,-3,'x',CW,[[-0.5,2.2]]);
parede(-17,13,9,'x',CW,[],0.35);
parede(-3,9,-17,'z',CW);parede(-3,9,13,'z',CW,[],0.35);
parede(-3,5,5,'z',CW,[[1.0,1.2]]);
parede(-3,9,-6,'z',CW,[[1.2,1.2],[7,1.0]]);
parede(-3,9,-8,'z',CW,[[0,1.0],[6,1.0]]);
parede(-17,-8,3,'x',CW);
parede(-6,13,5,'x',CW,[[0,1.0],[4.5,1.2],[11.5,1.0]]);
parede(5,9,-2,'z',CW);parede(5,9,2,'z',CW);parede(5,9,10,'z',CW);
porta(-1.6,-3,'x',-1.2,'#ffffff',1.1);porta(0.6,-3,'x',Math.PI+1.2,'#ffffff',1.1);
porta(5,0.4,'z',-1.1,'#ffcf4a');porta(-6,0.6,'z',1.1,'#ff9ac8');porta(-6,6.5,'z',1.1,'#a8e0f0');porta(-8,-0.5,'z',-1.1,'#ff6aa8');porta(-8,5.5,'z',-1.1,'#6ac86a');
porta(-0.5,5,'x',-1.0,'#7a2a6a');porta(3.9,5,'x',-1.0,'#f2c03a',1.2);porta(11,5,'x',-1.0,'#c8a070');
// ---------- SALA ----------
tapete(-0.5,1.6,6.2,4.6,tex(256,256,(x,w,h)=>{x.fillStyle='#ffe0ec';x.fillRect(0,0,w,h);x.strokeStyle='#ff6aa8';x.lineWidth=14;x.strokeRect(14,14,w-28,h-28);x.fillStyle='#ffb0d0';for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.beginPath();x.arc(40+i*60,40+j*60,12,0,7);x.fill()}}));
{const sf=toon('#e84a7a'),sf2=toon('#c8306a');box(5.2,0.5,1.1,sf,-0.5,0.25,3.9,0.03);box(5.2,0.8,0.35,sf2,-0.5,0.65,4.5,0.03);box(1.1,0.5,3.2,sf,-3.6,0.25,2.0,0.03);box(0.35,0.8,3.2,sf2,-4.2,0.65,2.0,0.03);
 for(let k=0;k<5;k++)box(0.5,0.4,0.15,toon(['#ffcf4a','#6ad0f0','#ffffff','#6ac86a','#a86ae8'][k]),-2.6+k*1.1,0.7,4.25,0.012);
 for(const [x,z,c] of [[1.9,2.3,'#ffcf4a'],[2.4,1.0,'#6ad0f0'],[1.6,-0.2,'#a86ae8']])cyl(0.35,0.35,0.4,toon(c),x,0.2,z,0.02);
 box(1.8,0.35,1.0,toon('#ffffff'),-0.8,0.18,1.8,0.025);cyl(0.2,0.2,0.08,toon('#e84a3a'),-1.2,0.4,1.8,0.01);for(let k=0;k<5;k++)ball(0.06,toon('#f2c84a'),-1.25+Math.cos(k)*0.08,0.47,1.8+Math.sin(k)*0.08,0.004);
 cyl(0.15,0.15,0.18,toon('#6ad0f0'),-0.3,0.44,1.7,0.01);box(0.4,0.04,0.3,toon('#a86ae8'),-0.5,0.38,2.0,0.008)}
{box(0.15,1.3,3.2,preto,-5.88,0.85,-1.1,0.03);plano(placa('A CASA DO DUDU','#ff4aa8','#1a1030',1024,320,120),3.0,1.15,-5.79,0.85,-1.1,Math.PI/2);box(0.6,0.5,2.2,madeira,-5.6,0.25,-1.1,0.02)}
plano(placa('★ AO VIVO ★','#ff3a3a',null,512,128,70),2.2,0.55,4.9,1.15,-1.6,-Math.PI/2);
for(const [x,z] of [[-5.4,4.4],[4.4,4.4],[4.4,-2.4],[-5.4,-2.4]])planta(x,z,1.1);
for(const [x,z,c] of [[-2.5,-2.3,'#ff6aa8'],[-2.1,-2.5,'#ffcf4a'],[2.4,-2.4,'#6ad0f0'],[2.8,-2.2,'#a86ae8']])balao(x,1.6,z,c);
luminaria(-0.5,1.9,1.6,'#ffb0d0');luminaria(-3,2.0,1.6,'#ffe08a');luminaria(2,2.0,1.6,'#a8e0ff');
{box(0.4,1.2,1.2,madeira,4.7,0.6,3.6,0.02);for(let r=0;r<3;r++)for(let k=0;k<5;k++)box(0.2,0.25,0.1,toon(['#e84a3a','#3a8ae8','#f2c84a','#6ac86a','#a86ae8'][(k+r)%5]),4.65,0.2+r*0.38+0.12,3.15+k*0.2,0.006)}
// ---------- COZINHA ----------
{box(0.7,0.95,6.6,branco,12.55,0.47,1.0,0.03);box(0.8,0.06,6.7,toon('#3a3a44'),12.55,0.97,1.0,0.02);
 for(let k=0;k<6;k++)box(0.06,0.4,0.9,toon(['#ff6aa8','#ffcf4a','#6ad0f0'][k%3]),12.22,0.5,-1.9+k*1.05,0.008);
 plano(new THREE.MeshBasicMaterial({map:piso('#ffffff','#ff8ab0',6)}),6.6,0.5,12.88,1.25,1.0,-Math.PI/2);
 box(1.0,2.1,0.8,toon('#ff6aa8'),12.4,1.05,-2.45,0.03);for(let k=0;k<6;k++)box(0.12,0.12,0.03,toon(['#ffcf4a','#6ad0f0','#6ac86a'][k%3]),11.95+((k*37)%4)*0.15,1.0+(k%3)*0.25,-2.04,0.004);
 cyl(0.12,0.12,0.2,toon('#e84a3a'),12.55,1.1,-0.4,0.012);cyl(0.12,0.12,0.2,toon('#6ac86a'),12.55,1.1,0.0,0.012);box(0.5,0.3,0.4,preto,12.55,1.15,1.4,0.012);
 box(2.8,0.95,1.1,toon('#ffcf4a'),9.0,0.47,-1.2,0.03);box(3.0,0.07,1.3,toon('#ffffff'),9.0,0.98,-1.2,0.02);
 for(let k=0;k<4;k++){cyl(0.2,0.2,0.06,toon('#e84a3a'),7.9+k*0.75,0.75,-0.3,0.012);cyl(0.03,0.03,0.72,preto,7.9+k*0.75,0.36,-0.3,0.006)}
 cyl(0.22,0.18,0.12,toon('#ffffff'),8.4,1.07,-1.2,0.012);for(let k=0;k<5;k++)ball(0.07,toon(['#e84a3a','#f2c84a','#6ac86a','#ff8a3a','#a84ab0'][k]),8.35+Math.cos(k*1.3)*0.1,1.15,-1.2+Math.sin(k*1.3)*0.1,0.006);
 cyl(0.28,0.28,0.03,toon('#f2b04a'),9.7,1.03,-1.2,0.01);for(let k=0;k<6;k++)ball(0.04,toon('#c83a2a'),9.7+Math.cos(k)*0.15,1.06,-1.2+Math.sin(k)*0.15,0.004);
 box(3.4,0.08,1.5,toon('#ffffff'),8.4,0.78,2.9,0.03);for(const x of [7.0,9.8])box(0.08,0.72,1.3,toon('#ffcf4a'),x,0.36,2.9,0.01);
 for(let k=0;k<4;k++)for(const s of [-1,1])box(0.45,0.5,0.45,toon(['#ff6aa8','#6ad0f0','#6ac86a','#a86ae8'][k]),7.2+k*0.8,0.25,2.9+s*1.05,0.02);
 for(let k=0;k<4;k++)cyl(0.13,0.13,0.015,branco,7.2+k*0.8,0.83,2.5,0.006);ball(0.2,toon('#d8902a'),8.4,0.92,2.9,0.015).scale.set(1.3,0.6,1);
 for(const x of [7.6,9.0,10.4])luminaria(x,1.9,-1.2,'#ffcf4a');planta(5.5,4.4,1);planta(5.5,-2.4,0.9);
 plano(placa('COZINHA','#ffcf4a',null,512,128,80),2.4,0.6,5.12,1.15,3.0,Math.PI/2)}
// ---------- QUARTO DO LÍDER ----------
{tapete(6.2,7.0,6.6,3.4,tex(256,256,(x,w,h)=>{x.fillStyle='#b8306a';x.fillRect(0,0,w,h);x.strokeStyle='#f2c03a';x.lineWidth=12;x.strokeRect(12,12,w-24,h-24);x.fillStyle='#f2c03a';for(let i=0;i<5;i++){x.beginPath();x.arc(48+i*40,128,8,0,7);x.fill()}}));
 box(2.6,0.55,2.4,dourado,7.6,0.27,7.6,0.03);box(2.5,0.18,1.8,toon('#ffffff'),7.6,0.62,7.8,0.02);box(2.6,0.12,1.2,toon('#b8306a'),7.6,0.72,7.2,0.02);
 for(const s of [-1,1])box(0.7,0.18,0.4,toon('#ffe0ec'),7.6+s*0.6,0.78,8.45,0.012);
 box(2.8,1.3,0.25,dourado,7.6,0.65,8.85,0.03);
 {const c=new THREE.Group();c.position.set(7.6,1.55,8.85);S.add(c);box(0.7,0.22,0.12,dourado,0,0,0,0.012,c);for(let k=0;k<3;k++){const p=new THREE.Mesh(new THREE.ConeGeometry(0.1,0.28,4),dourado);p.position.set(-0.25+k*0.25,0.24,0);c.add(p)}ball(0.05,toon('#e84a3a'),0,0.0,0.07,0.006,c)}
 plano(placa('LÍDER','#ffd84a',null,512,160,110),2.0,0.62,7.6,2.2,8.75);
 box(0.6,0.75,0.6,toon('#e8e8f0'),2.6,0.37,8.5,0.02);
 box(1.6,0.45,0.8,toon('#6a3ab0'),3.4,0.22,6.1,0.03);box(1.6,0.6,0.25,toon('#5a2aa0'),3.4,0.55,5.75,0.02);
 box(0.12,0.9,1.6,preto,9.85,1.0,6.5,0.02);plano(new THREE.MeshBasicMaterial({color:'#6ad0f0'}),1.45,0.75,9.78,1.0,6.5,-Math.PI/2);
 box(0.7,0.5,0.5,toon('#c8a070'),5.0,0.25,8.5,0.02);for(let k=0;k<5;k++)ball(0.1,toon(['#e84a3a','#f2c84a','#6ac86a','#ff8a3a','#a84ab0'][k]),4.85+k*0.08,0.58,8.5,0.008);
 for(const x of [2.6,9.6])luminaria(x,1.8,5.6,'#ffd84a');
 for(const [x,z,c] of [[5.5,8.6,'#ffd84a'],[5.9,8.7,'#ff6aa8'],[9.4,8.6,'#ffd84a']])balao(x,1.7,z,c)}
// ---------- QUARTO DOCE ----------
{for(let k=0;k<4;k++){const x=-15.9+k*2.2;box(1.2,0.45,2.0,toon(['#ff6aa8','#ffb43a','#a86ae8','#6ad0f0'][k]),x,0.22,-1.9,0.03);box(1.1,0.12,1.4,toon('#ffffff'),x,0.5,-1.6,0.02);box(1.2,0.9,0.15,toon('#e84a7a'),x,0.45,-2.9,0.02);
  const p=ball(0.32,toon(['#ff6aa8','#6ac86a','#f2c84a','#e84a3a'][k]),x,1.35,-2.85,0.02);p.scale.z=0.3}
 for(let k=0;k<3;k++){cyl(0.05,0.05,1.2,toon('#ffffff'),-15.5+k*3,0.6,2.2,0.01);const p=ball(0.38,toon(['#ff4a8a','#4ac8ff','#ffd84a'][k]),-15.5+k*3,1.3,2.2,0.02);p.scale.z=0.35}
 tapete(-12.5,0.6,3,1.6,'#ffb0d0');box(1.4,0.9,0.5,toon('#ffffff'),-9.0,0.45,2.6,0.02)}
// ---------- QUARTO SELVA ----------
{for(let k=0;k<4;k++){const x=-15.9+k*2.2;box(1.2,0.45,2.0,toon('#8a5a36'),x,0.22,7.9,0.03);box(1.1,0.12,1.4,toon(['#6ac86a','#f2c84a','#6ac86a','#f2c84a'][k]),x,0.5,7.6,0.02)}
 planta(-16.4,3.6,1.3);planta(-8.6,3.6,1.1);planta(-12.2,3.6,1.0);tapete(-12.5,5.4,3,1.6,tex(128,128,(x,w,h)=>{x.fillStyle='#f2c84a';x.fillRect(0,0,w,h);x.fillStyle='#3a2a1a';for(let i=0;i<14;i++){x.beginPath();x.arc((i*37)%w,(i*53)%h,8,0,7);x.fill()}}))}
// ---------- BANHEIRO, CONFESSIONÁRIO, DESPENSA, CORREDOR ----------
{box(1.6,0.6,0.7,branco,-4.0,0.3,8.4,0.02);box(1.0,1.6,1.0,toon('#c8f0ff'),-2.6,0.8,8.3,0.02);for(const z of [6.0,7.0])cyl(0.22,0.22,0.42,branco,-5.5,0.21,z,0.015)}
{box(1.2,0.5,1.0,toon('#e83a4a'),0,0.25,8.0,0.03);box(1.2,1.0,0.3,toon('#c82a3a'),0,0.75,8.5,0.03);for(const s of [-1,1])box(0.25,0.7,1.0,toon('#c82a3a'),s*0.6,0.35,8.0,0.02);
 cyl(0.03,0.03,1.3,preto,0,0.65,6.0,0.01);box(0.35,0.25,0.4,preto,0,1.35,6.0,0.015);const lu=new THREE.PointLight('#ff6ad8',3,4,1.2);lu.position.set(0,1.8,7.2);S.add(lu);
 plano(placa('CONFESSIONÁRIO','#ff4ad8',null,1024,128,80),3.0,0.38,0,1.25,8.88)}
{for(let r=0;r<3;r++)box(0.5,0.05,3.6,madeira,12.6,0.4+r*0.45,7,0.012);for(let k=0;k<12;k++)box(0.25,0.3,0.25,toon(['#e84a3a','#f2c84a','#6ac86a','#3a8ae8'][k%4]),12.6,0.58+(k%3)*0.45,5.6+Math.floor(k/3)*0.85,0.008)}
for(const z of [-2,2,6])luminaria(-7,1.9,z,'#ffe8c8');
// ===================== ÁREA EXTERNA =====================
chao(null,-8,6,-6,-3,tabua(['#c8a070','#b8905a','#d8b080'],4));
chao('PISCINA',-6,6,-14,-6,'#e8dcc8','#6ad0f0',0,-10);
{const a=new THREE.Mesh(new THREE.PlaneGeometry(8,5),new THREE.MeshBasicMaterial({map:tex(256,256,(x,w,h)=>{x.fillStyle='#3ab8e8';x.fillRect(0,0,w,h);x.strokeStyle='rgba(255,255,255,0.5)';x.lineWidth=4;for(let i=0;i<10;i++){x.beginPath();x.moveTo(0,i*28+10);x.bezierCurveTo(80,i*28,160,i*28+20,256,i*28+8);x.stroke()}})}));a.rotation.x=-Math.PI/2;a.position.set(0,0.03,-10.3);S.add(a);
 box(8.2,0.12,0.15,toon('#fbfbfb'),0,0.06,-12.85,0.02);box(8.2,0.12,0.15,toon('#fbfbfb'),0,0.06,-7.75,0.02);box(0.15,0.12,5.2,toon('#fbfbfb'),-4.05,0.06,-10.3,0.02);box(0.15,0.12,5.2,toon('#fbfbfb'),4.05,0.06,-10.3,0.02);
 for(const z of [-12.5,-10.8,-9.1])box(0.6,0.12,1.4,toon('#f2c84a'),-5.0,0.2,z,0.02);for(const z of [-12.5,-10.8,-9.1])box(0.6,0.12,1.4,toon('#ff6aa8'),5.0,0.2,z,0.02);
 ball(0.25,toon('#e84a3a'),1.5,0.12,-9.5,0.02);const bo=new THREE.Mesh(new THREE.TorusGeometry(0.35,0.12,8,20),toon('#ffcf4a'));bo.rotation.x=-Math.PI/2;bo.position.set(-1.6,0.1,-11);S.add(bo);
 for(const x of [-5,5]){cyl(0.04,0.04,1.8,toon('#ffffff'),x,0.9,-7,0.01);const g=new THREE.Mesh(new THREE.ConeGeometry(0.9,0.5,8),toon(x<0?'#ff6aa8':'#6ad0f0'));g.position.set(x,1.9,-7);S.add(g)}}
chao('ACADEMIA',8,15.5,-14,-5,tabua(['#5a5a6a','#4a4a5a','#6a6a7a']),'#9aa0b0');
{for(const z of [-12.5,-10.5]){cyl(0.04,0.04,1.6,preto,10,0.6,z,0.01).rotation.x=Math.PI/2;for(const s of [-1,1])cyl(0.3,0.3,0.12,toon('#2a2a30'),10,0.6,z+s*0.7,0.015).rotation.x=Math.PI/2}
 box(1.8,0.5,0.8,toon('#3a3a44'),13.5,0.25,-12,0.03);box(1.6,0.08,0.7,toon('#e84a3a'),13.5,0.52,-12,0.02);box(0.8,1.8,0.6,toon('#3a3a44'),13.6,0.9,-7,0.03);
 for(let k=0;k<4;k++)ball(0.12,toon('#e84a3a'),9+k*0.4,0.12,-6,0.015)}
chao('ARENA DAS PROVAS',-18.5,-8,-14,-5,'#f2d88a','#ffb43a',-13,-8.6);
{for(let k=0;k<5;k++){const c=toon(['#e84a3a','#3a8ae8','#f2c84a','#6ac86a','#a86ae8'][k]);cyl(0.08,0.08,1.2,c,-17.5+k*2.0,0.6,-13,0.015);box(1.0,0.6,0.6,c,-17.5+k*2.0,1.2,-13,0.02)}
 for(let k=0;k<6;k++)box(0.5,0.25,0.5,toon('#ff8a3a'),-16.5+k*1.3,0.12,-10+(k%2)*0.8,0.02);box(5,0.1,0.3,toon('#ffffff'),-13,0.05,-6.0,0.02)}
const CAMS=[[-5.8,1.6,-2.8],[4.8,1.6,4.8],[12.8,1.6,-2.8],[-16.8,1.6,-2.8],[-16.8,1.6,8.8],[-1.8,1.6,8.8],[9.8,1.6,8.8],[-5.8,1.6,8.8],[-7.8,1.6,-2.8],[-19,2.7,-15],[16,0.9,-15],[-19,2.7,10.8]];
for(const [x,y,z] of CAMS){box(0.22,0.14,0.3,toon('#2a2a30'),x,y,z,0.012);ball(0.05,new THREE.MeshBasicMaterial({color:'#ff2a2a'}),x,y+0.02,z+0.16,0)}
S.add(new THREE.HemisphereLight('#ffffff','#9a8a7a',1.45));const sol=new THREE.DirectionalLight('#fff4e0',1.5);sol.position.set(-8,20,10);S.add(sol);
const OC=new THREE.OrthographicCamera(-22.5,22.5,12.66,-12.66,0.1,300);OC.position.set(22,28,26);OC.lookAt(-2.2,0,-3.4);OC.updateProjectionMatrix();
function rotulo(r){const p=r.c.clone().project(OC);const x=(p.x+1)/2*W,y=(1-p.y)/2*H;O.font='900 24px Inter';const w=O.measureText(r.nome).width+28;
  O.fillStyle='rgba(20,15,25,0.82)';O.beginPath();O.roundRect(x-w/2,y-20,w,38,19);O.fill();O.strokeStyle=r.cor;O.lineWidth=4;O.stroke();O.fillStyle='#ffffff';O.textAlign='center';O.fillText(r.nome,x,y+8)}
window.setDados=()=>{};
window.draw=function(){R.render(S,OC);O.drawImage(R.domElement,0,0);
  for(const r of ROOMS)rotulo(r);
  O.font='900 64px Inter';O.textAlign='left';O.lineJoin='round';O.lineWidth=12;O.strokeStyle='#1a1210';O.strokeText('A CASA DO DUDU',50,90);O.fillStyle='#ffe27a';O.fillText('A CASA DO DUDU',50,90);
  O.font='800 28px Inter';O.lineWidth=7;const sub='planta da casa · 10 participantes · câmeras em todos os cômodos';O.strokeText(sub,52,135);O.fillStyle='#ffffff';O.fillText(sub,52,135);
  O.fillStyle='rgba(20,15,25,0.8)';O.beginPath();O.roundRect(W-360,H-80,330,50,25);O.fill();O.fillStyle='#ff2a2a';O.beginPath();O.arc(W-332,H-55,10,0,7);O.fill();O.fillStyle='#fff';O.font='800 24px Inter';O.fillText('= câmera de segurança',W-312,H-47);
  return OUT.toDataURL('image/png')};
await document.fonts.load('900 40px Inter');window.READY=true;
</script></body></html>
