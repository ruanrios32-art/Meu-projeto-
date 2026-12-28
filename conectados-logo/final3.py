# uso: python3 final3.py fredoka-600.woff2
import sys,base64
from ideias3 import *
CR2='M194.5 253h11v17h14v11h-14v37h-11v-37h-14v-11h14Z'
T2=f'<path fill="COL" fill-rule="evenodd" d="{TD}{CR2}"/>'
s=ondas(onda,[('url(#grad)','#2b3c9c')]*3)+rel(LV+T2,'#f4f6fb','#8f9bb8',5)
d=defs.replace('<circle cx="200" cy="200" r="200"/>','<rect width="400" height="400"/>')
f=base64.b64encode(open(sys.argv[1],'rb').read()).decode()
def w(n,b): open(n+'.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" style="isolation:isolate">{d}{b}</svg>')
g=lambda y,k:f'<g transform="translate(200 {y}) scale({k}) translate(-200 -205)">{s}</g>'
w('nova-perfil',couro('#2a3550')+g(200,.92))
w('nova-simbolo',g(200,1))
w('nova-nome',couro('#2a3550')+g(158,.76)+f'<style>@font-face{{font-family:Fr;src:url(data:font/woff2;base64,{f})}}text{{font-family:Fr;font-weight:600;text-anchor:middle}}</style><text x="200" y="334" font-size="56" fill="#f4f6fb">Conectados</text><text x="203" y="364" font-size="19" letter-spacing="6" fill="#4fd3ec">JOVENS</text>')
