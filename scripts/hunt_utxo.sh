set +e
echo "=== B4 tx vouts ==="
curl -s -m 20 "https://mempool.space/signet/api/tx/e1b0832d13b22fc1f4876ccc4c3105d9456f6cf70a49d295ec1808114519a7fb" -o /tmp/b4.json
python3 - <<'PY'
import json
try:
    d=json.load(open('/tmp/b4.json'))
    for i,o in enumerate(d['vout']):
        print('vout',i,o['value'],'->',o.get('scriptpubkey_address'))
except Exception as e:
    print('parse err', e)
PY
echo "=== 各地址 UTXO ==="
for a in tb1qz2zwej8tpjp3rqpjcaflgmzpm3892yy5yrjgyh tb1qvkv98aujxn8nr80cd5gnlq9t72495ktnesxgy9; do
  echo "--- $a"
  curl -s -m 15 "https://mempool.space/signet/api/address/$a/utxo" | head -c 400
  echo
done
echo "=== uo1 POST 试 ==="
curl -s -m 20 -X POST "https://bitcoinfaucet.uo1.net/send.php" -d "address=tb1qz2zwej8tpjp3rqpjcaflgmzpm3892yy5yrjgyh" -w "\ncode=%{http_code}\n" | head -c 300
