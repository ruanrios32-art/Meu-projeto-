# A Casa do Dudu, episódio 1: efeitos (portas, apito, geladeira, passos, ronco, grilos...) e legenda karaokê 16:9.
# Música: a do usuário (audio/musica/musica-fundo-longa.wav, sem a vinheta do TikTok), na montagem.
import wave, json, re, numpy as np
SR=48000; rng=np.random.default_rng(13)
J=json.load(open('../../../audio/casadudu/ep1/tempos-ep1.json')); P=J['palavras']; F=J['falas']; E=J['eventos']; DUR=J['total']; n=int(DUR*SR); t=np.arange(n)/SR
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
# ---- abertura: chamada da Voz da Casa, título
for f in F:
    if f['quem']=='Casa': plim(max(0,f['ini']-0.9),0.07)
whoosh(E['titulo']-0.2,0.9,0.14); put(fx,tom(NOTA(72),1.8,0.8,(1,0.5,0.3)),E['titulo']+0.4,0.07); put(fx,tom(NOTA(76),1.8,0.8,(1,0.5,0.3)),E['titulo']+0.5,0.06); put(fx,tom(NOTA(79),2.0,0.9,(1,0.5,0.3)),E['titulo']+0.6,0.06)
# ---- portas de vidro abrindo (e ding-dong de quem chega) + passos
PORTAS=[E['entrada']+0.45,E['rayssa_entra']-0.15,E['gabriel'],E['lari']-0.05,E['murilo']-0.05]
for k,a in enumerate(PORTAS):
    whoosh(a,0.6,0.09); whoosh(a+2.4,0.6,0.05)
    if k: put(fx,tom(NOTA(76),1.0,0.5,(1,0.4)),a-0.6,0.07); put(fx,tom(NOTA(72),1.2,0.6,(1,0.4)),a-0.3,0.07)
for s in np.arange(E['entrada']+1.0,E['entrada']+2.8,0.32): passo(s,0.18)
for s in np.arange(E['rayssa_entra'],E['rayssa_entra']+1.9,0.3): passo(s,0.16)
for s in np.arange(E['lari']+0.1,E['lari']+2.8,0.33): passo(s,0.14)
for s in np.arange(E['murilo']+0.1,E['murilo']+2.6,0.36): passo(s,0.14)
for s in np.arange(E['gabriel']+0.15,E['gabriel']+4.9,0.16): passo(s,0.13)
# ---- sofá: boing a cada pulo
s0=E['sofa'];k=1
while s0+k*np.pi/5.2<E['conf1']-0.1: boing(s0+k*np.pi/5.2,0.07); k+=1
# ---- apitos da Coordenadora, geladeira
apito(E['rayssa_entra']-0.05,0.5,0.1); apito(E['geladeira']+0.1,0.45,0.1)
ge=E['geladeira']; put(fx,lp(ruido(0.25),0.3)*env(int(0.25*SR),0.005,0.06),ge,0.12); faixa(ge+0.1,F[13]['ini'],(np.sin(2*np.pi*120*np.arange(int(12*SR))/SR)*0.5).astype(np.float32),0.025)
put(fx,lp(ruido(0.2),0.4)*env(int(0.2*SR),0.002,0.04),F[13]['ini']+0.05,0.12)
# ---- live da Lari: coraçõezinhos, celular confiscado (zuuup)
for s in np.arange(E['lari']+3.2,E['celular']-0.3,0.42): put(fx,tom(1400+400*rng.random(),0.12,0.03,(1,0.3)),s,0.04)
voo=E['celular']+1.4; L=int(1.2*SR); tt=np.arange(L)/SR; f=500+2600*(tt/1.2)**2; put(fx,(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*tt/1.2)).astype(np.float32),voo,0.08); whoosh(voo,1.2,0.08)
# ---- Murilo: tropeço e baque
tr=E['tropeca']; whoosh(tr+0.3,0.4,0.08); baque(tr+0.68,0.55); put(fx,tom(1800,0.4,0.1,(1,0.6)),tr+0.75,0.05)
# ---- corrida dos quartos: correria
for s in np.arange(F[22]['fim']-0.5,E['quarto']-0.1,0.07): passo(s+rng.random()*0.03,0.1)
for k in range(3): whoosh(E['correm']+k*1.2-0.15,0.35,0.07)
put(fx,tom(NOTA(67),0.3,0.1,(1,0.5)),F[22]['fim']-0.45,0.05)
# ---- quarto: ronco do Gabriel
ronco(E['gabriel_cama']-0.5,E['noite']-0.3,0.12)
# ---- noite: grilos, ronco e suspense
for s in rng.uniform(E['noite'],DUR-2,90):
    L=int(0.05*SR); tt=np.arange(L)/SR; put(fx,(np.sin(2*np.pi*4300*tt)*np.sin(np.pi*tt/0.05)*(0.5+0.5*np.sign(np.sin(2*np.pi*60*tt)))).astype(np.float32),s,0.012)
ronco(E['gancho']+0.4,E['gancho']+5.4,0.1)
L=int(9*SR); tt=np.arange(L)/SR; put(fx,(np.sin(2*np.pi*55*tt)*np.minimum(1,tt/1.5)*np.exp(-np.maximum(0,tt-6)/1.0)).astype(np.float32),E['gancho']+3.5,0.15)
put(fx,tom(NOTA(57),3,1.2,(1,0.5,0.3)),E['pov_chao']+0.3,0.06); put(fx,tom(NOTA(60),3,1.2,(1,0.5,0.3)),E['pov_chao']+0.3,0.05)
co=E['continua']; put(fx,tom(NOTA(48),3,1.5,(1,0.5,0.3,0.2)),co+0.6,0.1); put(fx,tom(NOTA(55),3,1.5,(1,0.5,0.3)),co+0.6,0.07); put(fx,tom(NOTA(63),3,1.5,(1,0.5,0.3)),co+0.6,0.06)
salva(fx,'sfx-ep1.wav')
# ---- legenda karaokê 1920x1080
COR={'Dudu':'&H0000E1FF','Casa':'&H003AA0FF','Rayssa':'&H00FF8AC8','Gabriel':'&H005A6AFF','Lari':'&H00D88AFF','Murilo':'&H00FFD07A'}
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
open('legendas-ep1.ass','w').write(cab+'\n'.join(L)+'\n'); print('ok',len(grupos),'grupos')
