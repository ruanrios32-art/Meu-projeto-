# Musiquinha original da apresentação: a escala dó-ré-mi e uma dança de 4 s (120 BPM)
import numpy as np,wave,sys
R=44100;N=int(R*9);a=np.zeros(N);rng=np.random.default_rng(3)
def put(t,x,g):
    i=int(t*R);x=x[:max(0,N-i)];a[i:i+len(x)]+=x*g
def f(m):return 440*2**((m-69)/12)
def mar(m,d=.6):
    t=np.arange(int(R*d))/R;return (np.sin(2*np.pi*f(m)*t)*np.exp(-t*7)+.45*np.sin(2*np.pi*f(m)*4*t)*np.exp(-t*22))*np.minimum(1,t*400)
def bx(m,d=.32):
    t=np.arange(int(R*d))/R;return np.tanh(2*np.sin(2*np.pi*f(m)*t))*np.exp(-t*6)*np.minimum(1,t*200)
def kick():
    t=np.arange(int(R*.25))/R;return np.sin(2*np.pi*(50*t+7*(1-np.exp(-t*30))))*np.exp(-t*14)
def pal():
    t=np.arange(int(R*.16))/R;x=np.diff(rng.standard_normal(len(t)+1));return x*np.exp(-t*32)
def chi():
    t=np.arange(int(R*.05))/R;return np.diff(rng.standard_normal(len(t)+1))*np.exp(-t*90)
for i,m in enumerate([72,74,76,77,79,81,83]):
    put(i*.5,mar(m,.8),.5);put(i*.5,mar(m-12,.6),.25);put(i*.5,kick(),.45)
    if i>2:put(i*.5+.25,pal(),.12)
for k in range(4):put(3.5+k*.125,pal(),.1+k*.04)
ac=[(48,[60,64,67]),(53,[60,65,69]),(55,[59,62,67]),(48,[60,64,67])]
mel=[(0,79),(.5,76),(.75,77),(1,79),(1.5,84),(2,81),(2.5,77),(2.75,79),(3,81),(3.5,77),(4,79),(4.5,74),(4.75,76),(5,77),(5.5,83),(6,84),(6.5,79),(7,84)]
for b,m in mel:put(4+b*.5,mar(m,.9),.5);put(4+b*.5,mar(m+12,.4),.12)
for c,(b,n) in enumerate(ac):
    for k in range(2):
        t=4+c+k*.5
        put(t,kick(),.6);put(t+.25,pal(),.2);put(t,bx(b if k==0 else b+7-12),.2)
        for h in(0,.125,.25,.375):put(t+h,chi(),.06)
        for m in n:put(t+.25,mar(m,.3),.13)
for m in(60,64,67,72,84):put(8,mar(m,1),.28)
put(8,kick(),.7);put(8,pal(),.2);put(8,bx(36,.6),.25)
a*=np.minimum(1,(N-np.arange(N))/(R*.3));a=np.tanh(a*1.1);a*=.85/abs(a).max()
w=wave.open(sys.argv[1],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((a*32767).astype('<i2').tobytes())
