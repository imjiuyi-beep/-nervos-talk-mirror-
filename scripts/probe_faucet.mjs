const ADDR='tb1pnhwguzfawwf4juvauqtf6j952ezxdsl2vkfrcetkem8r5dqnnras3dnw89'
const tries=[
 ['POST','https://signetfaucet.com/claim',{address:ADDR}],
 ['POST','https://signetfaucet.com/claim?address='+ADDR,null],
 ['POST','https://signetfaucet.bublina.eu.org/',{address:ADDR}],
 ['POST','https://signetfaucet.bublina.eu.org/faucet',{address:ADDR}],
 ['GET','https://signet.bc-2.jp/api/faucet?address='+ADDR,null],
 ['POST','https://signet.bc-2.jp/api/faucet',{address:ADDR}],
 ['POST','https://signet.bc-2.jp/api/claim',{address:ADDR}],
]
for (const [m,u,b] of tries){
  try{
    const r=await fetch(u,{method:m,headers:{'Content-Type':'application/json','User-Agent':'Mozilla/5.0'},body:b?JSON.stringify(b):undefined})
    const t=(await r.text()).slice(0,150).replace(/\n/g,' ')
    console.log(m,u,'->',r.status,t)
  }catch(e){console.log(m,u,'ERR',e.message)}
}
