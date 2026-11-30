# Deixa a fala mais rápida, no ritmo das referências (~3,6 palavras/s):
# encurta as pausas (0,16 s no meio da frase, 0,2 s na vírgula, 0,3 s no fim da frase) e acelera 6% sem mudar o tom.
import wave, json, subprocess, numpy as np
TEMPO=1.06
w=wave.open('trilha-voz-fila.wav'); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
J=json.load(open('tempos-fila.json')); P=J['palavras']
hop=sr//100; r=np.sqrt(np.convolve(x**2,np.ones(hop)/hop,'same'))[::hop]; sil=r<0.012
runs=[]; i=0
while i<len(sil):
    if sil[i]:
        j=i
        while j<len(sil) and sil[j]: j+=1
        runs.append((i/100,j/100)); i=j
    else: i+=1
def cap(a,b):
    fim=[w_ for w_ in P if a-0.25<=w_['fim']<=b+0.05]
    if any(w_['p'].rstrip('"”').endswith(('.','?','!')) for w_ in fim): return 0.30
    if any(w_['p'].rstrip('"”').endswith((',',':')) for w_ in fim): return 0.20
    return 0.16
cortes=[]   # (ini, fim) a remover
for a,b in runs:
    if a<0.5 or a>J['fim_fala']: continue
    c=cap(a,b)
    if b-a>c: m=(a+b)/2; cortes.append((m-(b-a-c)/2, m+(b-a-c)/2))
partes=[]; pos=0; fx=int(0.01*sr)
for a,b in cortes:
    partes.append(x[int(pos*sr):int(a*sr)]); pos=b
partes.append(x[int(pos*sr):])
y=partes[0]
for p in partes[1:]:
    if len(y)>fx and len(p)>fx:
        rampa=np.linspace(0,1,fx,dtype=np.float32); y=np.concatenate([y[:-fx], y[-fx:]*(1-rampa)+p[:fx]*rampa, p[fx:]])
    else: y=np.concatenate([y,p])
def mapa(t):
    rem=0
    for a,b in cortes:
        if t>=b: rem+=b-a
        elif t>a: rem+=t-a
    return (t-rem)/TEMPO
open_=wave.open('tmp-curta.wav','wb'); open_.setnchannels(1); open_.setsampwidth(2); open_.setframerate(sr); open_.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes()); open_.close()
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','tmp-curta.wav','-af',f'atempo={TEMPO}','-ar',str(sr),'-ac','1','trilha-voz-fila-rapida.wav'],check=True)
for w_ in P: w_['ini']=round(mapa(w_['ini']),3); w_['fim']=round(mapa(w_['fim']),3)
fim=mapa(J['fim_fala']); J.update(fim_fala=round(fim,2), total=round(fim+5.5,2))
json.dump(J,open('tempos-fila-rapida.json','w'),ensure_ascii=False)
import os; os.remove('tmp-curta.wav')
print('fala termina em',round(fim,1),'s; total',round(fim+5.5,1),'s;',round(len(P)/(fim-0.6),2),'palavras/s')
