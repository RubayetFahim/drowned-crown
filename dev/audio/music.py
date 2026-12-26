from syn import *
import os,json,sys
R=np.random.default_rng(11)
MAJ=[0,2,4,5,7,9,11];MIN=[0,2,3,5,7,8,10];DOR=[0,2,3,5,7,9,10]
def P(s): return [(None if a.split(':')[0]=='.' else int(a.split(':')[0]),float(a.split(':')[1])) for a in s.replace('|',' ').split()]
def fr(root,sc,d): return 440*2**((root-69+sc[d%len(sc)]+12*(d//len(sc)))/12)
Cache={}
def C(k,fn):
    if k not in Cache:Cache[k]=[fn() for _ in range(3)]
    return Cache[k][R.integers(0,3)]
KIT={'D':(lambda:drum(58,1.1,1.8,.38,.25),.62,0,.35),'d':(lambda:drum(82,.7,1.7,.2,.3),.42,-.2,.3),'t':(lambda:drum(150,.35,1.5,.07,.5,4000),.3,.25,.25),'r':(lambda:rim(820),.2,.3,.25),'s':(lambda:snare(),.2,.1,.2),'S':(lambda:snare(.26,1.4),.32,.1,.25),'x':(lambda:shaker(),.1,-.35,.15),'n':(lambda:tabla('na'),.3,.2,.2),'i':(lambda:tabla('tin'),.28,.15,.2),'g':(lambda:tabla('ge'),.5,-.15,.2),'k':(lambda:tabla('ke'),.18,.1,.15),'h':(lambda:peak(drum(105,.1,1.4,.03,.4)),.26,-.25,.2),'c':(lambda:cym(1.8),.1,.1,.4),'B':(lambda:bell(82.4,5.5,.5),.3,.3,.6),'T':(lambda:drum(46,1.6,1.9,.55,.35),.8,0,.5)}
THEMES={
'title':dict(bpm=66,root=62,sc=MIN,ch=[[0,5,2,6,5,3,4,0],[5,2,6,0,3,0,4,0]],
 A='0:3 1:1|2:3 1:1|4:3 3:1|1:4|2:2 0:2|3:3 2:1|1:2 -1:2|0:4',B='7:3 6:1|6:2 4:2|6:3 5:1|4:4|5:3 4:1|4:2 2:2|3:1 2:1 1:2|0:4',
 lead=('strings',12,.42),alt=('choirA',0,.36),low='choirO',arp=('harp',.24),perc=['T...............','T.........d.....','T.....d...T...d.'],form='iABAb'),
'rome':dict(bpm=92,root=62,sc=DOR,ch=[[0,6,2,0,0,3,4,0],[4,3,3,4,2,3,6,0]],
 A='0:1.5 1:.5 2:1 4:1|3:1.5 2:.5 1:2|2:1.5 3:.5 4:1 6:1|4:4|7:1.5 6:.5 5:1 4:1|3:1 4:1 5:2|4:1.5 3:.5 2:1 1:1|0:4',B='4:1 4:.5 5:.5 6:2|7:1.5 6:.5 5:2|3:1 3:.5 4:.5 5:2|6:1 5:1 4:2|2:1 3:1 4:2|5:1.5 4:.5 3:2|2:1 1:1 -1:1 1:1|0:4',
 lead=('brass',0,.34),alt=('flute',12,.3),low='strings',arp=('harp',.3),perc=['D.......d.......','D...d...D.d.d...','D...d.d.D..dd.d.'],form='iAaBAb'),
'mongol':dict(bpm=112,root=57,sc=[0,3,5,7,10],drone=(0,3),
 A='0:1 2:1 3:2|4:1 3:1 2:2|3:1.5 4:.5 5:2|5:4|7:1 6:1 5:2|4:1 5:.5 4:.5 3:2|2:1 3:1 1:1 2:1|0:4',B='5:3 7:1|8:4|7:1 6:1 5:1 4:1|5:4|3:3 4:1|5:2 3:2|2:1 1:1 2:1 1:1|0:4',
 lead=('fiddle',0,.46),alt=('flute',12,.28),low='throat',arp=('lute',.26),perc=['h.hhh.hhh.hhh.hh','h.hhh.hhh.hhh.hh','h.hhh.hhh.hhh.hh'],perc2=['D.......D.......','D.....d.D.......','D..D..d.D..d..d.'],form='iAaBAb'),
'mughal':dict(bpm=88,root=61,sc=[0,1,4,5,7,8,11],drone=(0,4),
 A='0:1 1:.5 2:.5 3:1 2:1|4:2 3:1 2:1|4:1 5:.5 4:.5 3:1 2:1|1:2 0:2|2:1 3:.5 4:.5 5:1 4:1|7:2 6:1 5:1|4:1 3:.5 2:.5 3:1 1:1|0:4',B='4:1 5:1 7:2|8:1 7:1 6:.5 7:.5 5:1|4:2 7:2|8:1 9:1 8:1 7:1|7:1 6:.5 5:.5 4:2|5:.5 4:.5 3:1 4:2|3:1 2:1 1:1 2:1|0:4',
 lead=('sitar',0,.46),alt=('bansuri',12,.34),low='tanpura',arp=None,perc=['g...............','g.k.n.k.k.k.n.k.','g.nki.n.k.g.n.kk'],form='iABaAb'),
'france':dict(bpm=104,root=62,sc=MAJ,ch=[[0,4,3,4,0,3,4,0],[5,2,3,4,5,4,4,0]],
 A='0:1 2:.5 4:.5 7:1 6:.5 7:.5|8:1 6:1 4:2|5:1 3:.5 5:.5 4:1 2:1|1:3 4:1|0:1 2:.5 4:.5 7:1 6:.5 7:.5|9:1 8:.5 7:.5 5:2|4:1 3:.5 2:.5 1:1 6:1|7:4',B='5:1.5 4:.5 5:1 7:1|6:1.5 5:.5 4:2|3:1.5 2:.5 3:1 5:1|4:4|5:1 7:1 9:1 7:1|8:1 6:1 4:2|3:1 2:1 1:1 6:1|7:4',
 lead=('flute',12,.36),alt=('strings',12,.36),low='strings',arp=('harpsi',.22),perc=['s...s...s...s.ss','S..ss.s.S..ss.ss','S.ssS.s.S.ssSsss'],perc2=['D...............','D.......D.......','D...d...D...d...'],form='iAaBAb'),
'ottoman':dict(bpm=98,root=62,sc=[0,1,4,5,7,8,10],drone=(0,4),
 A='4:1 3:.5 2:.5 1:1 2:1|3:2 2:1 1:1|2:1 3:.5 4:.5 5:1 4:1|4:4|7:1 6:.5 5:.5 4:1 5:1|6:1 5:.5 4:.5 3:2|4:1 3:.5 2:.5 3:.5 2:.5 1:1|0:4',B='7:2 8:1 7:1|6:1 5:1 6:2|7:1 8:.5 9:.5 8:1 7:1|7:4|4:1 5:1 6:1 5:1|4:1 3:1 4:2|3:1 2:1 1:1 2:1|0:4',
 lead=('oud',0,.48),alt=('ney',12,.36),low='strdrone',arp=None,perc=['D.......D...t...','D...t.t.D...t...','D..tt.t.D.D.t.tt'],perc2=['................','............c...','c.......c.......'],top='reed',form='iAaBAb'),
'britain':dict(bpm=100,root=67,sc=MAJ,ch=[[0,0,3,4,0,0,4,0],[5,0,3,4,3,0,4,0]],
 A='4:1 4:.5 5:.5 4:1 2:1|0:1.5 1:.5 2:2|3:1 3:.5 4:.5 5:1 3:1|1:4|4:1 4:.5 5:.5 4:1 2:1|0:1 2:1 4:2|5:1 4:.5 3:.5 2:1 1:1|0:4',B='7:2 6:1 5:1|4:1.5 5:.5 2:2|5:2 4:1 3:1|1:4|2:1 3:.5 4:.5 5:2|4:1 2:1 0:2|3:1 2:1 1:1 1:1|0:4',
 lead=('brass',-12,.34),alt=('strings',0,.38),low='strings',arp=('harp',.22),perc=['s.......s.....ss','S...s.ssS...s...','S.s.S.ssS.s.Ssss'],perc2=['D...............','D.......D.......','D.......D...D...'],top='flute',form='iAaBAb'),
'russia':dict(bpm=78,root=64,sc=MIN,ch=[[0,0,2,2,0,3,4,0],[5,2,3,4,3,2,4,0]],
 A='0:2 2:1 1:1|0:1 -1:1 0:2|2:2 4:1 3:1|2:4|4:2 5:1 4:1|3:1 2:1 3:2|2:1 1:1 0:1 -1:1|0:4',B='7:2 6:1 5:1|4:2 2:2|5:2 4:1 3:1|4:4|3:1 4:1 5:1 3:1|2:1 3:1 4:2|2:1 1:1 1:1 -1:1|0:4',
 lead=('choirO',-12,.5),alt=('bal',0,.4),low='choirU',arp=('balr',.2),perc=['B...............','B.......d.......','B...d...D...d...'],form='iAaBAb'),
'japan':dict(bpm=80,root=62,sc=[0,1,5,7,8],drone=(0,3),
 A='4:1 3:1 2:2|1:1 2:1 3:2|5:1 4:.5 3:.5 2:1 1:1|0:4|5:1.5 6:.5 5:1 4:1|3:2 4:2|3:1 2:.5 1:.5 2:1 1:1|0:4',B='5:3 6:1|7:4|8:1 7:1 6:1 5:1|5:4|4:2 3:2|5:1 4:1 3:2|2:1 1:1 2:1 1:1|0:4',
 lead=('koto',0,.5),alt=('shaku',12,.38),low='strdrone',arp=('kotol',.24),perc=['T...............','T.......d.....d.','T...d.d.T..dd.d.'],perc2=['............r...','....r.......r.r.','r...r...r...r.r.'],form='iABaAb'),
'final':dict(bpm=126,root=62,sc=MIN,ch=[[0,5,3,4,0,2,3,4],[5,5,6,6,3,3,4,4]],
 A='0:3 1:1|2:3 1:1|3:3 2:1|1:4|0:3 2:1|4:3 5:1|5:2 3:2|4:4',B='7:3 6:1|5:4|6:3 5:1|4:4|5:3 4:1|3:4|4:2 3:2|1:4',
 lead=('brass',0,.36),alt=('choirA',0,.36),low='strings',arp=('spic',.3),perc=['T...d...T...d...','T..dT.d.T..dT.dd','T.ddT.d.T.ddTddd'],perc2=['................','x.x.x.x.x.x.x.x.','c.......x.x.x.x.'],form='iAaBAb')}
def voice(k,f,d,prev,nxt):
    L=max(.12,d)
    if k=='strings':return strings(f,L*1.12+.15),.35
    if k=='brass':return brass(f,L*.96),.4
    if k=='flute':return flute(f,L*.98),.4
    if k=='fiddle':return bowed(f,L*1.04,.5,.011,([0,.07,.1],[f*(.945 if not prev else min(1.06,max(.94,prev/f))),f,f])),.4
    if k=='reed':return reed(f,L*.97,.01,([0,.05],[f*.95,f])),.35
    if k in('bansuri','ney'):return flute(f,L*1.02,.24 if k=='ney' else .16,.01,([0,.09,.12],[min(max(prev or f*.97,f*.9),f*1.1),f,f])),.55
    if k=='shaku':return flute(f,L*1.02,.42,.014,([0,.16,L*.8,L],[f*.95,f,f,f*.985]),.25),.6
    if k in('choirO','choirA','choirU'):return choir(f,L*1.1+.2,k[-1].lower()),.5
    if k=='harp':return pluck(f,2.2,.35,.997,.4),.45
    if k=='harpsi':return pluck(f,1.2,.9,.995,.1),.3
    if k=='lute':return pluck(f,1.2,.5,.993,.2),.25
    if k=='oud':return pluck(f,min(2.4,L+1),.42,.9955,.28,([0,.05,.09,3],[.97,1,1,1])),.3
    if k=='sitar':
        b=([0,.09,.17,.3,.42,3],[.944,.944,1,1.012,1,1]) if d>=1 and R.random()<.5 else ([0,3],[1,1]);return pluck(f,min(3.,L+1.4),.8,.9975,.09,b,.55),.35
    if k in('koto','kotol'):
        b=([0,.12,.24,.36,3],[1,1,1.03,1,1]) if d>=1.5 else ([0,.03,3],[1.012,1,1]);return pluck(f,2.6,.62,.9965,.12,b),.45
    if k in('bal','balr'):
        n=max(1,int(L*10.5));y=np.zeros(int((L+.5)*SR));p=pluck(f,.5,.65,.991,.2)
        for i in range(n):
            j=int((i*L/n+R.uniform(0,.006))*SR);y[j:j+len(p)]+=p[:len(y)-j]*R.uniform(.5,.75)*(1.2 if i==0 else 1)
        return peak(y),.35
    if k=='spic':return strings(f,.2,3)*dec(.2,.09),.3
def run(name):
    H=THEMES[name];bt=60/H['bpm'];root,sc=H['root'],H['sc'];form=H['form'];N=len(sc);secs=[(c,4 if c=='i' else 8) for c in form];bars=sum(b for _,b in secs);Ln=bars*4*bt;M=Mix(Ln+4.5)
    def line(mel,inst,sh,vol,t0,pan):
        t=t0;prev=None
        for i,(d,b) in enumerate(mel):
            if d is not None:
                f=fr(root+sh,sc,d);y,w=voice(inst,f,b*bt,prev,None);M.add(y,t+R.normal(0,.006),vol*R.uniform(.88,1.05)*(1.06 if (t-t0)/bt%4<.01 else 1),pan,w);prev=f
            t+=b*bt
    t=0;last=len(secs)-1
    for si,(c,nb) in enumerate(secs):
        lvl=0 if c=='i' else 1 if si<=1 or c=='B' else 2
        if c in'Ab' or c=='a':line(P(H['A']),*H['lead'],t,-.08)
        if c=='B':line(P(H['B']),*H['alt'],t,.12)
        if c=='a':line([(d,b) for d,b in P(H['A'])],H['alt'][0],H['alt'][1],H['alt'][2]*.45,t,.3)
        if c=='b':
            k=H.get('top',H['alt'][0]);line(P(H['A']),k,12 if k in('flute','reed') and root+12<76 else H['alt'][1],.2,t,.28)
        for b in range(nb):
            tb=t+b*4*bt;bar=4*bt
            if 'ch' in H:
                cd=(H['ch'][1 if c=='B' else 0])[b%8] if c!='i' else 0
                v=[cd,cd+2,cd+4];lo=-24 if root>=62 else -12
                f0=fr(root+lo,sc,cd%N if cd%N<5 else cd%N-N)
                M.add(strings(f0,bar*1.08,3),tb,.26,-.25,.3)
                for i,d in enumerate(v):
                    f=fr(root-12,sc,(d%N) if d%N<6 else d%N-N);k=H['low']
                    y=strings(f,bar*1.08,3) if k=='strings' else choir(f,bar*1.08,k[-1].lower());M.add(y,tb,.115 if c!='i' else .15,-.4+.4*i,.45)
                if H['arp'] and c!='i':
                    k,av=H['arp'];st=8 if k!='balr' else 4;pat=[0,2,4,7,4,2,4,2] if k!='spic' else [0,0,4,0,2,0,4,2]
                    if k=='balr':
                        for q in (1,3):y,w=voice(k,fr(root-12,sc,cd%N+[2,4][q//2]),bt*.9,None,None);M.add(y,tb+q*bt,av,.4,w)
                    else:
                        for q in range(st):
                            y,w=voice(k,fr(root-12 if k!='harpsi' else root,sc,cd%N-(N if cd%N>4 else 0)+pat[q]),bt/2,None,None);M.add(y,tb+q*bt/2+R.normal(0,.005),av*(1 if q%4==0 else .72)*(1.15 if lvl==2 else 1),.35,w)
            else:
                k=H['low'];a,q=H['drone']
                if k=='tanpura':
                    for j,(dg,sh) in enumerate(((q,-12),(0,0),(0,0),(0,-12))):M.add(pluck(fr(root+sh,sc,dg),3.4,.7,.9985,.05,None,.5),tb+j*bt,.17,[-.4,-.1,.1,.4][j],.35)
                elif b%2==0:
                    for dg,sh,v in((a,-24,.2),(q,-24,.12),(a,-12,.1)):
                        f=fr(root+sh,sc,dg)
                        if k=='throat':
                            y=choir(max(f,80),bar*2.1,'u')
                            if dg==a and sh==-24:ff=max(f,80);y=peak(y+.35*sum(np.sin(2*np.pi*ff*h*T(bar*2.1))*np.clip(1-np.abs(T(bar*2.1)/(bar*2.1)*6-i-.5),0,1) for i,h in enumerate((6,8,9,10,8,6)))*env(bar*2.1,.3,.6))
                        else:y=strings(f,bar*2.1,4)
                        M.add(y,tb,v*1.2,-.2+.4*(dg>0),.4)
                if H['arp'] and c!='i':
                    k,av=H['arp']
                    for qn,dg in ((0,0),(1.5,q),(2,N),(3,q)) if lvl==1 else ((0,0),(.5,q),(1.5,N),(2,q),(2.5,N),(3,q),(3.5,0)):y,w=voice(k,fr(root-12,sc,dg),bt,None,None);M.add(y,tb+qn*bt,av,.38,w)
            for key in('perc','perc2'):
                if key in H:
                    pt=H[key][lvl]
                    if b==nb-1 and lvl and key=='perc':pt=pt[:12]+{'S':'ssss','s':'ssss','g':'nkik'}.get(pt[0],'dddd' if name!='russia' else 'd.d.')
                    if c=='i' and b<1 and name not in('title','russia','japan'):continue
                    for s,ch in enumerate(pt):
                        if ch!='.':fn,v,pn,w=KIT[ch];M.add(C(ch,fn),tb+s*bt/4+R.normal(0,.004),v*R.uniform(.8,1.05)*(1 if s%4==0 else .72)*(.8 if lvl==0 else 1),pn,w)
        t+=nb*4*bt
    y=M.out(2.8 if name in('title','russia','japan') else 2.1,4200)
    y=np.array([hp(c,32) for c in y]);rms=np.sqrt((y**2).mean());y=np.tanh(y*(.13/rms)*1.05)/1.05
    e=np.ones(y.shape[1]);e[-SR:]=np.linspace(1,0,SR);y*=e
    raw=(np.clip(y,-1,1)*32000).astype('<i2').T.tobytes();subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','s16le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-b:a','80k',f'out/music/{name}.mp3'],input=raw,check=True);np.save(f'/tmp/m_{name}.npy',y.astype('f4'))
    return round(Ln,4)
os.makedirs('out/music',exist_ok=True)
from multiprocessing import Pool
names=sys.argv[1:] or list(THEMES)
with Pool(2) as p:r=dict(zip(names,p.map(run,names,1)))
f='out/music/len.json';o=json.load(open(f)) if os.path.exists(f) else {};o.update(r);json.dump(o,open(f,'w'));print(o)
