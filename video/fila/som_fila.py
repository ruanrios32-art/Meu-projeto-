# A Fila dos Sonhos: música de piano suave (musica-fila.wav) e efeitos leves (sfx-fila.wav)
import wave, json, numpy as np
SR=48000; rng=np.random.default_rng(3)
TJ=json.load(open('../../audio/fila/tempos-fila-rapida.json')); P=TJ['palavras']; DUR=TJ['total']; n=int(DUR*SR); t=np.arange(n)/SR
T=lambda i:P[i]['ini']
def salva(x,nome,g):
    w=wave.open(nome,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x*g,-1,1)*32767).astype(np.int16).tobytes()); w.close()
def put(buf,sig,at,g=1.0):
    i=int(at*SR); e=min(n,i+len(sig))
    if 0<=i<n: buf[i:e]+=g*sig[:e-i]
def nota(f,dur=2.6,vel=1.0):
    L=int(dur*SR); tt=np.arange(L)/SR
    s=sum(a*np.sin(2*np.pi*f*k*tt)*np.exp(-tt*(1.4+k*0.9)) for k,a in [(1,1),(2,0.45),(3,0.18),(4,0.08)])
    s*=np.minimum(1,tt/0.006); return (s*vel).astype(np.float32)
mf=lambda m:440*2**((m-69)/12)
# progressão I–V–vi–IV em Dó (C G Am F), 76 bpm, arpejo em colcheias + baixo + melodia simples
bpm=76; b=60/bpm
prog=[[48,55,60,64,67],[43,50,55,59,62],[45,52,57,60,64],[41,48,53,57,60]]
mel=[[76,74,72,74],[74,71,67,71],[72,71,69,67],[69,72,72,0]]
mus=np.zeros(n,np.float32); compasso=4*b; k=0; s=0.0
while s<DUR:
    ac=prog[k%4]
    put(mus,nota(mf(ac[0]-12),4.5,0.55),s)
    for j in range(8):
        put(mus,nota(mf(ac[1+[0,1,2,3,2,1,2,3][j]]),2.2,0.32),s+j*b/2)
    if 12<s<DUR-12 and (k//4)%2==1:
        for j,m in enumerate(mel[k%4]):
            if m: put(mus,nota(mf(m),2.8,0.38),s+j*b)
    s+=compasso; k+=1
# pad bem baixinho
pad=np.zeros(n,np.float32)
for i,s in enumerate(np.arange(0,DUR,compasso)):
    L=int((compasso+1.5)*SR); tt=np.arange(L)/SR; env=np.minimum(1,tt/1.2)*np.clip((compasso+1.5-tt)/1.2,0,1)
    sig=sum(np.sin(2*np.pi*mf(m)*tt) for m in prog[i%4][1:4])/3; put(pad,(sig*env).astype(np.float32),s)
mus=mus/np.abs(mus).max()+0.12*pad
# respira: some no "nó na garganta", volta forte no final
env=np.ones(n,np.float32)
env*=1-0.5*np.clip((t-T(287))/1.0,0,1)*np.clip((T(296)+1-t)/1.0,0,1)
env*=1+0.35*np.clip((t-T(472))/2,0,1)
env*=np.clip(t/1.5,0,1)*np.clip((DUR-t)/4,0,1)
salva(mus*env/np.abs(mus*env).max(),'musica-fila.wav',0.8)
# efeitos
fx=np.zeros(n,np.float32)
def lp(x,al):
    y=np.empty_like(x); acc=0.0
    for i in range(len(x)): acc+=al*(x[i]-acc); y[i]=acc
    return y
def whoosh(d=0.35):
    L=int(d*SR); x=lp(rng.standard_normal(L).astype(np.float32),0.12); return x*np.sin(np.linspace(0,np.pi,L))**2
def plim(f=1568,d=1.2): return nota(f,d,1)+0.5*nota(f*1.5,d,1)
def click():
    L=int(0.12*SR); tt=np.arange(L)/SR; return (rng.standard_normal(L)*np.exp(-tt/0.008)+0.6*rng.standard_normal(L)*np.exp(-np.maximum(0,tt-0.06)/0.01)*(tt>0.06)).astype(np.float32)
def pop(): L=int(0.09*SR); tt=np.arange(L)/SR; return (np.sin(2*np.pi*(500+2500*tt)*tt)*np.exp(-tt/0.03)).astype(np.float32)
cortes=[16,33,36,42,52,60,63,82,87,106,113,126,138,144,158,162,176,189,199,209,213,220,228,237,250,258,263,272,278,287,296,297,318,343,358,362,366,370,383,398,404,416,425,438,452,472,480]
for c in cortes: put(fx,whoosh(),T(c)-0.25,0.10)
for i in [45,47,49,76,95,102,160,224,225,226,254,255,256,330,335,388,391,395,434]: put(fx,pop(),T(i)-0.05,0.25)
put(fx,click(),T(161),0.5); put(fx,click(),T(33)+0.2,0.25)
for s in np.arange(np.ceil((T(472)-0.12)/2.2)*2.2,T(480)-0.12,2.2): put(fx,click(),s,0.4)
for i in [254,330,416,472]: put(fx,plim(),T(i),0.10)
for s in np.arange(np.ceil((T(113)-0.12)*1.3)/1.3,T(126)-0.12,1/1.3): put(fx,nota(2200,0.12,1),s,0.08)   # bip do caixa
salva(fx,'sfx-fila.wav',1.0)
print('ok',DUR)
