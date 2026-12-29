"""Áudios gravados por personagem -> falas cortadas + tempos.js. cortar.py <ep> <saida>
Encurta silêncios, acha cada palavra (whisper) e casa com o texto de falas.json. Pausas extras em pausas.json {fala: seg}."""
import sys,json,os,re,unicodedata,subprocess,wave,numpy as np
from difflib import SequenceMatcher
from faster_whisper import WhisperModel
ep,out=sys.argv[1:3]; SO=sys.argv[3:] # nomes extras: só transcreve essas vozes (dá para rodar em paralelo)
SR=24000; os.makedirs(out,exist_ok=True)
L=json.load(open(f"{ep}/falas.json")); PZ=json.load(open(f"{ep}/pausas.json")) if os.path.exists(f"{ep}/pausas.json") else {}
nz=lambda s:re.sub(r"[^a-z0-9]","",unicodedata.normalize("NFD",s.lower()).encode("ascii","ignore").decode())
M=None
def ler(p,sr): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",p,"-ac","1","-ar",str(sr),"-f","s16le","-"],capture_output=True).stdout,np.int16).astype(np.float32)/32768
def aperta(a,mx=.30):
    h=int(.01*SR); n=len(a)//h; e=np.sqrt((a[:n*h].reshape(n,h)**2).mean(1)); e=np.convolve(e,np.ones(3)/3,"same"); som=e>max(.006,np.percentile(e,95)*.035)
    som=np.convolve(som,np.ones(9),"same")>0; ps=[]; i=0; sil=[]
    while i<n:
        j=i
        while j<n and som[j]==som[i]: j+=1
        if som[i]: ps.append(a[i*h:j*h])
        else:
            d=min((j-i)*h,int(mx*SR)); ps.append(np.concatenate([a[i*h:i*h+d//2],a[j*h-(d-d//2):j*h]])); 
        i=j
    return np.concatenate(ps)
res=[None]*len(L)
for src in dict.fromkeys(q for q,_ in L):
    if SO and src not in SO: continue
    p=f"{ep}/vozes/{src}.wav"
    if not os.path.exists(p): print("FALTA",src); continue
    a=aperta(ler(p,SR)); a/=np.sqrt(np.mean(a[abs(a)>.02]**2))/.13
    ids=[i for i,(q,_) in enumerate(L) if q==src]; alvo=[(i,w) for i in ids for w in L[i][1].split()]
    b=np.interp(np.arange(0,len(a),SR/16000),np.arange(len(a)),a).astype(np.float32)
    cj=f"{out}/{src}.json"
    if SO or not os.path.exists(cj):
        M=M or WhisperModel("small",compute_type="int8",cpu_threads=2)
        json.dump([(w.word,w.start,w.end) for g in M.transcribe(np.clip(b,-1,1),language="pt",word_timestamps=True,beam_size=1,temperature=0,condition_on_previous_text=False)[0] for w in g.words],open(cj,"w"))
    if SO: continue
    W=json.load(open(cj))
    n,m=len(alvo),len(W); D=np.full((n+1,m+1),-1e9); D[:,0]=-.4*np.arange(n+1); D[0,:]=-.4*np.arange(m+1); B=np.zeros((n+1,m+1),int)
    sm=lambda x,y:2*SequenceMatcher(None,nz(x),nz(y)).ratio()-.8
    for i in range(1,n+1):
        for j in range(1,m+1):
            c=[D[i-1,j-1]+sm(alvo[i-1][1],W[j-1][0]),D[i-1,j]-.4,D[i,j-1]-.4]; B[i,j]=int(np.argmax(c)); D[i,j]=max(c)
    T=[None]*n; i,j=n,m
    while i and j:
        if B[i,j]==0: T[i-1]=[W[j-1][1],W[j-1][2]]; i-=1; j-=1
        elif B[i,j]==1: i-=1
        else: j-=1
    ruins=[alvo[k][1] for k in range(n) if T[k] is None]
    k=0
    while k<n:
        if T[k] is None:
            z=k
            while z<n and T[z] is None: z+=1
            x0=T[k-1][1] if k else 0; x1=T[z][0] if z<n else len(a)/SR
            for u in range(k,z): T[u]=[x0+(x1-x0)*(u-k)/(z-k),x0+(x1-x0)*(u-k+1)/(z-k)]
            k=z
        k+=1
    print(src,"ok",round(len(a)/SR,1),"s; sem par:",ruins)
    lim=[0]; h=int(.01*SR)
    for x,y in zip(ids,ids[1:]):
        fim=max(T[k][1] for k in range(n) if alvo[k][0]==x); ini=min(T[k][0] for k in range(n) if alvo[k][0]==y); c=(fim+ini)/2
        g=range(int(max(0,c-.45)*SR),int((c+.45)*SR)-h*12,h); lim.append(min(g,key=lambda s:float((a[s:s+h*12]**2).mean())+1e-7*abs(s/SR-c))+h*6)
    lim.append(len(a))
    for q,i in enumerate(ids):
        s=a[lim[q]:lim[q+1]].copy(); v=np.where(abs(s)>.02)[0]; x=max(0,v[0]-int(.03*SR)); y=min(len(s),v[-1]+int(.09*SR)); s=s[x:y]; f=int(.008*SR); s[:f]*=np.linspace(0,1,f); s[-f*3:]*=np.linspace(1,0,f*3)
        o=(lim[q]+x)/SR; d=len(s)/SR; pl=[[alvo[k][1],min(max(T[k][0]-o,0),d-.05),min(max(T[k][1]-o,.05),d)] for k in range(n) if alvo[k][0]==i]
        w=wave.open(f"{out}/f{i:02d}.wav","wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(s,-1,1)*32767).astype(np.int16).tobytes()); w.close(); res[i]=(d,pl)
if SO: sys.exit()
t=.0; F=[]
for i,r in enumerate(res):
    d,pl=r if r else (1.5,[[w,k*1.4/len(L[i][1].split()),(k+1)*1.4/len(L[i][1].split())] for k,w in enumerate(L[i][1].split())])
    F.append(dict(i=i,quem=L[i][0],off=round(t,3),t0=round(t,3),t1=round(t+d,3),pal=[[w,round(a+t,3),round(b+t,3)] for w,a,b in pl])); t+=d+.14+PZ.get(str(i),0)
dur=round(t+.2,2); open(f"{ep}/tempos.js","w").write("const TEMPOS="+json.dumps(dict(dur=dur,falas=F),ensure_ascii=False)+";\n")
for f in F: print(f["i"],f["quem"],f["t0"],f["t1"]," ".join(f"{w[0]}@{w[1]-f['t0']:.1f}" for w in f["pal"]))
print("dur",dur)
