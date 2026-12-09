# Gera capa.html (1080x1920, capa de Reels) a partir da cena do episódio 1. Depois: node render_capa.js capa-reels-casa-do-dudu-ep1.png
import os
D=os.path.dirname(os.path.abspath(__file__)); s=open(os.path.join(D,'..','cena-ep1.html')).read()
s=s.replace('width="1280" height="720"','width="1080" height="1920"').replace('const W=1280,H=720','const W=1080,H=1920').replace('./node_modules/','../node_modules/')
capa=r'''
window.capa=function(){
  zera();PF1.rotation.y=-1.25;PF2.rotation.y=Math.PI+1.25;CAM.fov=60;CAM.aspect=W/H;CAM.updateProjectionMatrix();R.setSize(W,H);
  const eye=V(-0.4,1.25,-8.9);CAM.position.copy(eye);CAM.up.set(0,1,0);CAM.lookAt(-0.4,1.05,-3.6);
  const L=[[LARI,-1.68,-3.85],[RAY,-0.98,-3.62],[DUDU,-0.4,-4.45],[MUR,0.02,-3.7],[GAB,0.75,-3.85]];
  for(const [P,x,z] of L){por(P,x,z,Math.PI);vira(P,eye);olhar(P,eye);P.BOCA.scale.set(1.45,0.75,0.6)}
  DUDU.bracos[0].rotation.set(0,0,0.15);DUDU.bracos[1].rotation.set(0,0,2.85);DUDU.BOCA.scale.set(1.6,1.1,0.6);
  RAY.bracos[0].rotation.set(-1.5,0,0.15);RAY.HD.rotation.z=-0.08;
  LARI.bracos[0].rotation.set(-2.0,0,0.3);LARI.HD.rotation.z=0.12;LARI.bracos[1].rotation.set(0,0,-0.9);
  MUR.bracos[1].rotation.set(-1.55,0,-0.1);MUR.bracos[0].rotation.set(-2.9,0,0.25);
  maoBoca(GAB,0);GAB.bracos[0].add(GAB.coxinha);GAB.coxinha.position.set(0,-0.78,0.05);GAB.coxinha.rotation.set(0,0,Math.PI);GAB.HD.rotation.z=0.06;
  S.background=CEU_DIA;HEMI.intensity=1.4;SOL.intensity=1.3;FILL.intensity=0.7;
  R.render(S,CAM);O.setTransform(1,0,0,1,0,0);O.drawImage(R.domElement,0,0);
  let g=O.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(25,10,40,0.82)');g.addColorStop(0.3,'rgba(25,10,40,0)');g.addColorStop(0.78,'rgba(25,10,40,0)');g.addColorStop(1,'rgba(25,10,40,0.7)');O.fillStyle=g;O.fillRect(0,0,W,H);
  // moldura de câmera de segurança
  O.strokeStyle='rgba(255,255,255,0.9)';O.lineWidth=7;const m=40,l=80;for(const [x,y,sx,sy] of [[m,m,1,1],[W-m,m,-1,1],[m,H-m,1,-1],[W-m,H-m,-1,-1]]){O.beginPath();O.moveTo(x,y+sy*l);O.lineTo(x,y);O.lineTo(x+sx*l,y);O.stroke()}
  O.fillStyle='#ff2a2a';O.beginPath();O.arc(100,110,16,0,7);O.fill();O.fillStyle='#fff';O.font='900 42px Inter';O.textAlign='left';O.fillText('REC',128,125);
  O.textAlign='right';O.font='800 36px Inter';O.fillText('DIA 1',W-90,125);
  const T=(s,x,y,size,col,lw=0.17)=>{O.font=`900 ${size}px Inter`;O.textAlign='center';O.lineJoin='round';O.lineWidth=size*lw;O.strokeStyle='#1a1210';O.strokeText(s,x,y);O.fillStyle=col;O.fillText(s,x,y)};
  O.save();O.shadowColor='rgba(0,0,0,0.55)';O.shadowBlur=24;O.shadowOffsetY=8;T('A CASA',W/2,380,150,'#ffffff');T('DO DUDU',W/2,540,160,'#ff6ab8');O.restore();
  rr(W/2-300,590,600,84,42,'#ffe27a',6);O.font='900 44px Inter';O.textAlign='center';O.fillStyle='#1a1210';O.fillText('EPISÓDIO 1 · A CHEGADA',W/2,647);
  T('QUEM VAI DORMIR NO CHÃO?',W/2,1610,58,'#ffffff',0.2);
  T('@dudu.aventuras_',W/2,1790,36,'#ffe27a',0.2);
  return OUT.toDataURL('image/png')};
'''
s=s.replace("window.READY=true;\n</script>",capa+"window.READY=true;\n</script>")
assert 'window.capa' in s
open(os.path.join(D,'capa.html'),'w').write(s)
