# plays whole campaigns to the end, checking every screen on the way
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);q=b.new_page(viewport={'width':1300,'height':760});E=[];q.on('pageerror',lambda e:E.append(str(e)[:200]));q.goto('file:///home/claude/game/dist/Drowned Crown.html');q.evaluate("SET.speed='fast';Object.assign(SET,{mus:0});globalThis.think=function*(S,pi){return botMove(S,pi,1)}")
 res=[]
 for run in('russia','rome'):
  q.click('#camb');q.click(f'[data-cf={run}]');n=0
  while n<12:
   n+=1;i=q.evaluate("camp().i");q.click('#cgo');q.wait_for_selector('#mk');q.click('#mk');t=0
   while q.evaluate("G.phase")!='over' and t<1500:
    q.evaluate("legalNow()&&doAct(botMove(G,me,1))");q.wait_for_timeout(40);t+=1
    if t==250 and i>3:q.evaluate("G.p[me].hand.push(...G.p[me].deck.splice(0,3))")
   q.wait_for_selector('#ag');w=q.evaluate("G.winner==0");res.append((run,i+1,q.evaluate("G.fld"),q.evaluate("G.p[1].name"),'won' if w else 'lost',str(q.evaluate("G.hist"))));h=q.inner_text('.fr h2');q.wait_for_timeout(200);q.click('#ag');q.wait_for_timeout(200)
   if h in('Campaign won!','CAMPAIGN WON!','Campaign over','CAMPAIGN OVER'):res.append(h);q.click('#ov [data-close]');break
   if q.query_selector('[data-bn]'):q.click('[data-bn] >> nth=1');q.wait_for_timeout(150)
 for r in res:print(r)
 print('fame',q.evaluate("store.get('fame',[])"),'stats',q.evaluate("store.get('stats',{})"),'errors',E[:3])
