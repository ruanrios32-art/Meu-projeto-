function montaCena(){
 const F={ruaDia,ruaMadrugada,cozinha,salao,fundoSalao,fachada,ouro:dourado};for(const n in F)fundo(n,F[n]);
 const q0={cor:'#fff0cf',dx:9,dy:-7},qn={cor:'#ffd59a',dx:9,dy:-6},qp={cor:'#ffe0a0',dx:11,dy:-8};
 const g=(c,p,o,x,y,s,lz=q0)=>em(c,x,y,s,c=>luz(c,c=>gente(c,p,o),lz));
 const lz=(c,x,y,s,fn,l=q0,r=0)=>em(c,x,y,s,c=>luz(c,fn,l),r);
 const bal=t=>Math.sin(t*2)*.018,T=(i,j)=>w_(i,j)-.04;
 const sepia=(c,a=.3)=>{c.fillStyle=`rgba(214,150,60,${a})`;c.fillRect(-90,-90,W+180,H+180)};
 const manga=(c,x0,y0,x1,y1,cor,w=130)=>L(c,`M${x0} ${y0} L${x1} ${y1}`,G(c,x0,y0,x1,y1,esc(cor,.2),cor),w);
 const costas=(c,t,y,s,vira=0,quem)=>{ // plateia vista de trás (ou de frente quando vira=1)
  for(let i=0;i<5;i++){const p=PLATEIA[(i+(quem||0))%6],x=70+i*235;if(vira)g(c,p,{t:t+i,v:Math.sin(i)*.3,exp:i%3==1?'susto':'pena',pernas:false,semBracoE:1,semBracoD:1},x,y+Math.sin(t*2+i)*3,s);
   else em(c,x,y,s,c=>{P(c,'M-170 620 C-190 300 -130 210 0 206 C130 210 190 300 170 620Z',esc(p.roupa,.35));L(c,'M0 100 V230',esc(p.pele,.35),70);if(p.cilio)P(c,'M-128 -40 C-150 80 -130 190 -90 210 H90 C130 190 150 80 128 -40Z',esc(p.cabelo,.35));E(c,0,-20,122,160,esc(p.cabelo,.3));L(c,'M40 -160 Q104 -120 110 -30','rgba(255,215,140,.4)',9)})}};
 const cadeira=(c,x,y,s=1)=>em(c,x,y,s,c=>{RR(c,-180,-330,360,420,50,'#b8323f');RR(c,-180,-330,120,420,50,'#8a2030');c.strokeStyle=OU;c.lineWidth=12;c.beginPath();c.roundRect(-180,-330,360,420,50);c.stroke();RR(c,-210,60,420,100,34,'#cf4450');RR(c,-200,150,40,190,8,'#c8901a');RR(c,160,150,40,190,8,'#c8901a')});
 const confete=(c,t,n=60)=>{for(let i=0;i<n;i++){const r=rng(i*17+2),y=(r()*2200+t*(190+r()*160))%2200-140,x=r()*W+Math.sin(t*2+i)*40;em(c,x,y,1,c=>RR(c,-11,-6,22,12,2,['#ffd43b','#2f9a62','#fff6e0','#e0485a'][i%4]),t*3+i)}};
 const pulso=(c,x,y,t,cor='255,240,190')=>{for(let i=0;i<3;i++){const u=(t*1.3+i/3)%1;c.strokeStyle=`rgba(${cor},${.6*(1-u)})`;c.lineWidth=10;c.beginPath();c.arc(x,y,90+u*380,0,7);c.stroke()}};
 const tx=.34; // lágrima leve
 const zeCoz=(c,t,o,x=540,y=840,s=1.7,z=1.3)=>{cen(c,'cozinha~',z);g(c,ZE,{t,gira:bal(t),...o},x,y,s)};
 // ===== 0
 TM(0,(c,t,k)=>{cen(c,'ruaDia',1.05);const m=Math.sin(t*7);lz(c,600,1010,.86,c=>{gente(c,ZE,{t,v:.4,pernas:1,mD:[215+m*30,400],mE:[120+m*30,530],gira:.05});vassoura(c,190+m*34,470,-.12+m*.07)})});
 const puxa=(c,t,k,bg,mang,lu)=>{cen(c,bg,1.35);sacos(c,330,1560,1.9);sacos(c,860,1600,1.7);const u=eo(k*1.5);lz(c,540,lp(1330,930,u),1,c=>{em(c,-10,-130,.62,c=>cartao(c),-.12);manga(c,560,-560,170,-170,mang);L(c,'M220 -220 L170 -170','#ffe27a',138,'butt');mao(c,120,-130,2.3,ZE.pele,'punho',1.8)},lu);sacos(c,560,1690,2)};
 TM(T(0,3),(c,t,k)=>puxa(c,t,k,'cozinha~',LAR,q0));
 TM(T(0,9),(c,t,k)=>{cen(c,'cozinha~',1.5);lz(c,540,860,lp(1.05,1.18,k),c=>cartao(c),q0,-.05+bal(t));lz(c,540,860,1.1,c=>{mao(c,-340,240,-.2,ZE.pele,'punho',1.9);mao(c,350,240,PI+.2,ZE.pele,'punho',1.9)})});
 TM(T(0,15),(c,t,k)=>zeCoz(c,t,{exp:'pena',olha:[0,.7],v:.1,gira:.05},540,840,1.9));
 // ===== 1
 TM(T(1,0),(c,t,k)=>{cen(c,'cozinha',1.08,0,-20);g(c,ZE,{t,v:.2,pernas:1,exp:'pena',olha:[0,1],gira:.07,mE:[-46,420],mD:[60,420]},540,850,.78);lz(c,546,1160,.3,c=>cartao(c),q0,.04);sacos(c,230,1530,.8)});
 TM(T(1,4),(c,t,k)=>{cen(c,'cozinha~',1.6,60,-160);sacos(c,300,1420,1.7);sacos(c,820,1450,1.5);lz(c,560,1100,.42,c=>cartao(c),q0,.3+bal(t));sacos(c,560,1590,1.9)});
 TM(T(1,8),(c,t,k)=>{const u=ss(k*1.6);cen(c,'cozinha~',1.5);lz(c,540,lp(860,900,u),lp(1.1,1.75,u),c=>cartao(c,{nome:1}),q0,-.03)});
 TM(T(1,11),(c,t,k)=>{cen(c,'cozinha',1.9,-480,290);if(k>.3)luzona(c,640,740,420,.25)});
 // ===== 2 lembrança
 TM(T(2,0),(c,t,k)=>{cen(c,'ruaDia',1.08);const m=Math.sin(t*8);lz(c,430,960,.88,c=>gente(c,ZEJ,{t,v:.3,pernas:1,passo:m,exp:'riso',mD:[210,520],mE:[-180,560]}));lz(c,730,1290,.55,c=>gente(c,MENINA,{t,v:-.3,pernas:1,passo:-m,exp:'riso',mE:[-190,60],cE:-1,mD:[180,560]}));sepia(c,.2)});
 TM(T(2,5),(c,t,k)=>{cen(c,'ruaDia~',1.25);const m=Math.sin(t*9);lz(c,520,900,1.25,c=>{gente(c,ZEJ,{t,v:.3,exp:'calmo',mD:[215+m*40,400],mE:[120+m*40,540]});vassoura(c,190+m*40,480,-.15+m*.09)});for(let i=0;i<14;i++){const r=rng(i+4),u=(t*1.2+r())%1;E(c,500+u*500*r(),1640-u*240*r(),24*(1-u),16*(1-u),'rgba(230,200,150,.6)')}sepia(c,.16)});
 TM(T(2,9),(c,t,k)=>{cen(c,'cozinha~',1.5,0,120);const m=t*6;lz(c,540,1080,1.2,c=>{RR(c,-420,60,840,420,30,'#9aa6b2');RR(c,-370,90,740,300,30,'#5d6b7c');for(let i=0;i<6;i++)E(c,-250,40-i*34,150,34,i%2?'#dfe6ea':'#fdfdf8');E(c,60,10,190,190,'#fdfdf8');E(c,60,10,130,130,'#dbe7ee')});const x=600+Math.cos(m)*90,y=1090+Math.sin(m)*80;lz(c,0,0,1,c=>{manga(c,1160,640,x+80,y-60,LAR);L(c,`M${x+130} ${y-90} L${x+30} ${y-20}`,ZE.pele,84);RR(c,x-80,y-44,150,90,24,'#f2c53a');mao(c,x+10,y-20,2.6,ZE.pele,'punho',1.6)});for(let i=0;i<26;i++){const r=rng(i),rr=22+r()*44;E(c,240+r()*620,1330+r()*130+Math.sin(t*2+i)*8,rr,rr,'rgba(255,255,255,.6)')}sepia(c,.12)});
 TM(T(2,14),(c,t,k,d)=>{cen(c,'cozinha~',1.5);const n=['#2f9a62','#d9584a','#3b6fb0','#f2b83a','#7a4a9e'],nm=['ANATOMIA','FISIOLOGIA','QUÍMICA','BIOLOGIA','CIRURGIA'];for(let i=0;i<5;i++){const u=back((d-i*.16)/.25);if(d>i*.16)lz(c,540+(i%2?26:-20),1290-i*128-(1-u)*300,1,c=>{RR(c,-290,-58,580,116,12,n[i]);RR(c,-290,-58,180,116,12,esc(n[i],.18));RR(c,262,-46,34,92,4,'#fff6e0');txt(c,nm[i],0,2,56,'#fff6e0')})}});
 TM(T(2,18),(c,t,k)=>zeCoz(c,t,{exp:'choro',v:0,lagrima:k>.25,gira:.04},540,870,lp(2.2,2.45,k),1.5));
 // ===== 3,4,5 telefone
 TM(T(3,0),(c,t,k)=>{cen(c,'cozinha~',1.5);lz(c,540,1000,1.5,c=>{celular(c,0,-60,1,bal(t)*2,1);manga(c,-520,560,-150,190,LAR);mao(c,-110,130,-.8,ZE.pele,'punho',1.6);RR(c,60,60,70,36,18,ZE.pele)});lz(c,850,560,.45,c=>cartao(c),q0,.18);pulso(c,540,910,t,'200,255,220')});
 const fone=(c,p,o,x,y,s,bg,z,l)=>{cen(c,bg,z);lz(c,x,y,s,c=>{gente(c,p,{mD:[150,60],cD:1,tD:'punho',dFrente:1,...o});celular(c,136,10,.34,.12,0);mao(c,146,46,-PI/2,p.pele,'punho',.95)},l)};
 TM(T(4,0),(c,t,k)=>fone(c,ZE,{t,v:-.1,exp:'pena',fala:voz(t,4),gira:bal(t)},520,850,1.55,'cozinha~',1.35,q0));
 TM(T(5,0),(c,t,k)=>fone(c,CLARA,{t,v:-.15,exp:t<w_(5,2)?'riso':'calmo',fala:voz(t,5),olha:[-.5,0],gira:bal(t)},520,850,1.7,'salao~',1.7,qp));
 TM(T(5,6),(c,t,k)=>{cen(c,'salao',1.1);fone2(c,t);faiscas(c,t,540,800,500,500,20,.7)});
 const fone2=(c,t)=>{lz(c,540,860,.82,c=>{gente(c,CLARA,{t,v:-.2,pernas:1,exp:'calmo',fala:voz(t,5),mD:[150,60],cD:1,dFrente:1,mE:[-190,540]});celular(c,136,10,.34,.12,0);mao(c,146,46,-PI/2,CLARA.pele,'punho',.95)},qp)};
 // ===== 6
 TM(T(6,0),(c,t,k)=>zeCoz(c,t,{exp:'choro',lagrima:1,v:0,gira:.06+Math.sin(t*9)*.01},540,860,2.1,1.5));
 TM(T(6,4),(c,t,k,d)=>{const e=eo(d/.35);cen(c,'cozinha~',1.4);const o={t,v:.15,exp:t>w_(6,8)?'bravo':'pena',olha:[.4,-.2],mD:[lp(190,118,e),lp(560,-120,e)],cD:1,dFrente:1};g(c,ZE,o,540,890,1.6)});
 // ===== 7
 TM(T(7,0),(c,t,k)=>{cen(c,'fachada',1.02+.1*k);lz(c,540,lp(1330,1240,k),.42,c=>{const m=Math.sin(t*10);em(c,0,0,1,c=>{gente(c,{...ZE,cabFrente(){},rosto(){}},{t,pernas:1,passo:m,semBoca:1,pisca:1});E(c,0,-20,118,150,'#8d8683');P(c,'M-122 -40 C-132 -190 -70 -214 0 -214 C70 -214 132 -190 122 -40 Q0 -10 -122 -40Z',LAR);RR(c,-104,300,208,150,14,'#d9661a');txt(c,'LIMPEZA',0,375,44,'#fff3d0')})},qn)});
 TM(T(7,6),(c,t,k)=>{cen(c,'fachada~',1.25,0,-60);const m=Math.sin(t*10);g(c,ZE,{t,v:0,pernas:1,passo:m,exp:'bravo',mE:[-190+m*30,560],mD:[190+m*30,560]},540,lp(760,840,k)-Math.abs(m)*14,lp(1.0,1.3,k),qn)});
 TM(T(7,9),(c,t,k)=>{cen(c,'salao~',1.4);const e=eo(k*2);g(c,ZE,{t,v:.5,exp:'susto',olha:[Math.sin(t*3)*.8,0],gira:.1},lp(120,430,e),880,1.55,qp);P(c,'M-90 -90 H330 C300 500 360 1200 310 2010 H-90Z','#74182e');P(c,'M150 -90 H330 C300 500 360 1200 310 2010 H200 C250 1200 180 500 150 -90Z','#8f2238');mao(c,330,1100,0,ZE.pele,'punho',1.6)});
 const plano=(c,t,zeF)=>{cen(c,'salao',1.2,0,-150);g(c,CLARA,{t,pernas:false},540,830,.24,qp);costas(c,t,1160,.62,0,1);costas(c,t+1,1330,.8,0,3)};
 TM(T(7,12),(c,t,k)=>{plano(c,t);lz(c,lp(300,330,k),1290,.98,c=>{gente(c,{...ZE,cabFrente(){},rosto(){}},{t,semBoca:1,pisca:1,mE:[-60,480],mD:[60,480]});E(c,0,-20,118,150,'#8d8683');P(c,'M-122 -40 C-132 -190 -70 -214 0 -214 C70 -214 132 -190 122 -40 Q0 -10 -122 -40Z',LAR);RR(c,-110,290,220,160,14,'#d9661a');txt(c,'LIMPEZA',0,370,46,'#fff3d0')},qp)});
 // ===== 8,9,10,11 humilhação
 TM(T(8,0),(c,t,k)=>{cen(c,'fundoSalao~',1.3,100);g(c,VERA,{t,v:-.3,exp:'malandro',fala:voz(t,8),olha:[-.6,.6],gira:-.05,mE:[-190,560]},560,900,1.6)});
 TM(T(8,2),(c,t,k,d)=>{const e=back(d/.25);cen(c,'fundoSalao~',1.3,100);g(c,VERA,{t,v:-.4,exp:'bravo',fala:voz(t,8),mE:[lp(-180,-345,e),lp(480,250,e)],tE:'aponta',cE:-1},680,900,1.4)});
 const dupla=(c,t,oz,ov)=>{cen(c,'fundoSalao',1.12);g(c,ZEB,{t,v:.5,pernas:1,mE:[-40,430],mD:[60,430],...oz},300,900,.92);lz(c,320,1296,.75,c=>{P(c,'M-90 0 C-90 -90 90 -90 90 0Z',LAR);P(c,'M60 -10 Q150 -6 160 26 H50Z','#c85a14')});g(c,VERA,{t,v:-.5,pernas:1,mE:[-60,430],mD:[150,520],...ov},790,900,.92)};
 TM(T(9,0),(c,t,k)=>dupla(c,t,{exp:'pena',fala:voz(t,9)},{exp:'malandro'}));
 TM(T(9,2),(c,t,k)=>{cen(c,'fundoSalao~',1.4,-60);g(c,ZEB,{t,v:.25,exp:'pena',fala:voz(t,9),gira:.05,olha:[.4,0]},520,850,1.8)});
 TM(T(10,0)-.75,(c,t,k)=>{cen(c,'fundoSalao~',1.3,100);const ri=t<w_(10,1);g(c,VERA,{t,v:-.1,exp:ri?'riso':'malandro',fala:ri?.35+.5*Math.abs(Math.sin(t*11)):voz(t,10),gira:ri?Math.sin(t*11)*.05-.05:.03},540,890,1.75)});
 TM(T(10,3),(c,t,k)=>{cen(c,'fundoSalao~',1.2);for(let i=0;i<5;i++)g(c,PLATEIA[i],{t:t+i*.7,v:i<2?.4:-.4,exp:i%2?'malandro':'riso',fala:i==2?.3*Math.abs(Math.sin(t*9)):0,mD:i==3?[40,130]:[180,560],tD:i==3?'aberta':'punho',cD:1},[130,350,570,780,980][i],[820,900,830,910,820][i],.95)});
 TM(T(10,6)+.55,(c,t,k)=>dupla(c,t,{exp:'choro',gira:.1},{exp:'bravo',gira:-.04}));
 TM(T(10,7),(c,t,k)=>{cen(c,'fundoSalao~',1.6);g(c,VERA,{t,v:.2,exp:'bravo',fala:Math.max(.5,voz(t,10)),gira:-.08},540,920,2.25)});
 TM(T(10,8),(c,t,k,d)=>{const e=back(d/.2);cen(c,'fundoSalao~',1.3,100);g(c,VERA,{t,v:-.4,exp:'bravo',fala:voz(t,10),mE:[lp(-180,-345,e),lp(480,270,e)],tE:'aponta',cE:-1},680,900,1.45)});
 TM(T(11,0),(c,t,k,d)=>{cen(c,'fundoSalao~',1.25);const e=eo(d/.3);g(c,SEG,{t,v:-.4,exp:'calmo',fala:voz(t,11),mE:[lp(-180,-250,e),lp(560,425,e)],tE:'aberta',cE:-1},740,800,1.22);g(c,ZEB,{t,v:.3,exp:'pena',gira:.12,olha:[0,.8]},290,1050,1.1);em(c,740,800,1.22,c=>mao(c,lp(-180,-256,e),lp(560,428,e),PI-.6,SEG.pele,'aberta',1.1))});
 // ===== 12
 TM(T(12,0),(c,t,k)=>{cen(c,'fundoSalao~',1.4);g(c,ZEB,{t,v:-.2,exp:'choro',gira:.14,lagrima:1},540,870,1.8)});
 TM(T(12,4),(c,t,k)=>{cen(c,'fundoSalao',1.05+.05*k);g(c,PLATEIA[2],{t,v:.5,pernas:1,exp:'malandro'},110,900,.72);g(c,PLATEIA[3],{t,v:-.5,pernas:1,exp:'pena'},980,900,.72);lz(c,540,lp(1010,900,k),lp(.75,.6,k),c=>{gente(c,{...ZEB,cabFrente(){},rosto(){}},{t,pernas:1,passo:Math.sin(t*7),semBoca:1,pisca:1,gira:.1});E(c,8,-24,120,154,'#8d8683');RR(c,-110,290,220,160,14,'#d9661a');txt(c,'LIMPEZA',0,370,46,'#fff3d0')})});
 TM(T(12,9)+.35,(c,t,k)=>{cen(c,'salao~',1.4);lz(c,540,900,2,c=>microfone(c,0,0),qp);pulso(c,540,860,t)});
 TM(T(12,14),(c,t,k)=>{cen(c,'fundoSalao~',1.5);g(c,ZEB,{t,v:0,exp:'susto'},540,850,2.1)});
 // ===== 13, 14
 const palco=(c,t,o,x=540,y=860,s=1.7,z=1.45,p=CLARA)=>{cen(c,'salao~',z);lz(c,x,y,s,c=>{gente(c,p,{t,gira:bal(t),...o});microfone(c,o.mx||-96,250,.72)},qp)};
 TM(T(13,0)-.08,(c,t,k)=>{palco(c,t,{v:0,exp:'bravo',fala:Math.max(.55,voz(t,13)),gira:Math.sin(t*22)*.012,mx:-190},540,880,lp(2.0,2.35,ss(k*2)),1.6);pulso(c,150,1370,t)});
 TM(T(14,0),(c,t,k,d)=>{cen(c,'fundoSalao~',1.2);const v=d>.35;costas(c,t,820,.78,v,0);costas(c,t+2,1090,1.02,d>.5,3)});
 TM(T(14,3),(c,t,k)=>{cen(c,'fundoSalao~',1.5);g(c,VERA,{t,v:-.2,exp:'susto',gira:-.03},540,900,1.95)});
 // ===== 15
 TM(T(15,0),(c,t,k)=>{cen(c,'salao',1.12);lz(c,540,800,.82,c=>{gente(c,CLARA,{t,v:-.2,pernas:1,exp:'pena',fala:voz(t,15),mE:[-250,250],tE:'aberta',cE:-1});microfone(c,70,250,.8)},qp);costas(c,t,1420,.72,0,2)});
 TM(T(15,3),(c,t,k)=>palco(c,t,{v:-.2,exp:'pena',fala:voz(t,15)},540,860,1.75));
 TM(T(15,6),(c,t,k)=>palco(c,t,{v:-.1,exp:'riso',fala:voz(t,15),lagrima:1},540,880,2.1,1.6));
 TM(T(15,8),(c,t,k)=>{cen(c,'cozinha~',1.5,0,-60);const u=ss((k-.35)*2.4);lz(c,lp(560,540,u),lp(620,1240,u),lp(.62,.4,u),c=>cartao(c),q0,u*1.2);lz(c,0,0,1,c=>{const y=lp(900,760,u);manga(c,1180,300,760,y-90,'#f7b2a0');mao(c,690,y-50,2.5,CLARA.pele,k>.35?'aberta':'punho',1.7)});sacos(c,300,1560,1.7);sacos(c,820,1580,1.6);sacos(c,550,1700,1.9)});
 TM(T(15,13),(c,t,k)=>palco(c,t,{v:.1,exp:'bravo',fala:voz(t,15)},540,870,1.85));
 TM(T(15,16),(c,t,k)=>{const u=ss(k*1.2);cen(c,'cozinha~',1.5);lz(c,540,lp(860,640,u),lp(1.1,1.7,u),c=>cartao(c,{pai:1,risco:pg(t,w_(15,23),w_(15,24)+.3)}),q0,-.03)});
 TM(TEMPOS.falas[15].t1-.35,(c,t,k)=>{cen(c,'fundoSalao~',1.5);g(c,ZEB,{t,v:0,exp:'pena',lagrima:1},540,860,2.1)});
 // ===== 16
 TM(T(16,0)+.06,(c,t,k,d)=>{const e=back(d/.4);cen(c,'salao',1.12);lz(c,540,820,.86,c=>{gente(c,CLARA,{t,v:.1,pernas:1,exp:'riso',mD:[lp(180,215,e),lp(500,-130,e)],cD:1});em(c,215,-280,.42*Math.max(.2,e),c=>cartao(c,{novo:1,pai:1}));mao(c,215,-130,-PI/2,CLARA.pele,'punho');microfone(c,-110,250,.8)},qp);brilho(c,725,560,90*Math.sin(cl(d/1.4)*PI),1,t);costas(c,t,1440,.72,0,1)});
 TM(T(16,5),(c,t,k)=>{const u=ss((t-w_(16,8))/1.6);cen(c,'ouro',1.1);c.save();c.globalAlpha=.22;for(let i=0;i<12;i++){c.save();c.translate(540,800);c.rotate(i*PI/6+t*.2);P(c,'M0 0 L-70 -1500 H70Z','#fff0b0');c.restore()}c.restore();lz(c,540,lp(840,520,u),lp(1.05,1.72,u),c=>cartao(c,{novo:1,pai:1}),qp,bal(t));faiscas(c,t,540,900,480,600,50);if(t>w_(16,12)-.1)brilho(c,870,820,80*Math.abs(Math.sin(t*4)),1,t)});
 // ===== 17
 TM(T(17,0),(c,t,k)=>palco(c,t,{v:.35,exp:'bravo',fala:voz(t,17),olha:[.5,.2]},540,860,1.85));
 const placa=c=>{RR(c,-170,-60,340,120,12,'#fffaf0');c.strokeStyle=OU;c.lineWidth=8;c.beginPath();c.roundRect(-158,-48,316,96,8);c.stroke();txt(c,'RESERVADO',0,-24,26,'#1c5a3e');txt(c,'JOSÉ DA SILVA',0,16,38,'#8b1f2c')};
 const bolsa=(c)=>{L(c,'M-90 -80 C-90 -250 90 -250 90 -80','#c8901a',18);P(c,'M-160 -90 H160 L190 130 Q0 164 -190 130Z','#7a3aa8');P(c,'M-160 -90 H-60 L-80 146 L-190 130Z','#5a2c86');RR(c,-34,-60,68,48,10,OU)};
 TM(T(17,3),(c,t,k)=>{cen(c,'salao~',1.5,0,-200);lz(c,540,1010,1.7,c=>{cadeira(c,0,0);},qp);const u=ss((t-w_(17,8)-.1)*2.4);if(u>.05)lz(c,540,760,1.3,placa,qp);lz(c,540+u*620,1060-u*220,1.25,bolsa,qp,u*.3);if(u>.02&&u<.99)lz(c,0,0,1,c=>{manga(c,1300,300,640+u*620,820-u*220,VERA.roupa);mao(c,570+u*620,860-u*220,2.6,VERA.pele,'punho',1.6)},qp)});
 TM(T(17,9),(c,t,k)=>{if(t<w_(17,12)+.1){cen(c,'salao~',1.6,0,-200);lz(c,540,1080,2,c=>cadeira(c,0,0),qp);lz(c,540,760,lp(2.1,2.4,k),placa,qp);brilho(c,850,650,80*Math.abs(Math.sin(t*3)),1,t)}else{cen(c,'fundoSalao~',1.4);g(c,VERA,{t,v:.2,exp:'pena',olha:[-.7,.8],gira:.08},540,900,1.8)}});
 // ===== 18
 const senta=(c,p,o,t,s=1)=>{cadeira(c,0,430,1.25);gente(c,p,{t,pernas:false,mE:[-110,640],mD:[110,640],...o});for(const j of[-1,1]){L(c,`M${j*60} 590 L${j*96} 700`,LAR,110);L(c,`M${j*96} 700 L${j*92} 930`,G(c,0,700,0,930,LAR,esc(LAR,.3)),90);P(c,`M${j*92-44} 980 V936 Q${j*92} 914 ${j*92+44} 936 L${j*92+54} 980Z`,'#2a2430');mao(c,j*96,690,PI/2,p.pele,'punho',1)}};
 TM(T(18,0),(c,t,k)=>{cen(c,'fundoSalao~',1.2);g(c,PLATEIA[4],{t,v:.6,exp:'riso'},90,930,.9);g(c,PLATEIA[1],{t:t+1,v:-.6,exp:'riso'},990,930,.9);lz(c,540,880,.9,c=>senta(c,ZEB,{v:.05,exp:'pena',olha:[0,-.5]},t))});
 TM(T(18,7),(c,t,k)=>palco(c,t,{v:0,pisca:1,exp:'calmo',gira:-.03*Math.sin(k*PI)},540,870,1.95,1.55));
 // ===== 19, 20
 TM(T(19,0),(c,t,k)=>palco(c,t,{v:-.15,exp:'pena',fala:voz(t,19)},540,860,1.7));
 TM(T(19,5),(c,t,k)=>{cen(c,'fundoSalao~',1.5);g(c,ZEB,{t,v:0,exp:k<.45?'pena':'susto'},540,860,1.95)});
 TM(T(19,11),(c,t,k)=>palco(c,t,{v:0,exp:'pena',fala:voz(t,19),lagrima:1},540,890,2.25,1.65));
 TM(T(20,0),(c,t,k)=>{cen(c,'fundoSalao~',1.6,0,-300);const m=Math.sin(t*42)*9;lz(c,540+m*.4,300,1.75,c=>senta(c,ZEB,{},t));for(const j of[-1,1])for(let i=0;i<3;i++)L(c,`M${540+j*(330+i*34)+m} ${1240+i*20} q${j*22} 60 0 130`,`rgba(255,240,200,${.6-i*.17})`,8)});
 // ===== 21
 TM(T(21,0),(c,t,k)=>palco(c,t,{v:0,exp:'pena',fala:voz(t,21),lagrima:1},540,870,1.95));
 TM(T(21,5),(c,t,k)=>{cen(c,'fundoSalao~',1.5);g(c,ZEB,{t,v:0,exp:'choro',lagrima:1,gira:.05+Math.sin(t*8)*.012},540,860,lp(1.9,2.1,k))});
 TM(T(21,9),(c,t,k)=>{palco(c,t,{v:0,exp:'pena',fala:voz(t,21),lagrima:1,mx:-190},540,890,lp(2.2,2.5,k),1.7);faiscas(c,t,540,800,500,700,40)});
 TM(TEMPOS.falas[21].t1+.05,(c,t,k)=>{cen(c,'fundoSalao~',1.3);for(let i=0;i<4;i++)g(c,PLATEIA[i+1],{t:t+i,v:0,exp:i%2?'choro':'pena',lagrima:i%2},[140,410,680,950][i],i%2?920:850,1.05)});
 // ===== 22
 TM(T(22,0),(c,t,k)=>{cen(c,'salao~',1.25,0,-120);for(let i=0;i<4;i++)RR(c,-60,1290+i*130,W+120,140,0,i%2?'#a8693a':'#8a4f2a');g(c,CLARA,{t,v:-.3,pernas:1,passo:Math.sin(t*8),exp:'riso',lagrima:1,mE:[-230,420],mD:[230,420]},lp(690,540,k),lp(700,860,k),lp(.75,.98,k),qp)});
 const abraco=(c,t,a,o1={},o2={})=>{gente2(c,t,a,o1,o2)};
 const gente2=(c,t,a,o1,o2)=>{em(c,150,-40,1,c=>gente(c,CLARAV,{t,v:-.6,exp:'choro',gira:-.12*a,mE:[-330,420],cE:-1,...o2}));em(c,-150,0,1,c=>gente(c,ZEV,{t,v:.6,exp:'choro',gira:.12*a,lagrima:1,mD:[250,480],...o1}));em(c,150,-40,1,c=>{L(c,'M-128 268 Q-230 300 -330 380',CLARAV.roupa,72);mao(c,-352,396,2.6,CLARAV.pele,'aberta',1)})};
 TM(T(22,4),(c,t,k,d)=>{cen(c,'fundoSalao~',1.35);const e=eo(d/.7);if(e<1){g(c,ZEB,{t,v:.3,exp:'choro',lagrima:1},480,920,1.35);lz(c,480,lp(500,920,e),1.35,c=>capaJaleco(c))}else g(c,ZEV,{t,v:.3,exp:'choro',lagrima:1},480,920,1.35);lz(c,480,920,1.35,c=>{const y=lp(-60,250,e);manga(c,620,y-120,250,y,CLARAV.roupa,84);mao(c,196,y+16,2.8,CLARAV.pele,'aberta',1.2)})});
 TM(T(22,9)+.35,(c,t,k)=>{cen(c,'fundoSalao~',1.3);lz(c,540,860,1.22,c=>gente2(c,t,1,{},{}),qp);faiscas(c,t,540,800,500,600,30)});
 const palmas=(c,t,p,x,y,s,ex,i)=>{const m=Math.abs(Math.sin(t*13+i))*46;g(c,p,{t:t+i,v:0,exp:ex,mE:[-18-m,330],mD:[18+m,330],tE:'aberta',tD:'aberta',lagrima:ex=='choro'},x,y-Math.abs(Math.sin(t*6+i))*14,s)};
 TM(T(22,11),(c,t,k,d)=>{cen(c,'fundoSalao~',1.15);const u=1-eo(d/.4);for(let i=0;i<4;i++)palmas(c,t,PLATEIA[(i+3)%6],150+i*260,700+u*300,.78,'riso',i);for(let i=0;i<4;i++)palmas(c,t,PLATEIA[i],90+i*300,1000+u*400,1.02,i==2?'choro':'riso',i*2);confete(c,t)});
 TM(T(22,16),(c,t,k)=>{cen(c,'fundoSalao~',1.4);palmas(c,t,VERA,540,900,1.65,'choro',1);confete(c,t,40)});
 // ===== 23 o segredo
 TM(TEMPOS.falas[22].t1+.15,(c,t,k)=>{cen(c,'fundoSalao~',1.45);g(c,ZEV,{t,v:0,exp:'pena',olha:[.3,-.3]},540,870,lp(1.8,2.1,k))});
 TM(T(23,4),(c,t,k)=>{cen(c,'ruaMadrugada',1.06);caminhao(c,lp(440,520,k),1420,.95,t);luzona(c,930,1340,300,.45);chuva(c,t,.7,150)});
 TM(T(23,8),(c,t,k)=>{cen(c,'ruaMadrugada~',1.15);sacos(c,860,1500,1.2);const m=Math.sin(t*3);lz(c,470,930,1.05,c=>{gente(c,ZEJ,{t,v:.4,exp:'calmo',pernas:1,mE:[-150,560],mD:[190,540]});sacos(c,200,720,.85)},qn);chuva(c,t,.7,130)});
 TM(T(23,13),(c,t,k)=>{cen(c,'ruaMadrugada~',1.4);g(c,ZEJ,{t,v:.5,exp:'susto',olha:[.8,.5],gira:.06},500,860,1.85,qn);chuva(c,t,.6,110)});
 TM(T(23,17),(c,t,k)=>{cen(c,'ruaMadrugada~',1.5,0,-100);sacos(c,190,1390,1.7);sacos(c,910,1400,1.6);const m=Math.sin(t*30)*(Math.sin(t*5)>0?.018:.004);luzona(c,540,1050,520,.35);lz(c,540,1240,1.25,c=>caixa(c),qn,m);for(let i=0;i<3;i++){const u=(t*1.1+i/3)%1;c.strokeStyle=`rgba(255,235,190,${.7*(1-u)})`;c.lineWidth=9;for(const j of[-1,1]){c.beginPath();c.arc(540,960,150+u*210,j>0?-1.1:PI+.5,j>0?-.5:PI+1.1);c.stroke()}}chuva(c,t,.6,120)});
 // ===== 24
 TM(T(24,0)+.05,(c,t,k)=>puxa(c,t,k,'cozinha~',LAR,q0));
 TM(T(24,7),(c,t,k)=>{cen(c,'cozinha~',1.5);lz(c,540,860,lp(1.1,1.3,k),c=>cartao(c,{nome:1}),q0,-.04)});
 TM(T(24,11),(c,t,k)=>{cen(c,'ruaMadrugada~',1.4);sacos(c,150,1500,1.6);sacos(c,960,1500,1.5);const u=ss(k*1.3);lz(c,540,1330,1.25,c=>caixa(c,{abre:u}),qn);luzona(c,540,1080,700*u,.75);lz(c,0,0,1,c=>{for(const j of[-1,1]){const x=540+j*lp(120,470,u);manga(c,540+j*760,700,x+j*60,1040,LAR);mao(c,x,1080,PI/2+j*.6,ZE.pele,'aberta',1.6)}},qn);chuva(c,t,.55,110)});
 TM(T(24,15),(c,t,k)=>{cen(c,'ruaMadrugada~',1.6);luzona(c,540,860,900,.5);lz(c,540,960,lp(1.75,1.95,k),c=>{P(c,'M-300 -200 H300 L280 380 H-280Z','#9c6c3c');P(c,'M-250 -160 H250 L236 380 H-236Z','#5a3a22');bebe(c,t,{chora:k<.55})},qp);chuva(c,t,.3,60);faiscas(c,t,540,900,500,600,24)});
 const colo=(c,t,o={})=>{gente(c,ZEJ,{t,v:.2,exp:'choro',lagrima:1,gira:.14,semBracoE:1,semBracoD:1,...o});em(c,50,400,.62,c=>bebe(c,t,{dorme:o.dorme}),.35);L(c,'M-130 268 L-190 430 L40 580',LAR,76);L(c,'M130 268 L250 420 L150 540',LAR,76);mao(c,86,588,.1,ZEJ.pele,'aberta',1);mao(c,120,560,2.6,ZEJ.pele,'punho',1)};
 TM(T(24,20)-.2,(c,t,k)=>{cen(c,'ruaMadrugada~',1.3);luzona(c,540,1000,900,.45);lz(c,520,640,1.45,c=>colo(c,t),qp);chuva(c,t,.45,90);faiscas(c,t,540,900,500,600,30)});
 const fim=TEMPOS.falas[24].t1;
 TM(fim+.1,(c,t,k,d)=>{const u=ss(d/1.0);cen(c,'ruaMadrugada~',1.3);luzona(c,540,1000,900,.45);if(u<1)lz(c,520,640,1.45,c=>colo(c,t,{dorme:1}),qp);chuva(c,t,.45*(1-u),90);if(u>0){const B=montaCena.b||(montaCena.b=mk()),b=B.getContext('2d');b.setTransform(1,0,0,1,0,0);b.globalAlpha=1;cen(b,'salao~',1.2);const m=c.getTransform();em(b,540,850,1.2,b=>luz(b,b=>gente2(b,t,1,{exp:'riso'},{exp:'riso'}),qp));confete(b,t,50);faiscas(b,t,540,900,500,700,40);c.save();c.globalAlpha=u;c.drawImage(B,0,0);c.restore()}const f=ss((t-TEMPOS.dur+.45)/.4);if(f>0){c.fillStyle=`rgba(0,0,0,${f})`;c.fillRect(-90,-90,W+180,H+180)}});
}
