ADDR=tb1qz2zwej8tpjp3rqpjcaflgmzpm3892yy5yrjgyh
echo "=== blockstream utxo ==="
curl -s -m 20 "https://blockstream.info/signet/api/address/$ADDR/utxo"
echo
echo "=== mempool utxo ==="
curl -s -m 20 "https://mempool.space/signet/api/address/$ADDR/utxo" | head -c 400
