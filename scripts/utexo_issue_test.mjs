import WalletManagerRgb from '@utexo/wdk-wallet-rgb'
const SEED='abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about'
const log=(...a)=>console.log('[issue]',...a)
const wallet = new WalletManagerRgb(SEED, {
  network:'signet', profile:'staging',
  transportEndpoint:'rpcs://sandbox.rgb-proxy.utexo.com/json-rpc',
  evmRpcUrls:{'42161':'https://arb1.arbitrum.io/rpc'},
  indexerUrl:'ssl://electrum.iriswallet.com:50033',
  dataDir:'/tmp/rgb-issue', maxFeeSats:'10000', authorize:()=>true
})
const acct = await wallet.getAccount(0)
await acct.connect()
log('ADDR:', await acct.getAddress())
log('BAL:', JSON.stringify(await acct.getBalanceDetails()))
try {
  const u = await acct.listUnspents()
  log('UNSPENTS count:', u.length)
  log('UNSPENTS:', JSON.stringify(u).slice(0,600))
} catch(e){ log('unspents ERR:', e.message) }
try {
  const a = await acct.issueAssetNia({ ticker:'TUSDT', name:'Tessera Test USDT', precision:6, amounts:[1000000] })
  log('ISSUED:', JSON.stringify(a))
} catch(e){ log('issue ERR:', e.message) }
try { log('ASSETS:', JSON.stringify(await acct.listAssets())) } catch(e){ log('assets ERR:', e.message) }
try { log('BAL2:', JSON.stringify(await acct.getBalanceDetails())) } catch(e){ log('bal2 ERR:', e.message) }
await wallet.shutdown?.().catch(()=>{})
process.exit(0)
