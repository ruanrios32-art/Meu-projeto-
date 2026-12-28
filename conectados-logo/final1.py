# uso: python3 final1.py fredoka-600.woff2
import sys,base64
from ideias3 import *
s=ondas(onda,[('#22d0e6','#0d7f92')]*3)+rel(LV+TR,'#8a5a3a','#54331d',5)
d=defs.replace('<circle cx="200" cy="200" r="200"/>','<rect width="400" height="400"/>')
f=base64.b64encode(open(sys.argv[1],'rb').read()).decode()
def w(n,b): open(n+'.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" style="isolation:isolate">{d}{b}</svg>')
g=lambda y,k:f'<g transform="translate(200 {y}) scale({k}) translate(-200 -205)">{s}</g>'
w('claro-perfil',couro('#efe4d0')+g(200,.92))
w('claro-simbolo',g(200,1))
w('claro-nome',couro('#efe4d0')+g(158,.76)+f'<style>@font-face{{font-family:Fr;src:url(data:font/woff2;base64,{f})}}text{{font-family:Fr;font-weight:600;text-anchor:middle}}</style><text x="200" y="334" font-size="56" fill="#6f452a">Conectados</text><text x="203" y="364" font-size="19" letter-spacing="6" fill="#0b8296">JOVENS</text>')
