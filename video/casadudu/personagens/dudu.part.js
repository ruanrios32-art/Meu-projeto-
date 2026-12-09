// ---------- DUDU de corpo inteiro (folha de personagem) ----------
const xadrez=tex(128,128,(x,w,h)=>{x.fillStyle='#ece4d6';x.fillRect(0,0,w,h);x.fillStyle='rgba(150,140,130,0.4)';x.fillRect(0,40,w,26);x.fillRect(40,0,26,h);x.fillStyle='rgba(170,80,70,0.65)';x.fillRect(0,92,w,8);x.fillRect(92,0,8,h)},[3,3]);
function dudu(){const D=pessoa({pele:'#b07a52',roupaMat:toon({map:xadrez}),calca:'#b9bcc2',cabelo:'#1f1610',cabeloTipo:'bagunca',oculos:true,tenis:'#2a2420'});
  const cam=toon('#a7dad3');const c=box(0.2,0.64,0.06,cam,0,1.12,0.235,0.012,D.G);c.rotation.x=-0.05;   // camiseta verde-água aparecendo na camisa aberta
  for(const s of [-1,1]){const g=box(0.04,0.66,0.07,toon('#d8cfc0'),s*0.12,1.12,0.235,0.006,D.G)}
  for(const b of D.bracos){cyl(0.072,0.072,0.07,cam,0,-0.58,0,0.012,b,10)}   // punho verde-água (igual às mãos dos vídeos)
  return D}
const POSES=[];for(const [x,ry] of [[-2.3,0],[0,-0.6],[2.3,Math.PI/2]]){const D=dudu();D.G.position.set(x,0,0);D.G.rotation.y=ry;POSES.push(D)}
POSES[0].bracos[0].rotation.set(0,0,0.15);POSES[0].bracos[1].rotation.set(0,0,2.4);   // dando tchau
POSES[1].HD.rotation.y=0.35;POSES[1].BOCA.scale.set(1.5,0.9,0.6);
POSES[2].bracos[0].rotation.set(0.25,0,0.1);POSES[2].bracos[1].rotation.set(-0.25,0,-0.1);
const chaoM=new THREE.Mesh(new THREE.CircleGeometry(4.5,48),toon('#f7d0e0'));chaoM.rotation.x=-Math.PI/2;S.add(chaoM);
S.add(new THREE.HemisphereLight('#ffffff','#a89080',1.4));const sol=new THREE.DirectionalLight('#fff4e0',1.4);sol.position.set(3,6,8);S.add(sol);
CAM.fov=27;CAM.position.set(0,1.5,10);CAM.lookAt(0,1.15,0);CAM.updateProjectionMatrix();S.background=new THREE.Color('#2a1a3a');
window.setDados=()=>{};
window.draw=function(){R.render(S,CAM);O.drawImage(R.domElement,0,0);
  O.textAlign='center';O.lineJoin='round';O.font='900 72px Inter';O.lineWidth=12;O.strokeStyle='#1a1210';O.strokeText('DUDU · O ESPIÃO',W/2,100);O.fillStyle='#ffe27a';O.fillText('DUDU · O ESPIÃO',W/2,100);
  O.font='800 30px Inter';O.lineWidth=7;for(const [s,P] of [['frente',POSES[0]],['3/4',POSES[1]],['lado',POSES[2]]]){const x=(P.G.position.clone().project(CAM).x+1)/2*W;O.strokeText(s,x,H-50);O.fillStyle='#ffffff';O.fillText(s,x,H-50)}
  return OUT.toDataURL('image/png')};
await document.fonts.load('900 40px Inter');window.READY=true;
</script></body></html>
