import math
def ends(R,s,cy): 
    a=math.radians(s); return 200-R*math.sin(a),200+R*math.sin(a),cy-R*math.cos(a)
W=((212,49,284,41),(159,45,303,38),(101,41,312,35))
def onda(i):
    R,s,cy,w=W[i];a,b,y=ends(R,s,cy)
    return f'<path d="M{a:.1f} {y:.1f}A{R} {R} 0 0 1 {b:.1f} {y:.1f}" fill="none" stroke="COL" stroke-width="{w}" stroke-linecap="round"/>'
def folha(i): # onda com pontas de folha
    R,s,cy,w=W[i];h=w/2+1;s+=13;p=lambda r,a:f'{200+r*math.sin(math.radians(a)):.1f} {cy-r*math.cos(math.radians(a)):.1f}'
    k=s-27
    return f'<path fill="COL" d="M{p(R-7,-s)}Q{p(R+h+3,-s+5)} {p(R+h,-k)}A{R+h} {R+h} 0 0 1 {p(R+h,k)}Q{p(R+h+3,s-5)} {p(R-7,s)}Q{p(R-h-2,s-7)} {p(R-h,k)}A{R-h} {R-h} 0 0 0 {p(R-h,-k)}Q{p(R-h-2,-s+7)} {p(R-7,-s)}Z"/>'
TD='M170 247Q200 233 230 247C225 284 236 312 270 330C240 326 214 329 200 342C186 329 160 326 130 330C164 312 175 284 170 247Z'
CR='M196 262h8v13h12v8h-12v27h-8v-27h-12v-8h12Z'
TR=f'<path fill="COL" d="{TD}"/>'; TC=f'<path fill="COL" fill-rule="evenodd" d="{TD}{CR}"/>'
LV='<path fill="COL" d="M121 337C156 332 187 336 200 349C213 336 244 332 279 337V344C246 341 215 345 200 358C185 345 154 341 121 344Z"/>'
def rel(s,f,d,n=8,flt='bv'):
    return '<g filter="url(#sh)">'+''.join(f'<g transform="translate(0 {i})">{s.replace("COL",d)}</g>' for i in range(n,0,-1))+f'<g filter="url(#{flt})">{s.replace("COL",f)}</g></g>'
def lg(n,*c): return f'<linearGradient id="{n}" gradientUnits="userSpaceOnUse" x1="50" y1="60" x2="350" y2="340">'+''.join(f'<stop offset="{i/(len(c)-1):.2f}" stop-color="{x}"/>' for i,x in enumerate(c))+'</linearGradient>'
D=lg('ouro','#fbe7a8','#d9a441','#fff0bd','#c98f2e','#f2cf7a')+lg('grad','#19d3e6','#4f8dff','#a56bff')+lg('verde','#2ee0cf','#35c46a')
base='#0b8fa5'
def couro(c,seed=3): return f'<g clip-path="url(#ci)"><rect width="400" height="400" fill="{c}"/><rect width="400" height="400" filter="url(#couro)" style="mix-blend-mode:soft-light;opacity:.6"/><rect width="400" height="400" fill="url(#luz)"/></g>'
def liso(c): return f'<g clip-path="url(#ci)"><rect width="400" height="400" fill="{c}"/><rect width="400" height="400" fill="url(#luz)"/></g>'
def ondas(f,cs): return ''.join(rel(f(i),*cs[i]) for i in range(3))
def neon(s,c,w): return f'<g filter="url(#glow)">{s.replace("COL",c)}</g>'
def contorno(i,c):
    R,st,cy,w=W[i];a,b,y=ends(R,st,cy);h=w/2-3;q=math.radians(st);sn,cs=math.sin(q),math.cos(q)
    p=lambda r,g:f'{200+g*r*sn:.1f} {cy-r*cs:.1f}'
    return f'<path fill="none" stroke="{c}" stroke-width="6" stroke-linejoin="round" d="M{p(R+h,-1)}A{R+h} {R+h} 0 0 1 {p(R+h,1)}A{h} {h} 0 0 1 {p(R-h,1)}A{R-h} {R-h} 0 0 0 {p(R-h,-1)}A{h} {h} 0 0 1 {p(R+h,-1)}Z"/>'
t=('#22d0e6','#0d7f92')
nl=''.join(contorno(i,'#3fe6ff') for i in range(3)); nt=f'<path d="{TD}" fill="none" stroke="#ffd58a" stroke-width="5" stroke-linejoin="round"/><path d="M121 341C156 336 187 340 200 353C213 340 244 336 279 341" fill="none" stroke="#ffd58a" stroke-width="5" stroke-linecap="round"/>'
L=[(couro('#efe4d0'),ondas(onda,[t]*3)+rel(LV+TR,'#8a5a3a','#54331d',5),'1. Couro claro','a mesma logo, clara e leve'),
(couro('#0e5a66'),ondas(onda,[('url(#ouro)','#80561a')]*3)+rel(LV+TR,'#fff4dd','#b39c74',5),'2. Dourada','ondas de ouro no couro petróleo'),
(couro('#2a3550'),ondas(onda,[('url(#grad)','#2b3c9c')]*3)+rel(LV+TC,'#f4f6fb','#8f9bb8',5),'3. Degradê com cruz','cruz vazada dentro do tronco'),
(couro('#f3ecd9'),ondas(folha,[('url(#verde)','#0f7a5c')]*3)+rel(LV+TR,'#7f4e2d','#4d2c17',5),'4. Ondas em folha','as pontas afinam como folha'),
(couro('#123841'),f'<g filter="url(#glow)">{nl}{nt}</g><g stroke-opacity=".85">{nl.replace("#3fe6ff","#e6fcff").replace(chr(34)+"6"+chr(34),chr(34)+"2"+chr(34))}{nt.replace("#ffd58a","#fff6e0").replace(chr(34)+"5"+chr(34),chr(34)+"1.8"+chr(34))}</g>','5. Neon','o contorno aceso, como letreiro'),
(couro('#19b3c8'),ondas(onda,[('#ffffff','#0c7486'),('#fff3cf','#0c7486'),('#ffd873','#a9781c')])+rel(LV+TR,'#ffffff','#0c7486',5),'6. Cores invertidas','fundo turquesa, ondas claras')]
defs=f'''<defs>{D}<clipPath id="ci"><circle cx="200" cy="200" r="200"/></clipPath>
<radialGradient id="luz" cx=".4" cy=".25" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></radialGradient>
<filter id="couro" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="turbulence" baseFrequency=".13" numOctaves="3" seed="8"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.6 0 0 0 0"/><feDiffuseLighting surfaceScale="2.6" diffuseConstant="1" lighting-color="#fff"><feDistantLight azimuth="235" elevation="42"/></feDiffuseLighting><feColorMatrix values="1.5 0 0 0 -.48 0 1.5 0 0 -.48 0 0 1.5 0 -.48 0 0 0 0 1"/></filter>
<filter id="bv" filterUnits="userSpaceOnUse" x="0" y="0" width="400" height="420" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="2" result="b"/><feSpecularLighting in="b" surfaceScale="3" specularConstant=".55" specularExponent="16" lighting-color="#fff" result="s"><feDistantLight azimuth="240" elevation="38"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="s2"/></feMerge></filter>
<filter id="sh" filterUnits="userSpaceOnUse" x="0" y="0" width="400" height="420"><feDropShadow dx="2" dy="8" stdDeviation="6" flood-color="#000" flood-opacity=".42"/></filter>
<filter id="glow" filterUnits="userSpaceOnUse" x="-20" y="-20" width="440" height="440" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="13" result="a"/><feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b"/><feMerge><feMergeNode in="a"/><feMergeNode in="a"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>'''
cells=''
for b,c,t,d in L:
    u=f'<svg viewBox="0 0 400 400" style="isolation:isolate">{b}<g transform="translate(200 200) scale(.92) translate(-200 -205)">{c}</g></svg>'
    cells+=f'<div class="c"><div class="big">{u}</div><div class="r"><div class="sm">{u}</div><div><b>{t}</b><p>{d}</p></div></div></div>'
css=open('ideias.html').read().split('<style>')[1].split('</style>')[0]
open('ideias3.html','w').write(f'<meta charset=utf8><style>{css}</style><svg width=0 height=0 style="position:absolute">{defs}</svg><div class=g>{cells}</div>')
