import subprocess,time,sys,random
from playwright.sync_api import sync_playwright
b=subprocess.Popen(['node','-e',"const{Aedes}=require('aedes');const h=require('http').createServer();const{WebSocketServer,createWebSocketStream}=require('ws');(async()=>{const a=Aedes.createBroker?await Aedes.createBroker():new Aedes();new WebSocketServer({server:h}).on('connection',w=>a.handle(createWebSocketStream(w)));h.listen(9911,()=>console.log('up'))})()"],stdout=subprocess.PIPE);b.stdout.readline()
ORD=['Joan_of','Pyle_pirate','Tour_022','Shalott','Mosque','Eliphalet','samolet','ab/Remb','Scribe','Teniers_II','Sinop','Balaclava']
def serve(rt):
 u=rt.request.url;f=next((str(i) for i,k in enumerate(ORD) if k in u),None)
 if not f:f='ninth' if 'Ninth_Wave.jpg' in u else 'mer' if 'Mermaid' in u else 'reed' if 'Korenveld' in u else 'hill' if 'Destruction' in u else 'sea' if '%D0%9A%D0%BE%D1%80' in u else str(sum(map(ord,u))%12)
 rt.fulfill(path=f'tiles/{f}.jpg',content_type='image/jpeg')
U='file:///home/claude/game/dist/Drowned Crown.html'
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);err=[]
  def pg(w,h):
   c=br.new_context(viewport={'width':w,'height':h});c.add_init_script("globalThis.DC_RELAYS=['ws://127.0.0.1:9911/','ws://127.0.0.1:1/']");c.route('**/upload.wikimedia.org/**',lambda r:r.abort());q=c.new_page();q.on('pageerror',lambda e:err.append(str(e)));q.on('console',lambda m:err.append(m.text) if m.type=='error' and 'WebSocket' not in m.text and 'Failed to load' not in m.text else None);q.goto(U);q.wait_for_timeout(500);return q
  A=pg(1440,810);A.screenshot(path='s_title.png');B=pg(390,800);B.screenshot(path='s_mtitle.png')
  A.click('#deckb');A.wait_for_timeout(700);A.screenshot(path='s_decks.png');A.click('#done')
  A.fill('#name','Host <b>');B.fill('#name','Guest');B.evaluate("fac='japan'");A.click('#host');code=A.inner_text('.rc');B.fill('#code',code.lower());B.click('#join')
  A.wait_for_selector('#mk',timeout=15000);B.wait_for_selector('#mk');A.wait_for_timeout(300);A.screenshot(path='s_mull.png');B.screenshot(path='s_mmull.png')
  A.click('#ov .grd .card >> nth=0');A.click('#mk');B.click('#mk')
  A.wait_for_timeout(3500)
  L=lambda q:q.evaluate("[...document.querySelectorAll('#chl li')].map(e=>(e.className?'me:':'')+e.innerText)")
  A.click('#talk');A.fill('#chi','hello <img src=x onerror=alert(1)> কেমন আছো?');A.press('#chi','Enter');B.wait_for_timeout(500)
  print('badge',B.inner_text('#talk .cbd'),'bubble',B.locator('.say').count());B.screenshot(path='/tmp/c_m0.png');B.click('#talk');B.wait_for_timeout(200);print('guest sees',L(B),'imgs',B.locator('#chl img').count())
  B.click('#chq button >> nth=0');B.wait_for_timeout(600);B.fill('#chi','typing with keyboard, e o t keys');B.click('#chs');A.wait_for_timeout(500);print('host sees',L(A));A.screenshot(path='/tmp/c_d.png');B.screenshot(path='/tmp/c_m.png')
  # guest away while the host writes
  B.goto('about:blank');A.fill('#chi','sent while you were away');A.press('#chi','Enter');A.wait_for_timeout(600);A.fill('#chi','second');A.press('#chi','Enter');B.goto(U);B.wait_for_timeout(500);B.click('#res');B.wait_for_timeout(6500);print('after return: badge',B.inner_text('#talk .cbd'));B.click('#talk');print(L(B))
  A.reload();A.wait_for_timeout(500);A.click('#res');A.wait_for_timeout(5000);A.click('#talk');print('host after reload',len(L(A)))
  A.click('#chx');print('same game',A.evaluate("G.n")==B.evaluate("G.n"));print('errors',err[:5])
  C=pg(1200,700);C.click('#prac');C.click('#pgo');C.click('#mk');C.wait_for_timeout(3000);C.click('#talk');print('practice:',L(C),C.is_disabled('#chi'))
finally:b.kill()
