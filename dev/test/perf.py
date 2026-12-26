from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
 for n,w,h,t in(('pc',1440,810,1),('slow',1440,810,4),('phone',390,844,4)):
  q=b.new_page(viewport={'width':w,'height':h});c=q.context.new_cdp_session(q);c.send('Emulation.setCPUThrottlingRate',{'rate':t});q.on('pageerror',lambda e:print('ERR',str(e)[:200]))
  q.goto('file:///home/claude/game/dist/Drowned Crown.html');q.wait_for_timeout(800)
  print(n,'load ms',q.evaluate("Math.round(performance.getEntriesByType('navigation')[0].loadEventEnd)"))
  q.click('#prac');q.click('#pgo');q.click('#mk');q.wait_for_timeout(5500 if t>1 else 4200)
  # fill the board
  for i in range(8):
   for _ in range(80):
    if q.evaluate("legalNow()"):break
    q.wait_for_timeout(100)
   q.evaluate("(()=>{const l=legal(G,me).filter(a=>a.t=='play'&&CARDS[G.p[me].hand.find(h=>h.u==a.u).c].unit);G.p[1].pass=false;if(l.length>1)doAct(l[l.length-1])})()");q.wait_for_timeout(300)
  for _ in range(80):
   if q.evaluate("legalNow()"):break
   q.wait_for_timeout(100)
  print('  render ms',q.evaluate("(()=>{const t=performance.now();for(let i=0;i<10;i++){render();document.body.offsetHeight}return ((performance.now()-t)/10).toFixed(1)})()"),'cards',q.evaluate("document.querySelectorAll('#match .card').length"))
  print('  fps idle',q.evaluate("new Promise(r=>{let n=0,t=performance.now(),m=0,l=t;(function f(){const x=performance.now();m=Math.max(m,x-l);l=x;n++;x-t<2000?requestAnimationFrame(f):r([Math.round(n/2),Math.round(m)])})()})"))
  print('  tap a card -> drawn ms',q.evaluate("new Promise(r=>{const e=document.querySelector('#hand .card'),t=performance.now();e.click();requestAnimationFrame(()=>requestAnimationFrame(()=>r(Math.round(performance.now()-t))))})"))
  q.evaluate("sel=null;render()")
  if q.evaluate("legalNow()"):
   print('  my move locks input ms',q.evaluate("new Promise(async r=>{const b=botTurn;const t=performance.now();const l=legal(G,me).filter(a=>a.t=='play');enqueue(me,l[0]);const i=setInterval(()=>{if(!busy){clearInterval(i);r(Math.round(performance.now()-t))}},8)})"))
