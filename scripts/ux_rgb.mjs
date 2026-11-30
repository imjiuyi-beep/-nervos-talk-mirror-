const s = require('rgb-sdk');
(async () => {
  const k = await s.generateKeys('signet');
  console.log('signet wallet mnemonic:', k.mnemonic.split(' ').slice(0, 3).join(' ') + '…');
  console.log('xpub_van:', k.account_xpub_vanilla.slice(0, 20) + '…');
  for (const ep of ['https://staging.rgb-proxy.utexo.com', 'https://staging.rgb-proxy.utexo.com/json-rpc']) {
    try {
      const client = new s.RGBClient({
        xpub_van: k.account_xpub_vanilla, xpub_col: k.account_xpub_colored,
        master_fingerprint: k.master_fingerprint, rgbEndpoint: ep,
      });
      const r = await client.registerWallet();
      console.log(`[${ep}] registerWallet OK:`, JSON.stringify(r));
      try { const b = await client.getBtcBalance(); console.log('  → BTC balance:', JSON.stringify(b)); } catch (e) { console.log('  → btc ERR:', e.message); }
      try {
        // 列出资产（找 USDT）
        const assets = await client.getAssets();
        console.log('  → assets:', JSON.stringify(assets).slice(0, 300));
      } catch (e) { console.log('  → assets ERR:', e.message); }
      process.exit(0);
    } catch (e) { console.log(`[${ep}] register ERR=${e.status || ''} ${String(e.message || e).slice(0, 200)}`); }
  }
  console.log('— 两个 endpoint 都失败 —');
  process.exit(0);
})();
