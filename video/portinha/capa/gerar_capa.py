# Gera capa.html (1080x1920, Reels) a partir da cena 3D da parte 2
import os
D=os.path.dirname(os.path.abspath(__file__)); s=open(os.path.join(D,'..','cena-portinha.html')).read()
s=s.replace('width="1280" height="720"','width="1080" height="1920"').replace('const W=1280,H=720','const W=1080,H=1920').replace('./node_modules/','../node_modules/')
capa=r'''
window.capa=function(ex,ey,ez,tx,ty,tz,fov,ang){
  CAM.fov=fov;CAM.aspect=W/H;CAM.updateProjectionMatrix();CAM.position.set(ex,ey,ez);CAM.up.set(0,1,0);CAM.lookAt(tx,ty,tz);
  [MAE.G,PAI.G,PACOTE,BLOCO,CHAVE].forEach(o=>o.visible=false);
  S.traverse(o=>{if(o.isMesh&&o.material&&o.material.map===tijolo)o.material=new THREE.MeshBasicMaterial({color:'#05040a'})});
  PORTINHA.rotation.y=-ang;
  const brilho=new THREE.PointLight('#7fa8ff',1.6,0.7,1.5);brilho.position.set(PX,0.4,-4.2);S.add(brilho);
  R.render(S,CAM);O.setTransform(1,0,0,1,0,0);O.drawImage(R.domElement,0,0);
  let g=O.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(25,10,30,0.72)');g.addColorStop(0.3,'rgba(25,10,30,0)');g.addColorStop(0.7,'rgba(25,10,30,0)');g.addColorStop(1,'rgba(25,10,30,0.5)');O.fillStyle=g;O.fillRect(0,0,W,H);
  O.save();O.translate(540,0);O.scale(1.3,1.3);O.translate(-640,0);mao(800,1180,-0.5,false,false);O.restore();
  g=O.createRadialGradient(W/2,H*0.55,H*0.3,W/2,H*0.55,H*0.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(10,5,20,0.5)');O.fillStyle=g;O.fillRect(0,0,W,H);
  O.save();O.shadowColor='rgba(0,0,0,0.55)';O.shadowBlur=24;O.shadowOffsetY=8;txt('O CASARÃO',W/2,300,138,'#ffffff',900,0.17);txt('COR-DE-ROSA',W/2,450,130,'#f7a8c4',900,0.17);O.restore();
  rr(W/2-250,505,500,74,37,'#ffe27a',6);O.font='900 42px Inter';O.textAlign='center';O.fillStyle='#1a1210';O.fillText('PARTE 2 · A PORTINHA',W/2,557);
  txt('@dudu.aventuras_',W/2,1880,34,'#ffffff',900,0.2);
  return OUT.toDataURL('image/png');
};
'''
s=s.replace("await document.fonts.load('900 40px Inter');",capa+"await document.fonts.load('900 40px Inter');",1)
open(os.path.join(D,'capa.html'),'w').write(s)
