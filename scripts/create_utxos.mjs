import WalletManagerRgb from '@utexo/wdk-wallet-rgb'
import { randomUUID } from 'node:crypto'
const SEED='abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about'
const log=(...a)=>console.log('[utxo]',...a)
const wallet = new WalletManagerRgb(SEED, {
  network:'signet', profile:'staging',
  transportEndpoint:'rpcs://sandbox.rgb-proxy.utexo.com/json-rpc',
  evmRpcUrls:{'42161':'https://arb1.arbitrum.io/rpc'},
  indexerUrl:'ssl://electrum.iriswallet.com:50033',
  dataDir:'/tmp/rgb-utxo', maxFeeSats:'10000', authorize:()=>true
})
const acct = await wallet.getAccount(0)
await acct.connect()
log('BEFORE:', JSON.stringify(await acct.getBtcBalance()))
try {
  const op = await acct.createUtxos({ operationId: randomUUID(), count: 3, size: '50000', feeRate: '2' })
  log('CREATE_UTXO_OP:', JSON.stringify(op).slice(0,300))
  await new Promise(r=>setTimeout(r,15000))
  try { log('OP_STATUS:', JSON.stringify(await acct.recoverCreateUtxos(op.operationId)).slice(0,300)) } catch(e){ log('op status ERR:', e.message) }
} catch(e){ log('createUtxos ERR:', e.message) }
log('AFTER:', JSON.stringify(await acct.getBtcBalance()))
await wallet.shutdown?.().catch(()=>{})
process.exit(0)
