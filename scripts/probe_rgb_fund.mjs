import WalletManagerRgb from '@utexo/wdk-wallet-rgb'
const log=(...a)=>console.log(...a)
const SEED='abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about'
const wallet = new WalletManagerRgb(SEED, {
  network:'signet', profile:'staging',
  transportEndpoint:'rpcs://sandbox.rgb-proxy.utexo.com/json-rpc',
  evmRpcUrls:{'42161':'https://arb1.arbitrum.io/rpc'},
  indexerUrl:'ssl://electrum.iriswallet.com:50033',
  dataDir:'/tmp/rgbwallet_fund', maxFeeSats:'10000', authorize:()=>true
})
const acct = await wallet.getAccount(0)
await acct.connect()
const addr = await acct.getAddress()
log('ADDR:', addr)
log('BALANCE:', (await acct.getBalance()).toString())
const r = await fetch('https://signet.bc-2.jp/', { method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:'address='+encodeURIComponent(addr) })
log('FAUCET bc-2.jp status:', r.status, (await r.text()).slice(0,200))
await wallet.shutdown?.().catch(()=>{})
process.exit(0)
