set +e
ADDR=tb1qz2zwej8tpjp3rqpjcaflgmzpm3892yy5yrjgyh
echo "=== 状态检查 ==="
for u in "https://coinfaucet.eu/en/btc-signet/" "https://signet.ir/" "https://faucet.signet.bitcoin.sprovoost.nl/" "https://signetfaucet.com/" "https://tbtc-faucet.vercel.app/" "https://bitcoinfaucet.uo1.net/send.php" "https://signet-faucet.vercel.app/" "https://faucet.iriswallet.com/"; do
  code=$(curl -s -m 12 -o /dev/null -w "%{http_code}" -A "Mozilla/5.0" "$u")
  echo "$u -> $code"
done
echo "=== DDG 搜索 signet faucet ==="
curl -s -m 20 -A "Mozilla/5.0" "https://html.duckduckgo.com/html/?q=bitcoin+signet+faucet" | grep -oE 'uddg=[^"&]+' | head -10
