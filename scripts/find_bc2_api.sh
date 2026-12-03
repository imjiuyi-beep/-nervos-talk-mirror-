set -e
curl -s -m 20 -L https://signet.bc-2.jp/ -o /tmp/bc2.html
echo "--- scripts ---"
grep -oE 'src="[^"]*"' /tmp/bc2.html | head -10
echo "--- inline api hints ---"
grep -oE '"[^"]*api[^"]*"' /tmp/bc2.html | head -10
for s in $(grep -oE 'src="[^"]*\.js"' /tmp/bc2.html | sed 's/src="//;s/"//' | head -3); do
  case "$s" in http*) u="$s";; /*) u="https://signet.bc-2.jp$s";; *) u="https://signet.bc-2.jp/$s";; esac
  echo "--- JS $u ---"
  curl -s -m 20 "$u" | grep -oE '"[^"]{0,40}(faucet|claim|api)[^"]{0,40}"' | sort -u | head -10
done
