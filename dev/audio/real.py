# builds the sound effects from real recordings: 0 A.D. (CC BY-SA 3.0), Battle for Wesnoth (GPL 2+), Kenney (CC0). Everything is stereo, with a short stone-hall echo.
import sys,os,subprocess,numpy as np,glob,shutil
from scipy.signal import butter,sosfilt,fftconvolve
R=sys.argv[1];SR=44100;O=R+'/oad/binaries/data/mods/public/audio/';W=R+'/wes/data/core/sounds/';K=R+'/k_kenney-audio-assets/Audio (295 files)/';CA=K+'Casino sounds (50 sounds)/';RP=K+'RPG sounds (50 sounds)/';UI=K+'UI sounds (50 sounds)/';IM=R+'/kz/impact/Audio/'
C={}
def ld(p):
    if p not in C:
        q=next(p+e for e in('','.ogg','.wav') if os.path.isfile(p+e));C[p]=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',q,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,'f4').astype(float)
    return C[p]
def cut(p,a=None,d=None,fo=.25,fi=.004,rate=1.):
    x=ld(p)
    if a is None:a=max(0,np.argmax(np.abs(x)>.06*np.abs(x).max())/SR-.012)
    x=x[int(a*SR):];x=x[:int(d*SR)] if d else x
    if rate!=1:n=int(len(x)/rate);x=np.interp(np.arange(n)*rate,np.arange(len(x)),x)
    x=x.copy();n=min(len(x),int(fo*SR));x[-n:]*=np.linspace(1,0,n)**1.5;m=int(fi*SR);x[:m]*=np.linspace(0,1,m);return x/(np.abs(x).max()+1e-9)
hp=lambda x,f:sosfilt(butter(2,f,'high',fs=SR,output='sos'),x,axis=0)
lp=lambda x,f:sosfilt(butter(2,f,'low',fs=SR,output='sos'),x,axis=0)
def st(x,p=0.):   # place a mono sound between left (-1) and right (1)
    return x if x.ndim==2 else np.stack([x*np.cos((p+1)*np.pi/4),x*np.sin((p+1)*np.pi/4)],1)*2**.5
def mix(*P):      # (sound, start, volume[, position])
    n=max(int(q[1]*SR)+len(q[0]) for q in P);y=np.zeros((n,2))
    for q in P:i=int(q[1]*SR);x=st(q[0],q[3] if len(q)>3 else 0.);y[i:i+len(x)]+=x*q[2]
    return y
rng=np.random.default_rng(7)
def _ir(T):
    n=int(T*SR);t=np.arange(n)/SR;y=rng.standard_normal((n,2))*np.exp(-6.9*t/T)[:,None];y=lp(hp(y,220),4200);y[:int(.014*SR)]=0
    for d,g in((.017,9),(.024,7),(.033,6),(.047,4.5)):y[int(d*SR),0]+=g*.5;y[int((d+.004)*SR),1]+=g*.5
    return y/np.sqrt((y**2).sum(0).mean())
IR={T:_ir(T) for T in(.5,1.1,1.8)}
def hall(x,wet=.2,T=1.1):
    x=st(x);w=np.stack([fftconvolve(x[:,c],IR[T][:,c]) for c in(0,1)],1);y=w*wet;y[:len(x)]+=x
    e=np.abs(y).max(1);k=np.nonzero(e>.0025*e.max())[0][-1]+1;y=y[:k];m=min(k,int(.12*SR));y[-m:]*=np.linspace(1,0,m)[:,None];return y
def thump(f0=105,f1=46,d=.2):   # the low end a phone speaker or headphones can feel
    t=np.arange(int(d*SR))/SR;f=f1+(f0-f1)*np.exp(-t*28);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*17)*np.minimum(1,t*600)
im=lambda n,i,**k:cut(IM+f'{n}_00{i%5}',**k)
card=lambda i,v=.8:(mix((cut(CA+f'cardPlace{i%4+1}'),0,.75),(im('impactSoft_heavy',i),0,.6),(im('impactWood_medium',i+1),.002,.28),(thump(),0,.5)),0,v)
S={}
def put(k,vs,db):
    for i,y in enumerate(vs):S[k+('' if i==0 else f'_{i+1}')]=(y,db)
# card table
sl=lambda i,d,r=1.,f=6000:lp(cut(CA+f'cardSlide{i}',None,d,min(.12,d*.7),rate=r),f)
put('browse',[sl(i,.11,1.12,4200) for i in(5,6,7,8)],-36)                      # a finger leafing through the hand
put('click',[im('impactWood_light',i,d=.1,fo=.07) for i in(0,1,2)],-31)
put('pick',[mix((sl(i,.2,1.1),0,.9),(lp(cut(RP+f'cloth{i}',None,.25,.2),3500),0,.35)) for i in(1,2,3)],-27)
wh=lambda i,r:lp(cut(W+f'throw-{i}',None,.42,.2,.03,rate=r),3000)
put('swish',[mix((wh(i,.9),0,.9,-.25),(wh(i%4+1,1.05),.05,.45,.3),(sl(i,.22),0,.45)) for i in(1,2,3,4)],-27)      # in the air
put('back',[mix((sl(i,.24,.92),0,.8),(im('impactSoft_medium',i),.17,.35)) for i in(3,4)],-29)
put('deal',[mix((sl(i,.17,1.15),0,1),(cut(CA+f'cardPlace{i}',None,.12,.08),.13,.35)) for i in(1,2,3,4)],-28)
put('draw',[mix((sl(i,.3),0,1),(cut(CA+f'cardPlace{i}'),.2,.4)) for i in(1,2,3,4)],-26)
put('flip',[hall(mix((cut(RP+f'bookFlip{i}'),0,.8),(wh(i,1.1),0,.5)),.14,.5) for i in(1,2,3)],-24)
put('stamp',[hall(mix((im('impactPlate_heavy',i),0,.5),(im('impactPunch_heavy',i),0,.8),(thump(90,40,.32),0,1.)),.3) for i in(0,2,3)],-18)
put('hush',[hall(mix((lp(cut(RP+f'cloth{i}'),2600),0,.8),(im('impactSoft_heavy',i),.05,.6),(cut(W+'miss-2',None,.5,.3,.06,rate=.8),.03,.35)),.35) for i in(2,4)],-24)
put('shuffle',[mix((cut(CA+'cardFan1'),0,.8,-.3),(cut(CA+'cardShuffle',None,2.0),.35,1,.15))],-24)
# units landing
A=O+'attack/';F=O+'actor/human/movement/Footsteps/'
def march(p,a,d):return hp(cut(F+p,a,d,.3),110)
put('infantry',[mix(card(0),(march('Footstep_Gravel_Running',.05,.95),.1,.7,-.45),(march('Footstep_Rock_Running',.09,.85),.15,.55,.5),(cut(RP+'drawKnife1'),.2,.5,.3),(cut(A+'impact/shield_metal_04'),.78,.55,-.2),(cut(A+'impact/shield_wood_05'),.86,.45,.35)),
 mix(card(1),(march('Footstep_Rock_Walking',.05,1.1),.1,.8,-.4),(march('Footstep_Gravel_Running',.12,.9),.17,.5,.5),(cut(RP+'drawKnife2'),.35,.5,-.3),(cut(A+'impact/shield_wood_03'),.2,.55,.3)),
 mix(card(2),(march('Foorstep_Sand_Running',.05,.95),.1,.7,.4),(march('Footstep_Gravel_Running',.2,.85),.16,.55,-.45),(cut(A+'impact/shield_metal_08'),.18,.45,.2),(cut(RP+'drawKnife3'),.55,.55,-.2))],-20)
can=lambda r=1.,d=1.1:cut(W+'horse-canter',0,None,.12,rate=r)
an=O+'actor/fauna/animal/'
put('cavalry',[mix(card(0),(can(),.08,1,-.35),(can(1.04),.2,.6,.45),(can(1.04),.96,.6,.2),(cut(an+'horse_attack1'),.3,.5)),mix(card(1),(can(1.06),.08,1,-.35),(can(1.1),.2,.6,.45),(can(1.1),.92,.55,.2),(cut(an+'horse_attack3'),.25,.55)),mix(card(3),(can(.97),.08,1,-.35),(can(1.),.2,.6,.45),(can(1.),1.0,.55,.2),(cut(an+'horse_select1'),.35,.5))],-19)
boom=lambda r,p:mix((cut(W+'thunderstick',.05,2.0,1.2,rate=r),0,1),(lp(cut(A+f'impact/siegeprojectilehit_0{p}',None,1.6,1.),900),.01,.8,.2),(thump(80,32,.5),0,1.1))
put('artillery',[mix(card(0,.5),(boom(.92,2),.14,1)),mix(card(1,.5),(boom(1.02,4),.14,1))],-17)
put('siege',[mix(card(2),(cut(A+'siege/onager_moving_11',None,.7,.2),.08,.45),(cut(A+'siege/ballist_attack_01'),.4,1),(cut(A+'impact/siegeprojectilehit_01',None,1.5,.9),.95,.55)),mix(card(3),(cut(A+'siege/onager_shooting_11'),.12,1),(cut(A+'siege/ballist_attack_02',None,1.6,.6),.2,.8),(cut(A+'impact/siegeprojectilehit_04',None,1.4,.9),.85,.5))],-19)
mk=lambda i,r=1.:cut(A+f'weapon/Musket_{i}',None,1.4,.7,rate=r)
put('musket',[mix(card(0),(march('Footstep_Gravel_Running',.05,.5),.1,.45),(mk(1),.42,1,-.3),(mk(3,1.05),.53,.7,.5),(mk(1,.94),.61,.5,-.6),(thump(90,40,.25),.42,.7)),mix(card(1),(march('Footstep_Rock_Running',.05,.5),.1,.5),(mk(3),.4,1,.3),(mk(1,1.07),.47,.75,-.5),(mk(3,.95),.58,.5,.6),(thump(90,40,.25),.4,.7))],-19)
bow=lambda i:cut(A+f'weapon/bow_attack_{i:02d}');af=lambda i:cut(A+f'weapon/arrowfly_{i:02d}')
put('bows',[mix(card(2),(bow(1),.14,1,-.4),(bow(4),.24,.8,.4),(bow(7),.33,.8),(af(2),.28,.7,-.6),(af(5),.4,.6,.6)),mix(card(3),(bow(3),.14,1,.4),(bow(6),.21,.8,-.4),(bow(9),.36,.8),(af(3),.26,.7,.6),(af(7),.42,.6,-.6))],-20)
wv=O+'ambient/water/wave_21'
put('ship',[mix(card(0),(cut(O+'actor/ship/ship_select_01'),.08,1),(cut(wv,.5,2.0,1.2,.15),.1,.55),(cut(RP+'creak1'),.5,.35)),mix(card(1),(cut(O+'actor/ship/ship_move',None,2.0,.9),.08,1),(cut(RP+'creak3'),.35,.4))],-20)
put('elephant',[mix(card(2),(cut(an+'elephant_order1',None,None,.3),.12,1)),mix(card(3),(cut(an+'elephant_attack1',None,2.2,.6),.12,1))],-18)
put('court',[mix(card(0),(cut(RP+'bookOpen'),.12,.8),(cut(RP+'cloth2'),.35,.5)),mix(card(1),(cut(RP+'bookFlip2'),.12,.9),(cut(RP+'cloth4'),.35,.5))],-22)
hn=lambda i,a,d,fo=.8:cut(W+f'horn-signals/horn-{i}',a,d,fo)
AL=O+'interface/alarm/';drumroll=cut(W+'ambient/wardrums',2.75,2.2,.9)
hit=cut(O+'music/Taiko_1.ogg',15.22,1.5,1.1)
put('general',[mix(card(0),(hit,.06,.9),(thump(85,36,.45),.06,.9),(cut(RP+'drawKnife1'),.12,.5,.3),(cut(AL+'alarmattackplayer_1',None,2.6,1.2),.16,.75)),mix(card(1),(hit,.06,.9),(thump(85,36,.45),.06,.9),(cut(RP+'drawKnife3'),.12,.5,-.3),(cut(AL+'alarmalert0',None,2.3,.9),.16,.7))],-18)
put('order',[mix((cut(RP+'bookFlip1'),0,1),card(2,.7)),mix((cut(RP+'bookFlip3'),0,1),card(3,.7))],-21)
put('leader',[mix((drumroll,0,.9),(cut(AL+'alarmresearchphase_1'),.05,1))],-17)
put('rally',[mix(card(2),(cut(W+'fanfare-short',0,None,.5),.12,1)),mix(card(3),(hn(1,0,2.4),.12,1))],-20)
put('drums',[drumroll],-18)
# fighting and effects
sw=lambda n:cut(A+'weapon/swordhit_'+n);cl=cut(W+'sword-1')
hv=lambda i:mix((im('impactPunch_heavy',i),0,.8),(im('impactMetal_heavy',i),0,.45,.25),(thump(110,45,.22),0,.8))
put('strike',[mix((wh(1,1.2),0,.6,-.4),(cl,.02,.6,-.2),(sw('13'),.1,1,.15),(hv(0),.11,.7)),mix((wh(2,1.2),0,.6,.4),(sw('12'),.09,1,-.15),(sw('17'),.2,.5,.3),(hv(1),.1,.7)),mix((wh(3,1.2),0,.6,-.4),(sw('14'),.1,1,.1),(cut(A+'impact/shield_metal_07'),.12,.5,-.3),(hv(2),.11,.7)),mix((wh(4,1.2),0,.6,.4),(sw('16'),.08,1),(cut(A+'impact/shield_wood_07'),.11,.6,.3),(hv(3),.09,.7))],-19)
put('volley',[mix(*[(mk([1,3][i%2],1+.05*((i*7)%5-2)),t,v,(i%3-1)*.6) for i,(t,v) in enumerate(((0,1),(.07,.8),(.13,.9),(.24,.7),(.3,.8),(.44,.6)))])],-18)
put('burn',[mix((cut(W+'flame-big'),0,1),(cut(A+'fire/c_13',.0,1.7,1.),.15,.6)),mix((cut(W+'fire',0,.88,.4),0,.8),(cut(A+'fire/c_17',.0,1.7,1.),.15,.7))],-20)
put('thunder',[mix((cut(W+'lightning',0,2.8,1.4),0,1),(cut(O+'ambient/weather/thunder_10',1.6,2.8,1.6),.05,.7))],-16)
put('quake',[mix(*[(can(r),t,v) for r,t,v in((1,0,.9),(1.07,.21,.8),(.95,.43,.9),(1.03,.8,.9),(1.1,1.02,.7),(.98,1.3,.6))],(cut(W+'rumble',.1,2.2,1.2),0,.5),(cut(an+'horse_attack2'),.4,.4))],-18)
put('heal',[mix((cut(W+'heal'),.0,1),(cut(W+'magic-holy-2'),.08,.45))],-22)
put('ward',[mix((cut(A+'impact/shield_metal_01'),0,1),(cut(A+'impact/shield_metal_06'),.03,.6)),mix((cut(A+'impact/shield_metal_03'),0,1),(cut(A+'impact/shield_metal_05'),.03,.6))],-20)
put('coins',[mix((cut(RP+'handleCoins'),0,1,-.2),(cut(CA+'chipsHandle3'),.05,.35,.3)),mix((cut(RP+'handleCoins2'),0,1,.2),(cut(CA+'chipsHandle5'),.05,.35,-.3))],-25)
put('grow',[cut(RP+'beltHandle1'),cut(RP+'handleSmallLeather')],-27)
WE=O+'ambient/weather/'
put('fog',[cut(WE+'windgust_11',.6,3.2,1.6,.3)],-22);put('snow',[cut(WE+'windstorm_11',20,3.2,1.5,.5)],-21)
put('rainfall',[mix((cut(WE+'rain_11',10,3.2,1.6,.4),0,.6),(cut(WE+'thunder_11',.1,3.,1.6),.1,1))],-20)
put('clear',[mix((cut(W+'ambient/morning',None,2.8,1.3),0,.8),(cut(W+'heal'),.1,.35))],-23)
# flow of the match
put('turn',[mix((lp(cut(O+'music/Taiko_1.ogg',21.32,.34,.12),2600),0,.7),(lp(hit,2600),.3,.9))],-24)
put('pass',[mix((cut(RP+'cloth1'),0,.7),(cut(RP+'bookClose'),.12,1))],-22)
put('round',[mix((cut(O+'music/Taiko_1.ogg',21.32,.7,.2),0,.8),(hit,.62,1))],-19)
put('say',[cut(O+'interface/ui/chat_alert')],-25)
put('roundwin',[cut(AL+'alarmvictory_1',None,None,.6)],-18);put('roundlose',[cut(AL+'alarmherodead_1',None,None,.8)],-19)
put('victory',[cut(O+'music/You_are_Victorious!.ogg',0,9.0,3.)],-17);put('defeat',[cut(AL+'alarm_defeated_ally',None,None,1.2)],-19)
def loop(x,f=1.2):
    x=st(x);n=int(f*SR);h=x[:-n].copy();r=np.linspace(0,1,n)[:,None];h[:n]=h[:n]*np.sqrt(r)+x[-n:]*np.sqrt(1-r);return h
put('amb_rain',[loop(ld(WE+'rain_11')[20*SR:30*SR]*1)],-24);put('amb_wind',[loop(ld(WE+'windstorm_11')[30*SR:42*SR]*1)],-25)
WET={'infantry':(.13,.5),'cavalry':(.14,1.1),'artillery':(.28,1.8),'siege':(.2,1.1),'musket':(.24,1.8),'bows':(.13,.5),'ship':(.16,1.1),'elephant':(.26,1.8),'court':(.2,1.1),'general':(.24,1.8),'order':(.16,.5),'leader':(.22,1.8),'rally':(.22,1.8),'drums':(.2,1.1),'strike':(.17,1.1),'volley':(.28,1.8),'burn':(.1,1.1),'thunder':(.16,1.8),'quake':(.16,1.1),'heal':(.24,1.8),'ward':(.22,1.1),'coins':(.12,.5),'turn':(.24,1.1),'pass':(.16,.5),'round':(.26,1.8),'roundwin':(.14,1.1),'roundlose':(.16,1.8)}
def loud(x):   # loudest 0.3 s, weighted like the ear hears it
    y=hp(lp(x,9000),180);n=int(.3*SR);p=np.cumsum(np.r_[0,(y**2).mean(1)]);e=(p[n:]-p[:-n])/n if len(y)>n else np.array([(y**2).mean(1).sum()/n]);return 10*np.log10(e.max()+1e-12)
shutil.rmtree('out/sfx',ignore_errors=True);os.makedirs('out/sfx');tot=0;rep=[]
for k,(y,db) in S.items():
    y=st(y);b=k.split('_')[0]
    if b in WET:y=hall(y,*WET[b])
    y=hp(y,32);g=min(10**((db-loud(y))/20),1.6/np.abs(y).max());y=y*g;a=np.abs(y)
    y=np.where(a>.5,np.sign(y)*(.5+.42*np.tanh((a-.5)/.42)),y)   # soft ceiling instead of clipping
    f=f'out/sfx/{k}.mp3';br='80k' if k.startswith('amb') or len(y)>5*SR else '112k'
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-joint_stereo','1','-b:a',br,f],input=y.astype('f4').tobytes(),check=True);tot+=os.path.getsize(f);rep.append((k,round(len(y)/SR,2),round(float(np.abs(y).max()),2),round(loud(y)-db,1)))
print(len(S),tot//1024,'KB');print(rep)
