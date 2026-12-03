import WalletManagerRgb from '@utexo/wdk-wallet-rgb'
import { randomUUID } from 'node:crypto'
const SEED='abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about'
const log=(...a)=>console.log('[send]',...a)
const wallet = new WalletManagerRgb(SEED, {
  network:'signet', profile:'staging',
  transportEndpoint:'rpcs://sandbox.rgb-proxy.utexo.com/json-rpc',
  evmRpcUrls:{'42161':'https://arb1.arbitrum.io/rpc'},
  indexerUrl:'ssl://electrum.iriswallet.com:50033',
  dataDir:'/tmp/rgb-send', maxFeeSats:'10000', authorize:()=>true
})
const acct = await wallet.getAccount(0)
await acct.connect()
log('FROM:', await acct.getAddress())
log('BAL:', JSON.stringify(await acct.getBalanceDetails()))
const op = await acct.sendBtc({ operationId: randomUUID(), address:'tb1qz2zwej8tpjp3rqpjcaflgmzpm3892yy5yrjgyh', amount:'200000', feeRate:'2' })
log('OP:', JSON.stringify(op).slice(0,400))
await new Promise(r=>setTimeout(r,20000))
try { log('STATUS:', JSON.stringify(await acct.recoverSend(op.operationId)).slice(0,300)) } catch(e){ log('status ERR:', e.message) }
await wallet.shutdown?.().catch(()=>{})
process.exit(0)
