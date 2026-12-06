# O Casarão Cor-de-Rosa 1: legenda karaokê (16:9), efeitos e música de caixinha de música misteriosa
import wave, json, re, numpy as np
SR=48000; rng=np.random.default_rng(9)
J=json.load(open('../../audio/poco/tempos-poco.json')); P=J['palavras']; F=J['falas']; E=J['eventos']; DUR=J['total']; n=int(DUR*SR); t=np.arange(n)/SR
FI=lambda i:F[i]['ini']; FF=lambda i:F[i]['fim']
def salva(x,nome):
    w=wave.open(nome,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes()); w.close()
def put(b,sig,at,g=1.0):
    i=int(at*SR); e=min(n,i+len(sig))
    if 0<=i<n: b[i:e]+=g*sig[:e-i]
def lp(x,al):
    y=np.empty_like(x); acc=0.0
    for i in range(len(x)): acc+=al*(x[i]-acc); y[i]=acc
    return y
def ruido(s): return rng.standard_normal(int(s*SR)).astype(np.float32)
def env(L,a,d): tt=np.arange(L)/SR; return (np.minimum(1,tt/a)*np.exp(-tt/d)).astype(np.float32)
fx=np.zeros(n,np.float32)
# passarinhos e vento o tempo todo
vento=lp(ruido(DUR)[:n],0.01); fx+=0.05*vento/np.abs(vento).max()*(1+0.5*np.sin(2*np.pi*0.07*t))
for s in np.arange(0.5,DUR,1.7):
    s+=rng.random(); f0=2400+rng.random()*1500
    for j in range(rng.integers(2,5)):
        L=int(0.08*SR); tt=np.arange(L)/SR; put(fx,(np.sin(2*np.pi*np.cumsum(f0+900*np.sin(np.pi*tt/0.08))/SR)*np.sin(np.pi*tt/0.08)).astype(np.float32),s+j*0.11,0.035)
# arbusto mexendo (pega o graveto) e passos na grama
put(fx,lp(ruido(0.9),0.25)*env(int(0.9*SR),0.05,0.3),13.6,0.45)
for s in list(np.arange(0.4,4.4,1/1.8))+list(np.arange(6.7,12.6,1/1.9)): L=int(0.12*SR); put(fx,lp(ruido(0.12),0.3)*env(L,0.005,0.03),s,0.45)
# miado (susto com o gato)
def miado(d=0.7,g=1):
    L=int(d*SR); tt=np.arange(L)/SR; f0=520+380*np.sin(np.pi*tt/d)**0.7; ph=2*np.pi*np.cumsum(f0)/SR
    s=np.sin(ph)+0.5*np.sin(2*ph)+0.25*np.sin(3*ph); return (lp((s*np.sin(np.pi*tt/d)).astype(np.float32),0.4)*g).astype(np.float32)
put(fx,miado(),13.7,0.3); put(fx,miado(0.5),FI(26)+2.2,0.18)
# buzina da bicicleta (fom-fom), bicicleta chegando, tombo
bz=E['buzina']+0.3
def buzina(d=0.22):
    L=int(d*SR); tt=np.arange(L)/SR; s=np.sign(np.sin(2*np.pi*420*tt))*0.6+np.sin(2*np.pi*840*tt)*0.3; return (lp(s.astype(np.float32),0.3)*np.minimum(1,(d-tt)/0.03)).astype(np.float32)
put(fx,buzina(),bz,0.5); put(fx,buzina(),bz+0.3,0.5)
L=int(1.3*SR); put(fx,lp(ruido(1.3),0.08)*np.linspace(0.2,1,L).astype(np.float32)*(np.abs(np.sin(2*np.pi*9*np.arange(L)/SR))*0.5+0.5),bz-0.1,0.25)
L=int(0.5*SR); tt=np.arange(L)/SR; put(fx,(np.sin(2*np.pi*70*tt)*np.exp(-tt/0.08)+0.4*lp(ruido(0.5),0.2)*np.exp(-tt/0.05)).astype(np.float32),bz+1.3,0.8)
# pulo pra trás e terra raspando
put(fx,lp(ruido(0.15),0.3)*env(int(0.15*SR),0.005,0.04),E['poco'],0.5)
for s in np.arange(E['poco']+0.6,E['poco']+2.0,0.28): put(fx,lp(ruido(0.22),0.15)*env(int(0.22*SR),0.02,0.08),s,0.35)
# graveto caindo, bicicleta indo embora
L=int(0.25*SR); tt=np.arange(L)/SR; put(fx,(np.sin(2*np.pi*300*tt)*np.exp(-tt/0.03)+0.3*ruido(0.25)[:L]*np.exp(-tt/0.02)).astype(np.float32),FI(26)+0.55,0.35)
L=int(3.0*SR); put(fx,lp(ruido(3.0),0.08)*np.linspace(1,0,L).astype(np.float32),FF(25)+0.2,0.2)
put(fx,lp(ruido(0.6),0.25)*env(int(0.6*SR),0.05,0.2),FI(26)+5.5,0.2)
salva(fx,'sfx-poco.wav')
# música: caixinha de música em lá menor, bem baixinha
def nota(f,d=1.8,v=1.0):
    L=int(d*SR); tt=np.arange(L)/SR; s=np.sin(2*np.pi*f*tt)*np.exp(-tt*2.2)+0.35*np.sin(2*np.pi*f*2.01*tt)*np.exp(-tt*4)+0.12*np.sin(2*np.pi*f*3.98*tt)*np.exp(-tt*7)
    return (s*np.minimum(1,tt/0.003)*v).astype(np.float32)
mf=lambda m:440*2**((m-69)/12)
mel=[81,84,88,84,81,83,86,83, 80,83,86,83,79,83,86,88, 81,84,88,91,89,88,84,83, 81,80,81,84,83,79,76,0]
bass=[45,45,43,43,41,41,40,40]
mus=np.zeros(n,np.float32); b=60/96*0.5; s=0.0; k=0
while s<DUR:
    m=mel[k%32]
    if m: put(mus,nota(mf(m),1.6,0.5),s)
    if k%4==0: put(mus,nota(mf(bass[(k//4)%8]),2.5,0.6),s)
    s+=b; k+=1
mus/=np.abs(mus).max(); e=np.ones(n,np.float32)
bz=E['buzina']+0.3; e*=1-0.85*np.clip((t-(E['ergue']+1.8))/0.5,0,1)*np.clip((bz+2.5-t)/1.0,0,1)   # silêncio de suspense antes da buzina
e*=np.clip(t/2,0,1)*np.clip((DUR-t)/2.5,0,1)
# musica final: audio/musica/musica-fundo-longa.wav (enviada pelo usuario, sem a vinheta do TikTok)
salva(mus*e*0.8,'musica-poco.wav')
# legenda karaokê 1920x1080
COR={'Dudu':'&H0000E1FF','Bene':'&H0047B3FF','Vo':'&H006B6BFF'}
def ts(x): return f"{int(x//3600)}:{int(x%3600//60):02d}:{x%60:05.2f}"
grupos=[];g=[]
for i,w in enumerate(P):
    g.append(i); fim=re.search(r'[.,?!:…]["”]?$',w['p']); prox=P[i+1] if i+1<len(P) else None
    ch=sum(len(P[j]['p'])+1 for j in g)
    if fim or len(g)==4 or prox is None or prox['quem']!=w['quem'] or ch+len(prox['p'])>24: grupos.append(g); g=[]
L=[]
for gi,g in enumerate(grupos):
    fim_g=min(P[g[-1]]['fim']+0.4, P[grupos[gi+1][0]]['ini'] if gi+1<len(grupos) else DUR)
    for k,i in enumerate(g):
        a=P[i]['ini']; b2=P[g[k+1]]['ini'] if k+1<len(g) else fim_g
        if b2<=a: continue
        txt=' '.join((('{\\c'+COR[P[j]['quem']]+'}') if j==i else '{\\c&H00FFFFFF}')+P[j]['p'].upper().replace('"','') for j in g)
        L.append(f"Dialogue: 0,{ts(a)},{ts(b2)},K,,0,0,0,,{'{\\fscx106\\fscy106\\t(0,90,\\fscx100\\fscy100)}' if k==0 else ''}{txt}")
cab="""[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: K,Inter Black,70,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,7,3,2,80,80,80,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
open('legendas-poco.ass','w').write(cab+'\n'.join(L)+'\n'); print('ok',len(grupos),'grupos')
