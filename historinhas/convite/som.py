"""Mixagem do Convite no Lixo. python convite/som.py <pasta vozes> <cortes.json> <saida.wav> (rodar em historinhas/)"""
import sys,json; sys.path.insert(0,"."); import sintese as K; from sintese import *
vz,cj,out=sys.argv[1:]; T=json.loads(open("convite/tempos.js").read()[len("const TEMPOS="):].strip().rstrip(";")); F=T["falas"]; N=int(T["dur"]*SR); iniciar(N)
w=lambda i,j:F[i]["pal"][j][1]; f1=lambda i:F[i]["t1"]
V=np.zeros(N)
for f in F:
    a=ler(f"{vz}/f{f['i']:02d}.wav"); a=a/np.sqrt(np.mean(a[abs(a)>.02]**2))*.13
    if f["quem"]=="clara" and f["i"]>=13: # microfone do salão: eco leve
        e=np.concatenate([a,np.zeros(int(.5*SR))])
        for d,g in[(.09,.16),(.19,.10),(.31,.05)]: k=int(d*SR); e[k:k+len(a)]+=a*g
        a=e
    if f["i"]==13: a=np.tanh(a*1.5)
    poe(V,a,f["off"])
S=np.zeros(N)
for i,c in enumerate(json.load(open(cj))["cortes"][1:]): poe(S,vento(.24+.07*(i%3)),c-.13,.035)
def ruido(a,b,lo,hi,g,fade=.4):
    n=int((b-a)*SR); x=filt(r.normal(size=n),lo,hi); x/=abs(x).max(); k=min(int(fade*SR),n//2); x[:k]*=np.linspace(0,1,k); x[-k:]*=np.linspace(1,0,k); poe(S,x,a,g)
ruido(w(23,4),w(24,0),700,7500,.16); ruido(w(24,11),f1(24)+1.2,700,7500,.11); ruido(w(7,9),w(13,0),150,1100,.045)
for t in [0,.45,w(2,5),w(2,5)+.4,w(2,7)]: poe(S,vento(.32,1800,7000),t,.10)
for t in [w(0,4),w(24,1),w(1,5)]: poe(S,vento(.4,2500,9000),t,.12)
for i in range(5): poe(S,baque(.2,120),w(2,14)+i*.16+.1,.18)
for i in range(3):
    for q in range(8): poe(S,sino(1050 if q%2 else 1320,.07,8),w(3,0)+.2+i*.62+q*.045,.035)
for t in [w(10,7),w(6,8)]: poe(S,baque(.8,55),t,.28)
for i in range(6): poe(S,baque(.16,95),w(12,3)+i*.38,.14)
t=tt(.9); poe(S,np.sin(2*np.pi*(2350*t+30*np.sin(9*t)))*np.minimum(1,t*9)*np.exp(-2.6*t),w(13,0)-.35,.035)  # microfonia
poe(S,baque(1.1,48),w(13,0)-.02,.4)
oh=filt(r.normal(size=int(1.4*SR)),250,900); oh/=abs(oh).max(); poe(S,oh*np.sin(np.pi*np.linspace(0,1,len(oh)))**1.5,w(14,1),.12)
for t in [w(16,5),w(16,0)+.1,w(17,11),w(21,9),f1(24)+.4]: poe(S,brilho(),t,.08)
for i in range(10): poe(S,baque(.13,60),w(20,0)+i*.14,.13)
def aplauso(a,b,g):
    n=int((b-a)*SR); x=np.zeros(n+SR)
    for q in range(int((b-a)*95)):
        i=int(r.random()*n); m=int(.018*SR); c=r.normal(size=m)*np.exp(-np.linspace(0,7,m)); x[i:i+m]+=c*(.4+.6*r.random())
    x=filt(x,500,5200)[:n]; x/=abs(x).max(); k=int(.35*SR); x[:k]*=np.linspace(0,1,k); x[-k*2:]*=np.linspace(1,0,k*2); poe(S,x,a,g)
aplauso(w(22,11),f1(22)+.7,.42); aplauso(f1(24)+.7,T["dur"],.22)
tr=filt(r.normal(size=int(2.6*SR)),25,190); tr/=abs(tr).max(); poe(S,tr*np.exp(-1.4*tt(2.6))*np.minimum(1,tt(2.6)*25),w(23,4),.35)
# chorinho distante: vogal sintética, só na caixa
for a in [w(23,14),w(23,16)+.1,w(24,14)-.1]:
    t=tt(.55); f=430+90*np.sin(np.pi*t/.55)-60*t; ph=2*np.pi*np.cumsum(f)/SR; x=sum(np.sin(ph*h)*g for h,g in[(1,.5),(2,1),(3,.8),(4,.3),(5,.2)])*np.sin(np.pi*t/.55)**.7; poe(S,filt(x*(1+.25*np.sin(2*np.pi*13*t)),350,2600),a,.028)
# trilha: piano + cordas; cresce no palco, cala no segredo, volta cheia no fim
M=np.zeros(N); hz=lambda m:440*2**((m-69)/12)
def piano(m,d=2.2):
    t=tt(d); f=hz(m); return sum(np.sin(2*np.pi*f*h*(1+.0004*h*h)*t)*np.exp(-(1.3+h*.75)*t)/h**1.4 for h in range(1,8))*np.minimum(1,t*200)*np.minimum(1,(d-t)*8)
def cordas(ac,d): t=tt(d); return sum(np.sin(2*np.pi*hz(m)*t*(1+dt)+.02*np.sin(2*np.pi*5*t)*hz(m)/200+i)/h if h==1 else np.sin(2*np.pi*hz(m)*h*t*(1+dt))/h**2 for i,m in enumerate(ac) for h in(1,2,3) for dt in(-.0012,.0013))*np.minimum(1,t/.6)*np.minimum(1,(d-t)/.6)
TR=[[57,60,64],[53,57,60],[48,55,64],[55,59,62]]; FE=[[48,55,64],[55,59,62],[57,60,64],[53,57,60]]; q=60/80/2
ini2,fim2,fim=w(15,0),f1(22)+.3,f1(24)
def modo(t):
    if t<w(8,0): return TR,.10,.010
    if t<w(12,9): return TR,.07,.020
    if t<ini2: return None
    if t<w(21,0): return FE,.11,.014
    if t<fim2: return FE,.15,.030
    if t<w(24,0): return TR,.05,.012
    if t<w(24,20)-.2: return FE,.10,.016
    return FE,.17,.036
b=0
while b*q<T["dur"]-.3:
    t=b*q; m=modo(t)
    if m:
        ac=m[0][(b//8)%4]; poe(M,piano(ac[[0,1,2,1,2,1,2,1][b%8]]+12),t,m[1])
        if b%8==0:
            poe(M,piano(ac[0]-12,3.4),t,m[1]*1.5); poe(M,cordas(ac,q*8+.5),t,m[2])
            if m[2]>=.03: poe(M,piano(ac[2]+24),t,m[1]*.7)
        if b%8==4 and m[2]>=.03: poe(M,piano(ac[1]+24),t,m[1]*.6)
    b+=1
d=int(.15*SR); e=np.convolve(abs(V),np.ones(d)/d,"same"); M*=1-.5*np.clip(e/.06,0,1)
MUSICA=0  # sem música de fundo (pedido do dono); .62 liga de novo
X=V*1.15+S*.7+M*MUSICA; X=np.tanh(X*1.2); X*=.94/abs(X).max(); k=int(.7*SR); X[-k:]*=np.linspace(1,0,k)
a=wave.open(out,"wb"); a.setnchannels(1); a.setsampwidth(2); a.setframerate(SR); a.writeframes((X*32767).astype(np.int16).tobytes()); a.close(); print("som ok",len(X)/SR)
