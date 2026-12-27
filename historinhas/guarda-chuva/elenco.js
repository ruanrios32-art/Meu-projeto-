const NANDO={pele:'#a8683c',cabelo:'#23151a',roupa:'#138f8a',manga:'#138f8a',punho:'#0c5f66',calca:'#2c3558',sapato:'#f4ecd8',fase:.4,
 det(c){P(c,'M-34 200 L0 262 L34 200Z','#f5efe0');L(c,'M0 262 V600','#0b5a5e',7);c.fillStyle='#ffc93c';c.fillRect(-200,392,400,34);c.fillStyle='#fff0bd';c.fillRect(-200,404,400,9)},
 costas(c,o){if(o.bag!==false){RR(c,-196,214,392,350,34,'#c93f22');RR(c,-196,214,130,350,34,'#9e2c1c')}},
 rosto(c,f){P(c,`M${f-26} 122 Q${f} 112 ${f+26} 122 Q${f+18} 160 ${f} 160 Q${f-18} 160 ${f-26} 122Z`,'rgba(35,21,26,.85)')},
 cabFrente(c,v){const f=v*14;P(c,`M-120 -36 C-132 -120 -112 -196 -50 -206 C20 -222 112 -206 124 -130 C130 -90 124 -60 118 -34 L104 -40 Q104 -84 ${86+f} -100 Q${f} -122 ${-84+f} -100 Q-104 -84 -106 -36Z`,this.cabelo);
  for(let i=0;i<8;i++)E(c,-92+i*27,-176-Math.sin(i/7*PI)*30,25,23,i<3?esc('#33202a',.4):'#33202a');L(c,'M40 -196 Q96 -186 108 -136','rgba(255,225,190,.25)',8)}};
const COTINHA={pele:'#e9b48c',cabelo:'#efe9ee',sob:'#cfc6cf',roupa:'#7a4a9e',manga:'#7a4a9e',punho:'#5b3280',calca:'#444',saia:1,sapato:'#5a3324',oculos:'#c08a2e',fase:1.2,
 det(c){P(c,'M-170 200 L0 420 L170 200 L190 330 L0 520 L-190 330Z','#f0c9a0');for(let i=0;i<9;i++)E(c,-150+i*37.5,350+Math.sin(i/8*PI)*112,9,9,'#e08a6a')},
 cabTras(c,v){E(c,-v*20,-198,66,58,'#dcd3dc');E(c,14-v*20,-206,40,34,'#f7f2f6')},
 rosto(c,f){L(c,`M${f-78} 26 q10 10 24 10 M${f+78} 26 q-10 10 -24 10 M${f-46} 78 q-12 20 -4 36 M${f+46} 78 q12 20 4 36 M${f-30} -104 q30 -10 60 0`,'rgba(120,60,50,.35)',5)},
 cabFrente(c,v){const f=v*14;P(c,`M-120 -20 C-136 -130 -90 -194 0 -194 C90 -194 136 -130 120 -20 L108 -40 C104 -96 60 -126 ${f} -136 C-60 -126 -104 -96 -108 -40Z`,'#efe9ee');L(c,'M-84 -120 Q-40 -168 0 -170 M40 -172 Q90 -150 104 -96','#d3c8d3',6)}};
const VALDIR={pele:'#d9976a',cabelo:'#4a2e22',roupa:'#d8942a',manga:'#d8942a',curta:1,barriga:54,calca:'#5b4636',sapato:'#3a2520',fase:2,
 det(c){P(c,'M-60 196 L0 290 L60 196 L30 190 L0 232 L-30 190Z','#f6e6c0');E(c,0,310,7,7,'#7a4d12');E(c,0,350,7,7,'#7a4d12');P(c,'M-110 420 H110 L150 640 H-150Z','#f4eee2')},
 rosto(c,f){},cabFrente(c,v,t){const f=v*32;for(const k of[-1,1])P(c,`M${k*112} -80 C${k*140} -50 ${k*138} 0 ${k*118} 24 L${k*106} -20Z`,this.cabelo);E(c,34,-122,34,13,'rgba(255,255,255,.3)',.3);
  if(!this.semBig)P(c,`M${f} 58 C${f-34} 50 ${f-66} 66 ${f-74} 92 C${f-46} 84 ${f-22} 90 ${f} 82 C${f+22} 90 ${f+46} 84 ${f+74} 92 C${f+66} 66 ${f+34} 50 ${f} 58Z`,this.cabelo)}};
const BEATRIZ={pele:'#f0bd98',cabelo:'#e2ad4a',sob:'#a8752a',roupa:'#8b1f4f',manga:'#8b1f4f',punho:'#e8c66a',calca:'#2b2030',saia:1,sapato:'#c23a5a',labio:'#c22a4a',cilio:1,fase:.9,
 det(c){P(c,'M-50 196 L0 330 L50 196Z','#f0bd98')},
 cabTras(c,v){P(c,'M-134 -60 C-150 60 -160 130 -120 168 H120 C160 130 150 60 134 -60Z','#bd8731')},
 cabFrente(c,v){const f=v*16;P(c,`M-104 96 C-150 100 -142 -10 -130 -60 C-120 -190 -30 -206 20 -196 C110 -190 136 -110 132 -40 C140 40 146 100 104 100 C112 40 112 -20 ${90+f} -62 C40 -70 -20 -100 ${-34+f} -132 C-60 -90 -110 -60 -108 0Z`,'#e2ad4a');L(c,'M-20 -172 Q-96 -146 -114 -60 M30 -174 Q104 -150 116 -60','#f5d184',7);for(const k of[-1,1])E(c,k*112,56,14,14,'#fdf6ea')}};
const JUSSARA={pele:'#7c4628',cabelo:'#1f1218',roupa:'#7fb79a',manga:'#7fb79a',curta:1,calca:'#4c7a66',sapato:'#fff',labio:'#8f2f3a',cilio:1,fase:1.7,
 det(c){P(c,'M-90 300 H90 L120 640 H-120Z','#fbf5e8');L(c,'M-80 210 L-70 310 M80 210 L70 310','#fbf5e8',22);P(c,'M-60 198 L0 262 L60 198 L40 190 L0 222 L-40 190Z','#fbf5e8')},
 cabTras(c){for(const k of[-1,1]){for(let i=0;i<9;i++){const a=i/9*2*PI;E(c,k*128+Math.cos(a)*42,-128+Math.sin(a)*42,30,30,'#1f1218')}E(c,k*128,-128,48,48,'#1f1218');E(c,k*92,-104,16,16,'#ff8f5a')}},
 cabFrente(c,v){const f=v*14;P(c,`M-120 -30 C-134 -140 -80 -188 0 -188 C80 -188 134 -140 120 -30 C108 -90 60 -118 ${f} -150 C-60 -118 -108 -90 -120 -30Z`,'#1f1218');L(c,`M${f} -184 V-152`,'#7c4628',5)}};
const CAIQUE={pele:'#e6a87c',cabelo:'#5a3018',roupa:'#f2ead8',manga:'#f2ead8',punho:'#d8c8a8',calca:'#7d8fb0',sapato:'#8a5a34',fase:2.4,
 det(c){P(c,'M-62 190 L0 470 L62 190Z','#e77a8c');P(c,'M-62 190 L-104 330 L0 520 L-26 330Z','#ddd0b6');P(c,'M62 190 L104 330 L0 520 L26 330Z','#e8dcc4');E(c,0,540,9,9,'#b98d3e')},
 cabFrente(c,v){const f=v*14;P(c,`M-118 -30 C-134 -130 -110 -200 -20 -206 C70 -214 134 -170 120 -30 L106 -54 C104 -104 ${70+f} -128 ${20+f} -132 C-40 -124 -96 -112 -106 -50Z`,'#5a3018');L(c,'M-80 -140 Q-30 -186 50 -176 M-60 -124 Q10 -160 88 -136','#8a5228',6);
  em(c,f,-150,1,c=>{RR(c,-86,-24,74,44,18,'#1c1a28');RR(c,12,-24,74,44,18,'#1c1a28');L(c,'M-14 -8 Q0 -16 14 -8',OU,6);L(c,'M-70 -10 l22 0 M28 -10 l22 0','rgba(255,255,255,.4)',5)})}};
