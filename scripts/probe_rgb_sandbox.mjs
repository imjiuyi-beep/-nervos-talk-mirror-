import WalletManagerRgb from '@utexo/wdk-wallet-rgb'

const log = (...a) => console.log(...a)
try {
  const seed = WalletManagerRgb.getRandomSeedPhrase()
  log('seed ok, words=', seed.split(' ').length)
  const wallet = new WalletManagerRgb(seed, {
    network: 'signet',
    profile: 'staging',
    transportEndpoint: 'rpcs://sandbox.rgb-proxy.utexo.com/json-rpc',
    evmRpcUrls: { '42161': 'https://arb1.arbitrum.io/rpc' },
    indexerUrl: 'ssl://electrum.iriswallet.com:50033',
    dataDir: '/tmp/rgbwallet',
    maxFeeSats: '10000',
    authorize: () => true
  })
  log('wallet constructed')
  const acct = await wallet.getAccount(0)
  log('account ok')
  log('pubkeys:', JSON.stringify(acct.getPublicKeys()))
  try {
    const info = acct.getInfo()
    log('getInfo:', JSON.stringify(info))
  } catch (e) { log('getInfo ERR:', e.message) }
  try {
    log('checkIndexer:', JSON.stringify(await acct.checkIndexerUrl()))
  } catch (e) { log('checkIndexer ERR:', e.message) }
  try {
    log('checkProxy:', JSON.stringify(await acct.checkProxyEndpoint()))
  } catch (e) { log('checkProxy ERR:', e.message) }
  try {
    await acct.connect()
    log('connect ok')
    log('networkInfo:', JSON.stringify(await acct.getNetworkInfo()))
    log('address:', await acct.getAddress())
    log('balance:', (await acct.getBalance()).toString())
    log('assets:', JSON.stringify(await acct.listAssets()))
  } catch (e) { log('connect/query ERR:', e.message) }
  await wallet.shutdown?.().catch(()=>{})
} catch (e) {
  log('FATAL:', e.message)
  log(e.stack)
}
process.exit(0)
