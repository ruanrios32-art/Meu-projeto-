# Trilha da vinheta "Godoizinhos!" (7 s): python3 trilha-grito.py saida.wav grito.wav
import numpy as np,soundfile as sf,sys
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000; DUR=7.; N=int(DUR*SR); r=np.random.default_rng(3); mus=np.zeros((N,2)); fx=np.zeros((N,2)); B=.4
def bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def put(bus,t,o,g=1,p=.5):
  i=int(t*SR); e=min(N,i+len(o)); 
  if e>i: bus[i:e]+=np.outer(o[:e-i],[np.sqrt(1-p),np.sqrt(p)])*g
f=lambda m:440*2**((m-69)/12); tt=lambda d:np.arange(int(d*SR))/SR
def marimba(m,d=.45): t=tt(d); h=f(m); return (np.sin(2*np.pi*h*t)*np.exp(-7*t)+.35*np.sin(2*np.pi*4*h*t)*np.exp(-22*t)+.12*np.sin(2*np.pi*9.8*h*t)*np.exp(-50*t))*np.minimum(1,t/.002)
def uke(m,d=.5):  # corda dedilhada
  P=int(SR/f(m)); b=r.uniform(-1,1,P); o=np.zeros(int(d*SR)); 
  for i in range(0,len(o),P): k=o[i:i+P]; k[:]=b[:len(k)]; b=.497*(b+np.roll(b,1))
  return o*np.exp(-3*tt(d))
def baixo(m,d=.3): t=tt(d); return (np.sin(2*np.pi*f(m)*t)+.3*np.sin(4*np.pi*f(m)*t))*np.exp(-6*t)*np.minimum(1,t/.004)
def bumbo(): t=tt(.22); return np.sin(2*np.pi*(52*t+ 5*(1-np.exp(-30*t))))*np.exp(-14*t)
def palma():
  o=np.zeros(int(.2*SR))
  for d in(0,.011,.021): k=int(d*SR); o[k:]+=(r.normal(size=len(o))*np.exp(-tt(.2)*38))[:len(o)-k]
  return bp(o,900,4500)
def chocalho(): return bp(r.normal(size=int(.05*SR)),6000,12000)*np.exp(-tt(.05)*70)
def brilho(m): t=tt(1.3); return sum(np.sin(2*np.pi*f(m)*k*t)*np.exp(-(3+k)*t)/k for k in(1,2.76,5.4))
def pop(h=500): t=tt(.09); return np.sin(2*np.pi*(h*t+h*6*t*t))*np.exp(-38*t)
# 1) rostinhos: um toque por troca, subindo a escala
esc=[60,64,67,69,67,71,72,76,74,77,79,76,81,79,83,84,86,88,91,96]
for i,m in enumerate(esc):
  put(mus,i*.1,marimba(m),.30+.012*i,.3+.4*(i%2)); 
  if i%2==0: put(mus,i*.1,chocalho(),.5)
  if i%4==0: put(mus,i*.1,bumbo(),.5)
  if i%4==2: put(mus,i*.1,palma(),.35)
# 2) pausa: dois pinguinhos e o ar subindo
put(fx,2.15,pop(420),.35); put(fx,2.4,pop(640),.35)
t=tt(.5); s=bp(r.normal(size=len(t)),700,5000)*(t/.5)**3; put(fx,2.3,s,.5)
# 3) grito: pulo da turma
T0=2.8
put(fx,T0,bumbo(),1.1); 
for i in range(5): put(fx,T0+.02+i*.045,pop(380+i*90),.22,.2+.15*i)
ch=[(48,[60,64,67]),(53,[60,65,69]),(55,[59,62,67]),(48,[60,64,67])]
for b in range(8):  # base alegre ate o acorde final
  a=T0+b*B; bs,ac=ch[b//2]
  put(mus,a,baixo(bs-12 if b%2==0 else bs-5),.55); put(mus,a,bumbo(),.65 if b%2==0 else .3)
  if b%2: put(mus,a,palma(),.55)
  for k,m in enumerate(ac): put(mus,a+.2+k*.007,uke(m+12,.25),.16,.35); put(mus,a+k*.007,uke(m+12,.18),.09,.65)
  put(mus,a,chocalho(),.4); put(mus,a+.2,chocalho(),.6)
# 4) logo: batida, brilho e melodiazinha
L=4.4; put(fx,L,bumbo(),1.2); put(fx,L,bp(r.normal(size=int(.9*SR)),3000,12000)*np.exp(-tt(.9)*5),.35)
for i,m in enumerate([84,88,91,96,100,103]): put(fx,L+i*.05,brilho(m),.09,.2+.12*i)
for d,m in[(0,76),(.2,79),(.4,84),(.8,83),(1.0,79),(1.2,81),(1.4,83)]: put(mus,L+d,marimba(m,.6),.34,.45); 
F=6.0
for m in(36,48): put(mus,F,baixo(m,.9),.5)
for k,m in enumerate([60,64,67,72,76]): put(mus,F+k*.012,uke(m+12,.95),.18,.2+.15*k)
put(mus,F,marimba(84,.9),.4); put(mus,F,bumbo(),.8); put(mus,F,palma(),.5); put(fx,F,brilho(96),.12)
def sala(x,wet): m=int(.5*SR); ir=bp(r.normal(size=m),400,6000)*np.exp(-tt(.5)*14); ir/=np.sqrt((ir**2).sum()); return x+wet*np.stack([fftconvolve(x[:,c],ir)[:N] for c in(0,1)],1)
v,_=sf.read(sys.argv[2]); V=np.zeros((N,2)); i=int((T0-.06)*SR); V[i:i+len(v)]=v
duck=np.interp(np.arange(N)/SR,[T0-.05,T0+.02,4.3,4.5],[1,.42,.42,1])[:,None]
x=(sala(mus,.12)*duck*.62+sala(fx,.10)*np.where(duck<.9,.7,1)*.6)+sala(V,.05)*.95
x=np.tanh(x*1.05); x*=.84/np.abs(x).max(); q=int(.4*SR); x[-q:]*=np.linspace(1,0,q)[:,None]; sf.write(sys.argv[1],x,SR)
