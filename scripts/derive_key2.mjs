import { mnemonicToSeedSync } from '@scure/bip39'
import { HDKey } from '@scure/bip32'
import * as btc from '@scure/btc-signer'
const SEED_PHRASE='abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about'
const TARGET='tb1pnhwguzfawwf4juvauqtf6j952ezxdsl2vkfrcetkem8r5dqnnras3dnw89'
const seed = mnemonicToSeedSync(SEED_PHRASE)
const paths=["m/86'/1'/0'/0/0","m/86'/1'/0'/0/1","m/86'/1'/0'/0/2","m/84'/1'/0'/0/0","m/44'/1'/0'/0/0","m/49'/1'/0'/0/0"]
for (const path of paths) {
  const hd = HDKey.fromMasterSeed(seed).derive(path)
  const pub = hd.publicKey
  const cands=[]
  try { cands.push(['p2tr', btc.p2tr(pub.slice(1), undefined, btc.TEST_NETWORK).address]) } catch(e){}
  try { cands.push(['p2wpkh', btc.p2wpkh(pub, btc.TEST_NETWORK).address]) } catch(e){}
  for (const [t,a] of cands) {
    const hit = a===TARGET ? ' ★★★ MATCH' : ''
    console.log(path, t, a, hit)
    if (hit) console.log('PRIV:', Buffer.from(hd.privateKey).toString('hex'))
  }
}
