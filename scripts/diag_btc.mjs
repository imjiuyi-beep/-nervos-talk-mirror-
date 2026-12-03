import WalletManagerRgb from '@utexo/wdk-wallet-rgb'
const SEED='abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about'
const log=(...a)=>console.log('[diag]',...a)
const wallet = new WalletManagerRgb(SEED, {
  network:'signet', profile:'staging',
  transportEndpoint:'rpcs://sandbox.rgb-proxy.utexo.com/json-rpc',
  evmRpcUrls:{'42161':'https://arb1.arbitrum.io/rpc'},
  indexerUrl:'ssl://electrum.iriswallet.com:50033',
  dataDir:'/tmp/rgb-diag', maxFeeSats:'10000', authorize:()=>true
})
const acct = await wallet.getAccount(0)
await acct.connect()
log('BTCBAL:', JSON.stringify(await acct.getBtcBalance()))
const u = await acct.listUnspents()
log('UTXO count:', u.length)
for (const x of u.slice(0,6)) log(' -', x.utxo.outpoint.txid.slice(0,12), 'v'+x.utxo.outpoint.vout, 'amt='+x.utxo.btcAmount, 'exists='+x.utxo.exists, 'alloc='+JSON.stringify(x.rgbAllocations))
log('TRANSFERS:', JSON.stringify(await acct.listTransfers({limit:5})).slice(0,600))
await wallet.shutdown?.().catch(()=>{})
process.exit(0)
