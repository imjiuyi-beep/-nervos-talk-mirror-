const tls = require('tls');
function electrum(host, port, method, params) {
  return new Promise((res, rej) => {
    const s = tls.connect({ host, port, rejectUnauthorized: false }, () => { s.write(JSON.stringify({ id: 1, jsonrpc: '2.0', method, params }) + '\n'); });
    let buf = ''; const to = setTimeout(() => { s.destroy(); rej(new Error('timeout')); }, 8000);
    s.on('data', d => { buf += d.toString(); try { const m = JSON.parse(buf.split('\n')[0]); clearTimeout(to); s.end(); res(m); } catch (e) {} });
    s.on('error', e => { clearTimeout(to); rej(e); });
  });
}
(async () => {
  console.log('== staging proxy 多端口(JSON-RPC POST node.version) ==');
  for (const port of [80, 443, 8080, 8443, 3000, 5000, 8000, 9000, 7000, 6000, 3001]) {
    const url = port === 80 ? `http://staging.rgb-proxy.utexo.com/` : `https://staging.rgb-proxy.utexo.com:${port}/`;
    try { const r = await fetch(url, { method: 'POST', signal: AbortSignal.timeout(5000), headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: 1, jsonrpc: '2.0', method: 'node.version', params: [] }) }); const t = (await r.text().catch(() => '')).replace(/\s+/g, ' ').slice(0, 45); console.log(`POST :${port} => ${r.status} [${t}]`); } catch (e) { console.log(`POST :${port} ERR`); }
  }
  console.log('== electrs signet Electrum over TLS ==');
  try { const v = await electrum('stage.electrs-signet.mint.utexo.com', 60602, 'server.version', ['electrum-client', '1.4']); console.log('server.version:', JSON.stringify(v)); } catch (e) { console.log('server.version ERR', e.message); }
  try { const h = await electrum('stage.electrs-signet.mint.utexo.com', 60602, 'blockchain.headers.subscribe', []); console.log('block tip:', JSON.stringify(h)); } catch (e) { console.log('tip ERR', e.message); }
  process.exit(0);
})();
