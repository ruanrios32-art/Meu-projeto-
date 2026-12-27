"""Mixagem: vozes + trilha e efeitos sintetizados. som.py <ep> <pasta vozes> <cortes.json> <saida.wav>"""
import sys,json,wave,re,numpy as np
ep,vz,cj,out=sys.argv[1:]; SR=44100
T=json.loads(open(f"{ep}/tempos.js").read()[len("const TEMPOS="):].strip().rstrip(";")); F=T["falas"]; N=int(T["dur"]*SR); r=np.random.default_rng(7)
w=lambda i,j:F[i]["pal"][j][1]
def ler(p):
    a=wave.open(p); return np.frombuffer(a.readframes(a.getnframes()),np.int16)/32768
def poe(b,s,t,g=1.):
    i=int(t*SR); s=s[max(0,-i):]; i=max(0,i); n=min(len(s),N-i)
    if n>0: b[i:i+n]+=s[:n]*g
def filt(x,a,b):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X*np.exp(-(f/b)**4)*(1-np.exp(-(f/max(a,1))**4)),len(x))
tt=lambda d:np.arange(int(d*SR))/SR
def sino(f,d=1.2,k=4): t=tt(d); return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t)*np.exp(-6*t)+.25*np.sin(2*np.pi*f*2*t))*np.exp(-k*t)
def corda(f,d=1.): t=tt(d); return sum(np.sin(2*np.pi*f*h*t)*np.exp(-(3+h*1.6)*t)/h for h in range(1,7))*np.minimum(1,t*300)
def vento(d=.32,a=500,b=4500): x=filt(r.normal(size=int(d*SR)),a,b); x/=abs(x).max(); return x*np.sin(np.pi*np.linspace(0,1,len(x)))**2
def baque(d=.7,f=62): t=tt(d); return np.sin(2*np.pi*(f*t+30*(1-np.exp(-18*t))/18))*np.exp(-6*t)
def brilho(): 
    b=np.zeros(int(1.9*SR))
    for i,f in enumerate([1319,1568,1976,2637,3136]): s=sino(f,1.2,5); k=int(i*.07*SR); b[k:k+len(s)]+=s
    return b*.4
V=np.zeros(N)
for f in F:
    a=ler(f"{vz}/f{f['i']:02d}.wav"); a=a/(np.sqrt(np.mean(a[abs(a)>.02]**2)))*.13; poe(V,a,f["off"])
S=np.zeros(N)
for i,c in enumerate(json.load(open(cj))["cortes"][1:]): poe(S,vento(.26+.08*(i%3)),c-.14,.055)
# chuva onde chove na cena
ch=filt(r.normal(size=N),700,7500); ch/=abs(ch).max(); env=np.zeros(N)
for a,b,g in [(0,w(2,6),.13),(w(3,3),w(8,8),.13),(w(13,5),w(15,10),.13),(w(16,0),w(16,6),.09)]: env[int(a*SR):int(b*SR)]=g
k=int(.25*SR); env=np.convolve(env,np.ones(k)/k,"same"); S+=ch*env
for t in [w(0,14),w(2,3),w(2,8)-.1,w(3,3)+.3,w(3,14),w(6,0)-.1,w(8,4),w(8,8),w(10,3),w(15,8),w(16,6)]: poe(S,brilho(),t,.10)
for t in [w(3,1),w(3,5),w(6,0),w(8,10),w(10,0),w(10,8),w(12,11),w(15,10),w(16,6)]: poe(S,baque(),t,.30)
for t in [w(4,3),w(14,0)]: poe(S,vento(.3,150,2500),t-.05,.4); poe(S,baque(.3,90),t+.05,.3)
for i in range(11): poe(S,sino(2100+r.random()*1500,.35,14),w(5,3)+.35+i*.12,.02)
for i,t in enumerate([w(15,3)+.3,w(15,5)+.42]): poe(S,vento(.35,300,3500),t,.22); poe(S,baque(.35,85),t,.35)
for i in range(6): poe(S,sino(1100-i*70,.25,16),w(13,4)+i*.22,.07)
t=tt(w(12,5)-w(12,0)); sir=np.sin(2*np.pi*np.cumsum(760+230*np.sin(2*np.pi*1.4*t))/SR)*np.linspace(.2,1,len(t)); poe(S,filt(sir,300,2600),w(12,0),.045)
tr=filt(r.normal(size=int(2.4*SR)),25,190); tr/=abs(tr).max(); poe(S,tr*np.exp(-1.6*tt(2.4))*np.minimum(1,tt(2.4)*25),w(13,3)-.1,.38)
# trilha: marimba/corda em lá menor, muda de clima por trecho
M=np.zeros(N); bpm=104; q=60/bpm; hz=lambda m:440*2**((m-69)/12)
AC={"mist":[[57,60,64],[53,57,60],[50,53,57],[52,56,59]],"leve":[[60,64,67],[57,60,64],[53,57,60],[55,59,62]],"tenso":[[57,60,64],[58,62,65],[57,60,64],[52,56,59]]}
fim=F[15]["t1"]+.05
def clima(t): return "mist" if t<w(4,0) else "leve" if t<w(5,3) else "mist" if t<w(9,0) else "leve" if t<w(10,0) else "tenso" if t<fim else "leve"
b=0
while b*q/2*1<T["dur"]-.6:
    t=b*q/2; c=clima(t); ac=AC[c][(b//8)%4]
    if not(fim-.05<t<w(16,0)):
        n=ac[[0,2,1,2,0,1,2,1][b%8]]+(12 if c!="tenso" else 0)
        poe(M,corda(hz(n),.9),t,.10 if c!="tenso" else .07)
        if b%8==0:
            d=tt(q*4+.4); poe(M,sum(np.sin(2*np.pi*hz(x-(12 if c=="tenso" else 0))*d+i) for i,x in enumerate(ac))*np.sin(np.pi*np.linspace(0,1,len(d)))**.6,t,.022)
            poe(M,corda(hz(ac[0]-24),1.4),t,.17)
        if c=="tenso": poe(M,baque(.25,70),t,.16 if b%2==0 else .06)
        elif c=="leve" and b%2: poe(M,vento(.05,4000,12000),t,.06)
    b+=1
d=int(.12*SR); e=np.convolve(abs(V),np.ones(d)/d,"same"); M*=1-.45*np.clip(e/.06,0,1)
M[int(fim*SR):int((w(16,0)-.02)*SR)]*=0
X=V*1.15+S*.7+M*.62; X=np.tanh(X*1.25); X*=.94/abs(X).max(); X[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))
a=wave.open(out,"wb"); a.setnchannels(1); a.setsampwidth(2); a.setframerate(SR); a.writeframes((X*32767).astype(np.int16).tobytes()); a.close(); print("som ok",len(X)/SR)
