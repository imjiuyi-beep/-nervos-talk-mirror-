import { mnemonicToSeedSync } from '@scure/bip39'
import { HDKey } from '@scure/bip32'
import * as btc from '@scure/btc-signer'
const SEED_PHRASE='abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about'
const seed = mnemonicToSeedSync(SEED_PHRASE)
for (const path of ["m/86'/1'/0'/0/0","m/86'/0'/0'/0/0","m/84'/1'/0'/0/0","m/84'/0'/0'/0/0"]) {
  try {
    const hd = HDKey.fromMasterSeed(seed).derive(path)
    const pub = hd.publicKey
    let addr, type
    try { addr = btc.p2tr(pub.slice(1), undefined, btc.NETWORK).address; type='taproot' } catch(e) { addr='ERR '+e.message }
    console.log(path, '->', type, addr, '| priv:', Buffer.from(hd.privateKey).toString('hex').slice(0,16)+'…')
  } catch(e){ console.log(path, 'ERR', e.message) }
}
