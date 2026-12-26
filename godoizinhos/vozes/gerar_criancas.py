import numpy as np,librosa,pyworld as pw,soundfile as sf,glob,sys
from concurrent.futures import ProcessPoolExecutor
from scipy.signal import fftconvolve,butter,sosfilt
from scipy.ndimage import gaussian_filter1d as gf
SR=24000; FP=5.0
def load(f):
  y,_=librosa.load(f,sr=SR); y,_=librosa.effects.trim(y,top_db=32); return y/np.abs(y).max()*.9
def mf(y): 
  return librosa.util.normalize(librosa.feature.mfcc(y=y,sr=SR,n_mfcc=16,hop_length=120,n_fft=1024)[1:],axis=0)
def ana(f):
  y=load(f).astype(np.float64)
  f0,t=pw.harvest(y,SR,f0_floor=70,f0_ceil=600,frame_period=FP)
  return y,f0,pw.cheaptrick(y,f0,t,SR),pw.d4c(y,f0,t,SR)
def stretchmap(n,dur,hold,reg):
  N=int(dur*1000/FP); u=np.linspace(0,1,N); x=np.linspace(0,1,801); w=np.ones(800); m=(x[1:]>reg[0])&(x[1:]<reg[1]); w[m]*=hold
  w=gf(w,6); c=np.r_[0,np.cumsum(w)]/w.sum(); return np.interp(u,c,x)*(n-1)
def regiao(f0):  # miolo da ultima vogal sonora
  i=np.where(f0>0)[0]; e=i[-1]; st=e
  while st>0 and f0[st-1]>0: st-=1
  L=e-st; return ((st+.60*L)/len(f0),(st+.93*L)/len(f0))
def voz(a):
  f,ref,dur,hold,base,warp,seed,arc=a
  r=np.random.default_rng(seed); y,f0,sp,ap=ana(f); n=len(f0)
  if ref:  # alinha as silabas com a voz de referencia
    yr,fr,_,_=ana(ref); _,wp=librosa.sequence.dtw(mf(yr.astype(np.float32)),mf(y.astype(np.float32))); wp=wp[::-1]
    nr=wp[-1,0]+1; m=np.array([wp[wp[:,0]==i,1].mean() for i in range(nr)]); m=np.maximum.accumulate(gf(m,3))
    pos=np.interp(stretchmap(nr,dur,hold,regiao(fr)),np.arange(nr),m).clip(0,n-1)
  else: pos=stretchmap(n,dur,hold,regiao(f0))
  N=len(pos); i0=pos.astype(int); i1=np.minimum(i0+1,n-1); w=(pos-i0)[:,None]
  S=np.exp((1-w)*np.log(sp[i0]+1e-14)+w*np.log(sp[i1]+1e-14)); A=(1-w)*ap[i0]+w*ap[i1]
  v=(f0[np.round(pos).astype(int)]>0); med=np.median(f0[f0>0]); t=np.arange(N)*FP/1000; u=np.linspace(0,1,N)
  lf=np.interp(np.arange(n),np.where(f0>0)[0],np.log(f0[f0>0]/med)); lf=gf(lf,4)[np.round(pos).astype(int)]
  jit=gf(r.normal(size=N),5); jit/=jit.std()+1e-9
  c=np.interp(u,[0,.3,.5,.75,1],arc)/12*np.log(2)
  F=base*np.exp(.35*lf+c+.012*jit+.012*np.sin(2*np.pi*r.uniform(5,7)*t)*np.clip(u*2-1,0,1))*v
  # trato vocal menor (crianca)
  K=S.shape[1]; k=np.arange(K); src=np.clip(k/warp,0,K-1)
  S=np.exp(np.array([np.interp(src,k,np.log(s)) for s in S])); A=np.array([np.interp(src,k,s) for s in A])
  hz=k*SR/2/(K-1); g=6*np.clip((hz-500)/1500,0,1)-5*np.clip((hz-5500)/4000,0,1)  # brilho de grito
  S*=10**(g/10); A=np.clip(A+.04,0,1)
  o=pw.synthesize(F,S.copy(order='C'),A.copy(order='C'),SR,FP); o/=np.abs(o).max()+1e-9
  env=np.sqrt(gf(o**2,SR*.03)+1e-6); o=o/env**.4*(1-.55*(1-np.interp(np.arange(len(o))/SR,t,gf(v.astype(float),2)))); o/=np.abs(o).max(); o=np.tanh(2.2*o)/np.tanh(2.2)
  f_=int(.012*SR); o[:f_]*=np.linspace(0,1,f_); q=int(.09*SR); o[-q:]*=np.linspace(1,0,q)**1.5
  return o*.5
def sala(x,r,rt=.45,wet=.16):
  n=int(rt*1.3*SR); ir=r.normal(size=(n,2))*np.exp(-6.9*np.arange(n)/SR/rt)[:,None]
  ir=sosfilt(butter(2,[300,5000],'band',fs=SR,output='sos'),ir,axis=0); ir/=np.sqrt((ir**2).sum(0))
  ir=np.r_[np.zeros((int(.012*SR),2)),ir]; m=np.stack([fftconvolve(x[:,c],ir[:,c]) for c in(0,1)],1)[:len(x)]
  return x+wet*m
G=sorted(glob.glob('raw/g_*.mp3')); REF='raw/g_fr_d.mp3'
def jobs(tag,n,dur,hold,arc,seed,pat=None):
  r=np.random.default_rng(seed); L=[]; fs=G if pat is None else sorted(glob.glob(pat))
  for i in range(n):
    f=fs[i%len(fs)]; male='_an_' in f or '_br_' in f
    L.append((tag,(f,REF if pat is None else None,dur*r.uniform(.95,1.05),hold,r.uniform(270,390),r.uniform(1.18,1.34) if male else r.uniform(1.02,1.17),seed*100+i,[a+r.normal()*.6 for a in arc])))
  return L
ARC=[0,4,2,1,-1]
def ruido_palma(r,n,ini,fim,dens):
  o=np.zeros((n,2))
  for t in r.uniform(ini,fim,int(dens*(fim-ini))):
    m=int(.03*SR); c=r.normal(size=m)*np.exp(-np.arange(m)/SR/r.uniform(.003,.007)); c=sosfilt(butter(2,[r.uniform(800,1300),r.uniform(2500,4500)],'band',fs=SR,output='sos'),c)
    p=r.uniform(.15,.85); i=int(t*SR); 
    if i+m<n: o[i:i+m]+=np.outer(c,[np.sqrt(1-p),np.sqrt(p)])*r.uniform(.3,1)
  return o
def main():
  J=jobs('solo',1,1.25,1.4,[0,4,4,3,0],3)+jobs('g1',7,1.2,1.3,ARC,1)+jobs('g2',16,1.25,1.4,ARC,2)+jobs('g3',30,1.8,2.4,[0,4,3,4,2],4)
  J+=jobs('e',16,1.7,3,[-2,3,5,4,-3],5,'raw/e_*')+jobs('u',10,1.2,2.5,[-3,3,7,5,-2],6,'raw/u_*')+jobs('v',6,.9,1.5,[0,4,4,2,-2],7,'raw/v_*')+jobs('h',10,1.0,1,[2,3,1,0,-2],8,'raw/h_*')
  J[0]=('solo',('raw/g_fr_d.mp3',None,1.2,1.2,320,1.1,1,[0,4,4,3,0]))
  with ProcessPoolExecutor(4) as ex: O=list(ex.map(voz,[j[1] for j in J]))
  B={}
  for (t,_),o in zip(J,O): B.setdefault(t,[]).append(o)
  r=np.random.default_rng(9)
  def mix(ev,dur,palma=None):
    n=int(dur*SR); x=np.zeros((n,2))
    for t,vs,sp,gain in ev:
      for j,o in enumerate(vs):
        i=int(max(0,t+(0 if j==0 else abs(r.normal()*sp)))*SR); p=.5 if j==0 else r.uniform(.1,.9)
        g=gain/len(vs)**.5*(1.5 if j==0 else r.uniform(.6,1.1)); e=min(n,i+len(o)); x[i:e]+=np.outer(o[:e-i],[np.sqrt(1-p),np.sqrt(p)])*g
    if palma: x+=ruido_palma(r,n,*palma)*.12
    x=sala(x,r); x=np.tanh(x/np.percentile(np.abs(x),99.7)*.7); x/=np.abs(x).max()/.9
    q=int(.35*SR); x[-q:]*=np.linspace(1,0,q)[:,None]**1.5; return x
  sf.write('solo.wav',mix([(0.02,B['solo'],0,1)],1.7),SR)
  sf.write('grito-unico.wav',mix([(.03,B['g3'],.025,1)],2.4),SR)
  full=[(.03,B['g1'],.02,.8),(1.55,B['g2'],.022,.95),(3.1,B['g3'],.025,1.15),(4.75,B['e'],.12,.8),(5.1,B['u'],.35,.55),(5.2,B['v'],.4,.4),(5.7,B['h'],.45,.5)]
  sf.write('completo.wav',mix(full,7.3,(4.7,6.9,45)),SR)
if __name__=='__main__': main()
