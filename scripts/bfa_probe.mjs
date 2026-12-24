// probe sandbox RGB for BFA assets + consignment-ish info
import WalletManagerRgb from '@utexo/wdk-wallet-rgb'
const log = (...a) => console.log(...a)
const seed = WalletManagerRgb.getRandomSeedPhrase()
const wallet = new WalletManagerRgb(seed, {
  network: 'signet', profile: 'staging',
  transportEndpoint: 'rpcs://sandbox.rgb-proxy.utexo.com/json-rpc',
  evmRpcUrls: { '42161': 'https://arb1.arbitrum.io/rpc' },
  indexerUrl: 'ssl://electrum.iriswallet.com:50033',
  dataDir: '/tmp/rgbwallet_bfa', maxFeeSats: '10000', authorize: () => true,
})
const acct = await wallet.getAccount(0)
await acct.connect()
log('ADDR:', await acct.getAddress())
try {
  const a = await acct.listAssets()
  log('ASSETS:', JSON.stringify(a).slice(0, 3000))
} catch (e) { log('listAssets ERR:', e.message) }
try {
  const t = await acct.listTransfers()
  log('TRANSFERS:', JSON.stringify(t).slice(0, 1000))
} catch (e) { log('listTransfers ERR:', e.message) }
try {
  const info = await acct.getInfo?.()
  log('INFO:', JSON.stringify(info).slice(0, 500))
} catch (e) { log('info ERR:', e.message) }
await wallet.shutdown?.().catch(() => {})
process.exit(0)
