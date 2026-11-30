const base = 'https://staging.rgb-proxy.utexo.com';
const paths = ['/', '/rpc', '/api', '/api/rpc', '/api/v1/rpc', '/v1/rpc', '/v0/rpc', '/json-rpc', '/jsonrpc', '/wallet', '/wallet/register', '/register', '/register_wallet', '/health', '/status', '/version', '/info', '/node', '/proxy', '/indexer.json'];
const methods = ['node.version', 'rpc.discover', 'get_server_info', 'wallet.list', 'rgb_v1/version'];
(async () => {
  console.log('== UTEXO staging proxy 宽扫 ==');
  for (const p of paths) {
    try { const r = await fetch(base + p, { signal: AbortSignal.timeout(5000) }); const t = (await r.text().catch(() => '')).replace(/\s+/g, ' ').slice(0, 40); console.log(`GET  ${p} => ${r.status} [${t}]`); } catch (e) { console.log(`GET  ${p} ERR ${e.message}`); }
  }
  console.log('-- POST json-rpc on candidate paths --');
  for (const p of ['/', '/json-rpc', '/rpc', '/api/rpc', '/v1/rpc', '/wallet']) {
    for (const m of methods) {
      try {
        const r = await fetch(base + p, { method: 'POST', signal: AbortSignal.timeout(5000), headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: 1, jsonrpc: '2.0', method: m, params: [] }) });
        const t = (await r.text().catch(() => '')).replace(/\s+/g, ' ').slice(0, 70);
        console.log(`POST ${p} [${m}] => ${r.status} [${t}]`);
      } catch (e) { console.log(`POST ${p} [${m}] ERR ${e.message}`); }
    }
  }
  process.exit(0);
})();
