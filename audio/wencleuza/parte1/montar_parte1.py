# Wencleuza e Higlobento, parte 1: corta as falas, monta a trilha na ordem do roteiro, gera tempos e amplitude da boca
import subprocess, json, difflib, re, numpy as np, wave
from faster_whisper import WhisperModel
SR=48000
def ler(f):
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.float32).copy()

VOZES=['narrador','wencleuza','cavalo','higlobento']
A={v:ler(f'brutos/{v}.wav') for v in VOZES}
CORTES={}
for l in open('cortes.txt'):
    if ':' in l and not l.startswith('#'):
        k,v=l.split(':',1); CORTES[k.strip()]=eval('['+v.strip()+']')
TXT={}; cur=None; dentro=False; k=0
for l in open('../../../roteiros/wencleuza/parte1.md').read().split('## O CÓDIGO')[0].splitlines():
    if l.startswith('### '): cur=VOZES[k]; k+=1; TXT[cur]=[]
    elif l.startswith('```') and cur: dentro=not dentro
    elif cur and dentro and l.strip(): TXT[cur].append(l.strip())
for v in VOZES: assert len(TXT[v])==len(CORTES[v]),(v,len(TXT[v]),len(CORTES[v]))
N,W,C,H='narrador','wencleuza','cavalo','higlobento'
def ev(n,p): return ('ev',n,p)
ORDEM=[ev('abertura',0),ev('titulo',0.3),(N,0,3.6),ev('bosque',0.5),(N,1,0.6),ev('carinho',0.4),(W,0,0.6),ev('acorda',0.8),(C,0,1.2),
 ev('susto',0.3),(W,1,0.2),ev('corre',0.3),(N,2,0.5),ev('chao',0.3),(W,2,0.6),(H,0,0.5),
 ev('piquenique',0.9),(N,3,0.7),(H,1,0.7),(W,3,0.5),(H,2,0.6),(W,4,0.5),ev('coqueiros',0.2),(H,3,0.3),(W,5,0.9),(H,4,0.6),
 ev('pisca',1.2),(N,4,0.8)]
QUEM={'narrador':'Narrador','wencleuza':'Wencleuza','cavalo':'Cavalo','higlobento':'Higlobento'}
EFEITO={}
m=WhisperModel('small',device='cpu',compute_type='int8')
def alinhar(ww,texto):
    alvo=texto.split(); a=[re.sub(r'\W','',w['p'].lower()) for w in ww]; b=[re.sub(r'\W','',x.lower()) for x in alvo]
    out=[]; sm=difflib.SequenceMatcher(None,a,b,autojunk=False)
    for op,i1,i2,j1,j2 in sm.get_opcodes():
        if op in('equal','replace'):
            ini=ww[i1]['ini'] if i1<len(ww) else ww[-1]['fim']; fim=ww[i2-1]['fim'] if i2>i1 else ini+0.3; n=j2-j1
            for k in range(n): out.append({'p':alvo[j1+k],'ini':ini+(fim-ini)*k/n,'fim':ini+(fim-ini)*(k+1)/n})
        elif op=='insert':
            ini=ww[i1-1]['fim'] if i1>0 else ww[0]['ini']
            for k in range(j2-j1): out.append({'p':alvo[j1+k],'ini':ini,'fim':ini+0.15})
    return out
trilha=[]; pos=0.0; palavras=[]; falas=[]; eventos={}; porvoz={}
for it in ORDEM:
    if it[0]=='ev': pos+=it[2]; eventos[it[1]]=round(pos,3); continue
    voz,n,pausa=it
    a,b=CORTES[voz][n]; x=A[voz][int(a*SR):(int(b*SR) if b else None)]
    e=np.abs(x)>0.01; i0=max(0,np.argmax(e)-int(0.04*SR)); i1=len(x)-max(0,np.argmax(e[::-1])-int(0.08*SR)); x=x[i0:i1]
    if (voz,n) in EFEITO: x=EFEITO[(voz,n)](x)
    else: x=x/max(1e-6,np.abs(x).max())*0.45
    pos+=pausa
    trilha.append((pos,x)); porvoz.setdefault(QUEM[voz],[]).append((pos,x))
    seg,_=m.transcribe(x[::3].astype(np.float32),language='pt',word_timestamps=True)
    ww=[{'p':w.word.strip(),'ini':w.start,'fim':w.end} for s in seg for w in s.words]
    al=alinhar(ww,TXT[voz][n]) if ww else [{'p':t,'ini':0,'fim':len(x)/SR} for t in TXT[voz][n].split()]
    for w in al: palavras.append({'p':w['p'],'ini':round(pos+w['ini'],3),'fim':round(pos+w['fim'],3),'quem':QUEM[voz]})
    falas.append({'quem':QUEM[voz],'n':n,'ini':round(pos,3),'fim':round(pos+len(x)/SR,3)})
    pos+=len(x)/SR
fim=pos; eventos['continua']=round(fim+0.8,3); total=fim+5.0
palavras.sort(key=lambda w:w['ini'])
out=np.zeros(int(total*SR),np.float32)
for p,x in trilha: i=int(p*SR); out[i:i+len(x)]+=x
out*=0.9/np.abs(out).max()
w=wave.open('trilha-voz-parte1.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
json.dump({'palavras':palavras,'falas':falas,'eventos':eventos,'fim_fala':round(fim,2),'total':round(total,2)},open('tempos-parte1.json','w'),ensure_ascii=False,indent=0)
print('total',round(total,1),'falas',len(falas),'palavras',len(palavras)); print(eventos)
for i,f in enumerate(falas): print(i,f)
amp={}
for q,lst in porvoz.items():
    y=np.zeros(int(total*SR),np.float32)
    for p,x in lst: i=int(p*SR); y[i:i+len(x)]+=x
    fr=SR//30; nf=len(y)//fr; r=np.sqrt((y[:nf*fr].reshape(nf,fr)**2).mean(1)); r=np.clip(r/(np.percentile(r[r>0.005],95) if (r>0.005).any() else 1),0,1)
    amp[q]=[round(float(v),3) for v in r]
import os; os.makedirs('../../../video/wencleuza/parte1',exist_ok=True)
json.dump(amp,open('../../../video/wencleuza/parte1/amp-parte1.json','w'))
