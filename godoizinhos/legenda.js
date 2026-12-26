(()=>{const J=window.J,P=[[0,0],[.8,.8]];let n=Math.ceil(.8/B)+1;
const mapa=(bs,ini)=>bs.map((x,i)=>[x,(ini+i)*B]);
const f1=[[1.5,0],[2.3,.8],...mapa(J.b1.filter(x=>x>2.75),4)],f2=mapa(J.b2,40);
const itp=(p,x)=>{let i=0;while(i<p.length-2&&x>p[i+1][0])i++;const[a,b]=[p[i],p[i+1]];return b[1]===undefined?0:a[1]+(x-a[0])*(b[1]-a[1])/(b[0]-a[0])};
const D=J.des,L=(p,a)=>p.map(([w,s,c])=>[w,s+D,c]).concat(a+D);
const linhas=[L([['Quem',128.2],['vem',128.54],['pra',128.75],['arca?',129.05],['Eu',129.7,1],['vou!',129.85,1],['Eu',130.36,1],['vou!',130.56,1]],131.45),L([['Quem',131.6],['vem',131.98],['pra',132.12],['arca?',132.4],['Eu',133.1,1],['vou!',133.24,1],['Eu',133.72,1],['vou!',133.93,1]],134.7)];
const cv=document.createElement('canvas').getContext('2d');cv.font='84px T';
const legenda=t=>{let o='';for(const l of linhas){const fim=l[8],ini=l[0][1]-.22;if(t<ini||t>fim)continue;const w=l.slice(0,8),ws=w.map(q=>cv.measureText(q[0]).width),sp=24;let x=960-(ws.reduce((a,b)=>a+b)+sp*7)/2;const cs=ws.map(v=>{const c=x+v/2;x+=v+sp;return c});const y=1020,e=mola(t-ini,1.6,9);let at=-1;w.forEach((q,i)=>{if(t>=q[1])at=i});
 o+=`<g opacity="${Math.min(1,(fim-t)*9)}" transform="translate(960,${y}) scale(${.8+.2*e}) translate(-960,${-y})">`;
 w.forEach((q,i)=>{const on=i<=at,k=i==at?Math.exp(-(t-q[1])*9)*.16:0;o+=`<text transform="translate(${cs[i]},${y}) scale(${1+k})" text-anchor="middle" font-family="T" font-size="84" fill="${on?(q[2]?'#FF8FD0':'#FFE24A'):'#FFF'}" stroke="#123A8C" stroke-width="20" stroke-linejoin="round" paint-order="stroke">${q[0]}</text>`});
 // novelo pulando de palavra em palavra
 const a=Math.max(at,0),pr=Math.min(a+1,7),k=at<0?0:Math.min(1,(t-w[a][1])/Math.max(.12,w[pr][1]-w[a][1])),nx=lerp(cs[a],cs[pr],k),ny=y-96-Math.sin(k*3.1416)*46;
 o+=`<g transform="translate(${nx},${ny}) rotate(${t*300})"><circle r="24" fill="#F24A3D" stroke="#9E1B22" stroke-width="5"/><path d="M-20 -8 Q0 -20 20 -6 M-22 4 Q0 -8 22 6 M-16 15 Q2 4 18 14" fill="none" stroke="#FFB0A4" stroke-width="4" stroke-linecap="round"/></g></g>`}return o};
const q0=window.quadro;
window.amostra=t=>{const u=t<1.5?t-1.5:t<J.cut?itp(f1,t):itp(f2,t);q0(t<1.5?tD+t:tD+1.5+Math.max(.001,u));if(t<J.cut)return;
 const S=document.querySelector('svg'),defs=S.querySelector('defs').outerHTML;let s=cenaD(1.5+u).slice(fundoD.length);
 const fimL=134.75+D,k=t<fimL?1:1-sv(K(t,fimL,fimL+.35)),g=t-J.grito,pop=g>0?Math.exp(-g*5)*Math.cos(g*22)*.07:0,z=(1-.15*k)*(1+pop);
 let c='';if(g>0)for(let i=0;i<70;i++){const a=R(i)*6.283,v=500+R(i+99)*900,x=960+Math.cos(a)*v*g*1.3,y=470+Math.sin(a)*v*g*.8+g*g*420;c+=`<rect x="-9" y="-6" width="20" height="13" rx="3" transform="translate(${x},${y}) rotate(${g*500+i*40})" fill="${['#FFE24A','#FF5A4A','#FFF','#46D07A','#FF8FD0'][i%5]}"/>`}
 S.innerHTML=defs+fundoD+`<g transform="translate(960,${lerp(500,20,k)}) scale(${z}) translate(-960,${-lerp(500,20,k)})">${s}</g>`+c+legenda(t)}})()
