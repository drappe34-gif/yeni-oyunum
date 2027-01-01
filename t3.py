import struct,json,os,subprocess,time
from playwright.sync_api import sync_playwright
def glb():
    b=struct.pack('<9f',-.3,0,0,.3,0,0,0,1,0)
    j=json.dumps({"asset":{"version":"2.0"},"scene":0,"scenes":[{"nodes":[0]}],"nodes":[{"mesh":0}],"meshes":[{"primitives":[{"attributes":{"POSITION":0}}]}],"buffers":[{"byteLength":36}],"bufferViews":[{"buffer":0,"byteLength":36}],"accessors":[{"bufferView":0,"componentType":5126,"count":3,"type":"VEC3","min":[-.3,0,0],"max":[.3,1,0]}]}).encode()
    j+=b' '*(-len(j)%4)
    return struct.pack('<III',0x46546C67,2,28+len(j)+36)+struct.pack('<II',len(j),0x4E4F534A)+j+struct.pack('<II',36,0x004E4942)+b
srv=subprocess.Popen(['python3','-m','http.server','8765'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
def kos(url,ad):
    g=b.new_page(viewport={'width':390,'height':740});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:er.append(m.text) if '3D' in m.text else None)
    if ad=='sahte':g.add_init_script("const P=()=>{const s={};return new Proxy(function(){},{get:(_,k)=>k===Symbol.toPrimitive?()=>1:k==='domElement'?(s.d||(s.d=document.createElement('canvas'))):k in s?s[k]:(s[k]=P()),set:(_,k,v)=>(s[k]=v,true),construct:()=>P(),apply:()=>P()})};window.THREE=P()")
    g.goto(url);g.wait_for_timeout(800)
    n=g.evaluate("""async()=>{ilkAcilisReklamYapildi=true;let n=0,bs=0;for(let i=1;i<=200;i++){bolum=i;can=3;basla();await 0;for(let f=0;f<6;f++){guncelle(.05);ciz()}if(i%10===0){kalan=0;gelecek=0;guncelle(.05);ciz();if(boss)bs++}n++}bolum=1;can=5;basla();await 0;kalkan=99;return[n,bs]}""")
    g.keyboard.press('Space');g.wait_for_timeout(6000);g.screenshot(path=ad+'.png')
    print(ad,n,g.evaluate("[!!window.govdeGizle,document.querySelectorAll('canvas').length,yol>0]"),er[:3]);g.close()
try:
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        kos('file://'+os.getcwd()+'/index.html','dosya');kos('http://localhost:8765/','http');kos('http://localhost:8765/','sahte')
        open('assets/kizil-tilki.glb','wb').write(glb());kos('http://localhost:8765/','glb')
finally:
    srv.terminate()
    if os.path.exists('assets/kizil-tilki.glb'):os.remove('assets/kizil-tilki.glb')
