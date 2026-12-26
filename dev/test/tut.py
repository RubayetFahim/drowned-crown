# plays the whole tutorial with real clicks, on a computer and a phone screen
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
 for n,w,h in(('d',1440,810),('m',390,844)):
  c=b.new_context(viewport={'width':w,'height':h},has_touch=n=='m');q=c.new_page();q.on('pageerror',lambda e:print('ERR',str(e)[:300]));q.goto('file:///home/claude/game/dist/Drowned Crown.html');q.evaluate("SET.speed='fast'");q.click('#tutb');q.wait_for_timeout(500);last='';k=0;stuck=0
  while stuck<90:
   q.wait_for_timeout(120)
   if not q.evaluate("!!TUT"):break
   if q.evaluate("(document.querySelector('#coach').classList.contains('off')||busy)&&!step()?.free"):stuck+=1;continue
   if q.evaluate("!!(step()?.free)"):
    if q.evaluate("legalNow()"):q.evaluate("doAct(botMove(G,0))")
    stuck+=1;continue
   t=q.inner_text('#coach p');key=q.evaluate("TUT.i+'|'+!!sel+document.querySelector('#ov').className")
   if key==last:stuck+=1;continue
   q.wait_for_timeout(420);last=key;stuck=0;k+=1
   if n=='d' or k%4==0:print(k,t[:230])
   # does the bubble cover what it points at?
   o=q.evaluate("""(()=>{const a=document.querySelector('#coach').getBoundingClientRect();return [...document.querySelectorAll('#spot rect')].map(r=>r.getBoundingClientRect()).reduce((s,r)=>s+Math.max(0,Math.min(a.right,r.right)-Math.max(a.x,r.x))*Math.max(0,Math.min(a.bottom,r.bottom)-Math.max(a.y,r.y))/(r.width*r.height),0)})()""")
   if o>.05:print('   covers',round(o,2))
   if a_out:=q.evaluate("(()=>{const a=document.querySelector('#coach').getBoundingClientRect();return a.x<0||a.y<0||a.right>innerWidth||a.bottom>innerHeight})()"):print('   OUT')
   q.screenshot(path=f'/tmp/t_{n}{k:02d}.png')
   s=q.evaluate("({m:!!step().mull,my:!!myStep(step()),on:[].concat(typeof step().on=='function'?step().on():step().on||[])[0]})")
   if k==7 and not q.evaluate('!!sel'):q.dispatch_event('#pass','click');q.wait_for_timeout(100);print('   wrong move refused',q.evaluate("G.p[0].pass==false"))
   if s['m'] or s['my']:(q.tap if n=='m' else q.click)(s['on'],position=None if not s['on'].startswith('.row') else {'x':w*.25 if n=='d' else 70,'y':20},timeout=4000)
   else:q.click('#cnx')
  q.wait_for_timeout(900);print(n,'steps',k,'stuck',stuck,q.evaluate("JSON.stringify([G.phase,G.hist,G.winner])"));q.screenshot(path=f'/tmp/t_{n}end.png')
