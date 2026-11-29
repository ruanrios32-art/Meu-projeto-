// Modelo 3D do DUDU (Eduardo, 22 anos, fotógrafo). Estilo da série: cartoon com contorno preto e sombreamento em faixas.
// Uso: import {criarDudu} from './dudu-modelo.js'; const d=criarDudu(THREE); scene.add(d.G); d.expressao('feliz');
export const CORES={pele:'#8f5232',cabelo:'#1a120c',jaqueta:'#46523a',camiseta:'#f2efe6',calca:'#2f3e5a',tenis:'#f4f4f0',detalhe:'#c8302a',camera:'#26272c'};
export function criarDudu(THREE){
  const grad=new THREE.DataTexture(new Uint8Array([70,140,210,255]),4,1,THREE.RedFormat); grad.minFilter=grad.magFilter=THREE.NearestFilter; grad.needsUpdate=true;
  const toon=c=>new THREE.MeshToonMaterial({color:c,gradientMap:grad});
  const INK=new THREE.MeshBasicMaterial({color:'#000',side:THREE.BackSide});
  const add=(p,geo,mat,ink,x=0,y=0,z=0)=>{const g=new THREE.Group();g.add(new THREE.Mesh(geo,mat));if(ink)g.add(new THREE.Mesh(ink,INK));g.position.set(x,y,z);p.add(g);return g};
  const ball=(p,r,m,x,y,z,k=0.02,s=20)=>add(p,new THREE.SphereGeometry(r,s,s/2+4),m,k?new THREE.SphereGeometry(r+k,s,s/2+4):null,x,y,z);
  const cyl=(p,r0,r1,h,m,x,y,z,k=0.02,s=16,ts=0,tl=Math.PI*2)=>add(p,new THREE.CylinderGeometry(r0,r1,h,s,1,false,ts,tl),m,k?new THREE.CylinderGeometry(r0+k,r1+k,h+2*k,s,1,false,ts,tl):null,x,y,z);
  const box=(p,w,h,d,m,x,y,z,k=0.02)=>add(p,new THREE.BoxGeometry(w,h,d),m,k?new THREE.BoxGeometry(w+2*k,h+2*k,d+2*k):null,x,y,z);
  const C=CORES, pele=toon(C.pele), jaq=toon(C.jaqueta), cam=toon(C.camiseta), calca=toon(C.calca), ten=toon(C.tenis), ver=toon(C.detalhe), cab=toon(C.cabelo);
  const G=new THREE.Group();
  // pernas e tênis
  const pernas=[]; for(const s of [-1,1]){const pv=new THREE.Group();pv.position.set(s*0.13,0.86,0);G.add(pv);
    cyl(pv,0.095,0.085,0.8,calca,0,-0.4,0,0.018); box(pv,0.17,0.1,0.32,ten,0,-0.82,0.06,0.016); box(pv,0.172,0.025,0.322,ver,0,-0.86,0.06,0); pernas.push(pv)}
  // tronco: camiseta branca + jaqueta verde-oliva aberta na frente
  cyl(G,0.25,0.29,0.78,cam,0,1.27,0,0.02,18);
  cyl(G,0.275,0.315,0.8,jaq,0,1.27,0,0.02,24,Math.PI*0.14,Math.PI*1.72);   // jaqueta (abertura voltada para a frente)
  ball(G,0.3,jaq,0,1.62,0,0.02).scale.set(1,0.38,0.85);
  for(const s of [-1,1]){const g=box(G,0.12,0.05,0.04,jaq,s*0.14,1.66,0.24,0.01);g.rotation.z=s*0.5;          // gola
    box(G,0.12,0.12,0.03,jaq,s*0.2,1.15,0.26,0.012)}                                                      // bolsos
  box(G,0.4,0.05,0.3,toon('#3a2a1a'),0,0.9,0,0.012);                                                    // cinto
  // braços: manga verde-oliva comprida (igual ao POV) e mãos
  const bracos=[]; for(const s of [-1,1]){const sh=new THREE.Group();sh.position.set(s*0.35,1.58,0);G.add(sh);
    cyl(sh,0.085,0.075,0.34,jaq,0,-0.17,0,0.018); cyl(sh,0.07,0.065,0.36,jaq,0,-0.52,0,0.018); cyl(sh,0.072,0.072,0.05,toon('#3a4630'),0,-0.69,0,0.01);
    ball(sh,0.075,pele,0,-0.76,0,0.014); bracos.push(sh)}
  // pulseira vermelha no pulso esquerdo
  {const p=new THREE.Mesh(new THREE.TorusGeometry(0.068,0.014,6,16),ver);p.rotation.x=Math.PI/2;p.position.y=-0.66;bracos[0].add(p)}
  // pescoço e cabeça
  cyl(G,0.08,0.09,0.14,pele,0,1.76,0,0.018);
  const H=new THREE.Group();H.position.set(0,2.08,0);G.add(H);
  ball(H,0.33,pele,0,0,0,0.022,28);
  for(const s of [-1,1]) ball(H,0.07,pele,s*0.32,-0.02,0,0.014);                                         // orelhas
  // cabelo crespo curto: base + cachinhos
  {const m=new THREE.Mesh(new THREE.SphereGeometry(0.345,24,12,0,Math.PI*2,0,Math.PI*0.4),cab);H.add(m);
   const i=new THREE.Mesh(new THREE.SphereGeometry(0.37,24,12,0,Math.PI*2,0,Math.PI*0.42),INK);H.add(i);
   let k=0; for(let a=0;a<6.28;a+=0.42) for(const [phi,r] of [[0.2,0.33],[0.5,0.34],[0.85,0.33]]){const x=Math.sin(phi)*Math.cos(a+k),z=Math.sin(phi)*Math.sin(a+k),y=Math.cos(phi);
     if(z>0.55&&phi>0.7) continue; const c=new THREE.Mesh(new THREE.SphereGeometry(0.065,8,6),cab); c.position.set(x*r,y*r+0.02,z*r); H.add(c); k+=0.07}}
  // rosto
  const olhos=[],pup=[],brilho=[],sobr=[];
  for(const s of [-1,1]){const e=ball(H,0.085,toon('#f7f3ea'),s*0.12,0.03,0.28,0.014);e.scale.set(1,1.15,0.55);olhos.push(e);
    const p=ball(H,0.042,new THREE.MeshBasicMaterial({color:'#2a1408'}),s*0.12,0.02,0.33,0);pup.push(p);
    const b=ball(H,0.012,new THREE.MeshBasicMaterial({color:'#ffffff'}),s*0.12+0.012,0.035,0.355,0);brilho.push(b);
    const br=box(H,0.13,0.034,0.03,cab,s*0.12,0.16,0.31,0);sobr.push(br)}
  ball(H,0.05,toon('#7a4528'),0,-0.07,0.33,0.008);
  // bocas (uma de cada vez fica visível)
  const BOCA={};
  {const sorr=new THREE.Mesh(new THREE.TorusGeometry(0.075,0.016,6,16,Math.PI),new THREE.MeshBasicMaterial({color:'#3a120c'}));sorr.rotation.z=Math.PI;sorr.position.set(0,-0.14,0.3);H.add(sorr);BOCA.feliz=sorr;
   const o=ball(H,0.055,new THREE.MeshBasicMaterial({color:'#3a120c'}),0,-0.18,0.29,0.008);o.scale.set(0.9,1.3,0.6);BOCA.assustado=o;
   const n=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.018,0.02),new THREE.MeshBasicMaterial({color:'#3a120c'}));n.position.set(0,-0.17,0.315);H.add(n);BOCA.neutro=n;
   const s2=new THREE.Mesh(new THREE.TorusGeometry(0.05,0.014,6,12,Math.PI),new THREE.MeshBasicMaterial({color:'#3a120c'}));s2.rotation.z=Math.PI+0.25;s2.position.set(0.03,-0.15,0.305);H.add(s2);BOCA.curioso=s2;
   const fala=ball(H,0.055,new THREE.MeshBasicMaterial({color:'#3a120c'}),0,-0.17,0.29,0.008);fala.scale.set(1.2,0.5,0.6);BOCA.fala=fala;}
  const lagrima=ball(H,0.03,new THREE.MeshBasicMaterial({color:'#9fd8ff'}),0.15,-0.06,0.31,0.006); lagrima.scale.set(0.8,1.4,0.6); lagrima.visible=false;
  // câmera pendurada no peito com alça vermelha
  const CAM=new THREE.Group(); CAM.position.set(0,1.32,0.36); G.add(CAM);
  box(CAM,0.3,0.19,0.12,toon(C.camera),0,0,0,0.016); cyl(CAM,0.075,0.08,0.12,toon('#1a1a1e'),0.03,0,0.1,0.014).rotation.x=Math.PI/2;
  {const l=new THREE.Mesh(new THREE.CircleGeometry(0.055,16),new THREE.MeshBasicMaterial({color:'#3a5a8a'}));l.position.set(0.03,0,0.162);CAM.add(l)}
  box(CAM,0.08,0.05,0.06,toon(C.camera),-0.08,0.11,0,0.012);
  {const a=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.018,6,24,Math.PI),ver);a.position.set(0,1.5,0.05);a.rotation.x=0.35;a.scale.set(0.9,0.9,1);G.add(a)}
  // expressões
  function expressao(nome){
    for(const k in BOCA) BOCA[k].visible=(k===nome)||(nome==='emocionado'&&k==='feliz')||(nome==='pensativo'&&k==='neutro');
    const ang={feliz:[0.15,0],assustado:[-0.35,0.04],curioso:[0.3,-0.15],neutro:[0,0],emocionado:[-0.25,0],fala:[0.05,0],pensativo:[0.2,0.2]}[nome]||[0,0];
    sobr.forEach((b,i)=>{const s=i?1:-1; b.rotation.z=s*ang[0]+(i?ang[1]:0); b.position.y=0.16+(nome==='assustado'?0.04:0)});
    const es=nome==='assustado'?1.3:(nome==='feliz'?0.8:1); olhos.forEach(o=>o.scale.set(1,1.15*es,0.55)); pup.forEach(p=>p.scale.setScalar(nome==='assustado'?0.75:1));
    if(nome==='pensativo') pup.forEach(p=>p.position.x+=0); lagrima.visible=nome==='emocionado';
  }
  expressao('feliz');
  return {G,H,bracos,pernas,olhos,pup,camera:CAM,expressao};
}
