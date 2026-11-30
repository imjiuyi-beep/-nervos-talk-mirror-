const targets = [
  { tag: 'staging-proxy-443', url: 'https://staging.rgb-proxy.utexo.com/json-rpc', method: 'POST', body: { id: 1, jsonrpc: '2.0', method: 'node.version', params: [] } },
  { tag: 'utexo-com', url: 'https://utexo.com', method: 'GET' },
  { tag: 'mint-utexo', url: 'https://www.utexo.com/mint', method: 'GET' },
];
(async () => {
  console.log('== UTEXO signet 境外(GitHub runner) 网络探测 ==');
  for (const t of targets) {
    try {
      const r = await fetch(t.url, {
        method: t.method, signal: AbortSignal.timeout(12000),
        headers: t.body ? { 'Content-Type': 'application/json' } : {},
        body: t.body ? JSON.stringify(t.body) : undefined,
      });
      const txt = await r.text().catch(() => '');
      console.log(`[${t.tag}] status=${r.status} body=${txt.slice(0, 130)}`);
    } catch (e) { console.log(`[${t.tag}] ERR=${e.message}`); }
  }
  process.exit(0);
})();
