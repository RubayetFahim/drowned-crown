# small offline synthesiser: every sound in the game is made here, nothing is sampled
import numpy as np, subprocess, zlib
from scipy.signal import lfilter, butter, sosfilt, fftconvolve
SR=44100
rng=np.random.default_rng(7)
def T(d): return np.arange(int(d*SR))/SR
def nz(d): return rng.standard_normal(int(d*SR))
def bp(x,lo,hi,o=2): return sosfilt(butter(o,[lo,min(hi,SR*.45)],'band',fs=SR,output='sos'),x)
def lp(x,f,o=2): return sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def env(d,a,r,hold=None,p=1.):
    n=int(d*SR);e=np.ones(n);A=max(1,min(n,int(a*SR)));e[:A]=np.linspace(0,1,A)**p;R=max(1,min(n,int(r*SR)));e[-R:]*=np.linspace(1,0,R)**1.5;return e
def dec(d,t): return np.exp(-T(d)/t)
def peak(x,v=1.): return x*(v/(np.abs(x).max()+1e-9))
def ph(f): return 2*np.pi*np.cumsum(f)/SR
def pluck(f,d=2.,bright=.5,ring=.996,pos=.17,bend=None,buzz=0):
    N=int(SR/f);s=.5;act=SR/(N+s);n=int((d+.1)*SR*1.02)
    ex=np.zeros(n);b=rng.uniform(-1,1,N);b=lfilter([1-(1-bright)*.9],[1,-(1-bright)*.9],b);b-=b.mean();ex[:N]=b
    k=max(1,int(N*pos));c=ex.copy();c[k:]-=ex[:-k]
    g=ring**(f and 220/f if f>220 else 1);g=min(g,.9995)
    a=np.zeros(N+2);a[0]=1;a[N]=-g*(1-s);a[N+1]=-g*s
    y=lfilter([1],a,c);m=int(d*SR);r=np.full(m,f/act)
    if bend is not None:r=r*np.interp(np.arange(m)/SR,*bend)
    y=np.interp(np.minimum(np.cumsum(r),n-1),np.arange(n),y)
    if buzz:y=y+buzz*bp(np.tanh(peak(y)*6)*dec(d,.7),1500,6500)
    y[:30]*=np.linspace(0,1,30);y[-800:]*=np.linspace(1,0,800);return peak(y)
def harm(f,amps,vib=0,vr=5.4,glide=None,d=1.,jit=.0015):
    n=int(d*SR);t=np.arange(n)/SR;fr=np.full(n,float(f))
    if glide:fr=np.interp(t,*glide)
    v=vib*np.clip((t-.18)/.35,0,1);fr=fr*(1+v*np.sin(2*np.pi*vr*t+rng.uniform(0,6)))*(1+jit*lp(nz(d),6)*12)
    p=ph(fr);y=np.zeros(n)
    for i,a in enumerate(amps,1):
        if f*i<SR*.42 and a:y+=a*np.sin(p*i+rng.uniform(0,6))
    return y
def bowed(f,d,dark=.6,vib=.006,glide=None):
    y=harm(f,[1/(i**(1+dark*.5)) for i in range(1,26)],vib,5.3,glide,d)
    y=y+.5*bp(y,350,700)+.35*bp(y,1800,2900)+.02*bp(nz(d),1500,5000)
    return peak(lp(y,4200)*env(d,min(.12,d*.3),min(.16,d*.4)))
def strings(f,d,n=4):
    y=sum(harm(f*(1+rng.uniform(-.004,.004)),[1/i**1.35 for i in range(1,18)],.004,rng.uniform(4.6,5.8),None,d) for _ in range(n))
    return peak(lp(y,2600)*env(d,min(.35,d*.4),min(.5,d*.45)))
def flute(f,d,breath=.16,vib=.007,glide=None,rough=0):
    y=harm(f,[1,.32,.14,.04,.02],vib,5.,glide,d);b=bp(nz(d),f*.9,min(f*2.6,12000),1)
    e=env(d,min(.07,d*.3),min(.14,d*.4));at=dec(d,.06)
    return peak(peak(y)*e*(1+rough*lp(nz(d),18)*3)+peak(b)*(breath*e+.35*breath*at*3))
def reed(f,d,vib=.008,glide=None):
    y=harm(f,[.5,.8,1,.8,.65,.5,.35,.3,.2,.15,.1,.08],vib,5.6,glide,d);return peak(bp(y,300,4800,1)*env(d,.03,min(.09,d*.4)))
def brass(f,d,v=1.):
    n=int(d*SR);t=np.arange(n)/SR;e=env(d,min(.07,d*.3),min(.18,d*.4));y=np.zeros(n);p=ph(f*(1+.0025*np.sin(2*np.pi*5*t)*np.clip((t-.3)*3,0,1))*(1-.012*np.exp(-t/.03)))
    for i in range(1,16):
        if f*i<9000:y+=np.sin(p*i+i)*e**(1+i*.28)/i**.75
    return peak(lp(y,2200+1500*v))
def choir(f,d,vow='o'):
    F={'o':((420,120,1),(820,160,.5),(2600,300,.12)),'a':((680,140,1),(1100,180,.6),(2700,300,.18)),'u':((320,90,1),(700,120,.3),(2400,300,.05))}[vow]
    y=sum(harm(f*(1+rng.uniform(-.006,.006)),[1/i for i in range(1,28)],.006,rng.uniform(4.4,5.8),None,d,.003) for _ in range(5))
    o=sum(a*bp(y,c-w,c+w,1) for c,w,a in F);return peak(o*env(d,min(.4,d*.4),min(.6,d*.45)))
def bell(f,d=4.,hard=1.):
    y=sum(a*np.sin(2*np.pi*f*r*T(d)+i)*dec(d,t) for i,(r,a,t) in enumerate(((.5,.5,2.2),(1,1,1.5),(1.19,.6,1.),(1.5,.35,.9),(2.,.6,.7),(2.74,.3*hard,.4),(3.76,.22*hard,.25),(5.2,.12*hard,.12))));y[:40]*=np.linspace(0,1,40);y[-2000:]*=np.linspace(1,0,2000);return peak(y)
def drum(f=70,d=.7,drop=1.9,tone=.25,skin=.25,snap=2500):
    t=T(d);fr=f*(1+(drop-1)*np.exp(-t/.028));y=np.sin(ph(fr))*np.exp(-t/tone)+.4*np.sin(ph(fr*1.59))*np.exp(-t/(tone*.4))+.2*np.sin(ph(fr*2.3))*np.exp(-t/(tone*.25))
    y+=skin*lp(nz(d),snap)*np.exp(-t/.018)*3;y[-300:]*=np.linspace(1,0,300);return peak(np.tanh(y*1.3))
def snare(d=.22,v=1.):
    t=T(d);return peak(.5*np.sin(ph(190*(1+.5*np.exp(-t/.01))))*np.exp(-t/.05)+hp(nz(d),1400)*np.exp(-t/(.07*v))*.5)
def rim(f=900,d=.09): return peak(bp(nz(d),f*.7,f*1.5)*dec(d,.012)+np.sin(2*np.pi*f*T(d))*dec(d,.01))
def tabla(kind,f=196):
    if kind=='na':d=.4;t=T(d);y=(np.sin(2*np.pi*f*2*t)+.7*np.sin(2*np.pi*f*3*t)+.3*np.sin(2*np.pi*f*4*t))*np.exp(-t/.09)+hp(nz(d),2500)*np.exp(-t/.004)*.7
    elif kind=='tin':d=.6;t=T(d);y=(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2*t))*np.exp(-t/.2)+bp(nz(d),1500,5000)*np.exp(-t/.004)*.4
    elif kind=='ge':d=.7;t=T(d);y=np.sin(ph(72+34*np.clip(t/.18,0,1)*np.exp(-t/.5)))*np.exp(-t/.26)+lp(nz(d),900)*np.exp(-t/.008)
    else:d=.12;t=T(d);y=bp(nz(d),500,2600)*np.exp(-t/.018)
    y[-200:]*=np.linspace(1,0,200);return peak(y)
def shaker(d=.09): return peak(hp(nz(d),5000)*env(d,.02,.06))
def cym(d=1.6): return peak(hp(nz(d)+.4*sum(np.sin(2*np.pi*f*T(d)+f) for f in(3170,4210,5333,6871,8123)),2800)*dec(d,d*.28))
_ir={}
def ir(sec,dark):
    k=(sec,dark)
    if k not in _ir:
        g=np.random.default_rng(3);n=int(sec*SR);t=np.arange(n)/SR;o=[]
        for c in range(2):
            x=g.standard_normal(n);x=.6*lp(x,dark)*np.exp(-t/(sec*.2))+.4*lp(x,dark*.35)*np.exp(-t/(sec*.3));x[:int(.012*SR)]*=.1;o.append(x/np.sqrt((x**2).sum()))
        _ir[k]=np.array(o)
    return _ir[k]
def verb(st,sec=2.2,dark=4500,wet=.25):
    I=ir(sec,dark);w=np.array([fftconvolve(st[c],I[c])[:st.shape[1]] for c in(0,1)]);return st+w*wet
class Mix:
    def __init__(s,d):s.n=int(d*SR);s.dry=np.zeros((2,s.n));s.snd=np.zeros((2,s.n))
    def add(s,x,t,v=.5,pan=0.,wet=.3):
        i=int(t*SR)
        if i>=s.n:return
        if i<0:x=x[-i:];i=0
        x=x[:s.n-i];a=(pan+1)*np.pi/4;p=np.array([np.cos(a),np.sin(a)])[:,None]*x*v;s.dry[:,i:i+len(x)]+=p;s.snd[:,i:i+len(x)]+=p*wet
    def out(s,sec=2.4,dark=4200):
        I=ir(sec,dark);return s.dry+np.array([fftconvolve(s.snd[c],I[c])[:s.n] for c in(0,1)])
def save(x,path,br='64k',lvl=.89,mono=False):
    x=np.atleast_2d(x);x=x-0;x=np.array([hp(c,28) for c in x]);p=np.abs(x).max();x=x*(lvl/p)
    if x.shape[0]==1 or mono:ch=1;d=x.mean(0) if x.shape[0]>1 else x[0]
    else:ch=2;d=x.T.ravel()
    raw=(np.clip(d,-1,1)*32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','s16le','-ar',str(SR),'-ac',str(ch),'-i','-','-c:a','libmp3lame','-b:a',br,path],input=raw,check=True)
