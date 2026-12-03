set +e
ADDR=tb1qz2zwej8tpjp3rqpjcaflgmzpm3892yy5yrjgyh
echo "=== faucet page ==="
curl -s -m 15 "https://blockstream.info/signet/faucet" -o /tmp/fp.html -w "code=%{http_code}\n"
grep -oE 'action="[^"]*"|name="[^"]*"|/api/[a-z/]*' /tmp/fp.html | head -10
echo "=== try POST form ==="
curl -s -m 20 -X POST "https://blockstream.info/signet/faucet" -d "address=$ADDR" -w "\ncode=%{http_code}\n" | head -c 300
echo
echo "=== try api ==="
curl -s -m 20 -X POST "https://blockstream.info/signet/api/faucet" -d "$ADDR" -w "\ncode=%{http_code}\n" | head -c 200
echo
echo "=== try GET api faucet ==="
curl -s -m 20 "https://blockstream.info/signet/api/faucet?address=$ADDR" -w "\ncode=%{http_code}\n" | head -c 200
