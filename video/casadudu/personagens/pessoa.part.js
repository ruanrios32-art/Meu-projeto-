function pessoa(o){const G=new THREE.Group();S.add(G);const pele=toon(o.pele),roupa=o.roupaMat||toon(o.roupa),calca=toon(o.calca);
  const pernas=[];for(const s of [-1,1]){const p=new THREE.Group();p.position.set(s*0.12,0.78,0);G.add(p);cyl(0.085,0.09,0.72,s?calca:calca,0,-0.36,0,0.018,p,10);if(o.canela)cyl(0.07,0.07,0.36,pele,0,-0.56,0,0.015,p,10);box(0.16,0.1,0.3,toon(o.tenis||'#e04a3a'),0,-0.74,0.05,0.015,p);pernas.push(p)}
  const tronco=cyl(0.22,0.26,0.72,roupa,0,1.14,0,0.02,G,16);ball(0.26,roupa,0,1.48,0,0.02,G).scale.set(1,0.4,0.85);
  const bracos=[];for(const s of [-1,1]){const b=new THREE.Group();b.position.set(s*0.3,1.46,0);G.add(b);cyl(0.07,0.06,0.62,o.manga===false?pele:roupa,0,-0.3,0,0.016,b,10);ball(0.075,pele,0,-0.66,0,0.014,b);bracos.push(b)}
  cyl(0.07,0.08,0.14,pele,0,1.62,0,0.016,G);
  const HD=new THREE.Group();HD.position.set(0,1.98,0);G.add(HD);ball(0.36,pele,0,0,0,0.024,HD,28);
  for(const s of [-1,1])ball(0.07,pele,s*0.35,0,0,0.014,HD);
  const olhos=[],pup=[],palp=[];for(const s of [-1,1]){const e=ball(0.1,toon('#ffffff'),s*0.13,0.04,0.29,0.016,HD);e.scale.set(1,1.15,0.6);olhos.push(e);
    pup.push(ball(0.045,new THREE.MeshBasicMaterial({color:'#2a1a12'}),s*0.13,0.03,0.35,0,HD));
    const p=new THREE.Mesh(new THREE.SphereGeometry(0.105,14,8,0,Math.PI*2,0,Math.PI/2),pele);p.position.set(s*0.13,0.04,0.29);p.scale.set(1,1.15,0.62);p.visible=false;HD.add(p);palp.push(p);
    const br=box(0.13,0.03,0.03,toon(o.cabelo),s*0.13,0.2,0.33,0.008,HD);br.rotation.z=-s*0.15}
  if(o.oculos)for(const s of [-1,1]){const g=new THREE.Mesh(new THREE.TorusGeometry(0.12,0.016,8,24),new THREE.MeshBasicMaterial({color:'#2a2a30'}));g.position.set(s*0.13,0.04,0.34);HD.add(g)}
  if(o.oculos)box(0.06,0.015,0.015,new THREE.MeshBasicMaterial({color:'#2a2a30'}),0,0.06,0.35,0,HD);
  ball(0.05,toon(o.pele),0,-0.06,0.35,0.01,HD);
  if(o.sardas)for(let i=0;i<8;i++){const s=i<4?-1:1;ball(0.012,toon('#a0603a'),s*(0.14+(i%4)*0.03),-0.08+((i*7)%3)*0.02,0.32,0,HD)}
  const BOCA=ball(0.06,new THREE.MeshBasicMaterial({color:'#5a1a1a'}),0,-0.17,0.31,0.01,HD);BOCA.scale.set(1.2,0.35,0.6);
  // cabelo
  const cab=toon(o.cabelo);
  if(o.cabeloTipo==='bagunca'&&!o.capacete){const c=new THREE.Mesh(new THREE.SphereGeometry(0.385,24,12,0,Math.PI*2,0,Math.PI*0.42),cab);c.rotation.x=-0.25;HD.add(c);for(let i=0;i<9;i++){const sp=new THREE.Mesh(new THREE.ConeGeometry(0.07,0.22,5),cab);const a=i/9*Math.PI*2;sp.position.set(Math.cos(a)*0.22,0.3,Math.sin(a)*0.2-0.04);sp.rotation.set(Math.sin(a)*0.6,0,-Math.cos(a)*0.6);HD.add(sp)}}
  else if(o.cabeloTipo==='bagunca'){const c=new THREE.Mesh(new THREE.SphereGeometry(0.385,24,12,0,Math.PI*2,0,Math.PI*0.34),cab);c.rotation.x=-0.5;HD.add(c)}
  else if(o.cabeloTipo==='coque'){const c=new THREE.Mesh(new THREE.SphereGeometry(0.385,24,12,0,Math.PI*2,0,Math.PI*0.45),cab);HD.add(c);ball(0.15,cab,0,0.36,-0.12,0.02,HD)}
  else {const c=new THREE.Mesh(new THREE.SphereGeometry(0.385,24,12,0,Math.PI*2,0,Math.PI*0.38),cab);HD.add(c)}
  if(o.bone){const cr=new THREE.Mesh(new THREE.SphereGeometry(0.4,24,12,0,Math.PI*2,0,Math.PI*0.36),toon(o.bone));cr.position.y=0.06;HD.add(cr);const ci=new THREE.Mesh(new THREE.SphereGeometry(0.42,24,12,0,Math.PI*2,0,Math.PI*0.36),INK);ci.position.y=0.06;HD.add(ci);
    const aba=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,0.03,24,1,false,-Math.PI/2,Math.PI),toon(o.bone));aba.position.set(0,0.2,0.3);aba.rotation.x=0.12;HD.add(aba);const ai=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.32,0.05,24,1,false,-Math.PI/2,Math.PI),INK);ai.position.set(0,0.2,0.3);ai.rotation.x=0.12;HD.add(ai);
    ball(0.04,toon('#ffffff'),0,0.46,0,0.01,HD);for(const s2 of [-1,1])for(let k=0;k<3;k++)ball(0.07,cab,s2*0.33,0.02-k*0.08,-0.08-k*0.04,0.012,HD)}
  if(o.capacete){const c=new THREE.Mesh(new THREE.SphereGeometry(0.42,24,12,0,Math.PI*2,0,Math.PI*0.4),toon(o.capacete));c.position.y=0.05;c.rotation.x=-0.15;HD.add(c);const ci=new THREE.Mesh(new THREE.SphereGeometry(0.44,24,12,0,Math.PI*2,0,Math.PI*0.4),INK);ci.position.y=0.05;ci.rotation.x=-0.15;HD.add(ci);
    for(let k=-1;k<=1;k++){const f=box(0.05,0.03,0.5,toon('#ffffff'),k*0.13,0.42,0,0,HD);f.rotation.x=-0.15}}
  return {G,HD,bracos,pernas,olhos,pup,palp,BOCA,tronco}}
