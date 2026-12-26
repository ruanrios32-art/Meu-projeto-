# Grito curto: poucas vozes limpas, no mesmo tempo, sem multiplicar
import numpy as np,librosa,soundfile as sf,subprocess,sys,os
from scipy.ndimage import gaussian_filter1d as gf
D=os.path.dirname(os.path.abspath(__file__)) if len(sys.argv)<3 else sys.argv[2]; SR=48000
T=os.environ.get('TMPDIR','/tmp')
def load(i):
  y,_=librosa.load(f'{D}/gemini-{i}.wav',sr=SR); y,_=librosa.effects.trim(y,top_db=30); return y/np.abs(y).max()*.9
H=480
def mf(y): return librosa.util.normalize(librosa.feature.mfcc(y=y,sr=SR,n_mfcc=14,hop_length=H,n_fft=2048,fmax=8000)[1:],axis=0)
ref=load(1); R=mf(ref); n=R.shape[1]
# mapa de tempo da voz 1: encurta tudo e mais ainda a vogal final
def alvo(dur,cur):
  u=np.linspace(0,1,n); w=np.where((u>.60)&(u<.88),cur,1.); w=gf(w,4); c=np.r_[0,np.cumsum(w)[:-1]]; return c/c[-1]*dur
def voz(i,dur,cur,f0):
  y=load(i); m=np.arange(n)
  if i!=1:
    _,w=librosa.sequence.dtw(R,mf(y)); w=w[::-1]; m=np.array([w[w[:,0]==k,1].mean() for k in range(n)]); m=np.maximum.accumulate(gf(m,3))
  a=alvo(dur,cur); L=[]; last=-1
  for k in range(5,n-5,7):
    s=int(m[k]*H); t=int(a[k]*SR)
    if s>last+800: L.append((s,t)); last=s
  f=f'{T}/v{i}'; sf.write(f+'.wav',y,SR); open(f+'.map','w').write('\n'.join(f'{s} {t}' for s,t in L))
  p=librosa.yin(y,fmin=200,fmax=700,sr=SR); st=12*np.log2(f0/np.median(p))
  subprocess.run(['rubberband','-3','-q','--timemap',f+'.map','-D',str(dur),'-p',f'{st:.2f}',f+'.wav',f+'o.wav'],check=True)
  o,_=sf.read(f+'o.wav'); print(i,'semitons',round(st,1),'dur',round(len(o)/SR,2)); return o/np.sqrt((o**2).mean())*.12
def main(out,dur=1.6,cur=.6,f0=430,vs=((1,.5,1.),(7,.22,.3),(5,.78,.25))):
  N=int((dur+.35)*SR); x=np.zeros((N,2))
  for j,(i,p,g) in enumerate(vs):
    o=voz(i,dur,cur,f0*[1,1.012,.985,1.02][j]); d=int(j*.006*SR); e=min(N-d,len(o)); x[d:d+e]+=np.outer(o[:e],[np.sqrt(1-p),np.sqrt(p)])*g*1.4
  x=np.tanh(x/np.percentile(np.abs(x),99.8)*.75); x/=np.abs(x).max()/.85; sf.write(out,x,SR)
if __name__=='__main__': main(sys.argv[1])
