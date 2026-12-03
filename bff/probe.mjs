import WalletManagerRgb from '@utexo/wdk-wallet-rgb'
const SEED = 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about'
const TUSDT = 'rgb:QurYc5Fz-4__azMF-M~stObL-4_CtbPy-ZN8~ULp-0umb1Rc'
const log = (...a) => console.log(...a)
const safe = async (name, fn) => { try { const r = await fn(); log(`[OK] ${name}:`, JSON.stringify(r)?.slice(0, 400)) } catch (e) { log(`[ERR] ${name}:`, e?.message?.slice(0, 250)) } }

const wallet = new WalletManagerRgb(SEED, {
  network: 'signet', profile: 'staging',
  transportEndpoint: 'rpcs://sandbox.rgb-proxy.utexo.com/json-rpc',
  evmRpcUrls: { '42161': 'https://arb1.arbitrum.io/rpc' },
  indexerUrl: 'ssl://electrum.iriswallet.com:50033',
  dataDir: `/tmp/probe2-${Date.now()}`,
  maxFeeSats: '10000', authorize: () => true,
})
const acct = await wallet.getAccount(0)
await acct.connect()
await safe('getAddress', () => acct.getAddress())
await safe('listUnspents', () => acct.listUnspents?.({}))
await safe('getBtcBalance', () => acct.getBtcBalance?.())
await safe('getBalanceDetails', () => acct.getBalanceDetails?.())
await safe('refresh', () => acct.refresh?.())
await safe('refreshTransfers', () => acct.refreshTransfers?.())
await safe('sync', () => acct.sync?.())
await safe('listAssets after refresh', () => acct.listAssets())
await safe('listTransfers after refresh', () => acct.listTransfers?.({}))
await safe('getReceivedMint', () => acct.getReceivedMint?.())
await safe('getReceivedMintForInvoice?', () => acct.getReceivedMintForInvoice?.())
process.exit(0)
