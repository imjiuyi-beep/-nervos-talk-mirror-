import json, urllib.request, time
ids=[l.strip() for l in open('data/yt_ids.txt') if l.strip()]
out={}
for vid in ids:
    url=f"https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={vid}&format=json"
    try:
        req=urllib.request.Request(url, headers={"User-Agent":"Mozilla/5.0"})
        d=json.load(urllib.request.urlopen(req, timeout=20))
        out[vid]={"title":d.get("title"),"author":d.get("author_name")}
    except Exception as e:
        out[vid]={"error":str(e)}
    time.sleep(0.2)
json.dump(out, open('data/yt_meta.json','w'), ensure_ascii=False, indent=1)
print('done', len(out))
