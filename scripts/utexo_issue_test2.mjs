import WalletManagerRgb from '@utexo/wdk-wallet-rgb'
import { randomUUID } from 'node:crypto'
const SEED='abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about'
const log=(...a)=>console.log('[issue]',...a)
const wallet = new WalletManagerRgb(SEED, {
  network:'signet', profile:'staging',
  transportEndpoint:'rpcs://sandbox.rgb-proxy.utexo.com/json-rpc',
  evmRpcUrls:{'42161':'https://arb1.arbitrum.io/rpc'},
  indexerUrl:'ssl://electrum.iriswallet.com:50033',
  dataDir:'/tmp/rgb-issue2', maxFeeSats:'10000', authorize:()=>true
})
const acct = await wallet.getAccount(0)
await acct.connect()
const opId = randomUUID()
log('OP_ID:', opId)
try {
  const a = await acct.issueAssetNia({ operationId: opId, ticker:'TUSDT', name:'Tessera Test USDT', precision:6, amounts:[1000000] })
  log('ISSUED:', JSON.stringify(a))
} catch(e){ log('issue ERR:', e.message) }
try { log('ASSETS:', JSON.stringify(await acct.listAssets()).slice(0,500)) } catch(e){ log('assets ERR:', e.message) }
try { log('TRANSFERS:', JSON.stringify(await acct.listTransfers({limit:3})).slice(0,500)) } catch(e){ log('tr ERR:', e.message) }
await wallet.shutdown?.().catch(()=>{})
process.exit(0)
