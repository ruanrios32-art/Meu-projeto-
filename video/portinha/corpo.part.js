const PAI=pessoa({pele:'#b07a52',roupa:'#5a7aa8',calca:'#3a3f4a',cabelo:'#1f1610',oculos:true});
const MAE=pessoa({pele:'#a8714b',roupa:'#e0a15a',calca:'#4a4f6a',cabelo:'#2a1a12',cabeloTipo:'coque'});
function sentar(P){P.pernas.forEach(p=>p.rotation.x=-Math.PI/2)}
// ---------- texturas ----------
const piso=(c1,c2,n)=>tex(256,256,(x,w,h)=>{const s=w/8;for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=(i+j)%2?c1:c2;x.fillRect(i*s,j*s,s,s)}},[n,n]);
const tabua=tex(256,256,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=['#a8784e','#9a6c44','#b2835a'][i%3];x.fillRect(0,i*32,w,32);x.fillStyle='rgba(60,30,10,0.35)';x.fillRect(0,i*32,w,2);x.fillRect((i*97)%w,i*32,2,32)}},[4,4]);
const papelParede=tex(256,256,(x,w,h)=>{x.fillStyle='#e9c9c4';x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,0.35)';for(let i=0;i<w;i+=32)x.fillRect(i,0,10,h);
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){const cx=i*64+(j%2)*32+16,cy=j*64+20;x.fillStyle='#c98a96';for(let k=0;k<5;k++){x.beginPath();x.arc(cx+6*Math.cos(k*1.256),cy+6*Math.sin(k*1.256),4,0,7);x.fill()}x.fillStyle='#e8c46a';x.beginPath();x.arc(cx,cy,3,0,7);x.fill();x.fillStyle='#8aa07a';x.fillRect(cx-1,cy+8,2,12)}},[6,2]);
const tijolo=tex(256,256,(x,w,h)=>{x.fillStyle='#d8cfc0';x.fillRect(0,0,w,h);for(let j=0;j<8;j++)for(let i=-1;i<4;i++){x.fillStyle=['#a5503a','#93452f','#b0604a','#8a3e2c'][(i*3+j*5+8)%4];x.fillRect(i*64+(j%2)*32+3,j*32+3,58,26)}},[1,1]);
const listraParede=(c,d)=>tex(128,256,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);x.fillStyle=d;x.fillRect(0,h*0.62,w,h*0.38);x.fillStyle='#fbf6ee';x.fillRect(0,h*0.6,w,8)},[4,1]);
// chuva: vista lá fora (cinza, árvores borradas) + gotas escorrendo animadas
const vista=new THREE.MeshBasicMaterial({map:tex(256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7f8ea3');g.addColorStop(1,'#56645a');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.filter='blur(6px)';for(let i=0;i<9;i++){x.fillStyle=['#3f5a44','#4a6650','#36503c'][i%3];x.beginPath();x.arc(i*32+rnd()*20,h*0.62+rnd()*30,30+rnd()*25,0,7);x.fill()}x.filter='none'})});
const gotasT=tex(128,256,(x,w,h)=>{for(let i=0;i<70;i++){const px=rnd()*w,py=rnd()*h,l=10+rnd()*30;x.strokeStyle=`rgba(225,235,255,${0.35+rnd()*0.4})`;x.lineWidth=1+rnd()*1.5;x.beginPath();x.moveTo(px,py);x.lineTo(px-2,py+l);x.stroke()}},[2,1]);
const gotas=new THREE.MeshBasicMaterial({map:gotasT,transparent:true,depthWrite:false});
const madeira=toon('#8a5a36'),branco=toon('#fbf6ee'),preto=toon('#2a2a30');
const JANELAS=[];
function janela(x,y,z,w,h,ry){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;S.add(g);
  const v=new THREE.Mesh(new THREE.PlaneGeometry(w,h),vista.clone());g.add(v);const r=new THREE.Mesh(new THREE.PlaneGeometry(w,h),gotas);r.position.z=0.01;g.add(r);
  box(w+0.16,0.08,0.1,branco,0,h/2,0.03,0.02,g);box(w+0.16,0.08,0.18,branco,0,-h/2,0.06,0.02,g);box(0.08,h,0.1,branco,-w/2,0,0.03,0.02,g);box(0.08,h,0.1,branco,w/2,0,0.03,0.02,g);box(0.05,h,0.06,branco,0,0,0.03,0.01,g);box(w,0.05,0.06,branco,0,0,0.03,0.01,g);
  JANELAS.push(v.material);return g}
// sala genérica: chão, teto e 4 paredes viradas pra dentro (sem contorno)
function sala(cx,cz,w,d,h,mp,mf,pular=[]){
  const f=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mf);f.rotation.x=-Math.PI/2;f.position.set(cx,0,cz);S.add(f);
  const c=new THREE.Mesh(new THREE.PlaneGeometry(w,d),toon('#f4efe6'));c.rotation.x=Math.PI/2;c.position.set(cx,h,cz);S.add(c);
  const P=[['n',w,0,cx,cz-d/2],['s',w,Math.PI,cx,cz+d/2],['o',d,Math.PI/2,cx-w/2,cz],['l',d,-Math.PI/2,cx+w/2,cz]];
  for(const [k,L,ry,x,z] of P){if(pular.includes(k))continue;const m=new THREE.Mesh(new THREE.PlaneGeometry(L,h),mp);m.position.set(x,h/2,z);m.rotation.y=ry;S.add(m);
    box(L,0.12,0.03,toon('#f4efe6'),x,0.06,z,0,S).rotation.y=ry}}
// parede com abertura (porta): ao longo de x (ry=0, virada pra +z) ou z
function paredeVao(x0,x1,z,h,a0,a1,ah,mp,ry=0,pz=0){const g=new THREE.Group();S.add(g);g.rotation.y=ry;g.position.set(0,0,0);
  const add=(xa,xb,ya,yb)=>{if(xb-xa<0.001||yb-ya<0.001)return;const m=new THREE.Mesh(new THREE.PlaneGeometry(xb-xa,yb-ya),mp);m.position.set((xa+xb)/2,(ya+yb)/2,z);g.add(m)};
  add(x0,a0,0,h);add(a1,x1,0,h);add(a0,a1,ah,h);return g}
// ================= COZINHA (centro 0,0) =================
const mpK=toon({map:listraParede('#cfe3cf','#9fc4a8'),side:THREE.DoubleSide});
sala(0,0,7,7,2.8,mpK,toon({map:piso('#f2ece0','#c9b49a',3)}));
janela(0.25,1.62,-3.48,1.7,1.25,0);
box(1.9,0.05,0.24,branco,0.25,0.98,-3.38,0.02);for(const [x,c] of [[-0.35,'#c86a4a'],[0.25,'#d0805a'],[0.85,'#c86a4a']]){cyl(0.11,0.08,0.18,toon(c),x,1.1,-3.36,0.015);for(let k=0;k<3;k++){const s=cyl(0.008,0.008,0.14,toon('#7a6a3a'),x+(k-1)*0.03,1.25,-3.36,0.004);s.rotation.z=(k-1)*0.4}}   // vasinhos secos na janela
box(1.6,0.06,0.9,madeira,0,0.75,-0.55,0.03);for(const [x,z] of [[-0.72,-0.92],[0.72,-0.92],[-0.72,-0.18],[0.72,-0.18]])box(0.06,0.72,0.06,madeira,x,0.36,z,0.015);
box(0.42,0.02,0.3,preto,0,0.79,-0.64,0.012);const tampa=box(0.42,0.28,0.015,toon('#9aa3b0'),0,0.93,-0.48,0.012);tampa.rotation.x=-0.18;ball(0.02,toon('#ffffff'),0,0.95,-0.465,0,S);
const telaLuz=new THREE.PointLight('#bcd8ff',0.7,1.6,1.5);telaLuz.position.set(0,1.05,-0.75);S.add(telaLuz);
box(0.5,0.05,0.5,madeira,0,0.47,-1.4,0.02);box(0.5,0.6,0.05,madeira,0,0.8,-1.65,0.02);for(const [x,z] of [[-0.22,-1.47],[0.22,-1.47],[-0.22,-1.03],[0.22,-1.03]])box(0.04,0.46,0.04,madeira,x,0.23,z,0.01);
box(0.5,0.05,0.5,madeira,0.85,0.47,-1.2,0.02);
const PACOTE=new THREE.Group();S.add(PACOTE);box(0.34,0.18,0.26,toon('#c8a070'),0,0,0,0.015,PACOTE);box(0.35,0.185,0.025,toon('#f2e8d0'),0,0,0,0,PACOTE);box(0.025,0.185,0.27,toon('#f2e8d0'),0,0,0,0,PACOTE);
box(0.6,0.9,3.2,toon('#e8dcc8'),-3.18,0.45,0.2,0.03);box(0.64,0.05,3.24,toon('#8a7a6a'),-3.18,0.92,0.2,0.02);box(0.4,0.7,3.2,toon('#e8dcc8'),-3.28,2.0,0.2,0.03);
for(const z of [-1.0,-0.2,0.6,1.4])ball(0.025,preto,-2.86,0.6,z,0);cyl(0.1,0.12,0.22,toon('#d04a3a'),-3.15,1.06,-0.5,0.015);ball(0.16,toon('#e8b24a'),-3.1,1.0,0.9,0.02).scale.y=0.5;
box(0.85,1.85,0.75,toon('#f4f4f0'),-2.95,0.93,-2.9,0.03);box(0.03,0.4,0.03,toon('#9a9a9a'),-2.5,1.3,-2.5,0.01);
box(0.06,2.1,1.0,toon('#7a5236'),3.47,1.05,1.6,0.02);ball(0.2,branco,3.45,2.1,-1.2,0.02).scale.set(0.2,1,1);
box(0.25,0.9,1.4,madeira,3.35,1.5,-1.2,0.02);
const luzK=new THREE.PointLight('#fff0d8',5,9,1.3);luzK.position.set(0,2.6,0.4);S.add(luzK);cyl(0.3,0.2,0.1,branco,0,2.74,0.4,0.015);
// ================= ESCRITÓRIO DO PAI (centro 30,0) + corredor na frente =================
const OX=30;
sala(OX,0,6,6,2.8,toon({map:listraParede('#c7d0e0','#8fa0bc'),side:THREE.DoubleSide}),toon({map:tabua}),['s']);
paredeVao(OX-3,OX+3,3,2.8,OX-0.45,OX+0.45,2.1,toon({map:listraParede('#c7d0e0','#8fa0bc'),side:THREE.DoubleSide}));
box(1.04,0.08,0.12,madeira,OX,2.14,3,0.02);box(0.07,2.14,0.12,madeira,OX-0.49,1.07,3,0.02);box(0.07,2.14,0.12,madeira,OX+0.49,1.07,3,0.02);
const PORTA=new THREE.Group();PORTA.position.set(OX-0.45,0,3.0);S.add(PORTA);box(0.9,2.08,0.05,toon('#e6d6bf'),0.45,1.04,0,0.02,PORTA);ball(0.035,toon('#d8b24a'),0.8,1.0,0.05,0.01,PORTA);ball(0.035,toon('#d8b24a'),0.8,1.0,-0.05,0.01,PORTA);
box(0.6,0.75,0.04,toon('#e9dcc6'),0.45,1.5,0.03,0.015,PORTA);
{const f=new THREE.Mesh(new THREE.PlaneGeometry(4,3.6),toon({map:tabua}));f.rotation.x=-Math.PI/2;f.position.set(OX,0.001,4.8);S.add(f);
 const mc=toon({map:listraParede('#efe0c8','#c9a87e'),side:THREE.DoubleSide});for(const x of [OX-2,OX+2]){const m=new THREE.Mesh(new THREE.PlaneGeometry(3.6,2.8),mc);m.position.set(x,1.4,4.8);m.rotation.y=Math.PI/2;S.add(m)}
 const tc=new THREE.Mesh(new THREE.PlaneGeometry(4,3.6),toon('#f4efe6'));tc.rotation.x=Math.PI/2;tc.position.set(OX,2.8,4.8);S.add(tc);
 box(0.5,0.4,0.03,toon('#6a8a5a'),OX-1.98,1.6,4.5,0.015).rotation.y=Math.PI/2;const lc=new THREE.PointLight('#ffe8c8',2.5,5,1.4);lc.position.set(OX,2.5,5);S.add(lc)}
box(1.6,0.06,0.8,madeira,OX+0.6,0.75,-2.45,0.03);for(const [x,z] of [[-0.72,-2.8],[0.72,-2.8],[-0.72,-2.1],[0.72,-2.1]])box(0.06,0.72,0.06,madeira,OX+0.6+x,0.36,z,0.015);
box(0.74,0.46,0.05,preto,OX+0.6,1.16,-2.72,0.015);const telaP=new THREE.Mesh(new THREE.PlaneGeometry(0.66,0.38),new THREE.MeshBasicMaterial({color:'#cfe6ff'}));telaP.position.set(OX+0.6,1.16,-2.69);S.add(telaP);
box(0.08,0.2,0.08,preto,OX+0.6,0.88,-2.74,0.01);box(0.45,0.02,0.15,toon('#dcdcdc'),OX+0.6,0.79,-2.3,0.01);
const luzTela=new THREE.PointLight('#bcd8ff',1.8,2.5,1.5);luzTela.position.set(OX+0.6,1.2,-2.3);S.add(luzTela);
box(0.55,0.05,0.55,preto,OX+0.6,0.47,-1.55,0.02);box(0.5,0.6,0.06,preto,OX+0.6,0.82,-1.27,0.02);cyl(0.03,0.03,0.42,preto,OX+0.6,0.23,-1.55,0.01);
for(let k=0;k<6;k++){const p=box(0.21,0.004,0.29,toon('#fbfbf6'),OX+1.05+((k*7)%3)*0.03,0.785+k*0.006,-2.35,0.003);p.rotation.y=k*0.2}
const BLOCO=new THREE.Group();S.add(BLOCO);box(0.16,0.02,0.22,toon('#f2d24a'),0,0,0,0.01,BLOCO);
box(0.4,2.3,2.2,madeira,OX+2.78,1.15,-0.4,0.03);for(let r=0;r<5;r++){let z=-1.4;while(z<0.55){const w=0.05+rnd()*0.05,hh=0.25+rnd()*0.12;box(0.26,hh,w,toon(['#c84a3a','#3a7ac8','#e8b84a','#5aa66a','#8a5ab0','#e07a3a'][Math.floor(rnd()*6)]),OX+2.7,0.2+r*0.44+hh/2,z+w/2,0.008);z+=w+0.01}box(0.4,0.03,2.2,madeira,OX+2.78,0.18+r*0.44,-0.4,0.01)}
janela(OX-2.97,1.6,-0.6,1.3,1.1,Math.PI/2);
for(const [z,c] of [[1.4,'#5aa66a'],[-2.2,'#7ab07a']]){const q=box(0.6,0.45,0.03,toon('#f4efe2'),OX-2.97,1.7,z,0.015);q.rotation.y=Math.PI/2;const f2=ball(0.13,toon(c),OX-2.94,1.7,z,0.01);f2.scale.set(0.2,1,0.7)}
cyl(0.22,0.17,0.45,toon('#c86a4a'),OX+2.4,0.22,2.3,0.02);for(let k=0;k<7;k++){const f3=ball(0.22,toon('#4f9a52'),OX+2.4+Math.cos(k)*0.15,0.75+k*0.12,2.3+Math.sin(k*2)*0.15,0.015);f3.scale.set(0.6,1.2,0.35);f3.rotation.y=k}
const luzO=new THREE.PointLight('#fff0d8',3.6,9,1.3);luzO.position.set(OX,2.6,0);S.add(luzO);cyl(0.3,0.2,0.1,branco,OX,2.74,0,0.015);
// ================= CORREDOR (centro 60,0) =================
const HX=60;
sala(HX,-0.5,2.4,15,2.8,toon({map:listraParede('#efe0c8','#c9a87e'),side:THREE.DoubleSide}),toon({map:tabua}));
const tapete=new THREE.Mesh(new THREE.PlaneGeometry(1.1,12),toon('#3a6ac8'));tapete.rotation.x=-Math.PI/2;tapete.position.set(HX,0.005,-0.5);S.add(tapete);
const corPorta=['#e6d6bf','#e6d6bf','#3a6ac8','#e6d6bf','#c9a87e'];
[[HX-1.19,4.2,1],[HX+1.19,2.0,-1],[HX-1.19,-1.0,1],[HX+1.19,-3.4,-1],[HX-1.19,-5.8,1]].forEach(([x,z,s],i)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=s*Math.PI/2;S.add(g);
  box(0.9,2.05,0.04,toon(corPorta[i]),0,1.03,0,0.02,g);box(1.02,0.08,0.06,madeira,0,2.1,0,0.015,g);box(0.07,2.1,0.06,madeira,-0.48,1.05,0,0.015,g);box(0.07,2.1,0.06,madeira,0.48,1.05,0,0.015,g);ball(0.035,toon('#d8b24a'),0.33,1.0,0.04,0.01,g)});
janela(HX,1.55,-7.97,1.2,1.2,0);janela(HX+1.18,1.6,0.6,0.9,1.0,-Math.PI/2);
box(0.35,0.75,0.6,madeira,HX+1.0,0.37,4.6,0.02);cyl(0.1,0.07,0.3,toon('#2f63c8'),HX+1.0,0.9,4.6,0.015);for(let k=0;k<3;k++)ball(0.06,toon(['#f2d24a','#e86a6a','#ffffff'][k]),HX+1.0+(k-1)*0.05,1.1+k*0.03,4.6,0.01);
cyl(0.12,0.12,0.5,toon('#2f63c8'),HX-0.95,0.25,-3.0,0.015);cyl(0.015,0.015,0.9,preto,HX-0.92,0.6,-3.0,0.005);cyl(0.015,0.015,0.85,toon('#3a7ac8'),HX-0.98,0.55,-2.96,0.005);
{const q=box(0.7,0.5,0.03,toon('#f4efe2'),HX+1.18,1.65,-1.6,0.015);q.rotation.y=-Math.PI/2;const m=box(0.6,0.4,0.02,toon('#4a7ad8'),HX+1.16,1.65,-1.6,0);m.rotation.y=-Math.PI/2}
for(const z of [3,-1,-5]){const l=new THREE.PointLight('#ffe8c8',2.4,5,1.4);l.position.set(HX,2.55,z);S.add(l);cyl(0.18,0.12,0.08,branco,HX,2.75,z,0.012)}
// ================= SALA DE ESTAR (centro 90,0) =================
const LX=90;
const mpL=toon({map:papelParede,side:THREE.DoubleSide});
sala(LX,0,8,8,2.9,mpL,toon({map:tabua}),['l','n']);
{const g=paredeVao(-4,4,0,2.9,-0.5,0.5,2.1,mpL);g.rotation.y=-Math.PI/2;g.position.set(LX+4,0,0)}   // parede da direita com vão
{const esc=box(0.05,2.1,1.0,toon('#1e1a22'),LX+4.6,1.05,0,0);box(0.08,0.08,1.12,madeira,LX+4,2.14,0,0.015);box(0.12,2.14,0.07,madeira,LX+4,1.07,0.53,0.015);box(0.12,2.14,0.07,madeira,LX+4,1.07,-0.53,0.015);
 const f=new THREE.Mesh(new THREE.PlaneGeometry(0.6,1.0),toon({map:tabua}));f.rotation.x=-Math.PI/2;f.position.set(LX+4.3,0.001,0);S.add(f)}
// parede do fundo com a PORTINHA (vão de 0,5 x 0,78 em x 88,25..88,75)
const PX=LX-1.5;
paredeVao(LX-4,LX+4,-4,2.9,PX-0.25,PX+0.25,0.78,mpL);
{const re=new THREE.Mesh(new THREE.PlaneGeometry(0.5,0.78),toon({map:tijolo}));re.position.set(PX,0.39,-4.28);S.add(re);
 for(const s of [-1,1]){const lateral=new THREE.Mesh(new THREE.PlaneGeometry(0.28,0.78),toon('#6a5a4a'));lateral.position.set(PX+s*0.25,0.39,-4.14);lateral.rotation.y=-s*Math.PI/2;S.add(lateral)}
 const tp=new THREE.Mesh(new THREE.PlaneGeometry(0.5,0.28),toon('#5a4a3a'));tp.rotation.x=Math.PI/2;tp.position.set(PX,0.78,-4.14);S.add(tp);
 box(0.62,0.06,0.05,madeira,PX,0.81,-3.99,0.012);box(0.06,0.84,0.05,madeira,PX-0.28,0.42,-3.99,0.012);box(0.06,0.84,0.05,madeira,PX+0.28,0.42,-3.99,0.012)}
const PORTINHA=new THREE.Group();PORTINHA.position.set(PX-0.25,0,-4.0);S.add(PORTINHA);
{const pm=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.78,0.03),toon({map:papelParede}));pm.position.set(0.25,0.39,0);PORTINHA.add(pm);const pk=new THREE.Mesh(new THREE.BoxGeometry(0.53,0.81,0.05),INK);pk.position.set(0.25,0.39,0);PORTINHA.add(pk);
 ball(0.025,toon('#d8b24a'),0.42,0.4,0.03,0.008,PORTINHA);box(0.012,0.04,0.01,preto,0.42,0.33,0.02,0,PORTINHA)}
const CHAVE=new THREE.Group();S.add(CHAVE);ball(0.03,toon('#e8c24a'),0,0,0,0.008,CHAVE).scale.set(1,1,0.4);box(0.012,0.012,0.1,toon('#e8c24a'),0,0,0.06,0.004,CHAVE);
// móveis da sala
box(2.2,0.45,0.9,toon('#7a4a5a'),LX-3.45,0.25,0.4,0.03).rotation.y=Math.PI/2;box(2.2,0.6,0.25,toon('#6a3a4a'),LX-3.85,0.65,0.4,0.03).rotation.y=Math.PI/2;
for(const z of [-0.6,1.4])box(0.9,0.3,0.25,toon('#6a3a4a'),LX-3.45,0.6,z,0.02);for(const z of [0.0,0.8]){const a=ball(0.2,toon('#e8c4a0'),LX-3.55,0.65,z,0.015);a.scale.set(0.4,1,1)}
box(1.0,0.4,0.6,madeira,LX-1.8,0.2,0.6,0.025);box(2.6,0.01,1.8,toon('#b25a4a'),LX-2.0,0.006,0.5,0);
box(0.9,0.45,0.9,toon('#5a7a6a'),LX+1.8,0.25,-2.6,0.03);box(0.9,0.6,0.22,toon('#4a6a5a'),LX+1.8,0.75,-3.0,0.03);
cyl(0.02,0.02,1.6,preto,LX+3.3,0.8,-3.3,0.008);cyl(0.25,0.18,0.3,toon('#f2e2b0'),LX+3.3,1.7,-3.3,0.015);const luzAbaj=new THREE.PointLight('#ffd8a0',2.5,5,1.4);luzAbaj.position.set(LX+3.3,1.6,-3.1);S.add(luzAbaj);
janela(LX-3.97,1.65,-2.2,1.2,1.2,Math.PI/2);
for(const [x,y] of [[LX-0.2,1.7],[LX+0.9,1.95],[LX+0.9,1.45]]){box(0.45,0.36,0.03,toon('#c9a87e'),x,y,-3.97,0.015);box(0.37,0.28,0.02,toon(['#6a8ab0','#8ab07a','#d8a07a'][Math.floor(rnd()*3)]),x,y,-3.95,0)}
const luzL=new THREE.PointLight('#fff0d8',3.4,10,1.3);luzL.position.set(LX,2.7,0);S.add(luzL);cyl(0.32,0.22,0.1,branco,LX,2.84,0,0.015);
// ---------- luz geral ----------
const HEMI=new THREE.HemisphereLight('#e6ecf6','#7a6a5a',1.15);S.add(HEMI);
const FILL=new THREE.PointLight('#ffe2c8',1.0,4,1.5);CAM.add(FILL);FILL.position.set(0.2,0.3,0);S.add(CAM);
const LUZES=[luzK,luzO,luzL,luzAbaj,HEMI,FILL],LUZ0=LUZES.map(l=>l.intensity);
// ---------- POSIÇÕES ----------
const angTo=(from,to)=>Math.atan2(to.x-from.x,to.z-from.z);
const lerpV=(a,b,u)=>a.clone().lerp(b,u);
function raio(t){let f=0;for(const r of [1.2,FF(24)+0.15]){const d=t-r;if(d>0&&d<0.5)f=Math.max(f,(d<0.08?1:d<0.16?0.2:d<0.24?0.8:0)*(1-d*1.5))}return f}
function maePos(t){   // na sala de estar
  const ent0=EV('maevem')+0.1,ent1=ent0+1.9, porta=V(LX+4.4,0,0), fica=V(LX+0.15,0,-2.95), chav=V(PX+0.7,0,-3.45);
  const s0=EV('chave')+0.2,s1=s0+1.4,v0=s1+0.5,v1=v0+1.1, sai0=EV('saimae')+0.1,sai1=sai0+1.8;
  if(t<ent0) return null;
  let p,anda=false,ry;
  if(t<ent1){const u=sm(ent0,ent1,t);p=lerpV(porta,fica,u);anda=true;ry=angTo(porta,fica)}
  else if(t<s0){p=fica}
  else if(t<s1){const u=sm(s0,s1,t);p=lerpV(fica,porta,u);anda=true;ry=angTo(fica,porta)}
  else if(t<v0) return null;
  else if(t<v1){const u=sm(v0,v1,t);p=lerpV(porta,chav,u);anda=true;ry=angTo(porta,chav)}
  else if(t<v1+1.0){p=chav;ry=Math.PI*1.0}
  else if(t<v1+1.9){const u=sm(v1+1.0,v1+1.9,t);p=lerpV(chav,fica,u);anda=true;ry=angTo(chav,fica)}
  else if(t<sai0){p=fica}
  else if(t<sai1){const u=sm(sai0,sai1,t);p=lerpV(fica,porta,u);anda=true;ry=angTo(fica,porta)}
  else return null;
  return {p,anda,ry};
}
function rig(t){
  let eye,tg,roll=0;const br=V(0.01*Math.sin(t*1.1),0.012*Math.sin(t*1.7),0);
  if(t<EV('escritorio')){   // ----- COZINHA -----
    eye=V(0.42,1.42,1.45);const rosto=V(0,1.6,-1.35);
    tg=V(0.25,1.75,-3.4).lerp(rosto,sm(2.4,4.0,t));
    tg.lerp(V(-0.2,1.2,-3.3),sm(FI(6)+0.6,FI(6)+1.2,t)*(1-sm(FI(6)+2.8,FI(6)+3.4,t)));     // olha os vasinhos secos
    const pc=sm(FI(13)+0.5,FI(13)+1.6,t);tg.lerp(V(0.35,1.05,-0.45),pc*(1-sm(EV('bilhete')+0.4,EV('bilhete')+1.0,t)));
    tg.lerp(V(0.1,0.85,-0.2),sm(EV('bilhete')+0.3,EV('bilhete')+1.0,t)*(1-sm(FI(16)-0.3,FI(16)+0.3,t)));
    if(t>FI(16)-0.3) tg.lerp(rosto,0);
  } else if(t<EV('explora')){   // ----- ESCRITÓRIO -----
    const fora=V(OX,1.42,4.75), porta=V(OX,1.42,3.15), perto=V(OX+0.35,1.42,0.9), e0=EV('escritorio');
    eye=fora.clone().lerp(porta,sm(FF(18)+0.5,FF(18)+1.9,t)).lerp(perto,sm(FI(31)-0.1,FI(31)+1.1,t));
    if(t>FI(20)&&t<FI(20)+0.4) eye.z-=0.08*Math.sin(Math.PI*(t-FI(20))/0.4);
    tg=V(OX,1.35,3).lerp(V(OX+0.6,1.4,-1.6),sm(FF(18)+0.5,FF(18)+1.4,t));
    tg.lerp(V(OX+0.6,1.3,-1.1),sm(FI(31)+0.6,FI(31)+1.2,t)*(1-sm(FI(32),FI(32)+0.6,t)));
    const b0=EV('balanca'),b1=b0+3.0;if(t>b0&&t<b1+0.3){const k=sm(b0,b0+0.4,t)*(1-sm(b1-0.2,b1+0.3,t));eye.x+=k*0.2*Math.sin((t-b0)*Math.PI*1.4);roll=k*0.06*Math.sin((t-b0)*Math.PI*1.4)}
    tg.lerp(V(OX-2.6,1.6,-0.6),sm(FI(23)-0.1,FI(23)+0.5,t)*(1-sm(FF(23)-0.2,FF(23)+0.4,t))*0.6);   // pai fala da chuva: olhar pra janela
  } else if(t<EV('explora')+6.1){   // ----- CORREDOR (montagem) -----
    const t0=EV('explora'),u=sm(t0,t0+6.1,t);eye=V(HX,1.42,lerp(6.2,-4.2,u));eye.y+=0.035*Math.abs(Math.sin((t-t0)*Math.PI*1.9));
    const la=Math.sin((t-t0)*1.35);tg=V(HX+1.4*la,1.3+0.15*Math.sin((t-t0)*2.3),eye.z-2.4);
  } else {   // ----- SALA DE ESTAR -----
    const t0=EV('explora')+6.1, porti=V(PX,0.45,-4.0), ent=V(LX+4.0,1.5,0);
    eye=V(LX+1.8,1.42,2.4).lerp(V(LX-0.7,1.42,-0.3),sm(t0+0.3,FI(33)+0.2,t));
    tg=V(LX-3.4,0.9,0.5).lerp(porti,sm(t0+0.2,t0+1.3,t));
    tg.lerp(ent,sm(FI(33)+0.1,FI(33)+0.6,t)*(1-sm(FF(33)+0.2,FF(33)+0.8,t)));
    const ag1=sm(FI(34)+1.6,FI(35)+0.1,t)*(1-sm(FI(35)+1.3,FI(35)+2.0,t));eye.lerp(V(PX+0.15,0.8,-3.05),ag1);    // agacha e mexe na maçaneta
    tg.lerp(ent,sm(FI(35)+1.3,FI(35)+1.8,t));
    const m=maePos(t);if(m){const hd=V(m.p.x,1.62,m.p.z);tg.lerp(hd,sm(EV('maevem')+0.2,EV('maevem')+0.8,t)*(t<EV('chave')+1.8?1:0))}
    if(t>EV('chave')){const c=EV('chave');let q=porti.clone();if(m&&t<c+1.8)q=V(m.p.x,1.5,m.p.z);else if(m&&t>c+2.1&&t<c+3.3)q=V(m.p.x,1.4,m.p.z).lerp(porti,sm(c+2.6,c+3.3,t));tg=q;
      const ag2=sm(c+4.0,c+4.9,t)*(1-sm(FF(38)+0.1,FF(38)+0.7,t));eye.lerp(V(PX+0.08,0.66,-3.2),ag2);tg.lerp(V(PX,0.36,-4.3),ag2);
      const mae=m?V(m.p.x,1.62,m.p.z):V(LX+4,1.5,0);
      tg.lerp(mae,sm(FF(38)+0.1,FF(38)+0.7,t)*(1-sm(FI(40)-0.1,FI(40)+0.5,t)));
      tg.lerp(mae,sm(FI(41)-0.3,FI(41)+0.2,t)*(1-sm(EV('saimae')+1.9,EV('saimae')+2.6,t)));
      const fim=sm(EV('saimae')+2.0,EV('saimae')+5.0,t);eye.lerp(V(PX+0.1,0.75,-3.05),fim)}
  }
  eye.add(br);return {eye,tg,roll};
}
// ---------- 2D: mãos, bilhete, boneco, bloquinho ----------
const XAD=(()=>{const p=document.createElement('canvas');p.width=p.height=40;const x=p.getContext('2d');x.fillStyle='#ece4d6';x.fillRect(0,0,40,40);x.fillStyle='rgba(150,140,130,0.35)';x.fillRect(0,12,40,8);x.fillRect(12,0,8,40);x.fillStyle='rgba(154,90,80,0.6)';x.fillRect(0,28,40,3);x.fillRect(28,0,3,40);return O.createPattern(p,'repeat')})();
function rr(x,y,w,h,r,fill,lw=5){O.beginPath();O.roundRect(x,y,w,h,r);if(fill){O.fillStyle=fill;O.fill()}if(lw){O.lineWidth=lw;O.strokeStyle='#1a1210';O.stroke()}}
function mao(x,y,rot,esq,punho=false,s=1){const pele='#b07a52';O.save();O.translate(x,y);O.rotate(rot);O.scale(esq?-s:s,s);
  O.beginPath();O.moveTo(-60,320);O.lineTo(-50,60);O.lineTo(52,60);O.lineTo(64,320);O.closePath();O.fillStyle=XAD;O.fill();O.lineWidth=6;O.strokeStyle='#1a1210';O.stroke();
  rr(-58,40,116,34,12,'#a7dad3',5);
  if(punho){rr(-52,-60,104,110,40,pele);for(let k=0;k<4;k++)rr(-46+k*24,-70,22,34,11,pele,4);rr(-66,-20,26,46,13,pele,4)}
  else{rr(-48,-50,96,100,36,pele);for(const [fx,fh] of [[-38,58],[-13,66],[12,62],[34,50]])rr(fx,-50-fh+34,22,fh,11,pele,4);rr(-66,-14,26,54,13,pele,4)}
  O.restore()}
function txt(s,x,y,size,col,peso=900,lw=0.18,al='center'){O.font=`${peso} ${size}px Inter`;O.textAlign=al;O.lineJoin='round';if(lw){O.lineWidth=size*lw;O.strokeStyle='#1a1210';O.strokeText(s,x,y)}O.fillStyle=col;O.fillText(s,x,y)}
function bilhete(cx,cy,a){O.save();O.globalAlpha=a;O.translate(cx,cy);O.rotate(-0.03);rr(-290,-170,580,330,14,'#fbf3dc',6);
  O.strokeStyle='rgba(120,150,200,0.45)';O.lineWidth=2;for(let y=-110;y<150;y+=46){O.beginPath();O.moveTo(-262,y+14);O.lineTo(262,y+14);O.stroke()}
  O.fillStyle='#2a3a8a';O.textAlign='left';O.font='italic 600 33px Inter';const L=['Olá, senhor Eduardo.','Achei isso no baú da Vovó hoje.','Tá reconhecendo?'];L.forEach((s,i)=>O.fillText(s,-250,-110+i*46+8));
  O.font='italic 800 40px Inter';O.textAlign='right';O.fillText('— Bené',250,100);O.restore()}
function boneco(cx,cy,s){O.save();O.translate(cx,cy);O.scale(s,s);const K='#1a1210',lw=5;
  const sh=(f,fn)=>{O.beginPath();fn();O.fillStyle=f;O.fill();O.lineWidth=lw;O.strokeStyle=K;O.stroke()};
  sh('#b9bcc2',()=>{O.roundRect(-46,40,40,120,10);O.roundRect(6,40,40,120,10)});sh('#2a2420',()=>{O.roundRect(-52,150,50,24,10);O.roundRect(2,150,50,24,10)});
  sh(XAD,()=>O.roundRect(-70,-70,140,125,22));sh('#a7dad3',()=>O.roundRect(-26,-66,52,118,8));
  sh(XAD,()=>{O.roundRect(-104,-62,38,110,16);O.roundRect(66,-62,38,110,16)});sh('#b07a52',()=>{O.arc(-85,56,17,0,7)});sh('#b07a52',()=>{O.moveTo(102,56);O.arc(85,56,17,0,7)});
  sh('#b07a52',()=>O.arc(0,-140,78,0,7));
  O.fillStyle='#1f1610';for(let i=0;i<16;i++){const a=Math.PI*(1.05+i/15*0.9);O.beginPath();O.arc(Math.cos(a)*68,-150+Math.sin(a)*64,26,0,7);O.fill()}
  for(const s2 of [-1,1]){O.fillStyle='#fff';O.beginPath();O.arc(s2*28,-140,19,0,7);O.fill();O.fillStyle='#2a1a12';O.beginPath();O.arc(s2*28,-138,8,0,7);O.fill();O.lineWidth=5;O.strokeStyle='#3a3a44';O.beginPath();O.arc(s2*28,-140,23,0,7);O.stroke()}
  O.beginPath();O.moveTo(-5,-140);O.lineTo(5,-140);O.stroke();O.lineWidth=4;O.strokeStyle='#5a1a1a';O.beginPath();O.arc(0,-112,20,0.2,Math.PI-0.2);O.stroke();
  O.strokeStyle='rgba(60,40,30,0.6)';O.setLineDash([6,6]);O.lineWidth=3;O.beginPath();O.moveTo(0,-62);O.lineTo(0,40);O.stroke();O.setLineDash([]);O.restore()}
function bloquinho(cx,cy,rot,t){O.save();O.translate(cx,cy);O.rotate(rot);rr(-170,-230,340,430,14,'#f6d84e',6);rr(-150,-200,300,380,6,'#fffbe8',4);
  for(let i=0;i<7;i++){O.fillStyle='#8a8a8a';O.beginPath();O.arc(-120+i*40,-215,9,0,7);O.fill()}
  const t0=EV('explora'),c=(a)=>t>t0+a?1:0;
  const portas=7+c(0.8)+c(2.0)+c(3.2)+c(4.4)+c(5.4), jan=5+c(4.9);
  O.fillStyle='#2a3a8a';O.textAlign='left';O.font='800 30px Inter';O.fillText('PORTAS:',-132,-150);O.fillText('JANELAS:',-132,-50);O.fillText('AZUL:',-132,40);
  const tally=(n,x,y)=>{O.strokeStyle='#2a3a8a';O.lineWidth=4;for(let i=0;i<n;i++){const g=Math.floor(i/5),k=i%5;if(k<4){O.beginPath();O.moveTo(x+g*62+k*12,y);O.lineTo(x+g*62+k*12,y+36);O.stroke()}else{O.beginPath();O.moveTo(x+g*62-6,y+30);O.lineTo(x+g*62+44,y+6);O.stroke()}}};
  tally(portas,-120,-136);tally(jan,-120,-36);
  O.font='italic 600 26px Inter';const az=['céu nublado','vaso',...(t>t0+2.6?['tapete']:[]),...(t>t0+3.4?['porta do corredor']:[]),...(t>t0+4.6?['guarda-chuva']:[])];az.forEach((s,i)=>O.fillText('• '+s,-132,76+i*30));O.restore()}
function overlay2D(t){
  const E=J.eventos;
  // --- cozinha: o pacote, o bilhete, o boneco
  const pk=sm(EV('pacote')+2.9,EV('pacote')+3.5,t)*(1-sm(EV('boneco')-0.2,EV('boneco')+0.35,t));
  if(pk>0.01){const y=lerp(1000,600,pk);bilhete(640,y-150,cl(sm(EV('bilhete')-0.1,EV('bilhete')+0.4,t)));mao(330,y,0.45,true);mao(950,y,-0.45,false)}
  const bn=sm(EV('boneco')+0.6,EV('boneco')+1.2,t)*(1-sm(FF(17)+0.2,FF(17)+0.9,t));
  if(bn>0.01){const z=1+0.45*sm(FI(15),FI(15)+0.6,t)*(1-sm(FI(16)-0.4,FI(16)+0.3,t)), baixa=150*sm(FI(16)-0.4,FI(16)+0.3,t);
    const y=lerp(1050,520,bn)+baixa+6*Math.sin(t*1.4);O.save();O.translate(640,y);O.scale(z,z);O.translate(-640,-y);
    if(t<EV('boneco')+1.6){O.fillStyle='#c8a070';O.strokeStyle='#1a1210';O.lineWidth=5;const ab=sm(EV('boneco')+0.9,EV('boneco')+1.6,t);for(const s of [-1,1]){O.save();O.translate(640+s*(60+160*ab),y-60);O.rotate(s*0.6*ab);O.beginPath();O.moveTo(-90,-100);O.lineTo(90,-110);O.lineTo(80,100);O.lineTo(-100,90);O.closePath();O.globalAlpha=1-ab;O.fill();O.stroke();O.restore()}}
    boneco(640,y-90,1.15);mao(470,y+30,0.3,true);mao(810,y+30,-0.3,false);O.restore()}
  // --- escritório: bate na porta, segura o batente balançando, recebe o bloquinho
  const e0=EV('escritorio');for(const k of [0.7,1.05,1.4]){const d=t-(e0+k);if(d>-0.25&&d<0.35){const f=Math.max(0,1-Math.abs(d)/0.25);mao(760,560-f*30,-0.15,false,true,1.05+f*0.12)}}
  if(t>e0+0.3&&t<e0+1.9){const a=sm(e0+0.3,e0+0.6,t)*(1-sm(e0+1.6,e0+1.9,t));if(a>0.01&&!(Math.abs(t-e0-0.7)<0.25||Math.abs(t-e0-1.05)<0.25||Math.abs(t-e0-1.4)<0.25))mao(760,lerp(1000,560,a),-0.15,false,true,1.05)}
  const b0=EV('balanca'),bb=sm(b0-0.2,b0+0.3,t)*(1-sm(b0+3.0,b0+3.4,t));if(bb>0.01){mao(1150-40*Math.sin((t-b0)*Math.PI*1.4),lerp(1000,520,bb),-0.05,false,true,1.1)}
  const ex=EV('explora'),bl=sm(FI(31)+1.3,FI(31)+1.7,t)*(1-sm(FI(33)+0.3,FI(33)+1.0,t));
  if(bl>0.01){const caminha=t>ex&&t<ex+6.1,bob=caminha?14*Math.abs(Math.sin((t-ex)*Math.PI*1.9)):5*Math.sin(t*1.6);const y=lerp(1100,640,bl)+bob,x=caminha||t>ex?420:640;
    bloquinho(x,y-160,caminha||t>ex?-0.08:0,t);mao(x-150,y+40,0.3,true);
    if(caminha||t>ex){const wx=Math.sin(t*9)*18,wy=Math.sin(t*6)*8;O.save();O.translate(840+wx,y-150+wy);O.rotate(-0.5);rr(-8,-130,16,170,4,'#f2c84a',4);O.fillStyle='#e88a9a';O.fillRect(-8,-150,16,20);O.beginPath();O.moveTo(-8,40);O.lineTo(8,40);O.lineTo(0,62);O.closePath();O.fillStyle='#f0d8b0';O.fill();O.stroke();O.restore();mao(870+wx,y+20+wy,-0.45,false,true)}
    else mao(x+150,y+40,-0.3,false)}
  // --- sala: mexe na maçaneta da portinha
  const mq=sm(FI(35)-0.1,FI(35)+0.3,t)*(1-sm(FI(35)+1.2,FI(35)+1.6,t));if(mq>0.01)mao(720+10*Math.sin(t*30)*(t<FI(35)+1.1?1:0),lerp(1000,600,mq),-0.3,false,true,1.0);
}
function titulo(t){const a=sm(0.5,1.1,t)*(1-sm(3.5,4.1,t));
  if(a>0){O.save();O.globalAlpha=a;txt('O CASARÃO',W/2,250,78,'#ffffff');txt('COR-DE-ROSA',W/2,335,78,'#f7a8c4');txt('PARTE 2 · A PORTINHA',W/2,405,34,'#ffe27a');O.restore()}
  const f0=EV('saimae')+3.7,b=sm(f0,f0+1.4,t);if(b>0){O.fillStyle=`rgba(0,0,0,${0.97*b})`;O.fillRect(0,0,W,H)}
  const c=sm(f0+1.6,f0+2.2,t);if(c>0){O.save();O.globalAlpha=c;txt('CONTINUA...',W/2,330,84,'#ffffff');txt('@dudu.aventuras_',W/2,400,30,'#ffe27a');O.restore()}}
// ---------- quadro ----------
window.setDados=(j,a)=>{J=j;AMP=a};
function pose(P,t,quem,cfg){   // boca, piscada, gestos
  const a=amp(quem,t);P.BOCA.scale.set(1.2+a*0.3,0.35+a*1.6,0.6);const pis=((t+cfg.ph)%3.6)<0.12;P.palp.forEach(p=>p.visible=pis);return a}
window.draw=function(t){
  const k=rig(t);CAM.position.copy(k.eye);CAM.up.set(Math.sin(k.roll),Math.cos(k.roll),0);CAM.lookAt(k.tg);
  const ra=raio(t);for(const m of JANELAS)m.color.setScalar(1+ra*1.4);
  const apaga=1-sm(EV('saimae')+3.7,EV('saimae')+5.1,t);LUZES.forEach((l,i)=>l.intensity=LUZ0[i]*apaga+(l===HEMI?ra*0.8:0));
  gotasT.offset.y=t*0.55;
  // ----- mãe -----
  const cozinha=t<EV('escritorio');MAE.G.visible=false;PACOTE.visible=false;
  if(cozinha){MAE.G.visible=true;sentar(MAE);MAE.G.position.set(0,-0.3,-1.35);MAE.G.rotation.y=0;
    const a=pose(MAE,t,'Mae',{ph:0.3});const olha=Math.max(sm(FI(9)-0.1,FI(9)+0.2,t)*(1-sm(FF(9),FF(9)+0.4,t)),sm(FI(11)-0.1,FI(11)+0.3,t)*(1-sm(FF(11)+0.1,FF(11)+0.5,t)),sm(FI(13)-0.3,FI(13),t)*(1-sm(EV('bilhete')+0.4,EV('bilhete')+1.0,t)),sm(FI(16)-0.3,FI(16),t)*(1-sm(FF(17)+0.5,FF(17)+1.0,t)));
    MAE.HD.rotation.set(lerp(0.34,-0.05,olha)+0.03*Math.sin(t*1.3),lerp(0,0.12,olha),0.03*Math.sin(t*0.9));
    const dig=1-olha;MAE.bracos[0].rotation.set(-0.95+0.06*Math.sin(t*17)*dig,0,0.3);MAE.bracos[1].rotation.set(-0.95+0.06*Math.sin(t*15+1)*dig,0,-0.3);
    const pg=sm(FI(13)+0.3,FI(13)+0.9,t),est=sm(FI(13)+1.0,FI(13)+1.8,t),solta=sm(EV('bilhete')-0.1,EV('bilhete')+0.3,t);
    if(t<FI(13)+0.6){PACOTE.visible=true;PACOTE.position.set(0.85,0.59,-1.2);PACOTE.rotation.set(0,0.3,0)}
    else if(solta<1){PACOTE.visible=true;MAE.bracos[1].rotation.set(lerp(-0.6,-1.45,est),0,lerp(-0.5,-0.15,est));MAE.G.updateMatrixWorld(true);const w=V(0,0,0);MAE.bracos[1].children[1].getWorldPosition(w);PACOTE.position.copy(w).add(V(0,0.04,0.12*est));PACOTE.rotation.set(0,0.1,0)}
    if(pg>0&&pg<1&&t<FI(13)+0.6)MAE.bracos[1].rotation.set(-0.6*pg,0,-0.5*pg);
  }
  // ----- pai -----
  const esc=t>=EV('escritorio')&&t<EV('explora');PAI.G.visible=esc;BLOCO.visible=false;
  if(esc){sentar(PAI);PAI.G.position.set(OX+0.6,-0.3,-1.6);
    const vira=Math.max(sm(FI(20)+0.4,FI(20)+0.9,t)*(1-sm(FF(27)+0.2,FF(27)+0.8,t)),sm(EV('balanca')+2.3,EV('balanca')+2.8,t));
    const frente=angTo(PAI.G.position,CAM.position);PAI.G.rotation.y=lerp(Math.PI,frente+Math.PI*2*(frente<0?1:0),vira);
    const a=pose(PAI,t,'Pai',{ph:1.1});PAI.HD.rotation.set(lerp(0.12,0,vira)+0.04*Math.sin(t*1.2),0.05*Math.sin(t*0.8),0.03*Math.sin(t*1.5));
    const dig=1-vira,g=a>0.05?1:0;PAI.bracos[0].rotation.set(lerp(-1.15,-0.3-0.3*g*Math.abs(Math.sin(t*3.1)),vira)+0.05*Math.sin(t*16)*dig,0,0.2);PAI.bracos[1].rotation.set(lerp(-1.15,-0.25-0.25*g*Math.abs(Math.sin(t*2.7+1)),vira)+0.05*Math.sin(t*14)*dig,0,-0.2);
    if(t>FI(20)&&t<FI(20)+0.6) PAI.HD.rotation.x=-0.1;
    const dd=sm(FI(31)+0.2,FI(31)+0.9,t)*(1-sm(FI(31)+1.6,FI(31)+2.0,t));
    if(dd>0.01){PAI.bracos[1].rotation.set(-1.45*dd,0,-0.1);PAI.G.updateMatrixWorld(true);const w=V(0,0,0);PAI.bracos[1].children[1].getWorldPosition(w);BLOCO.visible=t<FI(31)+1.32;BLOCO.position.copy(w).add(V(0,0.03,0));BLOCO.rotation.set(0.6,PAI.G.rotation.y,0)}
  }
  // porta do escritório
  PORTA.rotation.y=1.55*sm(FF(18)+0.2,FF(18)+1.0,t)+(t>EV('balanca')&&t<EV('balanca')+3.2?0.12*Math.sin((t-EV('balanca'))*Math.PI*1.4):0);
  // ----- mãe na sala -----
  if(t>EV('explora')){const m=maePos(t);if(m){MAE.G.visible=true;MAE.pernas.forEach((p,i)=>p.rotation.x=m.anda?0.5*Math.sin(t*8+i*Math.PI):0);MAE.G.position.copy(m.p);
    MAE.G.rotation.y=m.ry!==undefined?m.ry:angTo(m.p,CAM.position);pose(MAE,t,'Mae',{ph:0.3});
    const g=amp('Mae',t)>0.05?1:0;MAE.HD.rotation.set(0.04*Math.sin(t*1.2),0,0.04*Math.sin(t*1.7));
    MAE.bracos[0].rotation.set(m.anda?0.4*Math.sin(t*8):-0.2-0.3*g*Math.abs(Math.sin(t*3.3)),0,0.12);MAE.bracos[1].rotation.set(m.anda?-0.4*Math.sin(t*8):-0.15,0,-0.12);
    if(t>FI(41)-0.1&&t<FF(41))MAE.bracos[1].rotation.set(-1.3,0,-0.4);   // aponta: "calado!"
    }
  }
  // chave e portinha
  const c=EV('chave'),v1=c+0.2+1.4+0.5+1.1;CHAVE.visible=false;
  if(t>c+1.6+0.5&&t<v1+0.9){CHAVE.visible=true;MAE.G.updateMatrixWorld(true);const w=V(0,0,0);MAE.bracos[1].rotation.set(t>v1?-1.0:-0.2,0,-0.1);MAE.G.updateMatrixWorld(true);MAE.bracos[1].children[1].getWorldPosition(w);CHAVE.position.copy(w);
    if(t>v1)MAE.HD.rotation.x=0.45}
  if(t>=v1+0.9&&t<EV('saimae')+0.1){CHAVE.visible=true;CHAVE.position.set(PX+0.17,0.33,-3.97);CHAVE.rotation.set(0,0,0)}
  PORTINHA.rotation.y=-1.75*sm(v1+0.3,v1+0.9,t)+1.25*sm(EV('saimae')-0.6,EV('saimae'),t);
  R.render(S,CAM);O.drawImage(R.domElement,0,0);
  overlay2D(t);
  const g=O.createRadialGradient(W/2,H/2,H*0.45,W/2,H/2,H*0.95);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(10,8,20,0.38)');O.fillStyle=g;O.fillRect(0,0,W,H);
  titulo(t);
  return OUT.toDataURL('image/jpeg',0.92);
};
await document.fonts.load('900 40px Inter');await document.fonts.load('italic 600 40px Inter');window.READY=true;
</script></body></html>
