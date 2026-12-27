# films card movement: mouse drag, cancelled drag, click-to-play, rival's card; then touch browsing and dragging
from playwright.sync_api import sync_playwright
from PIL import Image
import io
U='file:///home/claude/game/dist/Drowned Crown.html'
SET="botTurn=()=>{};fac='rome';SET.tips=false;begin(12,[autoDeck('rome'),autoDeck('japan')],['Fahim','Rival'],0,'bot');G.phase='play';for(const p of G.p)p.ready=true;G.turn=0;unover();render();0"
def sheet(L,f,c=4,w=460):
 L=[Image.open(io.BytesIO(x)) for x in L];h=int(L[0].height*w/L[0].width);r=-(-len(L)//c);s=Image.new('RGB',(c*w,r*h))
 for i,x in enumerate(L):s.paste(x.resize((w,h)),(i%c*w,i//c*h))
 s.save(f)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required']);E=[]
 q=b.new_page(viewport={'width':1440,'height':810});q.on('pageerror',lambda e:E.append(str(e)[:300]));q.goto(U);q.wait_for_timeout(700);q.evaluate(SET);q.wait_for_timeout(700)
 # slow everything down so that screenshots can catch it
 cdp=q.context.new_cdp_session(q);cdp.send('Animation.enable')
 info=q.evaluate("[...document.querySelectorAll('#hand .card')].map(e=>{const b=e.getBoundingClientRect();return [e.dataset.c,b.x+b.width/2,b.y+b.height/2,CARDS[e.dataset.c].r&&CARDS[e.dataset.c].r[0]]})");print(info)
 un=[i for i in info if i[3] is not None and i[3]!=None];x=un[1];S=[]
 rb=q.evaluate("(r)=>{const b=document.querySelector(`.row[data-s='1'][data-r='${r}']`).getBoundingClientRect();return[b.x+b.width/2,b.y+b.height/2]}",x[3])
 q.mouse.move(*un[0][1:3]);q.wait_for_timeout(250);S.append(q.screenshot());q.mouse.move(*x[1:3]);q.wait_for_timeout(250);S.append(q.screenshot());q.mouse.down()
 for i in range(1,6):
  t=i/5;q.mouse.move(x[1]+(rb[0]-x[1])*t,x[2]+(rb[1]-x[2])*t);q.wait_for_timeout(30)
  if i in(2,5):S.append(q.screenshot())
 cdp.send('Animation.setPlaybackRate',{'playbackRate':.12});q.mouse.up();S.append(q.screenshot());q.wait_for_timeout(700);S.append(q.screenshot());q.wait_for_timeout(1500);S.append(q.screenshot());cdp.send('Animation.setPlaybackRate',{'playbackRate':1});q.wait_for_timeout(1200);S.append(q.screenshot());sheet(S,'/tmp/mv1.png');open('/tmp/full.png','wb').write(S[3])
 print('placed',q.evaluate("[G.p[0].rows.map(r=>r.length),G.turn,!!HELD,document.querySelectorAll('.flyer').length]"))
 # rival plays, then we play by clicking, then a cancelled drag
 S=[];cdp.send('Animation.setPlaybackRate',{'playbackRate':.15});q.evaluate("enqueue(1,legal(G,1).find(a=>a.t=='play'&&a.r!=null&&!a.h&&!['envoy'].includes(CARDS[G.p[1].hand.find(x=>x.u==a.u).c].a)));0")
 for i in range(4):q.wait_for_timeout(330);S.append(q.screenshot())
 cdp.send('Animation.setPlaybackRate',{'playbackRate':1});q.wait_for_timeout(2500)
 cdp.send('Animation.setPlaybackRate',{'playbackRate':.15});q.evaluate("(()=>{const a=moves().find(a=>a.t=='play'&&a.r!=null&&!a.h&&CARDS[G.p[0].hand.find(x=>x.u==a.u).c].a!='envoy');select(a.u);choose({row:a.r})})()")
 for i in range(4):q.wait_for_timeout(330);S.append(q.screenshot())
 cdp.send('Animation.setPlaybackRate',{'playbackRate':1});q.wait_for_timeout(2000);sheet(S,'/tmp/mv2.png');print('errors',E)
 q.evaluate("G.turn=0;render();0");y=q.evaluate("(()=>{const b=document.querySelector('#hand .card').getBoundingClientRect();return[b.x+40,b.y+60]})()");q.mouse.move(*y);q.mouse.down();q.mouse.move(y[0]+80,y[1]-40,steps=4);q.mouse.move(60,400,steps=5);n=q.evaluate("G.p[0].hand.length");q.mouse.up();q.wait_for_timeout(500);print('cancel ok',q.evaluate("[G.p[0].hand.length,document.querySelectorAll('.flyer').length,sel,[...document.querySelectorAll('#hand .card')].filter(e=>e.style.visibility=='hidden').length]"),n)
 # own tactics card
 S=[];q.evaluate("G.p[0].hand.unshift(mk(G,'heavy-rain'));render();0");q.wait_for_timeout(700);q.evaluate("(()=>{const u=G.p[0].hand[0].u,a=legal(G,0).find(a=>a.u==u);doAct2=enqueue(0,a)})()")
 for i in range(8):q.wait_for_timeout(60);S.append(q.screenshot())
 q.wait_for_timeout(1500);sheet(S,'/tmp/mv3.png')
 # audio decode check
 print(q.evaluate("(async()=>{await audio();await new Promise(r=>setTimeout(r,2500));const m=Object.keys(ON);return [m.length,AC.state,Math.max(...m.map(k=>ON[k])).toFixed(3),Math.min(...m.filter(k=>!k.startsWith('amb')).map(k=>ON[k])).toFixed(3)]})()"))
 # phone with touch
 c=b.new_context(viewport={'width':390,'height':800},has_touch=True,is_mobile=True,device_scale_factor=2);q=c.new_page();q.on('pageerror',lambda e:E.append(str(e)[:300]));q.goto(U);q.wait_for_timeout(700);q.evaluate(SET);q.wait_for_timeout(700);cd=c.new_cdp_session(q);T=lambda t,x,y:cd.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[] if t=='touchEnd' else [{'x':x,'y':y}]})
 S=[q.screenshot()];T('touchStart',40,740)
 for xx in(80,150,220,300):
  T('touchMove',xx,742);q.wait_for_timeout(160)
  if xx!=80:S.append(q.screenshot())
 u=q.evaluate("pk");T('touchEnd',0,0);q.wait_for_timeout(300);S.append(q.screenshot());print('swipe selects',u,q.evaluate("sel&&sel.u"))
 q.evaluate("sel=null;render()");v=q.evaluate("(()=>{const a=moves().find(a=>a.t=='play'&&a.r!=null&&CARDS[G.p[0].hand.find(x=>x.u==a.u).c].a!='envoy'),e=document.querySelector(`#hand [data-u='${a.u}']`),h=document.querySelector('#hand').getBoundingClientRect(),b=document.querySelector(`.row[data-s='1'][data-r='${a.r}']`).getBoundingClientRect();return[h.x+e.offsetLeft+8,h.y+50,b.x+b.width/2,b.y+b.height/2]})()")
 T('touchStart',v[0],v[1])
 for i in range(1,9):T('touchMove',v[0]+(v[2]-v[0])*i/8,v[1]+(v[3]-v[1])*i/8);q.wait_for_timeout(35);i in(4,8) and S.append(q.screenshot())
 T('touchEnd',0,0);q.wait_for_timeout(900);S.append(q.screenshot());sheet(S,'/tmp/mv4.png',8,300);print('phone placed',q.evaluate("[G.p[0].rows.map(r=>r.length),document.querySelectorAll('.flyer').length]"),E)
