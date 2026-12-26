import sys;sys.argv=['x','__none']
src=open('music.py').read().split("os.makedirs('out/music'")[0];exec(src)
def cents(y,f):
    a=y[int(.45*SR):int(1.2*SR)];n=2**19;S=np.abs(np.fft.rfft(a*np.hanning(len(a)),n));fr_=np.fft.rfftfreq(n,1/SR)
    # harmonic product around candidates +-150 cents
    c=np.arange(-150,151);s=[sum(np.interp(f*2**(k/1200)*h,fr_,S)/h**.2 for h in range(1,6)) for k in c];return int(c[int(np.argmax(s))])
for k in ['strings','brass','flute','fiddle','reed','bansuri','ney','shaku','choirO','harp','harpsi','oud','sitar','koto','bal','lute']:
    print(k,[cents(voice(k,f,1.4,None,None)[0],f) for f in(146.8,220,293.7,440,587.3,880)])
# melody salience: energy at the written note vs its neighbours in the scale, on lead lines
for n,H in THEMES.items():
    y=np.load(f'/tmp/m_{n}.npy').mean(0);bt=60/H['bpm'];t=16*bt;hit=tot=0;rk=[]
    for d,b in P(H['A']):
        if b>=1 and d is not None:
            seg=y[int((t+.12*b*bt)*SR):int((t+.95*b*bt)*SR)];S=np.abs(np.fft.rfft(seg*np.hanning(len(seg)),2**17));fq=np.fft.rfftfreq(2**17,1/SR)
            def e(x):
                f=fr(H['root']+H['lead'][1],H['sc'],x);return sum(S[(fq>f*h*.985)&(fq<f*h*1.015)].max() for h in(1,2,3))
            v=[e(d+o) for o in(-2,-1,0,1,2)];tot+=1;r=sorted(v,reverse=True).index(v[2]);hit+=r==0;rk.append(r)
        t+=b*bt
    print(n,f'lead is strongest scale note {hit}/{tot}')
