// Tessera BFF：把 UTEXO RGB（USDT 腿）暴露为 HTTP 接口给前端
import express from 'express'
import { randomUUID } from 'node:crypto'
import { getClient } from './rgb-client.mjs'

const app = express()
app.use(express.json())

const ok = (res, data) => res.json({ ok: true, data })
const fail = (res, e) => res.status(500).json({ ok: false, error: e?.message || String(e) })

app.get('/api/rgb/info', async (_req, res) => {
  try {
    const { acct } = await getClient()
    ok(res, {
      network: await acct.getNetworkInfo(),
      address: await acct.getAddress(),
      info: acct.getInfo(),
      capabilities: acct.getCapabilities(),
    })
  } catch (e) { fail(res, e) }
})

app.get('/api/rgb/balance', async (_req, res) => {
  try {
    const { acct } = await getClient()
    ok(res, await acct.getBalanceDetails())
  } catch (e) { fail(res, e) }
})

app.get('/api/rgb/assets', async (_req, res) => {
  try {
    const { acct } = await getClient()
    ok(res, await acct.listAssets())
  } catch (e) { fail(res, e) }
})

app.post('/api/rgb/invoice', async (req, res) => {
  try {
    const { acct } = await getClient()
    const { amount, assetId, mode } = req.body || {}
    if (!amount) return res.status(400).json({ ok: false, error: 'amount required (BaseUnits string)' })
    const fn = mode === 'blind' ? 'blindReceive' : 'witnessReceive'
    const inv = await acct[fn]({ amount: String(amount), ...(assetId ? { assetId } : {}) })
    ok(res, inv)
  } catch (e) { fail(res, e) }
})

app.get('/api/rgb/invoice/:recipientId', async (req, res) => {
  try {
    const { acct } = await getClient()
    ok(res, await acct.getInvoiceStatus(req.params.recipientId))
  } catch (e) { fail(res, e) }
})

app.get('/api/rgb/transfers', async (req, res) => {
  try {
    const { acct } = await getClient()
    ok(res, await acct.listTransfers({ limit: Number(req.query.limit) || 10 }))
  } catch (e) { fail(res, e) }
})

const PORT = process.env.PORT || 18081
app.listen(PORT, () => console.log(`tessera-bff listening :${PORT}`))
// 启动预热：初始化钱包 + 等同步完成，避免首个请求触发长操作
;(async () => {
  try {
    const { acct } = await getClient()
    const ni = await acct.getNetworkInfo()
    console.log('warmup ready:', JSON.stringify(ni))
  } catch (e) { console.log('warmup failed:', e.message) }
})()
