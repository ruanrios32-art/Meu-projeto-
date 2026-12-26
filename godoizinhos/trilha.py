# Trilha original da intro (160 BPM, 15 s, jazz de perseguição): música + efeitos casados com intro.html
import numpy as np,wave,sys
R=44100;N=R*15;mus=np.zeros(N);sfx=np.zeros(N);g=np.random.default_rng(7);B=.375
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
# --- jazz de desenho: baixo andando, prato com suingue, metais e xilofone. Melodia nossa.
def cav(t,v=.16):put(mus,t,chim(.12,26),v*.8);put(mus,t+B,chim(.12,26),v*.8);put(mus,t+B*5/3,chim(.06,50),v*.55)
def baixo(t0,ns):
    for i,m in enumerate(ns):put(mus,t0+i*B,piz(m)+0,.62)
def ac(t,ms,d=.16,v=.17):
    for m in ms:put(mus,t,metal(m,d),v)
def xil(t0,seq,v=.34):  # (tempo em batidas com suingue, nota)
    for b,m in seq:put(mus,t0+b*B,mar(m,.3),v)
def risco(d):
    t=T(d);x=np.diff(ruido(d),prepend=0);return lp(x,3)*(.5+.5*np.sin(2*np.pi*9*t))*np.minimum(1,(d-t)*20)
def zip_(d,a,b):
    fr=np.linspace(0,1,int(R*d));return np.sign(np.sin(osc(a*(b/a)**fr)))*np.minimum(1,(1-fr)*8)*.35
S3=2/3
# A 0-3,75: lápis, espiadinha na ponta do pé, puxão, letras caindo
put(sfx,0,risco(.55),.34)
for i in range(11):put(mus,.0+i*.04,mar(72+[0,2,4,7,9,12,14,16,19,21,24][i],.2),.2)
put(sfx,.45,pop(300,1100),.5)
for i,m in enumerate([53,57,60,57]):put(mus,.75+i*B*.5,piz(m),.5);put(mus,.75+i*B*.5,mar(m+24,.2),.14)
put(sfx,1.5,boing(.3),.35);put(sfx,1.6,zip_(.95,900,170),.16)
for k in range(12):put(sfx,1.62+k*.08,bumbo(.05),.3)
for i in range(11):put(sfx,2.36+i*.045,mar([84,79,86,76,81,88,74,83,78,72,69][i],.25),.32)
put(sfx,2.45,bumbo(.4),.8);put(sfx,2.72,pop(200,600),.5);ac(2.76,(53,59,62,68),.34,.19);put(sfx,3.28,varre(.5,False),.5)
for i in range(10):put(mus,3.3+i*.045,mar(65+i*2,.2),.2)
# B 3,75-6,75: 8 tempos em fá, a corrida e o tapete
t0=3.75
baixo(t0,[41,45,48,50,51,50,48,45])
for b in range(0,8,2):cav(t0+b*B)
xil(t0,[(0,77),(S3,76),(1,77),(1+S3,81),(2,84),(2+S3,81),(3,77),(3+S3,74),(4,75),(4+S3,77),(5,81)])
ac(t0+B*S3,(57,63,67));ac(t0+B*(2+S3),(57,63,67));ac(t0+3*B,(56,62,66),.1)
put(sfx,t0+.62,varre(.2,False),.4);put(sfx,t0+1.05,apito(.4,500,1500),.16);put(sfx,t0+1.45,bumbo(.4),1.0);put(sfx,t0+1.45,caixa(),.3)
put(sfx,t0+1.42,apito(.33,1500,350),.13);put(sfx,t0+1.75,bumbo(.5),1.1);put(sfx,t0+1.75,prato(.8),.2);put(sfx,t0+1.75,boing(.45),.35);put(sfx,t0+1.7,pop(),.4)
for i in range(4):  # risada nos metais (uá-uá)
    n=metal(72-i,.13);put(mus,t0+1.92+i*.15,n*np.abs(np.sin(np.linspace(0,3.14,len(n)))),.42)
put(sfx,t0+2.5,varre(.4,False),.5);put(sfx,6.6,varre(.28,False),.45)
# C 6,75-10,125: 9 tempos; portas e embolada
t0=6.75
baixo(t0,[46,50,53,55,53,51]);[cav(t0+b*B) for b in(0,2,4)]
xil(t0,[(0,82),(S3,81),(1,82),(1+S3,86),(2,84),(2+S3,82),(3,79),(3+S3,77),(4,80),(4+S3,82),(5,84),(5+S3*.5,86),(5+S3,87)])
for b in(S3,1+S3,2+S3,3+S3,4+S3):ac(t0+b*B,(58,62,65,68),.1,.13)
for k in(.02,.5,.6,1.1,1.35,1.75):put(sfx,t0+k,pop(260,520),.35);put(sfx,t0+k+.05,varre(.18,False),.2)
put(sfx,t0+1.8,zip_(.3,200,1100),.14);put(sfx,t0+2.12,bumbo(.6),1.15);put(sfx,t0+2.12,prato(1.2),.26);put(sfx,t0+2.12,boing(.6),.4)
for i,(d,ms) in enumerate([(.13,(65,69,74)),(.13,(65,69,74)),(.42,(67,72,77))]):ac(t0+2.42+[0,.1875,.375][i],ms,d,.22)
for i in range(3):put(sfx,t0+[2.4,2.52,2.6][i],pop(500+i*150,1300+i*200),.35)
baixo(t0+2.42,[48,53]);
# D 10,125: corrida em volta da logo, rufo que cresce e a poeira
t0=10.125
put(sfx,10.0,varre(.3,False),.4)
for k in range(34):put(mus,t0+k*.05,caixa(),.03+k*.0065)
for k in range(20):put(mus,t0+k*.085,mar(60+k+(k%2)*4,.16),.12+k*.009)
baixo(t0,[41,43,45,47]);put(sfx,t0+.5,varre(1.25),.45)
F0=t0+1.72 # tudo pronto: frase final
put(sfx,F0,prato(1.8),.26);put(sfx,F0,bumbo(.5),1.0)
fim=[(0,77,.3),(1,81,.2),(1+S3,82,.12),(2,84,.3),(3,86,.2),(3+S3,84,.12),(4,82,.16),(4+S3,79,.12),(5,83,.2)]
for b,m,d in fim:
    ac(F0+b*B,(m-12,),d,.4);put(mus,F0+b*B,mar(m,.5),.34)
for b,h in((0,(53,57,60)),(2,(53,57,63)),(4,(58,62,65)),(5,(55,58,64))):ac(F0+b*B,h,.26,.13)
baixo(F0,[41,45,48,51,46,48]);[cav(F0+b*B) for b in(0,2,4)]
for b in(1,3,5):put(mus,F0+b*B,palma(),.34)
put(sfx,F0+.62,apito(.42,1600,350),.15);put(sfx,F0+1.04,bumbo(.4),.95);put(sfx,F0+1.04,boing(.35),.3)
for i,(b,v) in enumerate([(1.57,.5),(1.92,.32),(2.2,.18)]):put(sfx,F0+b,boing(.25),v)
X=F0+6*B  # acorde final: "tchã!"
ac(X,(53,57,60,65,69,74,77),.62,.15);put(mus,X,tuba(41,.7),.5);put(mus,X,bumbo(.5),.9);put(mus,X,prato(1.0),.22);put(sfx,F0+2.15,mar(101,.7),.2)
x=mus*.85+sfx*.8
for d,v in((.031,.16),(.047,.12),(.073,.08)):  # sala curta
    k=int(d*R);y=np.zeros(N);y[k:]=x[:-k]*v;x=x+y
x*=np.minimum(1,(N-np.arange(N))/(R*.35));x=np.tanh(x*1.15);x*=.9/np.abs(x).max()
w=wave.open(sys.argv[1],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((x*32767).astype('<i2').tobytes())
