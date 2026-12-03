set +e
echo "=== blockstream B4 tx ==="
curl -s -m 20 "https://blockstream.info/signet/api/tx/e1b0832d13b22fc1f4876ccc4c3105d9456f6cf70a49d295ec1808114519a7fb" -o /tmp/b4.json -w "code=%{http_code}\n"
python3 - <<'PY'
import json
try:
    d=json.load(open('/tmp/b4.json'))
    for i,o in enumerate(d['vout']):
        print('vout',i,o['value'],'->',o.get('scriptpubkey_address'))
except Exception as e:
    print('parse err', e, open('/tmp/b4.json').read()[:200])
PY
echo "=== blockstream faucet ==="
curl -s -m 15 -o /dev/null -w "faucet=%{http_code}\n" "https://blockstream.info/signet/faucet"
echo "=== 查 B4 vout2 地址 UTXO ==="
ADDR=$(python3 -c "
import json
try:
    d=json.load(open('/tmp/b4.json'))
    for o in d['vout']:
        a=o.get('scriptpubkey_address') or ''
        if a.startswith('tb1q') and o['value']>1000: print(a); break
except: pass
")
echo "ADDR=$ADDR"
[ -n "$ADDR" ] && curl -s -m 15 "https://blockstream.info/signet/api/address/$ADDR/utxo" | head -c 300
