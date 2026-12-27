# turn clock: a player who does nothing passes when the time runs out; both sides must agree
import re
s=open('test/e2e.py').read();i=s.index("  A=pg(1440,810)");j=s.index("  A.click('#deckb')")
t=s[:i]+"""  A=pg(1200,760);B=pg(390,800);A.evaluate("store.set('clk',5)");A.fill('#name','H');B.fill('#name','G');A.click('#host');code=A.inner_text('.rc');B.fill('#code',code.lower());B.click('#join')
  A.wait_for_selector('#mk',timeout=15000);B.wait_for_selector('#mk');A.click('#mk');B.click('#mk');A.wait_for_timeout(4500);A.screenshot(path='/tmp/clk.png');A.wait_for_timeout(13000)
  print([q.evaluate("[G.clk,G.n,G.round,G.p.map(p=>p.pass),$('#clk').textContent,JSON.stringify(G)==''?0:G.rng]") for q in(A,B)],err)
finally:
 b.kill()
"""
exec(t)
