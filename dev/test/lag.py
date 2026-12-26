import subprocess,time,sys,random
from playwright.sync_api import sync_playwright
b=subprocess.Popen(['node','-e',"const{Aedes}=require('aedes');const h=require('http').createServer();const{WebSocketServer,createWebSocketStream}=require('ws');(async()=>{const a=Aedes.createBroker?await Aedes.createBroker():new Aedes();new WebSocketServer({server:h}).on('connection',w=>a.handle(createWebSocketStream(w)));h.listen(9911,()=>console.log('up'))})()"],stdout=subprocess.PIPE);b.stdout.readline()
ORD=['Joan_of','Pyle_pirate','Tour_022','Shalott','Mosque','Eliphalet','samolet','ab/Remb','Scribe','Teniers_II','Sinop','Balaclava']
def serve(rt):
 u=rt.request.url;f=next((str(i) for i,k in enumerate(ORD) if k in u),None)
 if not f:f='ninth' if 'Ninth_Wave.jpg' in u else 'mer' if 'Mermaid' in u else 'reed' if 'Korenveld' in u else 'hill' if 'Destruction' in u else 'sea' if '%D0%9A%D0%BE%D1%80' in u else str(sum(map(ord,u))%12)
 rt.fulfill(path=f'tiles/{f}.jpg',content_type='image/jpeg')
U='http://localhost:8124/index.html'
sv=subprocess.Popen(['python3','-m','http.server','8124','-d','dist'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);err=[]
  def pg(w,h,net=None):
   c=br.new_context(viewport={'width':w,'height':h});c.add_init_script("globalThis.DC_RELAYS=['ws://127.0.0.1:9911/']");c.route('**/upload.wikimedia.org/**',lambda r:r.abort());q=c.new_page();q.on('pageerror',lambda e:err.append(str(e)))
   if net:d=c.new_cdp_session(q);d.send('Network.enable');d.send('Network.emulateNetworkConditions',{'offline':False,'latency':120,'downloadThroughput':net,'uploadThroughput':net})
   t=time.time();q.goto(U,wait_until='commit');q.wait_for_function("typeof SCREEN!='undefined'&&!!document.querySelector('#host').onclick");t1=time.time()-t;q.wait_for_function("!!IMG.title");print('buttons usable %.1fs, title picture %.1fs'%(t1,time.time()-t));return q
  S=pg(1200,700,1100000);S.wait_for_function("Object.keys(IMG).length>200",timeout=60000);S.wait_for_timeout(600);t=time.time();S.reload(wait_until='commit');S.wait_for_function("typeof IMG!='undefined'&&Object.keys(IMG).length>200");print('second visit, all pictures %.1fs'%(time.time()-t));print('cached files',S.evaluate("caches.open('dc-files').then(c=>c.keys()).then(k=>k.length)"));S.close()
  tot=[]
  for game in range(3):
   A=pg(1000,600);B=pg(1000,600)
   for q in(A,B):q.evaluate("()=>{SET.speed='fast';const o=Relay.prototype.send;Relay.prototype.send=function(s){if(Math.random()<.1)return;setTimeout(()=>o.call(this,s),165)}}")
   B.evaluate(f"fac='{['japan','mughal','russia','france'][game]}'");A.click('#host');B.fill('#code',A.inner_text('.rc'));B.click('#join');A.wait_for_selector('#mk',timeout=30000);B.wait_for_selector('#mk',timeout=30000);A.click('#mk');B.click('#mk')
   if game==3:A.wait_for_timeout(300)
   t0=time.time();n=0
   while time.time()-t0<150 and [q.evaluate("G.phase") for q in(A,B)]!=['over','over']:
    if A.evaluate("!!legalNow()"):A.evaluate("doAct(botMove(G,me))")
    if B.evaluate("!!legalNow()"):
     ms=B.evaluate("new Promise(r=>{const n=G.n,t=performance.now();doAct(botMove(G,me));const i=setInterval(()=>{if(G.n!=n){clearInterval(i);r(performance.now()-t)}},4)})");tot.append(ms);n+=1
     if n==5:B.reload(wait_until='commit');B.wait_for_function("typeof SCREEN!='undefined'&&!!document.querySelector('#res').onclick");B.evaluate("()=>{SET.speed='fast';const o=Relay.prototype.send;Relay.prototype.send=function(s){if(Math.random()<.1)return;setTimeout(()=>o.call(this,s),165)}}");B.wait_for_timeout(200);B.click('#res');B.wait_for_timeout(500)
    A.wait_for_timeout(60)
   sa,sb=[q.evaluate("JSON.stringify([G.hist,G.winner,G.n,G.rng])") for q in(A,B)];print('game',game+1,'SAME' if sa==sb else 'DIFFERENT '+sa+sb,A.evaluate("G.phase"),'%ds'%(time.time()-t0),'unacked',B.evaluate("NET.sent.length"),'blank pics',B.evaluate("document.querySelectorAll('#match img[data-k]').length"));A.close();B.close()
  tot.sort();print('joining player own move shows after ms: median',round(tot[len(tot)//2]),'worst',round(tot[-1]));print('errors',err[:4])
finally:b.kill();sv.kill()
