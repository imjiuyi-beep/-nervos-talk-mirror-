// UTEXO RGB 客户端单例（BFF 内部用）
import WalletManagerRgb from '@utexo/wdk-wallet-rgb'

let _client = null
const SEED = process.env.RGB_SEED || 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about'

export async function getClient() {
  if (_client) return _client
  const wallet = new WalletManagerRgb(SEED, {
    network: 'signet',
    profile: 'staging',
    transportEndpoint: 'rpcs://sandbox.rgb-proxy.utexo.com/json-rpc',
    evmRpcUrls: { '42161': 'https://arb1.arbitrum.io/rpc' },
    indexerUrl: 'ssl://electrum.iriswallet.com:50033',
    dataDir: process.env.RGB_DATA_DIR || `/tmp/tessera-bff-rgb-${process.pid}`,
    maxFeeSats: '10000',
    authorize: () => true,
  })
  const acct = await wallet.getAccount(0)
  await acct.connect()
  _client = { wallet, acct }
  return _client
}
