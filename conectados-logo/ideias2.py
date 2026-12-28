import math
from gerar import relief,stroke,fill,bg,grad,G
G.clear(); L=[]
def P(cx,cy,r,a): a=math.radians(a); return cx+r*math.cos(a),cy+r*math.sin(a)
def A(cx,cy,r,a0,a1):
    x,y=P(cx,cy,r,a0);X,Y=P(cx,cy,r,a1); return f'M{x:.1f} {y:.1f}A{r} {r} 0 {int(a1-a0>180)} 1 {X:.1f} {Y:.1f}'
def cruz(x,y,h,w): return fill(f'M{x-w/2} {y-h/2}h{w}v{h*.24}h{h*.22}v{w}h{-h*.22}V{y+h/2}h{-w}V{y-h/2+h*.24+w}h{-h*.22}v{-w}h{h*.22}Z')
def dot(x,y,r): return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="COL"/>'
# 1 C de sinal
bg('b1','#ffffff','#d9eff3')
s=''.join(relief(stroke(A(218,200,r,48,312),25),c,d) for r,c,d in((142,'#0a8fd6','#075c8c'),(103,'#19b8c9','#0b7480'),(64,'#3dd6a8','#1c8767')))
L.append(('b1',s+relief(cruz(218,200,66,17),'#ff8a3d','#b4531a',5),'1. C de Conectados','a letra C é o próprio sinal'))
# 2 elos em cruz
bg('b2','#fff3df','#f6d9ae')
V='<rect x="152" y="58" width="96" height="284" rx="48" fill="none" stroke="COL" stroke-width="25"/>'
H='<rect x="78" y="112" width="244" height="96" rx="48" fill="none" stroke="COL" stroke-width="25"/>'
cv=('#0f8b8d','#07504f');ch=('#f2784b','#a83f1f')
clip='<clipPath id="cp"><rect x="136" y="92" width="32" height="42"/><rect x="232" y="188" width="32" height="42"/></clipPath>'
L.append(('b2',relief(V,*cv)+relief(H,*ch)+clip+f'<g clip-path="url(#cp)">{V.replace("COL",cv[0])}</g>','2. Elos em cruz','dois elos presos formam a cruz'))
# 3 peixe
bg('b3','#2cc4d6','#0b86a8')
f=stroke('M336 272C268 150 128 84 58 200C128 316 268 250 336 128',24)
w=dot(122,200,14)+''.join(stroke(A(122,200,r,-a,a),16) for r,a in((38,44),(66,32),(93,17)))
L.append(('b3',relief(f,'#ffffff','#0a5f7c')+relief(w,'#ffe08a','#c08a1e',5),'3. Peixe com sinal','o peixe cristão, com Wi-Fi dentro'))
# 4 tomada no coracao
bg('b4','#ffeef0','#ffd0d3')
h=stroke('M200 334C120 278 68 226 68 160C68 112 102 80 140 80C168 80 190 96 200 122C210 96 232 80 260 80C298 80 332 112 332 160C332 226 280 278 200 334V262',23)
p=stroke('M179 188V158M221 188V158',13)+fill('M152 186h96a5 5 0 0 1 5 5v13C253 236 232 262 200 262S147 236 147 204v-13a5 5 0 0 1 5-5Z')
L.append(('b4',relief(h,'#f0476a','#a3213f')+relief(p,'#2b3a67','#17203d',5),'4. Ligado na fonte','o fio forma o coração'))
# 5 roda
bg('b5','#ffffff','#e6ecf5')
s=''
for i,(c,d) in enumerate((('#ff6b5e','#b03a30'),('#ffab2e','#b87208'),('#7ccf4f','#4a8a28'),('#19b8a6','#0b7065'),('#2f8fe8','#195a99'),('#9a6bea','#5f3ca3'))):
    a=-90+60*i;q=lambda r,t:P(200,200,r,a+t)
    x0,y0=q(132,-24);x1,y1=q(132,24);x2,y2=q(38,0);hx,hy=q(134,0)
    s+=relief(stroke(f'M{x0:.1f} {y0:.1f}Q{x2:.1f} {y2:.1f} {x1:.1f} {y1:.1f}',21)+dot(hx,hy,19),c,d,5)
L.append(('b5',s+relief(cruz(200,200,70,17),'#2b3a67','#17203d',4),'5. Roda de jovens','todos juntos em volta da cruz'))
# 6 chama
bg('b6','#4a3a9c','#251a5e')
fl='M208 48C216 116 304 158 304 246C304 308 258 344 200 344C142 344 96 308 96 246C96 200 122 174 138 140C148 162 158 172 171 178C164 132 180 84 208 48Z'
s=''
for k,ty,c,d in((1,0,'#ff5a4e','#a82a35'),(.72,-13,'#ff9a3c','#c55c1c'),(.45,-26,'#ffd95a','#d1952a')):
    s+=relief(fill(fl).replace('<path',f'<path transform="translate(200 {344+ty}) scale({k}) translate(-200 -344)"'),c,d,5)
L.append(('b6',s+relief(cruz(200,277,58,14),'#7a2a1c','#7a2a1c',1),'6. Chama em ondas','fogo que se espalha como sinal'))
defs='<defs>'+''.join(G.values())+'<filter id="sh" filterUnits="userSpaceOnUse" x="0" y="0" width="400" height="420"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#123" flood-opacity=".26"/></filter></defs>'
cells=''
for b,c,t,d in L:
    sc={'b5':1.03}.get(b,.92)
    u=f'<svg viewBox="0 0 400 400"><circle cx="200" cy="200" r="200" fill="url(#{b})"/><g transform="translate(200 197) scale({sc}) translate(-200 -200)">{c}</g></svg>'
    cells+=f'<div class="c"><div class="big">{u}</div><div class="r"><div class="sm">{u}</div><div><b>{t}</b><p>{d}</p></div></div></div>'
css=open('ideias.html').read().split('<style>')[1].split('</style>')[0]
open('ideias2.html','w').write(f'<meta charset=utf8><style>{css}</style><svg width=0 height=0 style="position:absolute">{defs}</svg><div class=g>{cells}</div>')
