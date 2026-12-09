// ---------- A CASA DO DUDU: planta em 3D (casa de bonecas, paredes baixas) ----------
const madeira=toon('#8a5a36'),branco=toon('#fbf6ee'),preto=toon('#2a2a30');
const piso=(c1,c2,n)=>tex(256,256,(x,w,h)=>{const s=w/8;for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=(i+j)%2?c1:c2;x.fillRect(i*s,j*s,s,s)}},[n,n]);
const tabua=(c)=>tex(256,256,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=c[i%3];x.fillRect(0,i*32,w,32);x.fillStyle='rgba(60,30,10,0.25)';x.fillRect(0,i*32,w,2)}},[3,3]);
const grama=tex(256,256,(x,w,h)=>{x.fillStyle='#6ab85a';x.fillRect(0,0,w,h);for(let i=0;i<400;i++){x.fillStyle=['#5aa84a','#7ac86a','#4a983a'][i%3];x.fillRect(Math.random()*w,Math.random()*h,3,7)}},[6,6]);
const listra=(a,b)=>tex(256,256,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?a:b;x.fillRect(i*32,0,32,h)}},[3,3]);
const ROOMS=[];
function comodo(nome,x0,x1,z0,z1,chao,parede,cor){
  const f=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0),typeof chao==='string'?toon(chao):toon({map:chao}));f.rotation.x=-Math.PI/2;f.position.set((x0+x1)/2,0.01,(z0+z1)/2);S.add(f);
  const h=1.3,e=0.14,m=toon(parede);
  if(parede){box(x1-x0+e,h,e,m,(x0+x1)/2,h/2,z0,0.03);box(e,h,z1-z0,m,x0,h/2,(z0+z1)/2,0.03);box(e,h,z1-z0,m,x1,h/2,(z0+z1)/2,0.03);
    box((x1-x0)*0.32,h,e,m,x0+(x1-x0)*0.16,h/2,z1,0.03);box((x1-x0)*0.32,h,e,m,x1-(x1-x0)*0.16,h/2,z1,0.03)}
  ROOMS.push({nome,c:V((x0+x1)/2,0.2,(z0+z1)/2),cor})}
// área externa
{const g=new THREE.Mesh(new THREE.PlaneGeometry(90,90),toon({map:grama}));g.rotation.x=-Math.PI/2;g.position.set(0,-0.01,0);S.add(g)}
comodo('PISCINA',-4,5,-11,-3,'#e8dcc8',null,'#6ad0f0');
{const a=new THREE.Mesh(new THREE.PlaneGeometry(6.4,4.6),new THREE.MeshBasicMaterial({map:tex(256,256,(x,w,h)=>{x.fillStyle='#3ab8e8';x.fillRect(0,0,w,h);x.strokeStyle='rgba(255,255,255,0.5)';x.lineWidth=4;for(let i=0;i<10;i++){x.beginPath();x.moveTo(0,i*28+10);x.bezierCurveTo(80,i*28,160,i*28+20,256,i*28+8);x.stroke()}})}));a.rotation.x=-Math.PI/2;a.position.set(0.5,0.03,-7.2);S.add(a);
 box(6.6,0.12,0.15,toon('#fbfbfb'),0.5,0.06,-9.55,0.02);box(6.6,0.12,0.15,toon('#fbfbfb'),0.5,0.06,-4.85,0.02);box(0.15,0.12,4.8,toon('#fbfbfb'),-2.75,0.06,-7.2,0.02);box(0.15,0.12,4.8,toon('#fbfbfb'),3.75,0.06,-7.2,0.02);
 for(const x of [-3.2,4.3])for(const z of [-9,-7.5,-6]){box(0.6,0.12,1.4,toon('#f2c84a'),x,0.2,z,0.02)}
 const bo=ball(0.25,toon('#e84a3a'),1.5,0.12,-6.5,0.02);}
comodo('ACADEMIA',6,12,-11,-3,tabua(['#5a5a6a','#4a4a5a','#6a6a7a']),null,'#9aa0b0');
{for(const z of [-9.5,-7.5]){cyl(0.04,0.04,1.6,preto,8,0.6,z,0.01).rotation.x=Math.PI/2;for(const s of [-1,1])cyl(0.3,0.3,0.12,toon('#2a2a30'),8,0.6,z+s*0.7,0.015).rotation.x=Math.PI/2}
 box(1.8,0.5,0.8,toon('#3a3a44'),10.5,0.25,-9,0.03);box(1.6,0.08,0.7,toon('#e84a3a'),10.5,0.52,-9,0.02);box(0.8,1.8,0.6,toon('#3a3a44'),10.6,0.9,-5,0.03);
 for(let k=0;k<4;k++)ball(0.12,toon('#e84a3a'),7+k*0.4,0.12,-4,0.015)}
comodo('ARENA DAS PROVAS',-15,-6,-11,-3,'#f2d88a',null,'#ffb43a');
{for(let k=0;k<5;k++){cyl(0.08,0.08,1.2,toon(['#e84a3a','#3a8ae8','#f2c84a','#6ac86a','#a86ae8'][k]),-14+k*1.8,0.6,-9.8,0.015);box(1.0,0.6,0.6,toon(['#e84a3a','#3a8ae8','#f2c84a','#6ac86a','#a86ae8'][k]),-14+k*1.8,1.2,-9.8,0.02)}
 for(let k=0;k<6;k++)box(0.5,0.25,0.5,toon('#ff8a3a'),-13+k*1.2,0.12,-6.5+(k%2)*0.8,0.02);
 const pl=box(4.5,0.1,0.3,toon('#ffffff'),-10.5,0.05,-4.2,0.02)}
// casa
comodo('SALA',-4,5,-2.6,4,tabua(['#b2835a','#a8784e','#9a6c44']),'#f7a8c4','#f7a8c4');
{box(3.6,0.5,1.0,toon('#e84a7a'),0.5,0.25,1.2,0.03);box(3.6,0.7,0.3,toon('#c83a6a'),0.5,0.6,1.75,0.03);box(1.0,0.5,1.0,toon('#e84a7a'),-1.9,0.25,0.4,0.03);box(1.0,0.5,1.0,toon('#e84a7a'),2.9,0.25,0.4,0.03);
 box(1.4,0.35,0.8,madeira,0.5,0.18,-0.3,0.02);box(3.0,1.1,0.12,preto,0.5,1.0,-2.45,0.03);box(2.8,0.95,0.03,new THREE.MeshBasicMaterial({color:'#5ac8f0'}),0.5,1.0,-2.37,0);
 const tp=new THREE.Mesh(new THREE.CircleGeometry(1.8,32),toon('#ffd8e8'));tp.rotation.x=-Math.PI/2;tp.position.set(0.5,0.02,0.2);S.add(tp)}
comodo('COZINHA',5,12,-2.6,4,piso('#ffffff','#7ac8f0',4),'#7ac8f0','#5ab0f0');
{box(5.0,0.95,0.7,branco,8.5,0.47,-2.1,0.03);box(5.1,0.06,0.8,toon('#3a3a44'),8.5,0.97,-2.1,0.02);box(0.9,2.0,0.75,toon('#e8e8f0'),11.4,1.0,-2.1,0.03);
 box(2.6,0.08,1.3,madeira,8.5,0.78,1.3,0.03);for(const [x,z] of [[7.4,0.4],[8.5,0.4],[9.6,0.4],[7.4,2.2],[8.5,2.2],[9.6,2.2]])box(0.45,0.5,0.45,toon('#f2c84a'),x,0.25,z,0.02);
 for(let k=0;k<4;k++)cyl(0.1,0.1,0.15,toon(['#e84a3a','#6ac86a','#f2c84a','#e86a8a'][k]),6.8+k*0.5,1.07,-2.1,0.01);ball(0.18,toon('#d8902a'),8.5,0.95,1.3,0.015).scale.y=0.6}
comodo('QUARTO DOCE',-14,-4,-2.6,1.7,listra('#ffd0e8','#ffffff'),'#ff9ac8','#ff9ac8');
{for(let k=0;k<4;k++){const x=-12.9+k*2.4;box(1.2,0.45,2.0,toon(['#ff6aa8','#ffb43a','#a86ae8','#6ad0f0'][k]),x,0.22,-1.3,0.03);box(1.1,0.12,1.4,toon('#ffffff'),x,0.5,-1.0,0.02);box(1.2,0.9,0.15,toon('#e84a7a'),x,0.45,-2.35,0.02);
  ball(0.3,toon(['#ff6aa8','#6ac86a','#f2c84a','#e84a3a'][k]),x,1.3,-2.45,0.02).scale.z=0.3}
 for(let k=0;k<3;k++){cyl(0.04,0.04,1.0,toon('#ffffff'),-13+k*3.5,0.5,1.1,0.01);ball(0.28,toon(['#ff4a8a','#4ac8ff','#ffd84a'][k]),-13+k*3.5,1.1,1.1,0.02)}}
comodo('QUARTO SELVA',-14,-4,1.7,6,tabua(['#7a5a3a','#6a4a2a','#8a6a4a']),'#5aa84a','#6ac86a');
{for(let k=0;k<4;k++){const x=-12.9+k*2.4;box(1.2,0.45,2.0,toon('#8a5a36'),x,0.22,4.7,0.03);box(1.1,0.12,1.4,toon(['#6ac86a','#f2c84a','#6ac86a','#f2c84a'][k]),x,0.5,4.4,0.02)}
 for(const [x,z] of [[-13.6,2.2],[-4.6,2.2],[-9,2.2]]){cyl(0.25,0.2,0.4,toon('#c86a4a'),x,0.2,z,0.015);for(let k=0;k<5;k++){const f=ball(0.35,toon('#3a9a3a'),x+Math.cos(k*1.3)*0.2,0.8+k*0.15,z+Math.sin(k*1.3)*0.2,0.015);f.scale.set(0.6,1.2,0.35);f.rotation.y=k}}}
comodo('BANHEIRO',-4,0.5,4,8,piso('#ffffff','#a8e0f0',4),'#a8e0f0','#7ad0f0');
{box(1.4,0.6,0.7,branco,-3,0.3,7.4,0.02);box(1.0,1.6,1.0,toon('#c8f0ff'),-0.4,0.8,7.3,0.02);cyl(0.2,0.2,0.4,branco,-1.6,0.2,7.5,0.015)}
comodo('CONFESSIONÁRIO',0.5,5,4,8,'#3a1a3a','#5a2a5a','#e84ab0');
{box(1.2,0.5,1.0,toon('#e83a4a'),2.7,0.25,7.0,0.03);box(1.2,1.0,0.3,toon('#c82a3a'),2.7,0.75,7.5,0.03);for(const s of [-1,1])box(0.25,0.7,1.0,toon('#c82a3a'),2.7+s*0.6,0.35,7.0,0.02);
 cyl(0.03,0.03,1.3,preto,2.7,0.65,5.0,0.01);box(0.35,0.25,0.4,preto,2.7,1.35,5.0,0.015);const lu=new THREE.PointLight('#ff6ad8',3,4,1.2);lu.position.set(2.7,1.8,6.2);S.add(lu)}
comodo('QUARTO DO LÍDER',5,12,4,8,'#f2e2b0','#d8a83a','#ffd84a');
{box(2.4,0.55,2.2,toon('#ffd84a'),9.5,0.27,6.6,0.03);box(2.3,0.15,1.6,toon('#ffffff'),9.5,0.6,6.9,0.02);box(2.4,1.2,0.2,toon('#d8a83a'),9.5,0.6,7.8,0.03);
 box(0.6,0.7,0.6,toon('#e8e8f0'),6.0,0.35,7.4,0.02);box(1.0,0.4,0.8,toon('#6a3ab0'),6.4,0.2,4.9,0.02);ball(0.18,toon('#ffd84a'),9.5,1.35,7.85,0.015)}
// câmeras de segurança nos cantos
const CAMS=[[-3.8,1.5,-2.4],[11.8,1.5,-2.4],[-13.8,1.5,-2.4],[-13.8,1.5,5.8],[4.8,1.5,7.8],[11.8,1.5,7.8],[-0.2,1.5,7.8],[4.8,1.5,3.8]];
for(const [x,y,z] of CAMS){const g=box(0.22,0.14,0.3,toon('#2a2a30'),x,y,z,0.012);ball(0.05,new THREE.MeshBasicMaterial({color:'#ff2a2a'}),x,y+0.02,z+0.16,0)}
// luz
S.add(new THREE.HemisphereLight('#ffffff','#9a8a7a',1.5));const sol=new THREE.DirectionalLight('#fff4e0',1.6);sol.position.set(-8,20,10);S.add(sol);
const OC=new THREE.OrthographicCamera(-18.5,18.5,10.4,-10.4,0.1,200);OC.position.set(-1+22,26,-1+26);OC.lookAt(-1.2,0,-1.0);OC.zoom=1.0;OC.updateProjectionMatrix();
function rotulo(r){const p=r.c.clone().project(OC);const x=(p.x+1)/2*W,y=(1-p.y)/2*H;O.font='900 26px Inter';const w=O.measureText(r.nome).width+30;
  O.fillStyle='rgba(20,15,25,0.82)';O.beginPath();O.roundRect(x-w/2,y-22,w,40,20);O.fill();O.strokeStyle=r.cor;O.lineWidth=4;O.stroke();O.fillStyle='#ffffff';O.textAlign='center';O.fillText(r.nome,x,y+8)}
window.setDados=()=>{};
window.draw=function(){R.render(S,OC);O.drawImage(R.domElement,0,0);
  for(const r of ROOMS)rotulo(r);
  O.font='900 64px Inter';O.textAlign='left';O.lineJoin='round';O.lineWidth=12;O.strokeStyle='#1a1210';O.strokeText('A CASA DO DUDU',50,90);O.fillStyle='#ffe27a';O.fillText('A CASA DO DUDU',50,90);
  O.font='800 28px Inter';O.lineWidth=7;O.strokeText('planta da casa · 10 participantes · câmeras em todos os cômodos',52,135);O.fillStyle='#ffffff';O.fillText('planta da casa · 10 participantes · câmeras em todos os cômodos',52,135);
  O.fillStyle='rgba(20,15,25,0.8)';O.beginPath();O.roundRect(W-360,H-80,330,50,25);O.fill();O.fillStyle='#ff2a2a';O.beginPath();O.arc(W-332,H-55,10,0,7);O.fill();O.fillStyle='#fff';O.font='800 24px Inter';O.fillText('= câmera de segurança',W-312,H-47);
  return OUT.toDataURL('image/png')};
await document.fonts.load('900 40px Inter');window.READY=true;
</script></body></html>
