"""Sons sintetizados compartilhados. Antes de usar: iniciar(N)"""
import wave,numpy as np
SR=44100; r=np.random.default_rng(7); N=0
def iniciar(n):
    global N; N=n
def ler(p):
    a=wave.open(p); x=np.frombuffer(a.readframes(a.getnframes()),np.int16)/32768; f=a.getframerate()
    return x if f==SR else np.interp(np.arange(0,len(x),f/SR),np.arange(len(x)),x)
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
