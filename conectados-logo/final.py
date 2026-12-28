import math,sys,base64
CX,CY=200,252
def leaf(x,y,ang,L,W,a,b,side):
    full=f'M0 0C{W} {-L*.28} {W*.85} {-L*.72} 0 {-L}C{-W*.85} {-L*.72} {-W} {-L*.28} 0 0Z'
    half=f'M0 0C{W} {-L*.28} {W*.85} {-L*.72} 0 {-L}Z'
    t=lambda dy:f'transform="translate({x:.1f} {y+dy:.1f}) rotate({ang:.1f})"'
    o=''.join(f'<path {t(i*.6)} d="{full}" fill="{side}"/>' for i in range(5,0,-1))
    return o+f'<path {t(0)} d="{full}" fill="{a}"/><path {t(0)} d="{half}" fill="{b}"/>'
def copa(p):
    o=''
    for (r,n,s),c in zip(((46,5,56),(94,9,54),(142,13,53)),p):
        for i in range(n):
            a=-s+2*s*i/(n-1);q=math.radians(a)
            o+=leaf(CX+r*math.sin(q),CY-r*math.cos(q),a,37,14.5,*c)
    return o
TR='M189 262C187 250 181 241 170 234L175 228C184 232 190 237 194 243C196 236 197 228 197 220H203C203 228 204 236 206 243C210 237 216 232 225 228L230 234C219 241 213 250 211 262C211 284 232 298 290 303V309C250 305 216 309 200 324C184 309 150 305 110 309V303C168 298 189 284 189 262Z'
BK='M104 313C148 309 184 314 200 331C216 314 252 309 296 313V321C252 317 217 322 200 340C183 322 148 317 104 321Z'
def rel(d,f,s,n=8):
    p=lambda c,i:f'<path transform="translate(0 {i*.6})" d="{d}" fill="{c}" stroke="{c}" stroke-width="2.5" stroke-linejoin="round"/>'
    return ''.join(p(s,i) for i in range(n,0,-1))+p(f,0)
def simb(k):
    return f'<g filter="url(#sh)">{copa(k["c"])}</g><g filter="url(#sh)">{rel(BK,*k["b"])}{rel(TR,*k["t"])}</g>'
T={'creme':dict(bg=('#fffaf0','#efe3cb'),txt='#7a4a2b',sub='#0f8b82',t=('#7f4e2d','#4d2c17'),b=('#0f8b82','#07504e'),
   c=(('#5fd0b4','#3dbd9f','#1f8570'),('#2bb5a3','#17a090','#0a665d'),('#128a83','#0b7570','#07504e'))),
 'turquesa':dict(bg=('#1fb9cf','#0a7c97'),txt='#fffaf0',sub='#d9fbe8',t=('#fff6e4','#c9b48e'),b=('#ffd98a','#c4954a'),
   c=(('#ffffff','#e4fbf3','#0a5f73'),('#e2fbe9','#c0f3d6','#0a5f73'),('#bff3d2','#97e8bd','#0a5f73')))}
SH='<filter id="sh" filterUnits="userSpaceOnUse" x="0" y="0" width="400" height="420"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#123" flood-opacity=".24"/></filter>'
def svg(k,w,h,body,bg=True):
    a,b=k['bg']
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}"><defs>{SH}<radialGradient id="bg" cx=".5" cy=".38" r=".75"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{b}"/></radialGradient></defs>'+(f'<rect width="{w}" height="{h}" fill="url(#bg)"/>' if bg else '')+body+'</svg>'
font=base64.b64encode(open(sys.argv[1],'rb').read()).decode()
for n,k in T.items():
    s=simb(k)
    open(f'perfil-{n}.svg','w').write(svg(k,400,400,f'<g transform="translate(200 200) scale(1.08) translate(-200 -210)">{s}</g>'))
    open(f'simbolo-{n}.svg','w').write(svg(k,400,400,s and f'<g transform="translate(0 -10)">{s}</g>',False))
    st=f'<style>@font-face{{font-family:Fr;src:url(data:font/woff2;base64,{font})}}text{{font-family:Fr;font-weight:600;text-anchor:middle}}</style>'
    open(f'nome-{n}.svg','w').write(svg(k,400,400,st+f'<g transform="translate(200 158) scale(.88) translate(-200 -210)">{s}</g><text x="200" y="334" font-size="58" fill="{k["txt"]}">Conectados</text><text x="203" y="364" font-size="19" letter-spacing="6" fill="{k["sub"]}">JOVENS</text>'))
