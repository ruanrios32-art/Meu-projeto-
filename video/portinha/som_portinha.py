# O Casarão Cor-de-Rosa 2: efeitos (chuva, trovão, portas, passos...) e legenda karaokê 16:9. Música: a do usuário (audio/musica/musica-fundo-longa.wav, sem a vinheta do TikTok), na montagem.
import wave, json, re, numpy as np
SR=48000; rng=np.random.default_rng(11)
J=json.load(open('../../audio/portinha/tempos-portinha.json')); P=J['palavras']; F=J['falas']; E=J['eventos']; DUR=J['total']; n=int(DUR*SR); t=np.arange(n)/SR
FI=lambda i:F[i]['ini']; FF=lambda i:F[i]['fim']
def salva(x,nome):
    w=wave.open(nome,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes()); w.close()
def put(b,sig,at,g=1.0):
    i=int(at*SR); e=min(n,i+len(sig))
    if 0<=i<n: b[i:e]+=g*sig[:e-i]
def lp(x,al):   # passa-baixa de 1 polo (versão rápida via filtro IIR em blocos)
    x=np.asarray(x,np.float64); y=np.empty_like(x); acc=0.0; b=1-al
    # aproximação exata em vetores: y[n]=al*sum b^k x[n-k]; feito por blocos para não estourar
    B=4096; p=b**np.arange(B)
    for i in range(0,len(x),B):
        seg=x[i:i+B]; m=len(seg); c=np.convolve(seg,al*p[:m])[:m]+acc*b*p[:m]*b**0
        y[i:i+m]=c; acc=y[i+m-1]
    return y.astype(np.float32)
def ruido(s): return rng.standard_normal(int(s*SR)).astype(np.float32)
def env(L,a,d): tt=np.arange(L)/SR; return (np.minimum(1,tt/a)*np.exp(-tt/d)).astype(np.float32)
fx=np.zeros(n,np.float32)
# chuva o tempo todo (mais forte perto das janelas), some no fim quando apaga a luz
ch=lp(ruido(DUR)[:n],0.35)-lp(ruido(DUR)[:n],0.02); ch/=np.abs(ch).max()
nivel=np.interp(t,[0,E['escritorio'],E['escritorio']+0.01,E['explora'],E['explora']+6.1,DUR],[0.07,0.07,0.06,0.06,0.04,0.04])
nivel*=np.clip((E['saimae']+5.2-t)/1.5,0.25,1)
fx+=ch*nivel
for s in rng.uniform(0,DUR,900): L=int(0.02*SR); put(fx,ruido(0.02)*env(L,0.001,0.004),s,0.025)   # pingos na janela
def trovao(at,g):
    L=int(4*SR); r=lp(ruido(4),0.01); r/=np.abs(r).max(); tt=np.arange(L)/SR
    put(fx,(r*(np.minimum(1,tt/0.05)*np.exp(-tt/1.2))*(1+0.6*np.sin(2*np.pi*1.7*tt))).astype(np.float32),at,g)
    put(fx,lp(ruido(0.3),0.4)*env(int(0.3*SR),0.002,0.06),at,g*0.5)
trovao(1.25,0.9); trovao(FF(24)+0.2,1.0)
# digitação da mãe (quando ela não está olhando)
for s in np.arange(0.5,E['pacote'],0.11):
    if any(FI(i)-0.1<s<FF(i)+0.4 for i in (9,11)): continue
    if rng.random()<0.75: L=int(0.03*SR); put(fx,lp(ruido(0.03),0.6)*env(L,0.001,0.006),s+rng.random()*0.05,0.12)
# pacote: papel, entrega; papel rasgando
for s in [FI(13)+0.4,FI(13)+1.2,E['bilhete']-0.2]: put(fx,lp(ruido(0.35),0.5)*env(int(0.35*SR),0.02,0.1),s,0.25)
for k in range(5): put(fx,lp(ruido(0.18),0.7)*env(int(0.18*SR),0.005,0.05),E['boneco']+0.8+k*0.13,0.35)
# escritório: passos, toc-toc, porta abrindo, cadeira girando, porta rangendo
e0=E['escritorio']
for s in np.arange(e0-0.6,e0+0.4,0.5): put(fx,lp(ruido(0.1),0.3)*env(int(0.1*SR),0.003,0.03),s,0.35)
def toc(at,g=0.8):
    L=int(0.18*SR); tt=np.arange(L)/SR; put(fx,(np.sin(2*np.pi*160*tt)*np.exp(-tt/0.03)+0.5*lp(ruido(0.18),0.5)*np.exp(-tt/0.01)).astype(np.float32),at,g)
for k in [0.7,1.05,1.4]: toc(e0+k)
def rangido(at,d=0.8,f0=300,g=0.2):
    L=int(d*SR); tt=np.arange(L)/SR; f=f0+120*np.sin(2*np.pi*1.3*tt/d)+40*np.sin(2*np.pi*23*tt); ph=2*np.pi*np.cumsum(f)/SR
    s=np.sign(np.sin(ph))*0.4+np.sin(2*ph)*0.3; put(fx,(lp(s.astype(np.float32),0.3)*np.sin(np.pi*tt/d)*(0.6+0.4*np.abs(np.sin(2*np.pi*31*tt)))).astype(np.float32),at,g)
rangido(FF(18)+0.2,0.9,280,0.18)
def cadeira(at): rangido(at,0.45,620,0.07)
cadeira(FI(20)+0.4); cadeira(FF(27)+0.2); cadeira(E['balanca']+2.3)
for k in range(4): rangido(E['balanca']+0.2+k*0.72,0.6,330+20*k,0.2)
for s in np.arange(FI(31)+0.2,FI(31)+0.9,0.25): put(fx,lp(ruido(0.12),0.5)*env(int(0.12*SR),0.005,0.04),s,0.15)
# corredor: passos na madeira e lápis riscando
ex=E['explora']
for s in np.arange(ex+0.1,ex+6.1,1/1.9): L=int(0.12*SR); tt=np.arange(L)/SR; put(fx,(np.sin(2*np.pi*95*tt)*np.exp(-tt/0.04)+0.3*lp(ruido(0.12),0.4)*np.exp(-tt/0.02)).astype(np.float32),s,0.4)
for a in [0.8,1.5,2.0,2.6,3.2,3.4,4.4,4.6,4.9,5.4]:
    for k in range(3): put(fx,lp(ruido(0.07),0.8)*env(int(0.07*SR),0.005,0.02),ex+a+k*0.08,0.12)
for s in np.arange(ex+6.4,FI(33)+0.2,0.55): put(fx,lp(ruido(0.12),0.3)*env(int(0.12*SR),0.003,0.03),s,0.3)
# sala: maçaneta, passos da mãe, chave, portinha
for s in np.arange(FI(35),FI(35)+1.1,0.09): put(fx,(lp(ruido(0.05),0.7)*env(int(0.05*SR),0.002,0.01)),s,0.3)
def passosMae(a,b):
    for s in np.arange(a,b,0.42): L=int(0.1*SR); tt=np.arange(L)/SR; put(fx,(np.sin(2*np.pi*110*tt)*np.exp(-tt/0.03)+0.4*lp(ruido(0.1),0.5)*np.exp(-tt/0.015)).astype(np.float32),s,0.35)
c=E['chave']; v1=c+0.2+1.4+0.5+1.1
passosMae(E['maevem']-0.6,E['maevem']+2.0); passosMae(c+0.2,c+1.6); passosMae(c+2.1,v1); passosMae(E['saimae']+0.1,E['saimae']+1.9)
for k in range(6): L=int(0.06*SR); tt=np.arange(L)/SR; put(fx,(np.sin(2*np.pi*(3200+600*k)*tt)*np.exp(-tt/0.015)).astype(np.float32),c+2.0+k*0.11,0.05)   # chaveiro
L=int(0.12*SR); tt=np.arange(L)/SR; put(fx,(np.sin(2*np.pi*900*tt)*np.exp(-tt/0.01)+0.5*lp(ruido(0.12),0.6)*np.exp(-tt/0.01)).astype(np.float32),v1+0.15,0.4)   # clique da fechadura
rangido(v1+0.3,0.7,240,0.22); rangido(E['saimae']-0.6,0.6,260,0.15)
L=int(5*SR); tt=np.arange(L)/SR; put(fx,(np.sin(2*np.pi*55*tt)*np.minimum(1,tt/1.5)*np.exp(-np.maximum(0,tt-3)/0.8)).astype(np.float32),E['saimae']+2.5,0.15)   # zumbido grave no fim
salva(fx,'sfx-portinha.wav')
# legenda karaokê 1920x1080
COR={'Dudu':'&H0000E1FF','Mae':'&H009C7BFF','Pai':'&H00FFC88A'}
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
open('legendas-portinha.ass','w').write(cab+'\n'.join(L)+'\n'); print('ok',len(grupos),'grupos')
