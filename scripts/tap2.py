import sys,re,subprocess,xml.etree.ElementTree as ET
def dump():
    subprocess.run(['adb','shell','uiautomator','dump','/sdcard/ui.xml'],capture_output=True)
    subprocess.run(['adb','pull','/sdcard/ui.xml','/tmp/ui.xml'],capture_output=True)
def parse():
    tree=ET.parse('/tmp/ui.xml'); out=[]
    for n in tree.iter('node'):
        m=list(map(int,re.findall(r'\d+',n.get('bounds') or '')))
        if len(m)>=4:
            out.append({'text':n.get('text') or '','cd':n.get('content-desc') or '','cl':n.get('clickable'),'b':m})
    return out
def analyze():
    dump()
    for nd in parse():
        if nd['cl']=='true' or nd['text'] or nd['cd']:
            cx=(nd['b'][0]+nd['b'][2])//2; cy=(nd['b'][1]+nd['b'][3])//2
            print(f"[{nd['cl']}] text={nd['text']!r} cd={nd['cd']!r} @({cx},{cy})")
def tap_text(t):
    dump()
    for nd in parse():
        if nd['text']==t or nd['cd']==t:
            cx=(nd['b'][0]+nd['b'][2])//2; cy=(nd['b'][1]+nd['b'][3])//2
            subprocess.run(['adb','shell','input','tap',str(cx),str(cy)])
            print('TAP',t,cx,cy); return
    print('NOTFOUND',t)
if __name__=='__main__':
    analyze() if sys.argv[1]=='analyze' else tap_text(sys.argv[2])
