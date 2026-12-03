// 探测 wdk-wallet-rgb 的 API 与资产同步行为
import WalletManagerRgb from '@utexo/wdk-wallet-rgb'
const SEED = 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about'
const TUSDT = 'rgb:QurYc5Fz-4__azMF-M~stObL-4_CtbPy-ZN8~ULp-0umb1Rc'
const log = (...a) => console.log(...a)
const safe = async (name, fn) => { try { const r = await fn(); log(`[OK] ${name}:`, JSON.stringify(r)?.slice(0, 300)) } catch (e) { log(`[ERR] ${name}:`, e?.message?.slice(0, 200)) } }

const wallet = new WalletManagerRgb(SEED, {
  network: 'signet', profile: 'staging',
  transportEndpoint: 'rpcs://sandbox.rgb-proxy.utexo.com/json-rpc',
  evmRpcUrls: { '42161': 'https://arb1.arbitrum.io/rpc' },
  indexerUrl: 'ssl://electrum.iriswallet.com:50033',
  dataDir: `/tmp/probe-${Date.now()}`,
  maxFeeSats: '10000', authorize: () => true,
})
const acct = await wallet.getAccount(0)
await acct.connect()
log('=== acct methods ===')
let proto = acct, names = new Set()
while (proto && proto !== Object.prototype) { Object.getOwnPropertyNames(proto).forEach(n => names.add(n)); proto = Object.getPrototypeOf(proto) }
log([...names].filter(n => typeof acct[n] === 'function').join(', '))

await safe('listAssets()', () => acct.listAssets())
await safe('listAssets({})', () => acct.listAssets({}))
await safe('getAssetBalance(TUSDT)', () => acct.getAssetBalance?.(TUSDT))
await safe('listTransfers()', () => acct.listTransfers?.({}))
await safe('restore', () => acct.restore?.())
await safe('listAssets() after restore', () => acct.listAssets())
await safe('sync', () => acct.sync?.())
await safe('getInfo', () => acct.getInfo?.())
process.exit(0)
