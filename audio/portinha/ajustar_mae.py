# Ajusta a interpretação de 2 falas da Mãe (pedido do usuário):
#  - "Que legal, filho": sem graça, no automático (entonação reta, mais lenta, mais baixa)
#  - "Não, Dudu, a chuva...": quase brava (mais firme, mais rápida, mais forte no "Não, Dudu")
import parselmouth as pm, numpy as np
from parselmouth.praat import call
s=pm.Sound('brutos/mae.wav'); sr=s.sampling_frequency; x=s.values[0].copy()
def manip(a,b,f0fn,dur,gain_db):
    p=s.extract_part(a,b); m=call(p,'To Manipulation',0.01,75,500)
    pt=call(m,'Extract pitch tier'); n=call(pt,'Get number of points'); T=b-a
    pts=[(call(pt,'Get time from index',i),call(pt,'Get value at index',i)) for i in range(1,n+1)]
    call(pt,'Remove points between',0,T)
    for t,f in pts: call(pt,'Add point',t,f0fn(t/T,f))
    call([pt,m],'Replace pitch tier')
    dt=call(m,'Extract duration tier'); call(dt,'Add point',0,dur); call(dt,'Add point',T,dur); call([dt,m],'Replace duration tier')
    y=call(m,'Get resynthesis (overlap-add)').values[0]*10**(gain_db/20)
    return y
# "Que legal, filho" — reta e caindo: 190 Hz -> 160 Hz, 15% mais lenta, -2 dB
y1=manip(1.72,3.42,lambda u,f:0.35*f+0.65*(190-30*u),1.15,-2.0)
# "Não, Dudu, a chuva tá muito forte..." — 7% mais rápida, +3 dB, "Não, Dudu" mais tenso e forte
a,b=4.28,7.98
def f2(u,f):
    t=a+u*(b-a); return f*(1.12 if t<5.2 else 0.97)
y2=manip(a,b,f2,0.93,3.0)
# reforço extra no "Não, Dudu" e encurta a pausa depois dele
cut=int((5.20-a)*0.93*sr); y2[:cut]*=10**(2/20)
gap0=int((5.25-a)*0.93*sr); gap1=int((5.62-a)*0.93*sr); y2=np.concatenate([y2[:gap0],y2[gap0+int(0.22*sr):]])
def fade(y,n=int(0.01*sr)):y=y.copy();y[:n]*=np.linspace(0,1,n);y[-n:]*=np.linspace(1,0,n);return y
y1,y2=fade(y1),fade(y2)
i=lambda t:int(t*sr)
out=np.concatenate([x[:i(1.72)],y1,x[i(3.42):i(4.28)],y2,x[i(7.98):]])
out=np.clip(out,-0.99,0.99)
pm.Sound(out,sr).save('brutos/mae-ajustada.wav','WAV')
print('ok',len(out)/sr)
