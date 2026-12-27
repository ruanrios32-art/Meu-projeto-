"""Gera a narração provisória e os tempos de cada palavra. Uso: voz.py <pasta do episódio> <pasta de saída>"""
import asyncio,json,sys,os,subprocess,edge_tts
from edge_tts import communicate as C
if os.path.exists("/root/.ccr/ca-bundle.crt"): C.SSL_CTX.load_verify_locations("/root/.ccr/ca-bundle.crt")
A,F="pt-BR-AntonioNeural","pt-BR-FranciscaNeural"
VOZ={"nando":(A,"+22%","+0Hz"),"nando2":(A,"+16%","+12Hz"),"valdir":(A,"+18%","-32Hz"),"cotinha":(F,"-8%","-28Hz"),"beatriz":(F,"+22%","-6Hz"),"jussara":(F,"+20%","+26Hz")}
async def fala(i,q,txt,out):
    v,r,p=VOZ[q]; w=[]; mp=f"{out}/f{i:02d}.mp3"
    for n in range(4):
        try:
            w=[]
            with open(mp,"wb") as f:
                async for k in edge_tts.Communicate(txt,v,rate=r,pitch=p,boundary="WordBoundary",proxy=os.environ.get("HTTPS_PROXY")).stream():
                    if k["type"]=="audio": f.write(k["data"])
                    elif k["type"]=="WordBoundary": w.append([k["offset"]/1e7,(k["offset"]+k["duration"])/1e7])
            break
        except Exception:
            if n==3: raise
            await asyncio.sleep(2)
    subprocess.run(["ffmpeg","-v","error","-y","-i",mp,"-ar","44100","-ac","1",mp[:-3]+"wav"],check=True)
    return w
async def main(ep,out):
    os.makedirs(out,exist_ok=True); L=json.load(open(f"{ep}/falas.json"))
    W=await asyncio.gather(*[fala(i,q,t,out) for i,(q,t) in enumerate(L)])
    t=0.0; res=[]
    for i,((q,txt),w) in enumerate(zip(L,W)):
        P=txt.split(); assert len(P)==len(w),(txt,len(P),len(w))
        ini=w[0][0]; off=t-ini
        res.append(dict(i=i,quem=q,off=round(off,3),t0=round(t,3),t1=round(w[-1][1]+off,3),pal=[[p,round(a+off,3),round(b+off,3)] for p,(a,b) in zip(P,w)]))
        t=res[-1]["t1"]+(.22 if i<len(L)-2 else .55)
    dur=round(t+.6,2)
    open(f"{ep}/tempos.js","w").write("const TEMPOS="+json.dumps(dict(dur=dur,falas=res),ensure_ascii=False)+";\n")
    for r in res: print(r["i"],r["quem"],r["t0"],r["t1"])
    print("dur",dur)
asyncio.run(main(*sys.argv[1:3]))
