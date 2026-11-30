# A Fila dos Sonhos: monta a trilha (narrador + mãe + sonho + frase extra), alinha cada palavra ao texto do roteiro
# e gera tempos-fila.json (palavras com início/fim e quem fala) para a legenda karaokê e as cenas.
import os, re, json, wave, difflib, subprocess, numpy as np
from faster_whisper import WhisperModel
os.chdir(os.path.dirname(os.path.abspath(__file__)))
SR=48000
def carregar(p):
    subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-ac','1','-ar',str(SR),'/tmp/_f.wav'],check=True)
    w=wave.open('/tmp/_f.wav'); return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
M=WhisperModel('small',device='cpu',compute_type='int8')
def palavras(x):
    a16=x[::3]  # 48k -> 16k
    segs,_=M.transcribe(a16,language='pt',word_timestamps=True)
    return [(w.word.strip(),w.start,w.end) for s in segs for w in s.words]
norm=lambda s: re.sub(r'[^a-z0-9à-ú]','',s.lower())
def alinhar(ww,texto):
    # troca as palavras reconhecidas pelas palavras certas do roteiro, mantendo os tempos
    ref=texto.split(); a=[norm(w[0]) for w in ww]; b=[norm(r) for r in ref]
    sm=difflib.SequenceMatcher(None,a,b,autojunk=False); out=[]
    for op,i1,i2,j1,j2 in sm.get_opcodes():
        if op=='equal' or (op=='replace' and i2-i1==j2-j1):
            for k in range(j2-j1): out.append((ref[j1+k],ww[i1+k][1],ww[i1+k][2]))
        elif op in('replace','insert'):
            t0=ww[i1][1] if i1<len(ww) else ww[-1][2]; t1=ww[i2-1][2] if i2>i1 else t0+0.3*(j2-j1); n=j2-j1
            for k in range(n): out.append((ref[j1+k],t0+(t1-t0)*k/n,t0+(t1-t0)*(k+1)/n))
    return out
R=open('../../roteiros/fila-dos-sonhos/falas-e-codigo.md').read()
falas=[(q.strip(),t.strip()) for q,t in re.findall(r'^(NARRADOR|MÃE|SONHO): (.+)$',R,re.M)]
narr_txt=' '.join(t for q,t in falas if q=='NARRADOR'); sonho_txt=[t for q,t in falas if q=='SONHO']; mae_txt=[t for q,t in falas if q=='MÃE'][0]
EXTRA='E entrou de volta no peito da minha mãe.'
narr=carregar('brutos/narrador.wav'); extra=carregar('brutos/narrador-frase-extra.wav'); sonho=carregar('brutos/sonho.wav'); mae=carregar('brutos/mae.wav')
# o narrador pulou a frase extra: tira do texto de referência para alinhar
nw=alinhar(palavras(narr),narr_txt.replace(EXTRA+' ',''))
def corte_apos(frase):   # tempo do fim da última palavra da frase no narrador
    alvo=[norm(x) for x in frase.split()]; L=len(alvo)
    for i in range(len(nw)-L+1):
        if [norm(w[0]) for w in nw[i:i+L]]==alvo: return i+L-1
    raise SystemExit('não achei: '+frase)
pontos=[('diz sempre a mesma coisa.','mae',None),('Sônia é a minha mãe.','sonho',0),('quando ela tinha desistido.','sonho',1),('Ela se arrependeu?','sonho',2),('Andou a rua inteira.','extra',None)]
idx=[corte_apos(p[0]) for p in pontos]
# trechos do áudio do sonho (pausas de ~1,5 s)
sonho_trechos=[(0.0,3.35),(4.95,8.75),(10.5,18.73)]
pedacos=[]; ini=0.0; ini_i=0
def add(audio,a,b,quem,ws,gap_antes=0.0):
    pedacos.append((audio[int(a*SR):int(b*SR)],quem,[(w,s-a,e-a) for w,s,e in ws],gap_antes))
for (frase,tipo,k),i in zip(pontos,idx):
    fim=min(nw[i][2]+0.15,(nw[i+1][1]-0.02) if i+1<len(nw) else 1e9)
    add(narr,ini,fim,'Narrador',[w for w in nw[ini_i:i+1]])
    if tipo=='mae': x=mae; ws=alinhar(palavras(x),mae_txt); add(x,0,len(x)/SR,'Mae',ws,0.35)
    if tipo=='sonho':
        a,b=sonho_trechos[k]; x=sonho[int(a*SR):int(b*SR)]; ws=alinhar(palavras(x),sonho_txt[k]); add(x,0,len(x)/SR,'Sonho',ws,0.35)
    if tipo=='extra': x=extra; ws=alinhar(palavras(x),EXTRA); add(x,0,len(x)/SR,'Narrador',ws,0.25)
    ini=max(fim,nw[i+1][1]-0.12) if i+1<len(nw) else fim; ini_i=i+1
    pedacos[-1]=pedacos[-1][:3]+(pedacos[-1][3],); 
add(narr,ini,len(narr)/SR,'Narrador',[w for w in nw[ini_i:]])
# junta tudo
t=0.6; total_audio=[]; PAL=[]
saida=np.zeros(int(200*SR),np.float32)
for k,(x,quem,ws,gap) in enumerate(pedacos):
    if k>0 and pedacos[k-1][1]!=quem: t+=0.35
    t+=gap; i=int(t*SR); saida[i:i+len(x)]+=x
    for w,s,e in ws: PAL.append(dict(p=w,ini=round(t+s,3),fim=round(t+e,3),quem=quem))
    t+=len(x)/SR
fim_total=t+0.5; saida=saida[:int((fim_total+9)*SR)]
pk=np.abs(saida).max(); saida=saida/pk*0.9
w=wave.open('trilha-voz-fila.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((saida*32767).astype(np.int16).tobytes()); w.close()
json.dump({"palavras":PAL,"fim_fala":round(fim_total,2),"total":round(fim_total+9,2)},open('tempos-fila.json','w'),ensure_ascii=False,indent=0)
print('palavras',len(PAL),'fim da fala',round(fim_total,2))
for q in ('Mae','Sonho'): print(q,[ (p['p'],p['ini']) for p in PAL if p['quem']==q][:4])
print(' '.join(p['p'] for p in PAL)[:400],'...')
