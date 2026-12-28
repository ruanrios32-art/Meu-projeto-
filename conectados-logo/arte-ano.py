# uso: python3 arte-ano.py fredoka-600.woff2 fredoka-500.woff2
import sys,math,base64
from final import *
f5=base64.b64encode(open(sys.argv[2],'rb').read()).decode()
k=T['creme']
def fruta(r,a):
    q=math.radians(a);x=CX+r*math.sin(q);y=CY-r*math.cos(q)
    return f'<g transform="translate({x:.1f} {y:.1f})"><circle cy="1.8" r="7" fill="#b8472f"/><circle r="7" fill="#f2784b"/><circle cx="-2.2" cy="-2.4" r="2" fill="#ffc9a3"/></g>'
fr=''.join(fruta(*p) for p in((137,4.4),(137,-22),(137,22),(137,-48.6),(137,48.6),(89,-20),(89,20),(89,-47)))
arv=f'<g filter="url(#sh)">{copa(k["c"])}{fr}</g><g filter="url(#sh)">{rel(BK,*k["b"])}{rel(TR,*k["t"])}</g>'
def arte(nome,h,ty,sc,y0):
    # ty = altura do centro da arvore; y0 = linha de base de "2027"
    cy=ty+(CY-210)*sc
    ondas=''
    for r in ((640,800,960,1120) if h>1500 else ()):
        a=math.radians(50);x=r*math.sin(a);y=cy-r*math.cos(a)
        ondas+=f'<path d="M{540-x:.0f} {y:.0f}A{r} {r} 0 0 1 {540+x:.0f} {y:.0f}" fill="none" stroke="#17a090" stroke-opacity=".075" stroke-width="84" stroke-linecap="round"/>'
    def t(y,s,c,x,w=600,ls=0): return f'<text x="{540+ls/2}" y="{y}" font-size="{s}" font-weight="{w}" letter-spacing="{ls}" fill="{c}">{x}</text>'
    body=f'''<style>@font-face{{font-family:Fr;font-weight:600;src:url(data:font/woff2;base64,{font})}}@font-face{{font-family:Fr;font-weight:500;src:url(data:font/woff2;base64,{f5})}}text{{font-family:Fr;text-anchor:middle}}</style>{ondas}
<g transform="translate(540 {ty}) scale({sc}) translate(-200 -210)">{arv}</g>'''
    body+=t(y0,60,'#d9603a','2027',ls=16)+t(y0+76,62,'#0b7570','Ano do')+t(y0+186,118,'#7a4a2b','Aperfeiçoamento')
    body+=t(y0+268,37,'#5d4634','“Aquele que em vós começou a boa obra',500)+t(y0+316,37,'#5d4634','a aperfeiçoará até ao Dia de Jesus Cristo.”',500)
    body+=t(y0+372,31,'#0b7570','Filipenses 1:6')+t(y0+450,27,'#7a4a2b','CONECTADOS JOVENS',ls=6)
    open(nome+'.svg','w').write(svg(k,1080,h,body))
arte('ano-2027-post',1350,430,2.45,834)
arte('ano-2027-story',1920,640,2.7,1110)
