# Gera capa.html (1080x1920, Reels) a partir da cena 3D, e renderiza a capa com Playwright.
import re,subprocess,sys,os
D=os.path.dirname(os.path.abspath(__file__)); s=open(os.path.join(D,'..','cena-poco.html')).read()
s=s.replace('width="1280" height="720"','width="1080" height="1920"').replace('const W=1280,H=720','const W=1080,H=1920')
s=s.replace('./node_modules/','../node_modules/')
capa=r'''
window.capa=function(ex,ey,ez,tx,ty,tz,fov){
  CAM.fov=fov;CAM.aspect=W/H;CAM.updateProjectionMatrix();
  CAM.position.set(ex,hgt(ex,ez)+ey,ez);CAM.up.set(0,1,0);CAM.lookAt(tx,ty,tz);
  for(const [P,u,ry] of [[PAI,0.35,-Math.PI/2-0.3],[MAE,0.75,Math.PI/2-0.3]]){P.G.position.set(lerp(9.0,4.2,u),0,lerp(-31.5,-33.8,u));P.G.rotation.y=ry;P.pernas[0].rotation.x=0.4;P.pernas[1].rotation.x=-0.4}
  GCHAO.visible=false;GATO.visible=false;BENE.G.visible=false;BIKE.visible=false;GRAV.visible=false;
  R.render(S,CAM);O.setTransform(1,0,0,1,0,0);O.drawImage(R.domElement,0,0);
  // escurece topo e base pra o texto e as mãos
  let g=O.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(15,10,35,0.70)');g.addColorStop(0.28,'rgba(15,10,35,0)');g.addColorStop(0.62,'rgba(15,10,35,0)');g.addColorStop(1,'rgba(15,10,35,0.55)');O.fillStyle=g;O.fillRect(0,0,W,H);
  // mãos segurando o graveto em Y (POV)
  O.save();O.translate(540,0);O.scale(1.32,1.32);O.translate(-640,0);
  const y0=1200, tx2=640, ty2=y0-400;
  linhaG([[505,y0-10],[tx2,y0-215]],'#8a6a42',16);linhaG([[775,y0-10],[tx2,y0-215]],'#8a6a42',16);linhaG([[tx2,y0-215],[tx2+8,ty2]],'#8a6a42',14);
  O.fillStyle='#6e5232';O.beginPath();O.ellipse(tx2+8,ty2,9,6,0,0,7);O.fill();
  mao(505,y0,0.25,'#b07a52',true,false);mao(775,y0,-0.25,'#b07a52',false,false);O.restore();
  // vinheta
  g=O.createRadialGradient(W/2,H*0.5,H*0.32,W/2,H*0.5,H*0.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(10,5,20,0.45)');O.fillStyle=g;O.fillRect(0,0,W,H);
  // título
  const txt=(s,x,y,size,col,lw=0.17)=>{O.font=`900 ${size}px Inter`;O.textAlign='center';O.lineJoin='round';O.lineWidth=size*lw;O.strokeStyle='#1a1210';O.strokeText(s,x,y);O.fillStyle=col;O.fillText(s,x,y)};
  O.save();O.shadowColor='rgba(0,0,0,0.55)';O.shadowBlur=24;O.shadowOffsetY=8;
  txt('O CASARÃO',W/2,300,138,'#ffffff');txt('COR-DE-ROSA',W/2,450,130,'#f7a8c4');O.restore();
  O.fillStyle='#ffe27a';rr(W/2-210,505,420,74,37,'#ffe27a',6);
  O.font='900 42px Inter';O.textAlign='center';O.fillStyle='#1a1210';O.fillText('PARTE 1 · O POÇO',W/2,557);
  txt('@dudu.aventuras_',W/2,1880,34,'#ffffff',0.2);
  return OUT.toDataURL('image/png');
};
'''
s=s.replace("await document.fonts.load('900 40px Inter'); window.READY=true;",capa+"await document.fonts.load('900 40px Inter'); window.READY=true;")
open(os.path.join(D,'capa.html'),'w').write(s)
