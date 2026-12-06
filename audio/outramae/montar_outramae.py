# O Casarão Cor-de-Rosa, parte 3 "A Outra Mãe": corta as falas, monta a trilha na ordem do roteiro, gera tempos e amplitude da boca
import subprocess, json, difflib, re, numpy as np, wave
from faster_whisper import WhisperModel
import parselmouth as pm
from parselmouth.praat import call
SR=48000
def ler(f):
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.float32).copy()
VOZES=['dudu','outramae','outropai','brinquedo1','brinquedo2','mae','pai']
A={v:ler(f'brutos/{v}.wav') for v in VOZES}
CORTES={'dudu':[(0,4.40),(5.0,8.50),(9.3,9.84),(10.4,12.66),(13.3,17.81),(18.68,20.63),(21.39,23.65),(24.4,25.42),(26.1,27.69),(28.3,29.70),(30.3,30.91),(31.4,32.32),
                (32.9,35.65),(36.3,37.15),(37.9,39.07),(39.6,40.50),(41.3,42.63),(43.4,50.11),(50.9,56.05),(56.4,57.83),(58.3,63.58),(64.3,None)],
        'outramae':[(0.9,4.15),(4.7,13.78),(14.85,17.2),(18.0,19.82),(20.5,22.84),(23.6,24.68),(25.3,27.84),(28.65,31.92),(32.5,36.78),(37.4,40.05),(40.71,47.81),(48.4,51.34),(51.9,55.33),(55.7,None)],
        'outropai':[(0,2.90),(4.2,7.09),(8.5,21.80),(22.9,25.43),(26.43,27.19),(28.3,33.37),(34.5,37.06),(38.15,39.77),(40.9,42.26),(43.1,None)],
        'brinquedo1':[(0,None)],'brinquedo2':[(0,None)],'mae':[(0,9.84),(10.8,None)],'pai':[(0.9,None)]}
TXT={'dudu':["Mãe? O que você tá fazendo aí essa hora da madrugada?","Você não é minha mãe... A minha mãe não tem esses bo...","Olá?","Meu pai não sabe tocar piano.",
  "Olha... me desculpa, mas ela me pediu pra te avisar que o jantar tá pronto.","Hahaha!","Hmm, tá uma delícia!","Pode me passar o molho?","Eu tô com muita sede.","Tem milkshake de manga?",
  "Lar?","Por mim?","Mas eu nem sabia que tinha outra mãe.","É sério?","Tipo esconde-esconde?","Que chuva?","Mas e a lama?",
  "Como você sabia?... Olha, eu adoraria brincar, mas acho que é melhor eu voltar pra minha outra mãe...","Não, minha outra outra mãe. Minha mãe número um... Tá na hora de ir pra cama.",
  "A lama...","Foi muito real, mãe. Mas você não era você, era minha outra mãe.","Você também tava no sonho, pai! E tava usando um pijama maneiríssimo, com um chinelo laranja!"],
 'outramae':["Chegou bem na hora do jantar, meu amor!","Bo... Bolinhas de gude? Eu sou a sua outra mãe, bobinho! Agora vai avisar o seu outro pai que o jantar tá pronto. Ele tá no escritório.",
  "Hahaha!","Tava com fome, não tava?","O trenzinho do molho já tá a caminho!","Qual é o pedido?","A gente tava esperando por você, Dudu!","Mas é fato que tem! Todo mundo tem!",
  "É claro! E depois que terminar de comer, eu tô louca pra gente brincar!","Isso, perfeito! E na chuva!","A gente faz tudo com lama! Bolinho de lama, máscara de lama... lama cura até coceira de urtiga!",
  "Mas eu sou a sua outra mãe!","Meu amor, eu já preparei tudo pra você.","Até logo."],
 'outropai':["Olá, Dudu! Fiz uma canção, quer ouvir?","Eu não toco piano... ele que me toca!",
  "Dudu, Dudu, chegou de Itaquera! O menino mais esperto que esta casa já espera! Achou o poço, achou o gato, achou a portinha também... Dudu, Dudu, igual a você não tem ninguém!",
  "Hmmm... quem tá com fome levanta a mão!","Hahaha!","Senhor, nós agradecemos, pois deu condições pra mamãe fazer esse lindo frangão!","É, isso aqui não era a mesma coisa sem você, querido.",
  "Aqui nós adoramos lama!","Vamos ver, dorminhoco.","Até logo."],
 'brinquedo1':["Olá, Dudu, olá!"],'brinquedo2':["E aí, garoto!"],
 'mae':["Bolinhas de gude no lugar dos olhos, é? Dudu, você só sonhou que se entupiu de frango. Agora toma pelo menos a sua vitamina.","Ei!... Se o Carlão quer o trabalho terminado, é melhor se apressar."],
 'pai':["Meu chinelo é azul! E vê se arruma essa lama mágica que você falou, porque eu tô com uma baita coceira bem na minha..."]}
D,OM,OP,B1,B2,M,P='dudu','outramae','outropai','brinquedo1','brinquedo2','mae','pai'
ORDEM=[(D,0,22.0,'cozinha'),(OM,0,1.0,'vira'),(D,1,0.6,None),(OM,1,0.4,None),
 (D,2,3.0,'escritorio'),(OP,0,0.5,None),(D,3,0.5,None),(OP,1,0.4,None),(OP,2,2.0,'luvas'),(D,4,0.9,None),(OP,3,0.5,None),(OP,4,0.4,None),(D,5,-0.7,None),
 (OP,5,3.0,'jantar'),(OM,2,0.5,None),(D,6,0.5,None),(OM,3,0.4,None),(D,7,0.5,None),(OM,4,0.4,None),(D,8,2.0,'trem'),(OM,5,0.4,None),(D,9,0.4,None),
 (D,10,2.4,'bolo'),(OM,6,0.4,None),(D,11,0.4,None),(OP,6,0.4,None),(D,12,0.4,None),(OM,7,0.4,None),(D,13,0.4,None),(OM,8,0.4,None),(D,14,0.4,None),(OM,9,0.4,None),
 (D,15,0.4,None),(D,16,1.8,'trovao'),(OP,7,0.4,None),(OM,10,0.4,None),(D,17,0.5,None),(OM,11,0.6,None),(D,18,0.5,None),(OM,12,0.4,None),(OP,8,0.4,None),
 (B1,0,3.4,'quarto'),(B2,0,0.4,None),(D,19,2.6,'lama'),(OM,13,1.2,'atelogo'),(OP,9,-0.5,None),
 (D,20,7.5,'manha'),(M,0,0.5,None),(D,21,0.5,None),(P,0,0.5,None),(M,1,-0.25,None)]
QUEM={'dudu':'Dudu','outramae':'OutraMae','outropai':'OutroPai','brinquedo1':'Brinq1','brinquedo2':'Brinq2','mae':'Mae','pai':'Pai'}
def manip(x,fpitch,dur):
    snd=pm.Sound(x.astype(np.float64),SR);m=call(snd,'To Manipulation',0.01,75,600);pt=call(m,'Extract pitch tier');k=call(pt,'Get number of points')
    pts=[(call(pt,'Get time from index',i),call(pt,'Get value at index',i)) for i in range(1,k+1)];call(pt,'Remove points between',0,snd.duration)
    med=float(np.median([f for _,f in pts])) if pts else 200
    for tt,f in pts: call(pt,'Add point',tt,fpitch(f,med))
    call([pt,m],'Replace pitch tier');dt=call(m,'Extract duration tier');call(dt,'Add point',0,dur);call(dt,'Add point',snd.duration,dur);call([dt,m],'Replace duration tier')
    return call(m,'Get resynthesis (overlap-add)').values[0].astype(np.float32)
def fria(x):   # "Mas eu sou a sua outra mãe!": mais grave, lenta e sem melodia
    y=manip(x,lambda f,m:(m+(f-m)*0.5)*0.9,1.08);return (y/np.abs(y).max()*0.5).astype(np.float32)
EFEITO={('outramae',11):fria}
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
for voz,n,pausa,ev in ORDEM:
    a,b=CORTES[voz][n]; x=A[voz][int(a*SR):(int(b*SR) if b else None)]
    e=np.abs(x)>0.01; i0=max(0,np.argmax(e)-int(0.04*SR)); i1=len(x)-max(0,np.argmax(e[::-1])-int(0.08*SR)); x=x[i0:i1]
    if (voz,n) in EFEITO: x=EFEITO[(voz,n)](x)
    else: x=x/max(1e-6,np.abs(x).max())*0.45
    if voz=='outropai' and n==2: x*=0.9
    pos+=pausa
    if ev: eventos[ev]=round(pos-pausa,3)
    trilha.append((pos,x)); porvoz.setdefault(QUEM[voz],[]).append((pos,x))
    seg,_=m.transcribe(x[::3].astype(np.float32),language='pt',word_timestamps=True)
    ww=[{'p':w.word.strip(),'ini':w.start,'fim':w.end} for s in seg for w in s.words]
    al=alinhar(ww,TXT[voz][n]) if ww else [{'p':t,'ini':0,'fim':len(x)/SR} for t in TXT[voz][n].split()]
    for w in al: palavras.append({'p':w['p'],'ini':round(pos+w['ini'],3),'fim':round(pos+w['fim'],3),'quem':QUEM[voz]})
    falas.append({'quem':QUEM[voz],'n':n,'ini':round(pos,3),'fim':round(pos+len(x)/SR,3)})
    pos+=len(x)/SR
fim=pos; total=fim+9.0
palavras.sort(key=lambda w:w['ini'])
out=np.zeros(int(total*SR),np.float32)
for p,x in trilha: i=int(p*SR); out[i:i+len(x)]+=x
out*=0.9/np.abs(out).max()
w=wave.open('trilha-voz-outramae.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
json.dump({'palavras':palavras,'falas':falas,'eventos':eventos,'fim_fala':round(fim,2),'total':round(total,2)},open('tempos-outramae.json','w'),ensure_ascii=False,indent=0)
print('total',round(total,1),'falas',len(falas),'palavras',len(palavras)); print(eventos)
for i,f in enumerate(falas): print(i,f)
amp={}
for q,lst in porvoz.items():
    y=np.zeros(int(total*SR),np.float32)
    for p,x in lst: i=int(p*SR); y[i:i+len(x)]+=x
    fr=SR//30; nf=len(y)//fr; r=np.sqrt((y[:nf*fr].reshape(nf,fr)**2).mean(1)); r=np.clip(r/(np.percentile(r[r>0.005],95) if (r>0.005).any() else 1),0,1)
    amp[q]=[round(float(v),3) for v in r]
import os; os.makedirs('../../video/outramae',exist_ok=True)
json.dump(amp,open('../../video/outramae/amp-outramae.json','w'))
