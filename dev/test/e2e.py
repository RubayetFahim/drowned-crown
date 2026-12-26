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
  n=0;t0=time.time();rel=False
  while time.time()-t0<240:
   ph=[q.evaluate("G&&G.phase") for q in(A,B)]
   if ph==['over','over']:break
   for q in(A,B):
    if q.evaluate("!!legalNow()"):
     q.evaluate("(()=>{const a=botMove(G,me);doAct(a)})()");n+=1;q.wait_for_timeout(260 if n%5==0 else 60)
     if n in(9,16,20):A.wait_for_timeout(700 if n!=16 else 420);A.screenshot(path=f's_g{n}.png');B.screenshot(path=f's_mg{n}.png')
     if n==12 and not rel:
      rel=True;B.wait_for_timeout(300);B.reload();B.wait_for_timeout(500);B.click('#res');print('guest reloaded');B.wait_for_timeout(2500)
     if n==18:A.reload();A.wait_for_timeout(500);A.click('#res');print('host reloaded');A.wait_for_timeout(2500)
   A.wait_for_timeout(120)
  A.wait_for_timeout(1500);sa,sb=[q.evaluate("JSON.stringify([G.hist,G.winner,G.n,G.rng])") for q in(A,B)];print(n,sa,sb,'SAME' if sa==sb else 'DESYNC',int(time.time()-t0),'s');A.screenshot(path='s_end.png')
  A.click('#ag');B.click('#ag');A.wait_for_selector('#mk',timeout=8000);B.wait_for_selector('#mk',timeout=8000);print('rematch ok')
  # real clicks vs bot
  C=pg(1366,700);C.click('#prac');C.click('#pgo');C.wait_for_selector('#mk');C.click('#mk');k=0;t0=time.time()
  while time.time()-t0<120 and C.evaluate("G.phase")!='over':
   if C.evaluate("!!legalNow()"):
    hs=C.query_selector_all('#hand .card')
    if not hs or random.random()<.06:C.click('#pass')
    else:
     random.choice(hs).dispatch_event('click');k+=1
     if k==4:C.wait_for_timeout(200)
     t=C.query_selector('.row.ok') or C.query_selector('.card.tg')
     if k==4:C.screenshot(path='s_sel.png')
     if t:t.dispatch_event('click')
     elif C.evaluate("!!sel"):C.query_selector('#field .mid').dispatch_event('click')
     if C.query_selector('#ov.on [data-pick]'):C.click('[data-pick] >> nth=0')
     elif C.query_selector('#ov.on [data-close]'):C.click('[data-close]')
   C.wait_for_timeout(100)
  print('click game',C.evaluate("[G.phase,G.n,JSON.stringify(G.hist)]"),k);print('errors',err[:6])
finally:b.kill()
