// UTEXO RGB 客户端（BFF 内部单例，Promise 缓存防并发竞争）
import WalletManagerRgb from '@utexo/wdk-wallet-rgb'

let _p = null
const SEED = process.env.RGB_SEED || 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about'

export function getClient() {
  if (!_p) {
    _p = (async () => {
      const wallet = new WalletManagerRgb(SEED, {
        network: 'signet',
        profile: 'staging',
        transportEndpoint: 'rpcs://sandbox.rgb-proxy.utexo.com/json-rpc',
        evmRpcUrls: { '42161': 'https://arb1.arbitrum.io/rpc' },
        indexerUrl: 'ssl://electrum.iriswallet.com:50033',
        dataDir: process.env.RGB_DATA_DIR || `/tmp/tessera-bff-rgb-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        maxFeeSats: '10000',
        authorize: () => true,
      })
      const acct = await wallet.getAccount(0)
      await acct.connect()
      return { wallet, acct }
    })().catch((e) => { _p = null; throw e })
  }
  return _p
}
