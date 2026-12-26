# Junta as vozes gemini-*.wav numa multidao: python3 multidao.py saida.wav
import glob,os,sys,numpy as np,librosa,pyworld as pw,soundfile as sf
from concurrent.futures import ProcessPoolExecutor
from scipy.ndimage import gaussian_filter1d as gf
from scipy.signal import fftconvolve,butter,sosfilt
SR=24000; FP=5.; A=os.path.dirname(os.path.abspath(__file__)); N=28
def base(f):
  y,_=librosa.load(f,sr=SR); y,_=librosa.effects.trim(y,top_db=30); return (y/np.abs(y).max()).astype(float)
def mf(y): return librosa.util.normalize(librosa.feature.mfcc(y=y.astype(np.float32),sr=SR,n_mfcc=16,hop_length=120,n_fft=1024)[1:],axis=0)
def alinha(y):  # quadro da voz y para cada quadro da voz 1, silaba com silaba
  R=mf(base(A+'/gemini-1.wav')); _,w=librosa.sequence.dtw(R,mf(y)); w=w[::-1]
  m=np.array([w[w[:,0]==i,1].mean() for i in range(R.shape[1])]); return np.maximum.accumulate(gf(m,3))
def crianca(a):
  f,semi,warp,vel,seed=a; r=np.random.default_rng(seed); y=base(f)
  f0,t=pw.harvest(y,SR,f0_floor=150,f0_ceil=900,frame_period=FP); sp=pw.cheaptrick(y,f0,t,SR); ap=pw.d4c(y,f0,t,SR); n=len(f0)
  al=alinha(y); L=len(al); M=int(L*vel); u=np.linspace(0,1,M); k=np.linspace(0,1,7); d=np.r_[0,r.normal(size=5)*.004,0]
  pos=np.interp(np.clip(u+np.interp(u,k,d),0,1)*(L-1),np.arange(L),al).clip(0,n-1); i=np.round(pos).astype(int)
  j=gf(r.normal(size=M),6); j/=j.std(); l=gf(r.normal(size=M),60); l/=l.std()
  F=f0[i]*2**((semi+.12*j+.45*l)/12); K=sp.shape[1]; q=np.arange(K); src=np.clip(q/warp,0,K-1)
  S=np.exp(np.array([np.interp(src,q,np.log(sp[x]+1e-14)) for x in i])); P=np.array([np.interp(src,q,ap[x]) for x in i])
  o=pw.synthesize(F,S.copy(order='C'),P.copy(order='C'),SR,FP); o/=np.abs(o).max(); e=int(.06*SR); o[-e:]*=np.linspace(1,0,e); return o
def main(out):
  fs=sorted(glob.glob(A+'/gemini-*.wav')); r=np.random.default_rng(5); J=[]
  for c in range(N): J.append((fs[c%len(fs)],float(np.linspace(-2.5,3,N)[c]+r.normal()*.3),r.uniform(.94,1.09),r.uniform(.98,1.04),c))
  with ProcessPoolExecutor(4) as ex: V=list(ex.map(crianca,J))
  n=int(SR*3.7); x=np.zeros((n,2))
  def put(o,t,p,g): i=int(t*SR); e=min(n,i+len(o)); x[i:e]+=np.outer(o[:e-i],[np.sqrt(1-p),np.sqrt(p)])*g
  for k,f in enumerate(fs): put(crianca((f,0,1,1,900+k)) if k else base(f),.06,.5 if len(fs)==1 else r.uniform(.3,.7),.95 if k==0 else .75/len(fs)**.5)
  for o in V: put(o,.06+min(.06,abs(r.normal()*.022)),r.uniform(.03,.97),.19*r.uniform(.6,1.15))
  m=int(.6*SR); ir=r.normal(size=(m,2))*np.exp(-6.9*np.arange(m)/SR/.5)[:,None]; ir=sosfilt(butter(2,[300,5000],'band',fs=SR,output='sos'),ir,axis=0); ir/=np.sqrt((ir**2).sum(0))
  x=x+.10*np.stack([np.r_[np.zeros(300),fftconvolve(x[:,c],ir[:,c])][:n] for c in(0,1)],1)
  x=np.tanh(x/np.percentile(np.abs(x),99.7)*.8); x*=.65/np.abs(x).max(); e=int(.2*SR); x[-e:]*=np.linspace(1,0,e)[:,None]; sf.write(out,x,SR)
if __name__=='__main__': main(sys.argv[1])
