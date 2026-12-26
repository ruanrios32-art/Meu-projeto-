# Trilha original da intro (150 BPM, 13 s): música + efeitos casados com intro.html
import numpy as np,wave,sys
R=44100;N=R*13;mus=np.zeros(N);sfx=np.zeros(N);g=np.random.default_rng(7);B=.4
def put(b,t,x,v):
    i=int(t*R);x=x[:max(0,N-i)];b[i:i+len(x)]+=x*v
T=lambda d:np.arange(int(R*d))/R
f=lambda m:440*2**((m-69)/12)
osc=lambda fr:2*np.pi*np.cumsum(fr)/R
def lp(x,k):
    return np.convolve(x,np.ones(k)/k,'same')
def ruido(d):return g.standard_normal(int(R*d))
def mar(m,d=.45):
    t=T(d);return(np.sin(2*np.pi*f(m)*t)*np.exp(-t*8)+.5*np.sin(8*np.pi*f(m)*t)*np.exp(-t*24))*np.minimum(1,t*500)
def metal(m,d=.3):
    t=T(d);x=sum(np.sin(2*np.pi*f(m)*k*t+.3*np.sin(2*np.pi*5.5*t))/k**1.1*(1 if k<3 else np.exp(-t*4)) for k in range(1,8));e=np.minimum(1,t*70)*np.minimum(1,(d-t)*30)*(.65+.35*np.exp(-t*8));return x*e*.5
def piz(m):
    t=T(.25);return sum(np.sin(2*np.pi*f(m)*k*t)/k*np.exp(-t*(12+5*k)) for k in range(1,6))
def tuba(m,d=.28):
    t=T(d);return np.tanh(1.8*np.sin(2*np.pi*f(m)*t)+.5*np.sin(4*np.pi*f(m)*t))*np.exp(-t*5)*np.minimum(1,t*150)
def bumbo(d=.28):
    t=T(d);return np.sin(2*np.pi*(48*t+6*(1-np.exp(-t*32))))*np.exp(-t*13)
def caixa():
    t=T(.18);return(np.diff(ruido(.18),prepend=0)*.6+.6*np.sin(2*np.pi*190*t))*np.exp(-t*24)
def palma():
    t=T(.15);x=np.diff(ruido(.15),prepend=0);return lp(x,3)*(np.exp(-t*34)+.5*np.exp(-np.abs(t-.015)*200))
def chim(d=.05,k=80):
    t=T(d);return np.diff(ruido(d),prepend=0)*np.exp(-t*k)
def prato(d=1.4):return chim(d,3.2)
def varre(d,sobe=True):
    n=ruido(d);t=T(d)/d;a=lp(n,5)*t+lp(n,40)*3*(1-t);e=t**2 if sobe else np.sin(np.pi*t)**1.5;return a*e
def apito(d,a,b):
    fr=np.linspace(0,1,int(R*d));return np.sin(osc(a*(b/a)**fr))*np.sin(np.pi*fr)**.4
def boing(d=.5):
    t=T(d);return np.sin(osc(230+170*np.exp(-t*3)*np.sin(2*np.pi*13*t)+t*160))*np.exp(-t*5.5)
def pop(a=500,b=1300):
    t=T(.07);return np.sin(osc(np.linspace(a,b,len(t))))*np.exp(-t*28)
# cena 1
put(sfx,0,varre(.4),.55);put(sfx,.38,bumbo(.5),1.0);put(sfx,.38,prato(),.22)
for m in(48,55,60,64,67):put(mus,.4,metal(m,.32),.2)
put(sfx,.82,pop(300,900),.5)
for i,m in enumerate([60,63,66,69]):put(mus,1.0+i*.13,piz(m),.33);put(mus,1.0+i*.13,piz(m-12),.25)
put(sfx,1.45,apito(.25,500,260),.18);put(sfx,1.7,boing(),.5);put(sfx,1.9,pop(700,1800),.6);put(sfx,1.9,mar(88,.5),.35)
put(sfx,2.33,varre(.5,False),.5)
for k in range(8):put(sfx,2.36+k*.055,bumbo(.06),.4)
for m in(59,65,68,74):put(mus,2.62,metal(m,.38),.2)
put(sfx,2.62,bumbo(),.6);put(sfx,3.0,varre(.35,False),.45)
# cena 2: corre-corre (6 tempos) em dó
ac=[[48,55,60,64,67],[53,48,60,65,69],[55,50,62,65,71]]
cor=[79,76,79,84,83,81,79,77,81,77,81,84,83,81,79,77,79,74,77,83,81,79,77,74]
for q in range(6):
    t=3.2+q*B;a=ac[q//2]
    put(mus,t,tuba(a[0]-12 if a[0]>50 else a[0]),.38);put(mus,t+B/2,tuba(a[1]-(12 if a[1]>50 else 0)),.3)
    put(mus,t,bumbo(),.55);put(mus,t+B/2,caixa(),.22)
    for m in a[2:]:put(mus,t+B/2,piz(m),.14)
    for k in range(4):put(mus,t+k*B/4,chim(),.07);put(mus,t+k*B/4,mar(cor[q*4+k],.25),.3)
put(sfx,4.2,apito(.36,1500,420),.16);put(sfx,4.55,boing(.4),.42);put(sfx,5.4,varre(.35,False),.5)
# cena 3: 10 rostos, um por tempo, subindo
for n,m in enumerate([60,62,64,65,67,69,71,72,74,76]):
    t=5.6+n*B
    b=[48,43,48,41,43,45,43,48,43,43][n];put(mus,t,tuba(b),.4);put(mus,t+B/2,tuba(b+7 if b<46 else b-5),.25)
    put(mus,t,metal(m,.24),.3);put(mus,t,metal(m-8 if n in(2,5,9) else m-5,.24),.13);put(mus,t,mar(m+12,.4),.33);put(mus,t+B/2,mar(m+19 if n%2 else m+16,.25),.16)
    put(mus,t,bumbo(),.6);put(mus,t+B/2,palma(),.36)
    for k in range(4):put(mus,t+k*B/4,chim(),.06)
    put(sfx,t,pop(420+n*50,1200+n*80),.4)
for k in range(8):put(mus,9.2+k*.05,caixa(),.05+k*.025)
put(sfx,9.4,varre(.35,False),.5)
# cena 4
for k in range(5):put(sfx,9.65+k*.07,piz(55+k),.25)
put(sfx,10.0,apito(.4,350,1900),.2);put(sfx,10.4,bumbo(.6),1.05);put(sfx,10.4,prato(1.8),.26);put(sfx,10.4,mar(96,.8),.35)
for m in(48,60,64,67,72):put(mus,10.4,metal(m,.36),.19)
for j in range(10):put(sfx,10.5+j*.085,pop(500+j*60,1300+j*70),.22)
fim=[(1,79),(1.5,79),(2,81),(2.5,79),(3,83),(4,84)]
for b,m in fim:
    d=.36 if b not in(3,4) else(.36 if b==3 else 1.0)
    if b in(1.5,2,2.5):d=.18
    put(mus,10.4+b*B,metal(m-12,d),.34);put(mus,10.4+b*B,mar(m,.6),.36)
    for h in({79:(64,60),81:(65,60),83:(67,62),84:(67,64)}[m]):put(mus,10.4+b*B,metal(h,d),.12)
for q,b in enumerate([48,43,41,43,48]):
    t=10.4+q*B;put(mus,t,tuba(b,.35 if q<4 else .7),.42);put(mus,t,bumbo(),.6)
    if q<4:put(mus,t+B/2,palma(),.36);[put(mus,t+k*B/4,chim(),.06) for k in range(4)]
put(mus,12.0,prato(1.0),.16);put(sfx,12.35,mar(100,.6),.22);put(sfx,12.35,mar(103,.6),.16)
x=mus*.85+sfx*.8
for d,v in((.031,.16),(.047,.12),(.073,.08)):  # sala curta
    k=int(d*R);y=np.zeros(N);y[k:]=x[:-k]*v;x=x+y
x*=np.minimum(1,(N-np.arange(N))/(R*.35));x=np.tanh(x*1.15);x*=.9/np.abs(x).max()
w=wave.open(sys.argv[1],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((x*32767).astype('<i2').tobytes())
