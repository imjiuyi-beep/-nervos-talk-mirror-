import WalletManagerRgb from '@utexo/wdk-wallet-rgb'
const log=(...a)=>console.log(...a)
const wallet = new WalletManagerRgb(WalletManagerRgb.getRandomSeedPhrase(), {
  network:'signet', profile:'staging',
  transportEndpoint:'rpcs://sandbox.rgb-proxy.utexo.com/json-rpc',
  evmRpcUrls:{'42161':'https://arb1.arbitrum.io/rpc'},
  indexerUrl:'ssl://electrum.iriswallet.com:50033',
  dataDir:'/tmp/rgbwallet3', maxFeeSats:'10000', authorize:()=>true
})
const acct = await wallet.getAccount(0)
await acct.connect()
const addr = await acct.getAddress()
log('ADDR:', addr)
try {
  const inv = await acct.blindReceive({ amount: '100' })
  log('BLIND_INVOICE:', inv.invoice)
  log('RECIPIENT:', inv.recipientId, 'exp:', inv.expirationTimestamp)
  const dec = await acct.decodeRgbInvoice(inv.invoice)
  log('DECODED:', JSON.stringify(dec).slice(0,500))
} catch(e){ log('blindReceive ERR:', e.message) }
try {
  const w = await acct.witnessReceive({ amount: '100' })
  log('WITNESS_INVOICE:', w.invoice)
} catch(e){ log('witness ERR:', e.message) }
await wallet.shutdown?.().catch(()=>{})
process.exit(0)
