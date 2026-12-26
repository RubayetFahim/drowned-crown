from syn import *
import os,sys
O={}
def mix(d,*parts):
    y=np.zeros(int(d*SR))
    for x,t,v in parts:
        i=int(t*SR);x=x[:max(0,len(y)-i)];y[i:i+len(x)]+=x*v
    return y
def room(y,wet=.18,sec=.9,dark=5000):
    I=ir(sec,dark)[0];w=fftconvolve(y,I)[:len(y)];y=y+w*wet*3;y[-1500:]*=np.linspace(1,0,1500);return y
def metal(fs,d,t,hard=1.):
    y=sum(rng.uniform(.4,1)*np.sin(2*np.pi*f*T(d)+rng.uniform(0,6))*dec(d,t*rng.uniform(.4,1.2)) for f in fs);return peak(y+hard*hp(nz(d),3000)*dec(d,.006)*2)
def clank(p=1.,d=.5,t=.09): return metal([p*f for f in(1180,1733,2390,3170,4420,5870)],d,t)
def slide(d=.16,lo=1200,hi=6000):
    t=T(d);return peak(bp(nz(d),lo,hi)*np.sin(np.pi*np.clip(t/d,0,1))**1.5)
def thud(f=82,d=.32): return drum(f,d,1.8,.09,.5,1200)
def hoof(p=1.): return peak(bp(nz(.09),350*p,1100*p)*dec(.09,.016)+.8*drum(105*p,.09,1.4,.03,.2))
# table and interface
O['tick']=mix(.05,(slide(.04,3000,9000),0,1))
O['click']=room(mix(.18,(rim(620,.08),0,1),(thud(150,.1),0,.4)),.05)
O['pick']=room(mix(.24,(slide(.11,1800,8000),0,.8),(rim(1300,.05),.075,.4)),.08)
O['draw']=room(mix(.36,(slide(.17,1300,7000),0,.9),(slide(.08,2200,9000),.14,.4),(rim(700,.06),.19,.3)),.1)
O['shuffle']=room(mix(1.1,*[(slide(.07,1500,8000),i*.055+rng.uniform(0,.012),.4+.5*np.sin(np.pi*i/15)) for i in range(16)],(thud(120,.2),.92,.6)),.12)
card=lambda:mix(.3,(slide(.09,900,5000),0,.7),(thud(95,.28),.03,1.),(rim(420,.08),.035,.5))
# deploy sounds, one per kind of unit
O['infantry']=room(mix(1.1,(card(),0,.8),*[(mix(.24,(thud(70,.2),0,1.),(bp(nz(.12),900,3800)*dec(.12,.03),.01,.25)),.12+i*.19,.75) for i in range(3)],*[(clank(rng.uniform(.8,1.3),.3,.03),.13+i*.19+rng.uniform(0,.02),.16) for i in range(3)],(clank(.72,.6,.12),.6,.35)),.16)
g=[0,.09,.18,.36,.45,.54,.72,.81,.90]
O['cavalry']=room(mix(1.5,(card(),0,.6),*[(hoof(rng.uniform(.85,1.2)),.1+t,.95*(1-.45*t)) for t in g],(clank(1.5,.3,.03),.14,.1),(clank(1.7,.3,.03),.5,.08)),.2)
def boom(d=1.9):
    t=T(d);return peak(np.tanh(2.2*(lp(nz(d),2400)*np.exp(-t/.05)*1.6+lp(nz(d),420)*np.exp(-t/.33)*2.4+1.1*np.sin(ph(48+75*np.exp(-t/.045)))*np.exp(-t/.28))))
O['artillery']=room(mix(2.1,(card(),0,.4),(boom(),.13,1.)),.3,1.5,2600)
def sea(d):
    t=T(d);return peak(bp(nz(d),250,2600)*(np.sin(np.pi*np.clip(t/d,0,1))**2))
creak=lambda d,f:peak(bp(np.sign(np.sin(ph(f+f*.35*np.sin(2*np.pi*1.3*T(d)))))*(1+.5*lp(nz(d),40)*5),300,1700)*env(d,.1,.25))
O['ship']=room(mix(2.0,(card(),0,.5),(sea(1.6),.1,.7),(creak(.7,46),.25,.22),(creak(.4,63),.85,.14),(boom(1.),.95,.25)),.22,1.3,3200)
def trumpet():
    d=1.15;t=T(d);f=np.interp(t,[0,.12,.5,.8,1.15],[330,520,610,560,380])*(1+.02*np.sin(2*np.pi*27*t));p=ph(f);y=sum(np.sin(p*i+.6*np.sin(p*.5))/i**.55 for i in range(1,13));return peak(np.tanh(bp(y,500,4200,1)*.8)*env(d,.07,.35))
O['elephant']=room(mix(1.9,(card(),0,.5),(thud(46,.4),.1,1.),(trumpet(),.18,.62),(thud(44,.4),.55,.9)),.25,1.3)
O['court']=room(mix(1.5,(card(),0,.55),(pluck(392,1.2,.4),.09,.45),(pluck(523,1.2,.4),.2,.42),(pluck(659,1.2,.4),.31,.42)),.3,1.4)
O['general']=room(mix(2.6,(card(),0,.6),(drum(52,1.1,2.,.4,.3),.05,1.),(brass(196,.24),.1,.38),(brass(293.7,.24),.1,.3),(brass(196,1.4),.38,.4),(brass(293.7,1.4),.38,.34),(brass(392,1.4),.38,.36),(drum(52,1.1,2.,.4,.3),.38,.9),(cym(1.7),.38,.13)),.3,1.8)
O['order']=room(mix(.8,(slide(.4,500,5200),0,.6),(card(),.18,.8),(clank(2.2,.5,.1),.2,.12)),.2)
O['leader']=room(mix(3.,*[(drum(56,1.,1.9,.35,.3),t,v) for t,v in((0,.8),(.24,.6),(.36,.7),(.48,1.))],(brass(146.8,1.7),.48,.45),(brass(220,1.7),.48,.4),(brass(293.7,1.7),.48,.4),(brass(370,1.5),.62,.25),(cym(2.),.48,.16)),.32,2.)
# effects
def swish(d=.2):
    t=T(d);y=np.zeros(len(t))
    for lo,hi,a,b in((600,1500,0,.5),(1500,3600,.2,.8),(3600,8500,.4,1)):
        y+=bp(nz(d),lo,hi)*np.sin(np.pi*np.clip((t/d-a)/(b-a),0,1))
    return peak(y)
O['strike']=room(mix(.9,(swish(),0,.55),(clank(1.25,.75,.17),.15,.6),(clank(.9,.4,.05),.155,.4),(thud(120,.2),.15,.7)),.2)
O['volley']=room(mix(1.3,*[(peak(np.tanh(3*lp(nz(.3),5200)*dec(.3,.03))),.02+rng.uniform(0,.5),rng.uniform(.3,.75)) for _ in range(9)]),.3,1.2)
def fire(d):
    y=lp(nz(d),700)*.8+bp(nz(d),700,2600)*.15
    for _ in range(int(d*45)):
        i=rng.integers(0,len(y)-500);n=rng.integers(40,300);y[i:i+n]+=rng.uniform(-1,1,n)*np.exp(-np.arange(n)/(n*.2))*rng.uniform(.5,2.2)
    return peak(y*env(d,.12,d*.6))
O['burn']=room(mix(1.5,(fire(1.4),0,.9),(swish(.4),0,.3)),.12)
def thunder(d=3.):
    t=T(d);r=lp(nz(d),160)*(.6+.8*np.abs(lp(nz(d),3))*12)*np.exp(-t/.8);c=hp(nz(d),900)*np.exp(-t/.05)+lp(nz(d),1300)*np.exp(-t/.22)*1.5;return peak(np.tanh(1.6*(peak(r)*1.3+peak(c))))
O['thunder']=room(thunder(),.3,1.8,2500)
O['quake']=room(mix(1.7,(peak(lp(nz(1.6),130)*env(1.6,.15,1.2)),0,1.),(sea(1.5),0,.3),*[(hoof(rng.uniform(.7,1.)),.1+i*.08,.45) for i in range(14)]),.2)
O['heal']=room(mix(2.2,*[(pluck(f,1.6,.35),i*.085,.42) for i,f in enumerate((392,493.9,587.3,784,987.8))],(choir(392,1.7,'a'),.05,.18)),.35,1.8)
O['ward']=room(mix(1.6,(clank(.62,1.4,.4),0,.7),(bell(880,1.4,.4),0,.3)),.25,1.3)
O['rally']=room(mix(1.7,(drum(66,.6,1.8,.2),0,.7),(brass(261.6,.2),.03,.4),(brass(261.6,.12),.27,.35),(brass(392,.95),.42,.45),(brass(261.6,.95),.42,.25)),.3,1.6)
O['drums']=room(mix(1.7,*[(drum(f,.8,1.9,.25,.35),t,v) for t,f,v in((0,62,1),(.2,84,.6),(.3,84,.65),(.4,62,1),(.6,84,.6),(.7,84,.7),(.8,55,1.1))]),.25,1.4)
O['coins']=room(mix(.9,*[(metal([f*rng.uniform(.95,1.05) for f in(3100,4700,6900,8400)],.35,.07),i*.06+rng.uniform(0,.02),.4) for i in range(6)]),.15)
O['grow']=room(mix(.6,(pluck(329.6,.5,.3),0,.5),(pluck(440,.5,.3),.07,.5)),.2)
def wind(d,lo=250,hi=1100):
    n=nz(d);t=T(d);a=.55+.45*np.sin(2*np.pi*t/d*2-1.2);return peak(bp(n,lo,hi)*a+.5*bp(nz(d),lo*2.6,hi*2)*a**3)
O['fog']=room(mix(2.4,(wind(2.3,160,600)*env(2.3,.6,1.2),0,.9),(bell(110,2.2,.2),.2,.4)),.3,2.)
O['snow']=room(mix(2.4,(wind(2.3,500,1900)*env(2.3,.5,1.2),0,.9)),.25,2.)
def rain(d):
    y=hp(nz(d),2500)*.25+bp(nz(d),700,2500)*.12
    for _ in range(int(d*260)):
        i=rng.integers(0,len(y)-200);y[i:i+120]+=np.sin(np.arange(120)*rng.uniform(.18,.6))*np.exp(-np.arange(120)/25)*rng.uniform(.1,.7)
    return y
O['rainfall']=room(mix(2.4,(peak(rain(2.3)*env(2.3,.3,1.2)),0,.8),(thunder(2.2),.1,.35)),.2,1.6)
O['clear']=room(mix(2.2,*[(pluck(f,1.6,.55),i*.06,.36) for i,f in enumerate((293.7,370,440,587.3,740,880))],(strings(293.7,1.7),0,.2)),.35,1.9)
def loop(y,f=.6):
    n=int(f*SR);h=y[:-n].copy();r=np.linspace(0,1,n);h[:n]=h[:n]*np.sqrt(r)+y[-n:]*np.sqrt(1-r);return h
O['amb_rain']=loop(peak(rain(6.6)));O['amb_wind']=loop(wind(6.6,300,1300)*1.)
# game flow
O['turn']=room(mix(1.6,(bell(523.3,1.5,.5),0,.6),(bell(784,1.4,.4),.12,.4)),.25,1.4)
O['pass']=room(mix(1.3,(drum(60,.8,1.6,.25,.2),0,.9),(brass(220,.35),.05,.25),(brass(164.8,.75),.36,.3)),.25,1.4)
O['round']=room(mix(1.9,(drum(50,1.3,1.8,.45,.25),0,1.),(cym(1.6),0,.15),(brass(146.8,1.2),.02,.3),(brass(220,1.2),.02,.25)),.3,1.8)
O['say']=room(mix(.4,(pluck(660,.35,.4),0,.5),(pluck(880,.35,.4),.07,.5)),.12)
O['tally']=mix(.09,(rim(1000,.06),0,1))
def fan(notes,tail,bass):
    P=[]
    for t,d,c in notes:P+=[(brass(f,d),t,.32) for f in c]
    return P+[(drum(55,1.2,1.9,.4,.3),t,.9) for t in bass]+[(cym(2.4),bass[-1],.2)]
O['roundwin']=room(mix(2.6,*fan([(0,.18,(293.7,370)),(.2,.18,(293.7,370)),(.4,.18,(370,440)),(.6,1.5,(293.7,440,587.3))],1,[0,.6])),.3,1.8)
O['roundlose']=room(mix(2.6,*[(strings(f,1.1),t,.4) for t,f in((0,293.7),(0,349.2),(.6,261.6),(.6,329.6))],(strings(220,1.4),1.1,.5),(strings(146.8,1.4),1.1,.45),(drum(48,1.2,1.6,.45),1.1,.8)),.35,2.)
O['victory']=room(mix(6.5,*fan([(0,.22,(293.7,220)),(.25,.12,(293.7,220)),(.4,.12,(293.7,220)),(.55,.5,(370,293.7)),(1.1,.5,(440,293.7)),(1.65,.8,(392,493.9,293.7)),(2.5,.25,(440,329.6)),(2.8,3.1,(587.3,440,370,293.7))],1,[0,.55,1.1,1.65,2.8]),(strings(146.8,3.2),2.8,.4),(choir(293.7,3.1,'a'),2.8,.3),*[(snare(.14),2.2+i*.075,.12+i*.03) for i in range(8)]),.35,2.4)
O['defeat']=room(mix(6.2,(bell(110,5.5,.4),0,.6),(bell(110,4,.4),2.2,.5),*[(strings(f,d),t,.38) for t,d,f in((.1,1.4,293.7),(.1,1.4,174.6),(1.3,1.3,261.6),(1.3,1.3,164.8),(2.4,3.2,220),(2.4,3.2,146.8),(2.4,3.2,174.6))],(choir(146.8,3.2,'u'),2.4,.35)),.4,2.6)
LV=dict(tick=.18,click=.4,pick=.42,draw=.5,tally=.3,grow=.4,say=.45,turn=.55,amb_rain=.5,amb_wind=.5,court=.7,fog=.7,snow=.7)
os.makedirs('out/sfx',exist_ok=True);tot=0
for k,y in O.items():
    assert np.isfinite(y).all(),k
    save(y,f'out/sfx/{k}.mp3','56k' if len(y)>SR*2 else '64k',LV.get(k,.86));tot+=os.path.getsize(f'out/sfx/{k}.mp3')
print(len(O),tot//1024,'KB')
