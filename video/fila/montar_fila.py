# Legenda karaokê (legendas-fila.ass) + montagem final do vídeo
import json, re, subprocess, sys
TJ=json.load(open('../../audio/fila/tempos-fila-rapida.json')); P=TJ['palavras']; DUR=TJ['total']
def ts(x): h=int(x//3600); m=int(x%3600//60); s=x%60; return f"{h}:{m:02d}:{s:05.2f}"
COR={'Narrador':'&H0000E1FF','Mae':'&H00F0B8E0','Sonho':'&H00D8EC9F'}   # amarelo, lilás, verde-água (BGR)
# grupos de 1 a 3 palavras, quebrando em pontuação e troca de voz
grupos=[]; g=[]
for i,w in enumerate(P):
    g.append(i); fim=re.search(r'[.,?!:]["”]?$',w['p']) or w['p'].endswith('",')
    prox=P[i+1] if i+1<len(P) else None
    chars=sum(len(P[j]['p']) for j in g)
    if fim or len(g)==3 or prox is None or prox['quem']!=w['quem'] or (prox and chars+len(prox['p'])>15): grupos.append(g); g=[]
L=[]
for gi,g in enumerate(grupos):
    fim_g=min(P[g[-1]]['fim']+0.35, P[grupos[gi+1][0]]['ini'] if gi+1<len(grupos) else DUR)
    for k,i in enumerate(g):
        a=P[i]['ini']; b=P[g[k+1]]['ini'] if k+1<len(g) else fim_g
        txt=' '.join((('{\\c'+COR[P[j]['quem']]+'}') if j==i else '{\\c&H00FFFFFF}')+P[j]['p'].upper().replace('"','') for j in g)
        pop='{\\fscx108\\fscy108\\t(0,90,\\fscx100\\fscy100)}' if k==0 else ''
        L.append(f"Dialogue: 0,{ts(a)},{ts(b)},K,,0,0,0,,{pop}{txt}")
cab="""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: K,Inter Black,96,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,9,4,2,60,60,350,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
open('legendas-fila.ass','w').write(cab+'\n'.join(L)+'\n'); print(len(grupos),'grupos')
if len(sys.argv)>1 and sys.argv[1]=='montar':
    vf=("subtitles=legendas-fila.ass,"
        "drawtext=fontfile=/usr/share/fonts/opentype/inter/Inter-Bold.otf:text='@dudu.aventuras_':x=w-tw-36:y=48:fontsize=34:fontcolor=white@0.55:shadowcolor=black@0.25:shadowx=2:shadowy=2")
    af=("[1:a]aformat=sample_rates=48000:channel_layouts=mono,volume=1.0,asplit=2[v][vk];"
        "[2:a]aformat=sample_rates=48000:channel_layouts=mono,volume=0.16[m];"
        "[m][vk]sidechaincompress=threshold=0.03:ratio=3:attack=40:release=500[md];"
        "[3:a]aformat=sample_rates=48000:channel_layouts=mono,volume=0.8[fx];"
        "[v][md][fx]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aformat=channel_layouts=stereo[a]")
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','mudo-fila.mp4','-i','../../audio/fila/trilha-voz-fila-rapida.wav','-i','musica-fila.wav','-i','sfx-fila.wav',
        '-filter_complex',f"[0:v]{vf}[vo];{af}",'-map','[vo]','-map','[a]','-c:v','libx264','-preset','slow','-crf','23','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000',
        '-t',str(DUR),'-movflags','+faststart','a-fila-dos-sonhos.mp4'],check=True)
    print('vídeo pronto')
