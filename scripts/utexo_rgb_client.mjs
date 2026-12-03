// Tessera USDT腿 · UTEXO RGB 客户端封装 + 接口契约验证
import WalletManagerRgb from '@utexo/wdk-wallet-rgb'

const SEED = process.env.RGB_SEED || 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about'
const log = (...a) => console.log('[rgb]', ...a)

export async function createClient({ dataDir = '/tmp/tessera-rgb' } = {}) {
  const wallet = new WalletManagerRgb(SEED, {
    network: 'signet',
    profile: 'staging',
    transportEndpoint: 'rpcs://sandbox.rgb-proxy.utexo.com/json-rpc',
    evmRpcUrls: { '42161': 'https://arb1.arbitrum.io/rpc' },
    indexerUrl: 'ssl://electrum.iriswallet.com:50033',
    dataDir, maxFeeSats: '10000', authorize: () => true
  })
  const acct = await wallet.getAccount(0)
  await acct.connect()
  return { wallet, acct }
}

const main = async () => {
  const { wallet, acct } = await createClient({ dataDir: '/tmp/tessera-rgb-' + Date.now() })

  // 1. 身份
  const addr = await acct.getAddress()
  log('DEPOSIT_ADDRESS:', addr)
  log('NETWORK:', JSON.stringify(await acct.getNetworkInfo()))

  // 2. 能力
  log('CAPS:', JSON.stringify(acct.getCapabilities()))

  // 3. 发票：生成 → 解析（无需持币）
  let inv
  try {
    inv = await acct.witnessReceive({ amount: '1000000' }) // 1 USDT (6位精度)
    log('INVOICE:', inv.invoice.slice(0, 120) + '…')
    const dec = await acct.decodeRgbInvoice(inv.invoice)
    log('INVOICE_DECODED:', JSON.stringify(dec).slice(0, 400))
    log('RECIPIENT_ID:', inv.recipientId)
  } catch (e) { log('INVOICE_ERR:', e.message) }

  // 4. 状态查询接口（契约验证）
  for (const [name, fn] of [
    ['listAssets', () => acct.listAssets()],
    ['listTransfers', () => acct.listTransfers({ limit: 5 })],
    ['getBalance', () => acct.getBalance()],
    ['getBalanceDetails', () => acct.getBalanceDetails()],
  ]) {
    try { log(name + ':', JSON.stringify(await fn()).slice(0, 300)) }
    catch (e) { log(name + '_ERR:', e.message) }
  }

  // 5. 发票状态轮询（收款流程核心接口）
  if (inv?.recipientId) {
    try { log('invoiceStatus:', JSON.stringify(await acct.getInvoiceStatus(inv.recipientId))) }
    catch (e) { log('invoiceStatus_ERR:', e.message) }
  }

  await wallet.shutdown?.().catch(() => {})
  process.exit(0)
}
main().catch(e => { console.log('FATAL:', e.message); process.exit(1) })
