import WalletManagerRgb from '@utexo/wdk-wallet-rgb'
const log=(...a)=>console.log(...a)
const wallet = new WalletManagerRgb(WalletManagerRgb.getRandomSeedPhrase(), {
  network:'signet', profile:'staging',
  transportEndpoint:'rpcs://sandbox.rgb-proxy.utexo.com/json-rpc',
  evmRpcUrls:{'42161':'https://arb1.arbitrum.io/rpc'},
  indexerUrl:'ssl://electrum.iriswallet.com:50033',
  dataDir:'/tmp/rgbwallet2', maxFeeSats:'10000', authorize:()=>true
})
const acct = await wallet.getAccount(0)
await acct.connect()
log('addr:', await acct.getAddress())
// 1) 生成 blind receive 发票（不需要 UTXO）
try {
  const inv = await acct.blindReceive({ assetId: 'rgb:2z4F8ypUydq6vP7e4kFyJvJ4vzWJ5FhVwCxYfVfWbBfJp9kH', amount: 100 })
  log('blindReceive:', JSON.stringify(inv).slice(0,300))
} catch(e){ log('blindReceive ERR:', e.message) }
// 2) witness receive
try {
  const inv2 = await acct.witnessReceive({ assetId: 'rgb:2z4F8ypUydq6vP7e4kFyJvJ4vzWJ5FhVwCxYfVfWbBfJp9kH', amount: 100 })
  log('witnessReceive:', JSON.stringify(inv2).slice(0,300))
} catch(e){ log('witnessReceive ERR:', e.message) }
// 3) decode 一个 invoice
try {
  const inv = await acct.blindReceive({ amount: 100 })
  log('decode:', JSON.stringify(await acct.decodeRgbInvoice(inv.invoice)).slice(0,400))
} catch(e){ log('decode ERR:', e.message) }
// 4) capabilities
try { log('caps:', JSON.stringify(acct.getCapabilities()).slice(0,400)) } catch(e){ log('caps ERR:', e.message) }
await wallet.shutdown?.().catch(()=>{})
process.exit(0)
