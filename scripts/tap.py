import sys,re,subprocess,xml.etree.ElementTree as ET
def dump():
    subprocess.run(['adb','shell','uiautomator','dump','/sdcard/ui.xml'],capture_output=True)
    subprocess.run(['adb','pull','/sdcard/ui.xml','/tmp/ui.xml'],capture_output=True)
def tap(text,direction='down'):
    dump()
    try: tree=ET.parse('/tmp/ui.xml')
    except Exception as e: print('parse fail',e); return
    cands=[]
    for n in tree.iter('node'):
        if n.get('text')==text:
            m=list(map(int,re.findall(r'\d+',n.get('bounds') or '')))
            if len(m)>=4: cands.append(((m[0]+m[2])//2,(m[1]+m[3])//2))
    if not cands: print('NOT FOUND',text); return
    cands.sort(key=lambda p:p[1])
    x,y = cands[-1] if direction=='down' else cands[0]
    subprocess.run(['adb','shell','input','tap',str(x),str(y)])
    print('tap',text,x,y,'of',len(cands))
if __name__=='__main__':
    tap(sys.argv[1], sys.argv[2] if len(sys.argv)>2 else 'down')
