# O Casarão Cor-de-Rosa, parte 2 "A Portinha": corta as falas, monta a trilha na ordem do roteiro, gera tempos e amplitude da boca
import subprocess, json, difflib, re, numpy as np, wave
from faster_whisper import WhisperModel
SR=48000
def ler(f):
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.float32).copy()
A={'dudu':ler('brutos/dudu.wav'),'mae':ler('brutos/mae-ajustada.wav'),'pai':ler('brutos/pai.wav')}
CORTES={'dudu':[(0,1.68),(2.96,4.23),(5.41,10.14),(11.35,17.52),(18.69,20.59),(21.7,26.04),(27.12,29.77),(30.85,38.36),(39.2,44.0),(44.97,48.41),(49.4,51.1),
                (51.85,52.66),(53.63,55.21),(56.15,57.63),(58.6,60.46),(61.43,61.94),(62.85,63.38),(64.34,66.27),(67.15,69.61),(70.51,71.19),(72.05,74.25),(75.14,78.26),(79.23,None)],
        'mae':[(0,0.55),(1.66,3.79),(4.69,7.78),(8.5,12.66),(13.49,14.53),(15.43,22.61),(23.42,26.18),(27.01,28.1),(28.99,31.58),(32.45,35.29),(36.16,39.0),(39.94,None)],
        'pai':[(0,2.32),(2.84,7.09),(8.0,11.09),(12.04,14.2),(15.6,18.41),(19.0,22.76),(23.0,25.43),(25.6,None)]}
TXT={'dudu':["Ontem eu quase caí num poço, mãe.","Eu podia ter morrido.","Hm... Então, eu posso ir lá fora? O dia tá perfeito pra uma boa jardinagem.",
  "Mas mãe, eu quero minhas plantinhas grandes quando meus amigos vierem me ver. Não foi por isso que a gente se mudou pra cá?",
  "Não foi culpa minha você ter batido no caminhão.","Fala sério. Você e o pai ganham pra escrever sobre planta e odeiam terra.","Caramba, mãe... mas que legal.",
  "\"Olá, senhor Eduardo. Achei isso no baú da Vovó hoje. Tá reconhecendo? Bené.\"","Hã? Uma miniatura de mim? Que estranho...","Bené. E eu já tô velho demais pra brincar de boneco.",
  "Oi, pai! Como é que tá o trabalho?","PAI!","Onde tão as ferramentas de jardinagem?","Ai, é só uma chuvinha!","\"Eu te mato se for na chuva, Eduardo!\"","Nossa...","E daí?",
  "Ei, mãe! Onde essa portinha dá?","Acho que ela tá trancada... vem cá!","Eu prometo!","Tijolos? Eu não entendi.","Fala sério. E por que essa porta é tão pequena?","Você deixou a porta aberta."],
 'mae':["Aham.","Que legal, filho.","Não, Dudu. A chuva tá muito forte, você vai se sujar todo.","É, mais ou menos. Mas aí aconteceu o acidente.","Eu não disse que foi.",
  "Dudu, eu não tenho tempo pra discutir com você. E você tem que arrumar as suas coisas. Aliás, um monte de coisas.","Ah, um garoto deixou isso aqui pra você hoje de manhã.",
  "Qual o nome dele? Você sabe?","Eu tô ocupada, Dudu. Muito ocupada.","Você vai parar de me interromper se eu abrir a porta pra você?","Devem ter fechado aqui quando dividiram a casa.","Nós fizemos um trato. Calado!"],
 'pai':["Pode entrar.","Oi, Dudu... E... Duduzinho?","Tá chovendo muito lá fora, não tá?","O que a sua mãe disse?","Então não vai precisar das ferramentas.",
  "Olha, essa casa tem 150 anos.","Aí... vai explorar ela!","Sei lá, conta quantas portas e janelas tem aqui e lista tudo que for azul! Só... me deixa trabalhar, pelo amor de Deus."]}
D,M,P='dudu','mae','pai'
ORDEM=[(D,0,4.2,'cozinha'),(M,0,0.4,None),(D,1,0.5,None),(M,1,0.6,None),(D,2,0.6,None),(M,2,0.3,None),(D,3,0.4,None),(M,3,0.4,None),(D,4,0.3,None),(M,4,0.3,None),
 (D,5,0.4,None),(M,5,0.3,None),(D,6,0.5,None),(M,6,0.8,'pacote'),(D,7,1.4,'bilhete'),(D,8,2.0,'boneco'),(M,7,0.5,None),(D,9,0.4,None),
 (P,0,3.2,'escritorio'),(D,10,0.6,None),(D,11,2.6,'silencio'),(P,1,0.6,None),(D,12,0.4,None),(P,2,0.4,None),(D,13,0.3,None),(P,3,0.4,None),(D,14,0.3,None),(P,4,0.3,None),(D,15,0.4,None),
 (P,5,3.0,'balanca'),(D,16,0.3,None),(P,6,0.4,None),(P,7,0.6,'bloco'),
 (D,17,7.5,'explora'),(M,8,0.4,None),(D,18,0.3,None),(M,9,2.2,'maevem'),(D,19,0.3,None),(D,20,4.6,'chave'),(M,10,0.4,None),(D,21,0.4,None),(M,11,0.3,None),(D,22,2.4,'saimae')]
QUEM={'dudu':'Dudu','mae':'Mae','pai':'Pai'}
# interpretação ajustada a pedido do usuário: gritos e mãe irritada
import parselmouth as pm
from parselmouth.praat import call
def manip(x,fpitch,dur):
    snd=pm.Sound(x.astype(np.float64),SR);m=call(snd,'To Manipulation',0.01,75,600);pt=call(m,'Extract pitch tier');k=call(pt,'Get number of points')
    pts=[(call(pt,'Get time from index',i),call(pt,'Get value at index',i)) for i in range(1,k+1)];call(pt,'Remove points between',0,snd.duration)
    med=float(np.median([f for _,f in pts])) if pts else 200
    for tt,f in pts: call(pt,'Add point',tt,fpitch(f,med))
    call([pt,m],'Replace pitch tier');dt=call(m,'Extract duration tier');call(dt,'Add point',0,dur);call(dt,'Add point',snd.duration,dur);call([dt,m],'Replace duration tier')
    return call(m,'Get resynthesis (overlap-add)').values[0].astype(np.float32)
def brilho(y,g):k=np.ones(9)/9;return y+g*(y-np.convolve(y,k,'same'))
def grito(x):   # grito de verdade: voz bem mais aguda e tensa, vogal final esticada, forte, com eco da casa
    snd=pm.Sound(x.astype(np.float64),SR);d=snd.duration
    p=snd.to_pitch(time_step=0.01,pitch_floor=75,pitch_ceiling=600);f=p.selected_array['frequency'];med=float(np.median(f[f>0])) if (f>0).any() else 180
    y=call(snd,'Change gender',75,600,1.1,med*1.5,1.7,1.0).values[0]
    snd2=pm.Sound(y,SR);m=call(snd2,'To Manipulation',0.01,75,900);dt=call(m,'Extract duration tier')
    call(dt,'Add point',0,1.0);call(dt,'Add point',d*0.72,1.0);call(dt,'Add point',d*0.8,1.7);call(dt,'Add point',d,1.7);call([dt,m],'Replace duration tier')
    y=call(m,'Get resynthesis (overlap-add)').values[0].astype(np.float32)
    k=np.ones(25)/25;y=y-np.convolve(y,k,'same')*0.6;y=brilho(y,0.8);y=y/np.abs(y).max();y=np.tanh(3.5*y)/np.tanh(3.5)
    z=np.concatenate([y,np.zeros(int(0.5*SR),np.float32)])
    for dl,g in [(0.045,0.32),(0.11,0.22),(0.19,0.14),(0.29,0.08)]:i=int(dl*SR);z[i:i+len(y)]+=g*y
    return (z/np.abs(z).max()*1.0).astype(np.float32)
def irritada(x):   # entonação mais marcada, mais rápida e mais forte
    y=manip(x,lambda f,m:(m+(f-m)*1.4)*1.03,0.9);y=brilho(y,0.3);y=y/np.abs(y).max();return (np.tanh(1.6*y)/np.tanh(1.6)*0.9).astype(np.float32)
EFEITO={('dudu',17):grito,('dudu',18):grito,('dudu',22):grito,('mae',9):irritada}
m=WhisperModel('small',device='cpu',compute_type='int8')
def alinhar(ww,texto):
    alvo=texto.split(); a=[re.sub(r'\W','',w['p'].lower()) for w in ww]; b=[re.sub(r'\W','',x.lower()) for x in alvo]
    out=[]; sm=difflib.SequenceMatcher(None,a,b,autojunk=False)
    for op,i1,i2,j1,j2 in sm.get_opcodes():
        if op=='equal' or (op=='replace'):
            ini=ww[i1]['ini'] if i1<len(ww) else ww[-1]['fim']; fim=ww[i2-1]['fim'] if i2>i1 else ini+0.3; n=j2-j1
            for k in range(n): out.append({'p':alvo[j1+k],'ini':ini+(fim-ini)*k/n,'fim':ini+(fim-ini)*(k+1)/n})
        elif op=='insert':
            ini=ww[i1-1]['fim'] if i1>0 else ww[0]['ini']
            for k in range(j2-j1): out.append({'p':alvo[j1+k],'ini':ini,'fim':ini+0.15})
    return out
trilha=[]; pos=0.0; palavras=[]; falas=[]; eventos={}; porvoz={}
for voz,n,pausa,ev in ORDEM:
    a,b=CORTES[voz][n]; x=A[voz][int(a*SR):(int(b*SR) if b else None)]
    # tira silêncio das pontas
    e=np.abs(x)>0.01; i0=max(0,np.argmax(e)-int(0.04*SR)); i1=len(x)-max(0,np.argmax(e[::-1])-int(0.08*SR)); x=x[i0:i1]
    if voz=='mae' and n==8:   # grita da cozinha: eco e abafado
        d1,d2=int(0.13*SR),int(0.27*SR); y=np.concatenate([x,np.zeros(d2)]); y[d1:d1+len(x)]+=0.35*x; y[d2:d2+len(x)]+=0.18*x
        k=np.ones(5)/5; x=np.convolve(y,k,'same')*0.8
    if (voz,n) in EFEITO: x=EFEITO[(voz,n)](x)*(0.8 if voz=='mae' else 1.0)   # gritos bem mais altos que as falas normais
    else: x=x/max(1e-6,np.abs(x).max())*0.45
    pos+=pausa
    if ev: eventos[ev]=round(pos-pausa,3)
    trilha.append((pos,x)); porvoz.setdefault(QUEM[voz],[]).append((pos,x))
    seg,_=m.transcribe(A[voz][int(a*SR):(int(b*SR) if b else None)][i0:i1][::3] if False else x[::3].astype(np.float32),language='pt',word_timestamps=True)
    ww=[{'p':w.word.strip(),'ini':w.start,'fim':w.end} for s in seg for w in s.words]
    al=alinhar(ww,TXT[voz][n]) if ww else [{'p':t,'ini':0,'fim':len(x)/SR} for t in TXT[voz][n].split()]
    for w in al: palavras.append({'p':w['p'],'ini':round(pos+w['ini'],3),'fim':round(pos+w['fim'],3),'quem':QUEM[voz]})
    falas.append({'quem':QUEM[voz],'n':n,'ini':round(pos,3),'fim':round(pos+len(x)/SR,3)})
    pos+=len(x)/SR
fim=pos; total=fim+6.0
out=np.zeros(int(total*SR),np.float32)
for p,x in trilha: i=int(p*SR); out[i:i+len(x)]+=x
out*=0.9/np.abs(out).max()
w=wave.open('trilha-voz-portinha.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
json.dump({'palavras':palavras,'falas':falas,'eventos':eventos,'fim_fala':round(fim,2),'total':round(total,2)},open('tempos-portinha.json','w'),ensure_ascii=False,indent=0)
print('total',round(total,1),'falas',len(falas),'palavras',len(palavras)); print(eventos)
for f in falas: print(f)

# amplitude da boca por quadro (30 fps) e por personagem
amp={}
for q,lst in porvoz.items():
    y=np.zeros(int(total*SR),np.float32)
    for p,x in lst: i=int(p*SR); y[i:i+len(x)]+=x
    fr=SR//30; nf=len(y)//fr; r=np.sqrt((y[:nf*fr].reshape(nf,fr)**2).mean(1)); r=np.clip(r/(np.percentile(r[r>0.005],95) if (r>0.005).any() else 1),0,1)
    amp[q]=[round(float(v),3) for v in r]
json.dump(amp,open('../../video/portinha/amp-portinha.json','w'))
