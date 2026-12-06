# O Casarão Cor-de-Rosa 3: efeitos (rato, portinha, túnel, piano, trenzinho, chuva, trovão...) e legenda karaokê 16:9.
# Música: a do usuário (audio/musica/musica-fundo-longa.wav, sem a vinheta do TikTok), na montagem.
import wave, json, re, numpy as np
SR=48000; rng=np.random.default_rng(13)
J=json.load(open('../../audio/outramae/tempos-outramae.json')); P=J['palavras']; F=J['falas']; E=J['eventos']; DUR=J['total']; n=int(DUR*SR); t=np.arange(n)/SR
FI=lambda i:F[i]['ini']; FF=lambda i:F[i]['fim']
T_COR,T_SALA,T_TUN,T_OK=6.4,10.4,14.6,20.3
def salva(x,nome):
    w=wave.open(nome,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes()); w.close()
def put(b,sig,at,g=1.0):
    i=int(at*SR); e=min(n,i+len(sig))
    if 0<=i<n: b[i:e]+=g*sig[:e-i]
def lp(x,al):
    x=np.asarray(x,np.float64); y=np.empty_like(x); acc=0.0; b=1-al; B=4096; p=b**np.arange(B)
    for i in range(0,len(x),B):
        seg=x[i:i+B]; m=len(seg); c=np.convolve(seg,al*p[:m])[:m]+acc*b*p[:m]; y[i:i+m]=c; acc=y[i+m-1]
    return y.astype(np.float32)
def ruido(s): return rng.standard_normal(int(s*SR)).astype(np.float32)
def env(L,a,d): tt=np.arange(L)/SR; return (np.minimum(1,tt/a)*np.exp(-tt/d)).astype(np.float32)
def tom(f,d,dec,harm=(1,0.5,0.25,0.12)):
    tt=np.arange(int(d*SR))/SR; return (sum(a*np.sin(2*np.pi*f*(k+1)*tt) for k,a in enumerate(harm))*np.minimum(1,tt/0.004)*np.exp(-tt/dec)).astype(np.float32)
fx=np.zeros(n,np.float32)
def faixa(a,b,sig,g):   # sinal contínuo entre a e b com fade
    L=int((b-a)*SR); s=sig[:L] if len(sig)>=L else np.resize(sig,L); f=np.minimum(1,np.minimum(np.arange(L),L-np.arange(L))/(0.4*SR)); put(fx,(s*f).astype(np.float32),a,g)
# ---- noite: zumbido baixo, rato
faixa(0,T_TUN,lp(ruido(T_TUN),0.02)*4,0.05)
def guincho(at,g=0.12):
    L=int(0.12*SR); tt=np.arange(L)/SR; f=2600+900*np.sin(2*np.pi*9*tt); put(fx,(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*tt/0.12)).astype(np.float32),at,g)
for a in [4.3,5.1,8.2,11.3]: guincho(a); guincho(a+0.18,0.08)
for a,b in [(4.2,6.0),(6.4,10.4),(10.6,11.7)]:
    for s in np.arange(a,b,0.07): put(fx,lp(ruido(0.02),0.7)*env(int(0.02*SR),0.001,0.005),s+rng.random()*0.03,0.06)
for s in np.arange(6.5,12.0,0.55): L=int(0.1*SR); tt=np.arange(L)/SR; put(fx,(np.sin(2*np.pi*95*tt)*np.exp(-tt/0.04)+0.3*lp(ruido(0.1),0.4)*np.exp(-tt/0.02)).astype(np.float32),s,0.25)
def rangido(at,d=0.8,f0=300,g=0.2):
    L=int(d*SR); tt=np.arange(L)/SR; f=f0+120*np.sin(2*np.pi*1.3*tt/d)+40*np.sin(2*np.pi*23*tt); ph=2*np.pi*np.cumsum(f)/SR
    s=np.sign(np.sin(ph))*0.4+np.sin(2*ph)*0.3; put(fx,(lp(s.astype(np.float32),0.3)*np.sin(np.pi*tt/d)*(0.6+0.4*np.abs(np.sin(2*np.pi*31*tt)))).astype(np.float32),at,g)
rangido(T_SALA+2.7,0.8,240,0.2)
# ---- túnel: brilho mágico subindo + vento
tt=np.arange(int(7*SR))/SR
br=sum(np.sin(2*np.pi*f*tt*(1+0.002*np.sin(2*np.pi*0.7*tt)))*a for f,a in [(523,0.3),(659,0.25),(784,0.2),(1047,0.15),(1319,0.1)]).astype(np.float32)
put(fx,br*np.minimum(1,tt/1.5)*np.clip((7-tt)/1.0,0,1)*(0.5+0.5*tt/7),T_SALA+2.9,0.08)
put(fx,lp(ruido(6),0.05)*3*np.sin(np.pi*np.arange(int(6*SR))/(6*SR)),T_TUN-0.3,0.12)
for k in range(8): put(fx,tom(1047*2**(k/6),0.8,0.3,(1,0.3)),T_OK-0.9+k*0.07,0.06)   # cascata de sininhos ao abrir a outra portinha
# ---- outra cozinha: panela chiando
faixa(T_OK,E['vira']+0.5,lp(ruido(8),0.6)*0.6,0.04)
L=int(0.8*SR); put(fx,lp(ruido(0.8),0.08)*3*np.sin(np.pi*np.arange(L)/L),E['vira']+0.4,0.1)   # whoosh do zoom nos olhos
for a in [FI(2)+1.5]: put(fx,lp(ruido(0.8),0.08)*3*np.sin(np.pi*np.arange(L)/L),a,0.07)
# ---- escritório: passos e PIANO
e0=E['escritorio']+0.55
for s in np.arange(e0+0.1,e0+2.3,0.5): L=int(0.1*SR); tt=np.arange(L)/SR; put(fx,(np.sin(2*np.pi*100*tt)*np.exp(-tt/0.04)+0.3*lp(ruido(0.1),0.4)*np.exp(-tt/0.02)).astype(np.float32),s,0.3)
def piano(f,d=1.2,g=1.0): return tom(f,d,0.45,(1,0.45,0.2,0.1,0.05))*g
NOTA=lambda m:440*2**((m-69)/12)
mel=[72,74,76,79,76,74,72,67, 69,72,74,72,69,67,64,67, 72,74,76,79,81,79,76,74, 72,76,74,71,72,0,72,0]
bass=[48,53,55,48,45,53,55,48]
def tocar(a,b,bat,g):
    k=0;s=a
    while s<b:
        m=mel[k%32]
        if m: put(fx,piano(NOTA(m)),s,0.11*g)
        if k%2==0: put(fx,piano(NOTA(bass[(k//4)%8]),1.6),s,0.09*g); put(fx,piano(NOTA(bass[(k//4)%8]+7),1.4),s,0.05*g)
        s+=bat;k+=1
tocar(e0-1.5,E['luvas']+0.2,0.36,0.55); tocar(FI(8)-0.4,FF(8)+0.6,0.3,1.0); tocar(FF(8)+0.6,E['jantar']+0.8,0.4,0.45)
for k in range(6): put(fx,tom(1568*2**(k/7),0.5,0.15,(1,0.2)),E['luvas']+0.85+k*0.04,0.05)   # luvas: brilho
# ---- jantar: talheres, trenzinho, milkshake, chuva e trovão
jt=E['jantar']+1.0
for s in rng.uniform(jt+5.5,E['quarto'],60): put(fx,tom(2800+rng.random()*1500,0.12,0.03,(1,0.4)),s,0.035)
tr=E['trem']
for s in np.arange(tr-1.6,tr+0.2,0.13): put(fx,lp(ruido(0.05),0.5)*env(int(0.05*SR),0.002,0.012),s,0.12)
tt=np.arange(int(0.7*SR))/SR; put(fx,((np.sin(2*np.pi*620*tt)+np.sin(2*np.pi*780*tt)+0.5*np.sin(2*np.pi*930*tt))*np.minimum(1,tt/0.03)*np.clip((0.7-tt)/0.1,0,1)*0.3).astype(np.float32),tr-1.4,0.25)   # piuí!
put(fx,tom(600,0.25,0.05,(1,)),E['bolo']+0.05,0.15); put(fx,tom(900,0.2,0.04,(1,)),E['bolo']+0.12,0.1)   # pop do milkshake
ch=lp(ruido(DUR)[:n],0.35)-lp(ruido(DUR)[:n],0.02); ch/=np.abs(ch).max()
nivel=np.interp(t,[FI(31)+1.0,FI(31)+2.0,E['quarto']+0.8,E['quarto']+1.3],[0,0.06,0.06,0])*(t>FI(31))*(t<E['quarto']+1.3)
fx+=ch*nivel
def trovao(at,g):
    L=int(4*SR); r=lp(ruido(4),0.01); r/=np.abs(r).max(); tt=np.arange(L)/SR
    put(fx,(r*(np.minimum(1,tt/0.05)*np.exp(-tt/1.2))*(1+0.6*np.sin(2*np.pi*1.7*tt))).astype(np.float32),at,g); put(fx,lp(ruido(0.3),0.4)*env(int(0.3*SR),0.002,0.06),at,g*0.5)
trovao(E['trovao']+0.25,1.0)
L=int(4*SR); tt=np.arange(L)/SR; put(fx,(np.sin(2*np.pi*58*tt)*np.minimum(1,tt/0.6)*np.exp(-np.maximum(0,tt-2.5)/0.6)).astype(np.float32),FI(37),0.14)   # "fria": grave
# ---- outro quarto: robô de corda, lama, sininhos pra dormir
for k in range(10): put(fx,lp(ruido(0.02),0.8)*env(int(0.02*SR),0.001,0.004),FI(41)-0.6+k*0.05,0.12)
for s in np.arange(E['lama']+0.9,E['lama']+2.3,0.18): put(fx,lp(ruido(0.15),0.1)*3*env(int(0.15*SR),0.02,0.05),s+rng.random()*0.05,0.12)
for k,m in enumerate([84,79,76,72,67]): put(fx,tom(NOTA(m),1.5,0.6,(1,0.3)),182.9+k*0.3,0.06)
# ---- manhã: passarinhos, xícaras
for s in rng.uniform(186.3,DUR-4,26):
    L=int(0.09*SR); tt=np.arange(L)/SR; f=3200+1400*np.sin(2*np.pi*11*tt)
    for k in range(int(rng.integers(2,4))): put(fx,(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*tt/0.09)).astype(np.float32),s+k*0.13,0.025)
for s in [191.2,199.0,207.5]: put(fx,tom(2400,0.3,0.06,(1,0.5)),s,0.05)
L=int(7*SR); tt=np.arange(L)/SR; put(fx,(np.sin(2*np.pi*55*tt)*np.minimum(1,tt/1.5)*np.exp(-np.maximum(0,tt-4.5)/0.8)).astype(np.float32),FF(50)+0.4,0.16)   # gancho: zumbido grave
put(fx,tom(NOTA(60),3,1.2,(1,0.5,0.3)),FF(50)+2.0,0.08); put(fx,tom(NOTA(63),3,1.2,(1,0.5,0.3)),FF(50)+2.0,0.06)
salva(fx,'sfx-outramae.wav')
# ---- legenda karaokê 1920x1080
COR={'Dudu':'&H0000E1FF','OutraMae':'&H00FF8AD8','OutroPai':'&H004AA8FF','Brinq1':'&H0060F0A0','Brinq2':'&H00F0D060','Mae':'&H009C7BFF','Pai':'&H00FFC88A'}
def ts(x): return f"{int(x//3600)}:{int(x%3600//60):02d}:{x%60:05.2f}"
grupos=[];g=[]
for i,w in enumerate(P):
    g.append(i); fim=re.search(r'[.,?!:…]["”]?$',w['p']); prox=P[i+1] if i+1<len(P) else None
    ch2=sum(len(P[j]['p'])+1 for j in g)
    if fim or len(g)==4 or prox is None or prox['quem']!=w['quem'] or ch2+len(prox['p'])>24: grupos.append(g); g=[]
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
open('legendas-outramae.ass','w').write(cab+'\n'.join(L)+'\n'); print('ok',len(grupos),'grupos')
