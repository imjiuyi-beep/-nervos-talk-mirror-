// 快照脚本：在 GitHub Actions runner 跑，输出 USDT 腿状态 JSON
// 用途：免部署 BFF，前端直接读静态快照（只读）
import WalletManagerRgb from '@utexo/wdk-wallet-rgb'
import { writeFileSync, mkdirSync } from 'node:fs'

const SEED = process.env.RGB_SEED || 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about'

function ok(d) { return { ok: true, data: d } }
const J = (o, n) => JSON.stringify(o, (k, v) => (typeof v === 'bigint' ? v.toString() : v), n)

const T0 = Date.now()
const log = (m) => console.log(`[${((Date.now()-T0)/1000).toFixed(1)}s] ${m}`)
function withTimeout(p, ms, tag) {
  return Promise.race([
    p,
    new Promise((_, rej) => setTimeout(() => rej(new Error(`${tag} timeout ${ms}ms`)), ms)),
  ])
}

async function main() {
  log('creating wallet manager...')
  const wallet = new WalletManagerRgb(SEED, {
    network: 'signet',
    profile: 'staging',
    transportEndpoint: 'rpcs://sandbox.rgb-proxy.utexo.com/json-rpc',
    evmRpcUrls: { '42161': 'https://arb1.arbitrum.io/rpc' },
    indexerUrl: 'ssl://electrum.iriswallet.com:50033',
    dataDir: `/tmp/rgb-snap-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    maxFeeSats: '10000',
    authorize: () => true,
  })
  log('getAccount...')
  const acct = await withTimeout(wallet.getAccount(0), 60000, 'getAccount')
  log('connect (timeout 150s)...')
  await withTimeout(acct.connect(), 150000, 'connect')
  log('connected')

  const out = { ts: Date.now(), tsISO: new Date().toISOString() }

  log('getInfo...')
  try {
    const info = await withTimeout(acct.getInfo?.() ?? Promise.resolve(null), 30000, 'getInfo')
    out.info = info
    out.address = info?.address || info?.receiveAddress
  } catch (e) { out.infoError = String(e?.message || e) }

  log('listAssets...')
  try {
    const assets = await withTimeout(acct.listAssets?.() ?? Promise.resolve(null), 60000, 'listAssets')
    out.assets = assets
  } catch (e) { out.assetsError = String(e?.message || e) }

  try {
    // 收款地址（盲化）
    const recv = await acct.getAddress?.() || await acct.blindReceive?.()
    out.receiveAddress = typeof recv === 'string' ? recv : (recv?.address || recv)
  } catch (e) { out.receiveError = String(e?.message || e) }

  try { out.balance = await acct.getBalance?.() } catch (e) { out.balanceError = String(e?.message || e) }

  mkdirSync('data', { recursive: true })
  writeFileSync('data/usdt.json', J(ok(out), 2))
  console.log('snapshot written:', J(out).slice(0, 400))
}

main().catch((e) => {
  console.error('SNAPSHOT FAILED', e)
  mkdirSync('data', { recursive: true })
  writeFileSync('data/usdt.json', J({ ok: false, error: String(e?.message || e), ts: Date.now() }, 2))
  process.exit(1)
})
