# builds the sound effects from real recordings: 0 A.D. (CC BY-SA 3.0), Battle for Wesnoth (GPL 2+), Kenney (CC0)
import sys,os,subprocess,numpy as np,glob,shutil
from scipy.signal import butter,sosfilt,resample_poly
R=sys.argv[1];SR=44100;O=R+'/oad/binaries/data/mods/public/audio/';W=R+'/wes/data/core/sounds/';K=R+'/k_kenney-audio-assets/Audio (295 files)/';CA=K+'Casino sounds (50 sounds)/';RP=K+'RPG sounds (50 sounds)/';UI=K+'UI sounds (50 sounds)/'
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
hp=lambda x,f:sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
lp=lambda x,f:sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def mix(*P):
    n=max(int(t*SR)+len(x) for x,t,v in P);y=np.zeros(n)
    for x,t,v in P:i=int(t*SR);y[i:i+len(x)]+=x*v
    return y
card=lambda i,v=.8:(cut(CA+f'cardPlace{i%4+1}'),0,v)
S={}
def put(k,vs,db):
    for i,y in enumerate(vs):S[k+('' if i==0 else f'_{i+1}')]=(y,db)
# card table
put('tick',[cut(CA+f'cardSlide{i}',None,.14,.1) for i in(7,8)],-37)
put('click',[cut(UI+'click1'),cut(UI+'click2')],-29)
put('pick',[cut(CA+f'cardShove{i}',None,.4) for i in(1,2,3)],-25)
put('draw',[cut(CA+f'cardSlide{i}',None,.5) for i in(1,2,3,4)],-23)
put('shuffle',[mix((cut(CA+'cardFan1'),0,.8),(cut(CA+'cardShuffle',None,2.0),.35,1))],-22)
# units landing
A=O+'attack/';F=O+'actor/human/movement/Footsteps/'
def march(p,a,d):return hp(cut(F+p,a,d,.3),110)
put('infantry',[mix(card(0),(march('Footstep_Gravel_Running',.05,.95),.12,.75),(cut(RP+'drawKnife1'),.2,.55),(cut(A+'impact/shield_metal_04'),.82,.5)),
 mix(card(1),(march('Footstep_Rock_Walking',.05,1.1),.12,.8),(cut(RP+'drawKnife2'),.35,.55),(cut(A+'impact/shield_wood_03'),.2,.5)),
 mix(card(2),(march('Foorstep_Sand_Running',.05,.95),.12,.6),(cut(A+'impact/shield_metal_08'),.18,.4),(cut(RP+'drawKnife3'),.55,.6))],-20)
can=lambda r=1.,d=1.1:cut(W+'horse-canter',0,None,.12,rate=r)
an=O+'actor/fauna/animal/'
put('cavalry',[mix(card(0),(can(),.1,1),(can(1.04),.96,.6),(cut(an+'horse_attack1'),.3,.5)),mix(card(1),(can(1.06),.1,1),(can(1.1),.92,.55),(cut(an+'horse_attack3'),.25,.55)),mix(card(3),(can(.97),.1,1),(can(1.),1.0,.55),(cut(an+'horse_select1'),.35,.5))],-19)
boom=lambda r,p:mix((cut(W+'thunderstick',.05,2.0,1.2,rate=r),0,1),(lp(cut(A+f'impact/siegeprojectilehit_0{p}',None,1.6,1.),900),.01,.8))
put('artillery',[mix(card(0,.5),(boom(.92,2),.14,1)),mix(card(1,.5),(boom(1.02,4),.14,1))],-17)
put('siege',[mix(card(2),(cut(A+'siege/onager_moving_11',None,.7,.2),.08,.45),(cut(A+'siege/ballist_attack_01'),.4,1),(cut(A+'impact/siegeprojectilehit_01',None,1.5,.9),.95,.55)),mix(card(3),(cut(A+'siege/onager_shooting_11'),.12,1),(cut(A+'siege/ballist_attack_02',None,1.6,.6),.2,.8),(cut(A+'impact/siegeprojectilehit_04',None,1.4,.9),.85,.5))],-19)
mk=lambda i,r=1.:cut(A+f'weapon/Musket_{i}',None,1.4,.7,rate=r)
put('musket',[mix(card(0),(march('Footstep_Gravel_Running',.05,.5),.1,.45),(mk(1),.42,1),(mk(3,1.05),.53,.7),(mk(1,.94),.61,.5)),mix(card(1),(march('Footstep_Rock_Running',.05,.5),.1,.5),(mk(3),.4,1),(mk(1,1.07),.47,.75))],-19)
bow=lambda i:cut(A+f'weapon/bow_attack_{i:02d}');af=lambda i:cut(A+f'weapon/arrowfly_{i:02d}')
put('bows',[mix(card(2),(bow(1),.14,1),(bow(4),.24,.8),(bow(7),.33,.8),(af(2),.28,.7),(af(5),.4,.6)),mix(card(3),(bow(3),.14,1),(bow(6),.21,.8),(bow(9),.36,.8),(af(3),.26,.7),(af(7),.42,.6))],-20)
wv=O+'ambient/water/wave_21'
put('ship',[mix(card(0),(cut(O+'actor/ship/ship_select_01'),.08,1),(cut(wv,.5,2.0,1.2,.15),.1,.55),(cut(RP+'creak1'),.5,.35)),mix(card(1),(cut(O+'actor/ship/ship_move',None,2.0,.9),.08,1),(cut(RP+'creak3'),.35,.4))],-20)
put('elephant',[mix(card(2),(cut(an+'elephant_order1',None,None,.3),.12,1)),mix(card(3),(cut(an+'elephant_attack1',None,2.2,.6),.12,1))],-18)
put('court',[mix(card(0),(cut(RP+'bookOpen'),.12,.8),(cut(RP+'cloth2'),.35,.5)),mix(card(1),(cut(RP+'bookFlip2'),.12,.9),(cut(RP+'cloth4'),.35,.5))],-22)
hn=lambda i,a,d,fo=.8:cut(W+f'horn-signals/horn-{i}',a,d,fo)
AL=O+'interface/alarm/';drumroll=cut(W+'ambient/wardrums',2.75,2.2,.9)
hit=cut(O+'music/Taiko_1.ogg',15.22,1.5,1.1)
put('general',[mix(card(0),(hit,.1,.8),(cut(RP+'drawKnife1'),.12,.5),(cut(AL+'alarmattackplayer_1',None,2.6,1.2),.16,.75)),mix(card(1),(hit,.1,.8),(cut(RP+'drawKnife3'),.12,.5),(cut(AL+'alarmalert0',None,2.3,.9),.16,.7))],-18)
put('order',[mix((cut(RP+'bookFlip1'),0,1),card(2,.7)),mix((cut(RP+'bookFlip3'),0,1),card(3,.7))],-21)
put('leader',[mix((drumroll,0,.9),(cut(AL+'alarmresearchphase_1'),.05,1))],-17)
put('rally',[mix(card(2),(cut(W+'fanfare-short',0,None,.5),.12,1)),mix(card(3),(hn(1,0,2.4),.12,1))],-20)
put('drums',[drumroll],-18)
# fighting and effects
sw=lambda n:cut(A+'weapon/swordhit_'+n);cl=cut(W+'sword-1')
put('strike',[mix((cl,0,.7),(sw('13'),.1,1)),mix((cl,0,.6),(sw('12'),.09,1),(sw('17'),.2,.5)),mix((cl,0,.7),(sw('14'),.1,1),(cut(A+'impact/shield_metal_07'),.12,.5)),mix((sw('16'),0,1),(cut(A+'impact/shield_wood_07'),.03,.6))],-19)
put('volley',[mix(*[(mk([1,3][i%2],1+.05*((i*7)%5-2)),t,v) for i,(t,v) in enumerate(((0,1),(.07,.8),(.13,.9),(.24,.7),(.3,.8),(.44,.6)))])],-18)
put('burn',[mix((cut(W+'flame-big'),0,1),(cut(A+'fire/c_13',.0,1.7,1.),.15,.6)),mix((cut(W+'fire',0,.88,.4),0,.8),(cut(A+'fire/c_17',.0,1.7,1.),.15,.7))],-20)
put('thunder',[mix((cut(W+'lightning',0,2.8,1.4),0,1),(cut(O+'ambient/weather/thunder_10',1.6,2.8,1.6),.05,.7))],-16)
put('quake',[mix(*[(can(r),t,v) for r,t,v in((1,0,.9),(1.07,.21,.8),(.95,.43,.9),(1.03,.8,.9),(1.1,1.02,.7),(.98,1.3,.6))],(cut(W+'rumble',.1,2.2,1.2),0,.5),(cut(an+'horse_attack2'),.4,.4))],-18)
put('heal',[mix((cut(W+'heal'),.0,1),(cut(W+'magic-holy-2'),.08,.45))],-22)
put('ward',[mix((cut(A+'impact/shield_metal_01'),0,1),(cut(A+'impact/shield_metal_06'),.03,.6)),mix((cut(A+'impact/shield_metal_03'),0,1),(cut(A+'impact/shield_metal_05'),.03,.6))],-20)
put('coins',[cut(RP+'handleCoins'),cut(RP+'handleCoins2')],-24)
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
    n=int(f*SR);h=x[:-n].copy();r=np.linspace(0,1,n);h[:n]=h[:n]*np.sqrt(r)+x[-n:]*np.sqrt(1-r);return h
put('amb_rain',[loop(ld(WE+'rain_11')[20*SR:30*SR]*1)],-24);put('amb_wind',[loop(ld(WE+'windstorm_11')[30*SR:42*SR]*1)],-25)
def loud(x):   # loudest 0.3 s, weighted like the ear hears it
    y=hp(lp(x,9000),180);n=int(.3*SR);p=np.cumsum(np.r_[0,y**2]);e=(p[n:]-p[:-n])/n if len(y)>n else np.array([(y**2).sum()/n]);return 10*np.log10(e.max()+1e-12)
shutil.rmtree('out/sfx',ignore_errors=True);os.makedirs('out/sfx');tot=0;rep=[]
for k,(y,db) in S.items():
    y=hp(y,35);g=min(10**((db-loud(y))/20),1.05/np.abs(y).max());y=y*g;pk=np.abs(y).max()
    if pk>.8:y=np.where(np.abs(y)>.55,np.sign(y)*(.55+.38*np.tanh((np.abs(y)-.55)/.38)),y)
    f=f'out/sfx/{k}.mp3';br='64k' if len(y)>3*SR else '80k'
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a',br,f],input=y.astype('f4').tobytes(),check=True);tot+=os.path.getsize(f);rep.append((k,round(len(y)/SR,2),round(float(pk),2)))
print(len(S),tot//1024,'KB');print(rep)
