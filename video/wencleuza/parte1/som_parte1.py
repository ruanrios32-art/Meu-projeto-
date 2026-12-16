# Wencleuza e Higlobento, parte 1: efeitos (passarinhos, portão, magia, passos, trombada, frutas...) e legenda karaokê 16:9.
# Música: a do usuário (audio/musica/musica-fundo-longa.wav, sem a vinheta do TikTok), na montagem.
import wave, json, re, unicodedata, numpy as np
SR=48000; rng=np.random.default_rng(21)
J=json.load(open('../../../audio/wencleuza/parte1/tempos-parte1.json')); P=J['palavras']; F=J['falas']; E=J['eventos']; DUR=J['total']; n=int(DUR*SR); t=np.arange(n)/SR
FI=lambda i:F[i]['ini']; FF=lambda i:F[i]['fim']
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
def faixa(a,b,sig,g):
    L=int((b-a)*SR); s=sig[:L] if len(sig)>=L else np.resize(sig,L); f=np.minimum(1,np.minimum(np.arange(L),L-np.arange(L))/(0.4*SR)); put(fx,(s*f).astype(np.float32),a,g)
def passo(at,g=0.22): L=int(0.1*SR); tt=np.arange(L)/SR; put(fx,(np.sin(2*np.pi*110*tt)*np.exp(-tt/0.035)+0.35*lp(ruido(0.1),0.4)*np.exp(-tt/0.02)).astype(np.float32),at,g)
def whoosh(at,d=0.7,g=0.1): L=int(d*SR); put(fx,lp(ruido(d),0.08)*3*np.sin(np.pi*np.arange(L)/L),at,g)
def plim(at,g=0.08): put(fx,tom(NOTA(84),1.0,0.35,(1,0.3)),at,g); put(fx,tom(NOTA(79),1.2,0.4,(1,0.3)),at+0.16,g)
NOTA=lambda m:440*2**((m-69)/12)
def apito(at,d=0.45,g=0.12):
    L=int(d*SR); tt=np.arange(L)/SR; f=2900+120*np.sign(np.sin(2*np.pi*28*tt)); s=np.sin(2*np.pi*np.cumsum(f)/SR)+0.25*lp(ruido(d),0.5)
    put(fx,(s*np.minimum(1,tt/0.01)*np.clip((d-tt)/0.04,0,1)).astype(np.float32),at,g)
def baque(at,g=0.5): L=int(0.5*SR); tt=np.arange(L)/SR; put(fx,(np.sin(2*np.pi*70*tt)*np.exp(-tt/0.09)+0.5*lp(ruido(0.5),0.3)*np.exp(-tt/0.05)).astype(np.float32),at,g)
def boing(at,g=0.06): L=int(0.3*SR); tt=np.arange(L)/SR; f=220+260*np.exp(-tt/0.06)+40*np.sin(2*np.pi*18*tt); put(fx,(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt/0.12)).astype(np.float32),at,g)
def ronco(a,b,g=0.12):
    s=a
    while s<b:
        L=int(1.3*SR); tt=np.arange(L)/SR; r=lp(ruido(1.3),0.06)*(1+0.8*np.sign(np.sin(2*np.pi*38*tt)))*np.sin(np.pi*tt/1.3)**2; put(fx,(r*2).astype(np.float32),s,g)
        L2=int(0.9*SR); t2=np.arange(L2)/SR; put(fx,(lp(ruido(0.9),0.3)*np.sin(np.pi*t2/0.9)*0.5).astype(np.float32),s+1.5,g*0.6); s+=3.0

def nz(s): return re.sub(r'[^a-z]','',unicodedata.normalize('NFD',s.lower()))
def PAL(w,depois=0):
    for p in P:
        if p['ini']>=depois-0.01 and nz(p['p'])==nz(w): return p['ini']
    return depois
K=dict(um=PAL('Um',FI(0)),cav=PAL('cavalo',FI(1)),feio=PAL('feio',FI(3)),recuse=PAL('recuse',FI(3)),tromba=PAL('trombou',FI(5)),dois=PAL('dois',FI(13)),hmm=PAL('Hmm',FI(15)),nunca=PAL('nunca',FI(16)))
FRUTAS=[PAL(w,FI(7)) for w in ['acerola','goiaba','morango','abacaxi','laranja']]
def sino(at,m,g=0.05,d=1.4): put(fx,tom(NOTA(m),d,d*0.35,(1,0.4,0.15)),at,g)
def arpejo(at,notas,passo=0.07,g=0.05):
    for k,m in enumerate(notas): sino(at+k*passo,m,g)
def brilho(at,d=1.5,g=0.03):
    for s in np.arange(at,at+d,0.09): sino(s+rng.random()*0.04,96+int(rng.integers(0,8)),g*(0.5+rng.random()*0.5),0.5)
def piu(at,g=0.03):
    L=int(0.09*SR); tt=np.arange(L)/SR; f=3200+1400*np.sin(np.pi*tt/0.09)+300*rng.random(); put(fx,(np.sin(2*np.pi*np.cumsum(np.full(L,1.0)*f)/SR)*np.sin(np.pi*tt/0.09)).astype(np.float32),at,g)
# ---- passarinhos o tempo todo (ao ar livre)
s=0.8
while s<E['continua']-0.5:
    for k in range(int(rng.integers(2,5))): piu(s+k*0.13,0.012+0.01*rng.random())
    s+=1.2+rng.random()*2.2
# ---- abertura mágica e título
arpejo(0.35,[72,76,79,84,88,91],0.09,0.05); brilho(0.6,2.2,0.025); sino(1.2,84,0.05,2.5)
# ---- portão rangendo, passinhos na ponta do pé e corrida
um=K['um']; L=int(1.1*SR); tt=np.arange(L)/SR; f=180+90*np.sin(2*np.pi*1.3*tt)
put(fx,(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*lp(ruido(1.1),0.3)*np.sin(np.pi*tt/1.1)*0.6).astype(np.float32),um-0.15,0.05)
for s in np.arange(um+0.4,um+2.0,0.42): passo(s,0.05)
for s in np.arange(um+3.2,E['bosque']-0.2,0.15): passo(s,0.07)
# ---- bosque: rodopio
whoosh(E['bosque']+0.3,1.2,0.05); brilho(E['bosque']+0.5,1.2,0.02); whoosh(E['bosque']+2.6,1.0,0.04)
# ---- cavalo dormindo: respiração
for s in np.arange(K['cav']-0.2,E['acorda'],2.4):
    L=int(1.4*SR); tt=np.arange(L)/SR; put(fx,(lp(ruido(1.4),0.05)*np.sin(np.pi*tt/1.4)**2).astype(np.float32),s,0.05)
for s in np.arange(K['cav']+0.3,K['cav']+3.6,0.55): passo(s,0.05)
# ---- acorda: magia
ac=E['acorda']; arpejo(ac,[67,71,74,79,83,86,91],0.08,0.05); brilho(ac+0.2,FF(3)-ac,0.018)
L=int((FF(3)-ac)*SR); tt=np.arange(L)/SR; put(fx,((np.sin(2*np.pi*NOTA(55)*tt)+0.5*np.sin(2*np.pi*NOTA(62)*tt))*np.minimum(1,tt/1.0)*np.minimum(1,(L/SR-tt)/0.6)).astype(np.float32),ac+0.3,0.025)
re_=K['recuse']; put(fx,tom(NOTA(43),2.5,1.0,(1,0.6,0.4,0.2)),re_-0.05,0.12); put(fx,tom(NOTA(50),2.5,1.0,(1,0.5,0.3)),re_-0.05,0.08)
# ---- susto: pulo
su=E['susto']; boing(su+0.05,0.08); whoosh(su,0.5,0.06)
# ---- corrida pelo bosque e trombada
for s in np.arange(E['corre']+0.2,K['tromba'],0.15): passo(s+rng.random()*0.02,0.08)
for s in np.arange(K['tromba']-4.5,K['tromba'],0.5): passo(s,0.04)
tb=K['tromba']; baque(tb,0.6); put(fx,tom(1600,0.3,0.06,(1,0.5)),tb,0.06); boing(tb+0.05,0.09); baque(tb+0.45,0.35)
for k in range(6): piu(E['chao']+0.2+k*0.35,0.05)
# ---- frutas aparecendo no balão
put(fx,tom(NOTA(76),0.4,0.15,(1,0.3)),FI(7)+0.3,0.03)
for k,a in enumerate(FRUTAS): put(fx,tom(NOTA(79+k*2),0.35,0.08,(1,0.5,0.2)),a,0.06)
# ---- piquenique, corações, coqueiros
arpejo(E['piquenique']-0.1,[72,76,79,84],0.1,0.035)
for s in np.arange(FI(11)+0.2,FF(11),0.38): put(fx,tom(1300+300*rng.random(),0.15,0.05,(1,0.3)),s,0.03)
whoosh(K['dois']-0.1,1.6,0.06); arpejo(K['dois'],[60,64,67,72,76],0.12,0.03)
# ---- "Pedrorposo? Hmm...": suspense e susto dela
put(fx,tom(NOTA(52),1.2,0.4,(1,0.5)),K['hmm'],0.06); put(fx,tom(NOTA(51),1.2,0.4,(1,0.5)),K['hmm']+0.5,0.06)
wz=PAL('Wencleuza',FI(15))+0.6; put(fx,tom(NOTA(72),0.6,0.2,(1,0.6,0.3)),wz,0.06); put(fx,tom(NOTA(66),0.8,0.3,(1,0.6,0.3)),wz+0.12,0.06)
# ---- o cavalo pisca
pi=E['pisca']; brilho(pi+0.3,2.0,0.015); sino(K['nunca'],96,0.08,1.6); sino(K['nunca']+0.08,91,0.06,1.6)
co=E['continua']; arpejo(co+0.5,[60,64,67,72,76,79,84],0.11,0.05); put(fx,tom(NOTA(48),3.5,1.6,(1,0.5,0.3)),co+0.5,0.07)
salva(fx,'sfx-parte1.wav')
# ---- legenda karaokê 1920x1080
COR={'Narrador':'&H007AE2FF','Wencleuza':'&H00C08AFF','Cavalo':'&H00F0A0C8','Higlobento':'&H004AC0FF'}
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
open('legendas-parte1.ass','w').write(cab+'\n'.join(L)+'\n'); print('ok',len(grupos),'grupos')
