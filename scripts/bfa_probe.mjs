// probe sandbox with standard mnemonic (has preset signet BTC)
import WalletManagerRgb from '@utexo/wdk-wallet-rgb'
const log = (...a) => console.log(...a)
const seed = 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about'
const wallet = new WalletManagerRgb(seed, {
  network: 'signet', profile: 'staging',
  transportEndpoint: 'rpcs://sandbox.rgb-proxy.utexo.com/json-rpc',
  evmRpcUrls: { '42161': 'https://arb1.arbitrum.io/rpc' },
  indexerUrl: 'ssl://electrum.iriswallet.com:50033',
  dataDir: '/tmp/rgbwallet_bfa2', maxFeeSats: '10000', authorize: () => true,
})
const acct = await wallet.getAccount(0)
await acct.connect()
log('ADDR:', await acct.getAddress())
try { const b = await acct.getBalanceDetails?.(); log('BAL:', JSON.stringify(b).slice(0, 400)) } catch (e) { log('bal ERR', e.message) }
try { const a = await acct.listAssets(); log('ASSETS:', JSON.stringify(a).slice(0, 3000)) } catch (e) { log('listAssets ERR:', e.message) }
try { const t = await acct.listTransfers(); log('TRANSFERS:', JSON.stringify(t).slice(0, 2000)) } catch (e) { log('listTransfers ERR:', e.message) }
await wallet.shutdown?.().catch(() => {})
process.exit(0)
