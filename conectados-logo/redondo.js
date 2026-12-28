const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1080}});
await p.setContent('<style>body{margin:0}body>svg{width:1080px;height:1080px;display:block;border-radius:50%;overflow:hidden}</style>'+fs.readFileSync(__dirname+'/claro-perfil.svg','utf8'));
await p.screenshot({path:__dirname+'/claro-perfil-redondo.png',omitBackground:true});await b.close()})()
