import asyncio,edge_tts,edge_tts.communicate as C
C.SSL_CTX.load_verify_locations('/root/.ccr/ca-bundle.crt')
V0={'fr':'pt-BR-FranciscaNeural','an':'pt-BR-AntonioNeural','av':'en-US-AvaMultilingualNeural','em':'en-US-EmmaMultilingualNeural','br':'en-US-BrianMultilingualNeural'}
V={k:V0[k] for k in('fr','an')}
T={'g':'Godóizinhos!','e':'Êêêê!','u':'Uhuuu!','h':'Ha ha ha ha!','v':'Viva!'}
R={'a':('+0%','+0Hz'),'b':('-12%','+25Hz'),'c':('+8%','+45Hz'),'d':('-22%','+10Hz'),'f':('-18%','+40Hz'),'i':('-5%','+0Hz')}
sem=asyncio.Semaphore(8)
async def one(v,t,r):
  async with sem:
    for k in range(3):
      try:
        await edge_tts.Communicate(T[t],V[v],rate=R[r][0],pitch=R[r][1],volume='+0%').save(f'raw/{t}_{v}_{r}.mp3');return
      except Exception as e: err=e
    print('falhou',v,t,r,err)
async def main():
  await asyncio.gather(*[one(v,t,r) for v in V for t in T for r in (R if t=='g' else 'ab') if t=='g' or v in('fr','an','av')])
asyncio.run(main())
