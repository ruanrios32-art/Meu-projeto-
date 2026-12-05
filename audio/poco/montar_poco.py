# O Casarão Cor-de-Rosa, parte 1: corta as falas, monta a trilha na ordem do roteiro e gera os tempos palavra por palavra
import subprocess, json, difflib, re, numpy as np, wave
from faster_whisper import WhisperModel
SR=48000
def ler(f):
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.float32).copy()
A={k:ler(f'brutos/{k}.wav') for k in ['dudu','bene','vo']}
# trechos de cada fala (s), conferidos pelas pausas + transcrição
CORTES={'dudu':[(0,2.52),(3.65,4.46),(5.59,10.12),(11.02,18.25),(19.17,25.05),(25.93,27.23),(28.32,28.72),(29.65,32.4),(33.5,35.71),(36.63,40.57),(41.55,43.26),(44.25,48.07),(49.0,49.49),(50.33,None)],
        'bene':[(0,10.34),(11.52,21.13),(22.04,23.65),(24.66,29.22),(30.27,37.96),(38.8,43.26),(44.13,48.71),(49.68,50.97),(52.05,53.39),(54.44,61.19),(61.89,64.65)],
        'vo':[(0,1.54),(2.7,None)]}
TXT={'dudu':["Eu só tô procurando o poço velho. Cê conhece?","Caladão, né?","Minha varinha mágica de rabdomante... me mostra... o poço!",
  "Isso é uma varinha de rabdomante! E eu não gosto de ser seguido. Nem por nerd psicopata, nem pelo gato dele.",
  "Ah, olha... eu sou de Itaquera. E se eu sou mesmo um rabdomante, cadê o poço secreto?","É... interessante.","Como assim?","Bené? Que nome estranho.",
  "Meu nome não é karma nenhum. É Dudu.","É Dudu! Eduardo! Mas todo mundo me chama de Dudu.","Acho que alguém tá te chamando, Benedito.",
  "Ah, eu tenho certeza que ouvi um \"Bene-ditinho bobão\".","Por quê?","Aaaah!"],
 'bene':["Deixa eu adivinhar: você é de algum lugar do Nordeste, alguma cidade bem seca, né? Eu já tinha ouvido falar dessas varinhas pra achar água. Mas não faz sentido, isso aqui é só um galho comum.",
  "Ele não é meu gato. É meio arisco, selvagem, sabia? Mas é claro que eu dou comida pra ele toda noite. E às vezes ele vai na minha janela atrás de bichinho.",
  "Se continuar pulando aí, vai cair nele.","Tá vendo? Dizem que se você olhar lá de baixo, dá pra ver as estrelas mesmo de dia!",
  "Meio estranho ela ter deixado você vir pra cá. Sabe a minha vó? Ela é dona do casarão cor-de-rosa. E ela nunca deixa criança morar aqui.",
  "Ih, eu não devia tá falando essas coisas. Eu sou o Bené! Bené Lacerda.","Diminutivo de Benedito. Obviamente não fui eu que inventei. E qual é o seu karma?",
  "Hmm... Dedé de quê?","Quê? Eu não ouvi nada.","Vovó... hahaha... Bom, foi bom conhecer um rabdomante de Itaquera. Mas eu usaria luva se fosse você.",
  "Porque essa varinha que você tá usando... é galho de urtiga."],
 'vo':["BENEDITOOO!","BENEDITO LACERDA!"]}
# ordem do roteiro: (voz, nº da fala, pausa antes em s, evento)
ORDEM=[('dudu',0,10.5,'gato'),('dudu',1,0.5,None),('dudu',2,1.4,'ergue'),('bene',0,2.6,'buzina'),('dudu',3,0.4,None),('bene',1,0.4,None),('dudu',4,0.4,None),
 ('bene',2,0.4,None),('bene',3,2.2,'poco'),('dudu',5,0.4,None),('bene',4,0.4,None),('dudu',6,0.3,None),('bene',5,0.4,None),('dudu',7,0.3,None),('bene',6,0.4,None),
 ('dudu',8,0.3,None),('bene',7,0.3,None),('dudu',9,0.3,None),('vo',0,0.5,'vo1'),('dudu',10,0.4,None),('bene',8,0.3,None),('dudu',11,0.3,None),('vo',1,0.5,'vo2'),
 ('bene',9,0.4,None),('dudu',12,0.3,None),('bene',10,0.3,None),('dudu',13,0.5,'solta')]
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
trilha=[]; pos=0.0; palavras=[]; falas=[]; eventos={}
QUEM={'dudu':'Dudu','bene':'Bene','vo':'Vo'}
for voz,n,pausa,ev in ORDEM:
    a,b=CORTES[voz][n]; x=A[voz][int(a*SR):(int(b*SR) if b else None)]
    # tira silêncio das pontas
    e=np.abs(x)>0.01; i0=max(0,np.argmax(e)-int(0.04*SR)); i1=len(x)-max(0,np.argmax(e[::-1])-int(0.08*SR)); x=x[i0:i1]
    if voz=='vo':   # grito de longe: eco e um pouco abafado
        d1,d2=int(0.13*SR),int(0.27*SR); y=np.concatenate([x,np.zeros(d2)]); y[d1:d1+len(x)]+=0.35*x; y[d2:d2+len(x)]+=0.18*x
        k=np.ones(5)/5; x=np.convolve(y,k,'same')*0.8
    pos+=pausa
    if ev: eventos[ev]=round(pos-pausa,3)
    trilha.append((pos,x))
    seg,_=m.transcribe(A[voz][int(a*SR):(int(b*SR) if b else None)][i0:i1][::3] if voz=='vo' else x[::3].astype(np.float32),language='pt',word_timestamps=True)
    ww=[{'p':w.word.strip(),'ini':w.start,'fim':w.end} for s in seg for w in s.words]
    al=alinhar(ww,TXT[voz][n]) if ww else [{'p':t,'ini':0,'fim':len(x)/SR} for t in TXT[voz][n].split()]
    for w in al: palavras.append({'p':w['p'],'ini':round(pos+w['ini'],3),'fim':round(pos+w['fim'],3),'quem':QUEM[voz]})
    falas.append({'quem':QUEM[voz],'n':n,'ini':round(pos,3),'fim':round(pos+len(x)/SR,3)})
    pos+=len(x)/SR
fim=pos; total=fim+6.0
out=np.zeros(int(total*SR),np.float32)
for p,x in trilha: i=int(p*SR); out[i:i+len(x)]+=x
out*=0.9/np.abs(out).max()
w=wave.open('trilha-voz-poco.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
json.dump({'palavras':palavras,'falas':falas,'eventos':eventos,'fim_fala':round(fim,2),'total':round(total,2)},open('tempos-poco.json','w'),ensure_ascii=False,indent=0)
print('total',round(total,1),'falas',len(falas),'palavras',len(palavras)); print(eventos)
for f in falas: print(f)
