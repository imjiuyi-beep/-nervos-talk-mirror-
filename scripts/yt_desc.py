import json, subprocess
ids=[l.strip() for l in open('data/yt_desc_ids.txt') if l.strip()]
out={}
for vid in ids:
    url=f"https://www.youtube.com/watch?v={vid}"
    try:
        r=subprocess.run(["yt-dlp","--skip-download","--no-warnings","--print","%(title)s","--print","%(duration)s","--print","%(description)s",url], capture_output=True, text=True, timeout=120)
        parts=r.stdout.split("\n",2)
        out[vid]={"title":parts[0] if len(parts)>0 else "", "duration":parts[1] if len(parts)>1 else "", "desc":parts[2][:3000] if len(parts)>2 else "", "err":r.stderr[-500:]}
    except Exception as e:
        out[vid]={"error":str(e)}
json.dump(out, open('data/yt_desc_test.json','w'), ensure_ascii=False, indent=1)
print('done', len(out))
