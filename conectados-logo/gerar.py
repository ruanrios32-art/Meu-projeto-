import math
CX,CY=200,250
def pt(r,a,cy=CY): a=math.radians(a); return CX+r*math.sin(a),cy-r*math.cos(a)
def arc(r,s,cy=CY):
    x0,y0=pt(r,-s,cy);x1,y1=pt(r,s,cy); return f'M{x0:.1f} {y0:.1f}A{r} {r} 0 0 1 {x1:.1f} {y1:.1f}'
def stroke(d,w,extra=''): return f'<path d="{d}" fill="none" stroke="COL" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {extra}/>'
def fill(d): return f'<path d="{d}" fill="COL"/>'
def leaf(x,y,ang,L,W):
    return f'<path transform="translate({x:.1f} {y:.1f}) rotate({ang:.1f})" d="M0 0C{W} {-L*.3} {W*.8} {-L*.75} 0 {-L}C{-W*.8} {-L*.75} {-W} {-L*.3} 0 0Z" fill="COL"/>'
def relief(s,face,side,depth=7):
    o='<g filter="url(#sh)">'
    for i in range(depth,0,-1): o+=f'<g transform="translate(0 {i})">{s.replace("COL",side)}</g>'
    return o+s.replace("COL",face)+'</g>'
def flat(s,c): return s.replace("COL",c)
TR=fill('M184 228Q200 219 216 228C214 264 228 290 288 302C250 299 216 303 200 320C184 303 150 299 112 302C172 290 186 264 184 228Z')
BOOK=stroke('M108 315C150 309 184 313 200 330C216 313 250 309 292 315',7)
G={}
def grad(n,a,b): G[n]=f'<linearGradient id="{n}" gradientUnits="userSpaceOnUse" x1="80" y1="80" x2="320" y2="330"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient>'
def bg(n,a,b): G[n]=f'<radialGradient id="{n}" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{b}"/></radialGradient>'
logos=[]
# 1 folhas nas pontas
bg('b1','#17525a','#08242b');grad('g1','#3fe3f2','#35d07f')
s=''.join(stroke(arc(r,50),24) for r in(62,106,150))
L=''
for r in(62,106,150):
    for q in(-1,1):
        x,y=pt(r,50*q); L+=leaf(x-q*4,y-4,q*138,46,17)
logos.append(('b1',relief(s,'url(#g1)','#0d7f80')+relief(L,'#8be36a','#3f8f3a',5)+relief(TR+BOOK,'#f3ead7','#a8946f',5),'1. Wi-Fi que brota','folhas nas pontas das ondas'))
# 2 ondas de folhas
bg('b2','#fffaf0','#efe3cb');grad('g2','#18a999','#0b6e6a')
s=''
for r,n in((64,5),(108,9),(152,13)):
    for i in range(n):
        a=-54+108*i/(n-1); x,y=pt(r-17,a); s+=leaf(x,y,a,38,12.5)
logos.append(('b2',relief(s,'url(#g2)','#07504e',3)+relief(TR+BOOK,'#7a4a2b','#4d2c17',4),'2. Ondas de folhas','a copa é só folhinha'))
# 3 cruz
bg('b3','#3b2a78','#170f3a');grad('g3','#ffc65c','#ff6b6b')
s=''.join(stroke(arc(r,50,226),23) for r in(70,111,152))
cr=fill('M190 186h20v26h26v19h-26C211 268 232 292 288 304C250 301 216 305 200 322C184 305 150 301 112 304C168 292 189 268 190 231h-26v-19h26Z')
logos.append(('b3',relief(s,'url(#g3)','#a63a58')+relief(cr+BOOK.replace('<path','<path transform="translate(0 2)"'),'#fff6e6','#b39bd0',5),'3. A cruz é o tronco','sinal saindo da cruz'))
# 4 jovem
bg('b4','#24c6d8','#0a7fa6')
s=''.join(stroke(arc(r,48,250),21) for r in(133,170)) 
p='<circle cx="200" cy="178" r="17" fill="COL"/>'+fill('M138 166C147 159 155 164 159 172C168 192 182 203 200 203C218 203 232 192 241 172C245 164 253 159 262 166C268 172 265 180 261 187C250 208 236 219 220 226C219 262 232 290 288 302C250 299 216 303 200 320C184 303 150 299 112 302C168 290 181 262 180 226C164 219 150 208 139 187C135 180 132 172 138 166Z')
logos.append(('b4',relief(s,'#ffffff','#0a5f80')+relief(p+BOOK,'#ffd75e','#c48a1c',5),'4. O jovem é a árvore','braços levantados, louvando'))
# 5 rede
bg('b5','#22303c','#0c141b');grad('g5','#5ff0ff','#8b7bff')
s='';N={}
for r,A in((66,(-48,0,48)),(110,(-50,-17,17,50)),(154,(-50,-25,0,25,50))):
    s+=stroke(arc(r,50),9); N[r]=[pt(r,a) for a in A]
def ln(a,b): return stroke(f'M{a[0]:.1f} {a[1]:.1f}L{b[0]:.1f} {b[1]:.1f}',6)
top=(200,232)
for n in N[66]: s+=ln(top,n)
for i,j in((0,0),(1,1),(1,2),(2,3)): s+=ln(N[66][i],N[110][j])
for i,j in((0,0),(1,1),(1,2),(2,2),(2,3),(3,4)): s+=ln(N[110][i],N[154][j])
for r,R in((66,13),(110,13),(154,14)):
    for x,y in N[r]: s+=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{R}" fill="COL"/>'
logos.append(('b5',relief(s,'url(#g5)','#3b4fa8',4)+relief(TR+BOOK,'#e9f1f7','#7d90a3',5),'5. Galhos em rede','cada bolinha é um jovem ligado'))
# 6 evolução da atual
bg('b6','#f4fbfc','#d3e9ee')
s=[stroke(arc(r,50),27) for r in(62,106,150)]
logos.append(('b6',''.join(relief(a,c,d) for a,c,d in zip(s,('#ffb02e','#19c3b2','#0a8fd6'),('#b87208','#0b7d73','#075c8c')))+relief(TR+BOOK,'#24384a','#0f1b26',5),'6. A atual, renovada','mesmo desenho, limpa e colorida'))
defs='<defs>'+''.join(G.values())+'<filter id="sh" filterUnits="userSpaceOnUse" x="0" y="0" width="400" height="420"><feDropShadow dx="0" dy="7" stdDeviation="6" flood-color="#000" flood-opacity=".32"/></filter></defs>'
cells=''
for b,c,t,d in logos:
    use=f'<svg viewBox="0 0 400 400"><circle cx="200" cy="200" r="200" fill="url(#{b})"/><g transform="translate(200 200) scale(1.12) translate(-200 -{212 if b!="b4" else 206})">{c}</g></svg>'
    cells+=f'<div class="c"><div class="big">{use}</div><div class="r"><div class="sm">{use}</div><div><b>{t}</b><p>{d}</p></div></div></div>'
open('ideias.html','w').write(f'''<meta charset=utf8><style>body{{margin:0;width:1080px;background:#fff;font-family:Poppins,Montserrat,"DejaVu Sans",sans-serif;color:#17242e}}
.g{{display:grid;grid-template-columns:1fr 1fr;gap:44px 40px;padding:44px 50px}}.big svg{{width:430px;display:block;margin:auto}}.r{{display:flex;gap:16px;align-items:center;margin:18px 0 0 24px}}.sm svg{{width:64px;display:block}}b{{font-size:25px}}p{{margin:3px 0 0;font-size:19px;color:#51626f}}</style><svg width=0 height=0 style="position:absolute">{defs}</svg><div class=g>{cells}</div>''')
