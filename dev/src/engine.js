// Deterministic rules engine: same seed + decks + action list = same game on both computers.
if(typeof require!='undefined'&&typeof module!='undefined')Object.assign(globalThis,require('./cards.js'));
function rnd(S){S.rng=(S.rng+0x6D2B79F5)|0;let t=Math.imul(S.rng^S.rng>>>15,1|S.rng);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const pick=(S,n)=>Math.floor(rnd(S)*n);
function shuffle(S,a){for(let i=a.length-1;i>0;i--){const j=pick(S,i+1);[a[i],a[j]]=[a[j],a[i]]}}
const D=x=>CARDS[x.c];
function mk(S,c){return{u:++S.uid,c,b:0,d:0,w:CARDS[c].a=='ward'?1:0}}
function newGame(seed,decks,names){const S={fld:decks[0].fld||'',cnt:0,rng:seed|0,uid:0,p:[],storm:[0,0,0],tide:[],round:1,turn:0,phase:'mull',hist:[],ev:[],n:0};
 for(let i=0;i<2;i++){const d=decks[i],p={name:names[i],f:d.f,l:d.l,bn:Array.isArray(d.bn)?d.bn:[],lu:false,hand:[],deck:d.c.map(c=>mk(S,c)),grave:[],rows:[[],[],[]],wins:0,pass:false,ready:false,drum:[0,0,0],first:true,shade:true,relics:[],gale:[0,0,0],shut:-1,owe:0,amb:0,res:0};shuffle(S,p.deck);p.hand=p.deck.splice(0,10);S.p.push(p)}
 S.tide=[0,1,2];shuffle(S,S.tide);S.turn=pick(S,2);
 // going first is harder, so that side gets a weak extra card, the Scouts
 if(!decks[0].noScout)S.p[S.turn].res=RES1;S.nr=decks[0].noScout?1:0;S.clk=decks[0].clk|0;for(const p of S.p)if(p.bn.includes('card'))p.hand.push(p.deck.shift());dawn(S);return S}
// what the battlefield does when a round starts
function dawn(S){if(S.fld=='winter')S.storm[2]=1;if(S.fld=='mist')S.storm[0]=1}
const FB={plain:1,walls:2,camp:0},BB={inf:0,cav:1,art:2};
// Whose eyes are we looking through? -1 sees everything; 0 or 1 cannot see the other side's ambush and counts it as VH
// Resolve: the side at a disadvantage (moving first in round 1, or having lost the last round) gets this much on its next ordinary unit
const RES1=4,RES2=6;
let VIEW=-1,VH=0;
const seeAs=(i,h)=>{VIEW=i;VH=h||0};
const tideRow=S=>S.tide[S.round-1];
const body=x=>D(x).p+x.b-x.d;
const storm1=(p,v)=>p.f=='russia'?Math.max(Math.min(v,1),v-1):Math.ceil(v/2);
const stormy=(S,pi,r)=>S.storm[r]||S.p[pi].gale[r],halved=(S,pi,r,x)=>stormy(S,pi,r)&&D(x).a!='ward'&&!S.p[pi].bn.includes('proof');
// generals on a side: trusted ones, and ones their army has stopped trusting
const gens=(S,pi,q)=>S.p[pi].rows.flat().filter(x=>D(x).champ&&!x.h&&!!x.q==!!q),guarded=(S,pi,r)=>S.p[pi].rows[r].some(x=>D(x).a=='guard'&&!x.h),tort=(S,pi,r)=>S.p[pi].rows[r].some(x=>D(x).a=='testudo'&&!x.k&&!x.h);
function power(S,pi,r,x){const d=D(x);if(x.h&&VIEW>=0&&VIEW!=pi)return VH;if(d.champ){const v=Math.max(0,d.p-x.d);return x.q?Math.ceil(v/2):v}const p=S.p[pi],row=p.rows[r].filter(y=>!y.h||y===x);let v=body(x);if(halved(S,pi,r,x))v=storm1(p,v);
 if(d.a=='winter'&&stormy(S,pi,r))v+=3;if(d.a=='mansab')v+=2*gens(S,pi).length;if(d.a=='proud')v+=gens(S,pi,1).length?-3:gens(S,pi).length?2:0;
 if(d.a=='kin')v+=3*(row.filter(y=>y.c==x.c).length-1);
 v+=row.filter(y=>y!==x&&D(y).a=='rally').length;if(p.drum[r])v+=3;if(p.f=='ottoman'&&r==2)v+=2;if(tideRow(S)==r)v+=p.f=='mongol'?2:1;if(FB[S.fld]===r)v++;for(const b of p.bn)if(BB[b]===r)v++;if(S.fld=='mud'&&r==1)v=Math.max(1,v-1);if(row.some(y=>y.q))v--;return Math.max(1,v)}
const rowSum=(S,pi,r)=>S.p[pi].rows[r].reduce((s,x)=>s+power(S,pi,r,x),0);
const total=(S,pi)=>[0,1,2].reduce((s,r)=>s+rowSum(S,pi,r),0);
const mendable=(S,pi)=>S.p[pi].grave.filter(x=>D(x).unit&&!D(x).champ&&!D(x).token);
function draw(S,pi,n){const p=S.p[pi];while(n-->0&&p.deck.length)p.hand.push(p.deck.shift())}
function find(S,u){for(let i=0;i<2;i++)for(let r=0;r<3;r++){const k=S.p[i].rows[r].findIndex(x=>x.u==u);if(k>=0)return{i,r,k,x:S.p[i].rows[r][k]}}}
const fresh=x=>{x.b=0;x.d=0;delete x.q;delete x.k;delete x.n;delete x.h};
function clean(S,x,pi){fresh(x);x.w=D(x).a=='ward'?1:0;if(!D(x).token)S.p[pi].grave.push(x)}
function kill(S,u,how){const f=find(S,u);if(!f)return;const{i,r,k,x}=f,p=S.p[i];if(x.h)return;if(D(x).champ&&how!='night')return;if(x.w&&how!='night'){x.w=0;S.ev.push({e:'ward',u});return}
 p.rows[r].splice(k,1);S.ev.push({e:'die',u,how});clean(S,x,i);if(D(x).a=='bushido')for(const y of p.rows[r])y.b+=2;
 if(p.f=='rome'&&p.shade){p.shade=false;p.rows[r].push(mk(S,'shade'))}}
function hurt(S,u,n,how){const f=find(S,u);if(!f||f.x.h)return;const N=how=='night';if(D(f.x).champ&&!N)return;if(!N&&tort(S,f.i,f.r)){n-=2;if(n<=0){S.ev.push({e:'shell',u});return}}S.ev.push({e:N?'strike':how,u,n});if(f.x.w&&!N){f.x.w=0;S.ev.push({e:'ward',u});return}f.x.d+=n;if(body(f.x)<=0)return kill(S,u,how);
 if(D(f.x).a=='charge'&&!f.x.n){f.x.n=1;S.ev.push({e:'panic',u});for(const y of S.p[f.i].rows[f.r].filter(y=>y!==f.x))hurt(S,y.u,2,'strike')}}
// a general loses his army's trust, unless he is guarded or protected by law
const canDoubt=(S,pi,r,x)=>D(x).champ&&!x.h&&!x.q&&!S.p[pi].law&&!guarded(S,pi,r);
function doubt(S,x){x.q=1;S.ev.push({e:'doubt',u:x.u})}
function shatter(S,pi,r){for(const x of S.p[pi].rows[r]){if(x.h)continue;if(x.w){x.w=0;S.ev.push({e:'ward',u:x.u})}if(D(x).a=='testudo'&&!x.k){x.k=1;S.ev.push({e:'ward',u:x.u})}}}
function strongest(S,pi,rows){let m=-1,o=[];for(const r of rows)for(const x of S.p[pi].rows[r]){if(D(x).champ||x.h)continue;const v=power(S,pi,r,x);if(v>m){m=v;o=[x]}else if(v==m)o.push(x)}return{m,o}}
function deploy(S,pi,x,r,tu,chain){const d=D(x),p=S.p[pi],e=1-pi,side=d.a=='envoy'?e:pi;
 if(p.first&&(p.f=='france'||p.bn.includes('van'))&&!d.champ&&d.a!='envoy'){x.b+=p.f=='france'?3:2}if(d.a!='envoy')p.first=false;
 if(p.res&&!d.champ&&d.a!='envoy'){x.b+=p.res;p.res=0}
 if(p.f=='japan'&&!d.champ&&d.a!='envoy'&&p.hand.length<=3)x.b+=2;
 if(d.a=='wake'&&tideRow(S)==r)x.b+=4;if(d.a=='feign'&&total(S,pi)<total(S,e))x.b+=4;if(d.a=='column')x.b+=p.rows[r].length;
 S.p[side].rows[r].push(x);S.ev.push({e:'deploy',u:x.u,c:x.c,by:pi});
 if(d.a=='envoy')draw(S,pi,2);
 if(d.a=='call'&&!chain)for(const z of['hand','deck'])for(const y of p[z].filter(y=>y.c==x.c)){p[z].splice(p[z].indexOf(y),1);deploy(S,pi,y,r,0,true)}
 if(d.a=='strike'){const s=strongest(S,e,[r]);if(s.o[0])hurt(S,s.o[0].u,4,'strike')}
 if(d.a=='purge'&&rowSum(S,e,r)>=10){const s=strongest(S,e,[r]);if(s.o[0])kill(S,s.o[0].u,'fire')}
 if(d.a=='spy')expose(S,e);
 if(d.a=='decimate'){const o=p.rows[r].filter(y=>y!==x&&!D(y).champ&&!y.h);if(o.length){const w=o.reduce((a,b)=>power(S,pi,r,b)<power(S,pi,r,a)?b:a);w.w=0;kill(S,w.u,'cut');for(const y of p.rows[r])if(y!==x)y.b+=2}}
 if(d.a=='terror'&&!S.p[e].rows[r].some(y=>D(y).champ&&!y.q&&!y.h))for(const y of S.p[e].rows[r].filter(y=>!D(y).champ&&!y.h&&power(S,e,r,y)<=3))kill(S,y.u,'flee');
 if(d.a=='charge')for(const y of[...S.p[e].rows[r]])hurt(S,y.u,2,'strike');
 if(d.a=='levee')for(let i=0;i<2;i++)p.rows[r].push(mk(S,'volunteer'));
 if(d.a=='breach'){shatter(S,e,r);const s=strongest(S,e,[r]);if(s.o[0])hurt(S,s.o[0].u,4,'strike')}
 if(d.a=='stakes'){const s=strongest(S,e,[1]);if(s.o[0])hurt(S,s.o[0].u,3,'strike')}
 if(d.a=='press'){const k=p.deck.findIndex(y=>D(y).unit&&!D(y).champ&&D(y).p<=5&&!['envoy','press'].includes(D(y).a));if(k>=0)deploy(S,pi,p.deck.splice(k,1)[0],r,0,true)}
 if(d.a=='scorch')S.p[e].owe++;
 if(d.a=='doubt'){let t;for(let q=0;q<3;q++)for(const y of S.p[e].rows[q])if(canDoubt(S,e,q,y)&&(!t||power(S,e,q,y)>power(S,e,q,t)))t=y;if(t)doubt(S,t);else x.b+=2}
 if(d.a=='ninja'){const R=S.p[e].rows[r].filter(y=>!y.h),g=R.find(y=>D(y).a=='guard');if(g)S.ev.push({e:'caught',u:g.u});else if(R.length)hurt(S,R.reduce((a,b)=>power(S,e,r,b)>power(S,e,r,a)?b:a).u,5,'night')}
 if(d.a=='mend'&&tu&&!chain)revive(S,pi,tu)}
// an ambush is found early: it loses its surprise
function expose(S,i){for(let r=0;r<3;r++)for(const x of S.p[i].rows[r])if(x.h){delete x.h;S.ev.push({e:'expose',u:x.u,c:x.c})}}
// both sides have stopped: turn the ambushes over
function spring(S){const L=[];for(let i=0;i<2;i++)for(let r=0;r<3;r++)for(const x of S.p[i].rows[r])if(x.h){delete x.h;if(D(x).a=='hide')x.b+=3;L.push([i,r,x])}for(const[i,r,x]of L)S.ev.push({e:'reveal',u:x.u,c:x.c,pi:i,r,v:power(S,i,r,x)})}
function revive(S,pi,tu){const g=S.p[pi].grave,k=g.findIndex(x=>x.u==tu);if(k<0)return;const x=g.splice(k,1)[0];S.ev.push({e:'mend',u:x.u});deploy(S,pi,x,D(x).r[0],0,D(x).a=='mend')}
// the unit that would change sides
function turn(S,i){let b,m=0;for(let r=0;r<3;r++)if(S.p[i].rows[r].some(y=>y.q))for(const x of S.p[i].rows[r])if(!D(x).champ&&!x.h&&power(S,i,r,x)>m){m=power(S,i,r,x);b={x,r}}return b}
const ambMax=S=>S.round==3?2:1;
function legal(S,pi){if(S.phase!='play'||S.turn!=pi)return[];const p=S.p[pi],e=S.p[1-pi],o=[{t:'pass'}],m=mendable(S,pi);
 const units=(q)=>q.rows.flat().filter(x=>!D(x).champ&&!x.h);
 for(const x of p.hand){const d=D(x),b={t:'play',u:x.u};
  if(d.unit){for(const r of d.r)if(d.a!='envoy'&&p.shut==r)continue;else if(d.a=='mend'&&m.length)for(const y of m)o.push({...b,r,tu:y.u});else o.push({...b,r});
   // once a round, any unit may be laid face down: it does nothing until the round ends, and nothing can touch it
   if((p.amb||0)<ambMax(S)&&d.a!='envoy')for(const r of d.r)if(p.shut!=r)o.push({...b,r,h:1})}
  else if(d.k=='drum'){for(let r=0;r<3;r++)if(!p.drum[r])o.push({...b,r})}
  else if(d.k=='turn'){for(let r=0;r<3;r++)if(r!=tideRow(S))o.push({...b,r})}
  else if(d.k=='double')for(const y of units(p)){if(!D(y).token)o.push({...b,tu:y.u})}
  else if(d.k=='doubt2'){for(let r=0;r<3;r++)for(const y of e.rows[r])if(canDoubt(S,1-pi,r,y))o.push({...b,tu:y.u})}
  else if(d.k=='turncoat'){if(turn(S,1-pi))o.push(b)}
  else if(d.k=='bolt')for(const y of units(e))o.push({...b,tu:y.u});
  else if(d.k=='kit')for(const y of m)o.push({...b,tu:y.u});
  else o.push(b)}
 if(!p.lu){const L=LEADERS[p.f][p.l],b={t:'lead'};
  if(L[4]=='row'){for(let r=0;r<3;r++)if(!p.drum[r])o.push({...b,r})}
  else if(L[4]=='row2'){for(let r=0;r<3;r++)if(p.rows[r].some(x=>!D(x).champ))o.push({...b,r})}
  else if(L[4]=='tide'){for(let r=0;r<3;r++)if(r!=tideRow(S))o.push({...b,r})}
  else if(L[4]=='erow'){for(let r=0;r<3;r++)if(e.rows[r].some(x=>!D(x).champ))o.push({...b,r})}
  else if(L[4]=='erowany'){for(let r=0;r<3;r++)if(!e.gale[r])o.push({...b,r})}
  else if(L[4]=='anyrow'){for(let r=0;r<3;r++)if([p,e].some(q=>q.rows[r].some(x=>!D(x).champ)))o.push({...b,r})}
  else if(L[2]=='ranks'){if(units(p).length>1)o.push(b)}else if(L[2]=='dig'){if(m.length)o.push(b)}else if(L[2]=='lure'){if(units(e).length)o.push(b)}else o.push(b)}
 return o}
const same=(a,b)=>a.t==b.t&&a.u==b.u&&a.r==b.r&&a.tu==b.tu&&!a.h==!b.h;
// returns true when the action was legal and applied
function act(S,pi,a){const v=VIEW;VIEW=-1;try{return act_(S,pi,a)}finally{VIEW=v}}
function act_(S,pi,a){S.ev=[];if(!a||pi!==0&&pi!==1)return false;const p=S.p[pi],e=1-pi;
 if(S.phase=='over')return false;
 if(a.t=='quit'){S.phase='over';S.winner=e;S.quit=pi;S.n++;return true}
 if(a.t=='mull'){if(S.phase!='mull'||p.ready||!Array.isArray(a.s)||a.s.length>(p.bn.includes('swap')?4:2)||new Set(a.s).size!=a.s.length||a.s.some(u=>!p.hand.some(x=>x.u==u)))return false;
  const out=[];for(const u of a.s){const k=p.hand.findIndex(x=>x.u==u);out.push(p.hand[k]);p.hand[k]=p.deck.shift()}
  p.deck.push(...out);shuffle(S,p.deck);p.ready=true;S.n++;if(S.p[e].ready){S.phase='play';S.ev.push({e:'round',n:1})}return true}
 const L=legal(S,pi).find(b=>same(a,b));if(!L)return false;S.n++;S.last={pi,t:L.t};
 if(L.t=='pass'){p.pass=true;S.ev.push({e:'pass',pi})}
 if(L.t=='play'){const k=p.hand.findIndex(x=>x.u==L.u),x=p.hand.splice(k,1)[0],d=D(x);S.last.c=x.c;
  if(L.h){p.amb++;x.h=1;p.rows[L.r].push(x);S.last.h=1;S.ev.push({e:'deploy',u:x.u,c:x.c,by:pi,h:1})}
  else if(d.unit)deploy(S,pi,x,L.r,L.tu);
  else{S.ev.push({e:'cast',k:d.k,c:x.c,pi,r:L.r});p.grave.push(x);special(S,pi,d.k,L)}}
 if(L.t=='lead'){if(p.bn.includes('lead')&&!p.l2)p.l2=1;else p.lu=true;const k=LEADERS[p.f][p.l][2];S.ev.push({e:'lead',pi});S.last.l=[p.f,p.l];special(S,pi,k,L)}
 if(S.fld=='tides'&&L.t!='pass'&&++S.cnt%4==0){S.tide[S.round-1]=(tideRow(S)+1)%3;S.ev.push({e:'shift',r:tideRow(S)})}
 advance(S);return true}
function special(S,pi,k,a){const p=S.p[pi],e=1-pi,E=S.p[e],T=tideRow(S);
 if(k=='fog')S.storm[0]=1;if(k=='squall')S.storm[1]=1;if(k=='hail')S.storm[2]=1;if(k=='monsoon')S.storm[0]=S.storm[1]=1;if(k=='gloom')S.storm=[1,1,1];
 const calm0=()=>{S.storm=[0,0,0];for(const q of S.p)q.gale=[0,0,0]};if(['fog','squall','hail','monsoon'].includes(k))draw(S,pi,1);if(k=='clear'&&!S.storm.some(x=>x)&&!S.p.some(q=>q.gale.some(x=>x)))draw(S,pi,1);if(k=='clear'||k=='light')calm0();
 if(k=='light')for(const x of p.rows[T])x.b+=4;if(k=='light')draw(S,pi,1);if(k=='reform'){for(const x of p.rows[T])x.b+=1;draw(S,pi,1)}
 if(k=='drum')p.drum[a.r]=1;if(k=='turn'){S.tide[S.round-1]=a.r;for(const x of p.rows[a.r])x.b+=2}
 if(k=='wildfire'){const A=strongest(S,0,[0,1,2]),B=strongest(S,1,[0,1,2]),m=Math.max(A.m,B.m);for(const s of[A,B])if(s.m==m)for(const x of s.o)kill(S,x.u,'fire')}
 if(k=='alesia'){const s=strongest(S,e,[a.r]);if(s.o[0])kill(S,s.o[0].u,'fire');E.shut=a.r;for(const x of p.rows[a.r])x.b+=2}
 if(k=='double'){const f=find(S,a.tu);S.p[f.i].rows[f.r].splice(f.k,1);fresh(f.x);f.x.b=3;f.x.w=D(f.x).a=='ward'?1:0;p.hand.push(f.x)}
 if(k=='bolt')hurt(S,a.tu,6,'bolt');if(k=='kit')revive(S,pi,a.tu);
 if(k=='draw2')draw(S,pi,2);
 if(k=='submit')for(const x of[...E.rows[T]])if(!D(x).champ&&!x.h){if(power(S,e,T,x)<=4)kill(S,x.u,'flee');else hurt(S,x.u,2,'strike')}
 if(k=='paper'){draw(S,pi,2);p.inf=1}
 if(k=='yam'){S.tide[S.round-1]=a.r;for(const x of p.rows[a.r])x.b+=2;S.again=1}
 if(k=='dacia'){draw(S,pi,2);let w;for(const x of p.hand)if(D(x).unit&&(!w||D(x).p<D(w).p))w=x;if(w){p.hand.splice(p.hand.indexOf(w),1);p.deck.push(w)}}
 if(k=='rowfire')for(const i of[e,pi])for(const x of[...S.p[i].rows[a.r]])hurt(S,x.u,5,'burn');
 if(k=='tulughma'){const n=Math.min(6,3+p.rows[1].length);for(let r=0;r<3;r++){const s=strongest(S,e,[r]);if(s.o[0])hurt(S,s.o[0].u,n,'strike')}}
 if(k=='mass'){const n=Math.min(5,1+p.rows[a.r].length);for(const x of p.rows[a.r])x.b+=n}
 if(k=='cabinet'){const h=[...E.hand];shuffle(S,h);const v=h.slice(0,3);S.ev.push({e:'peek',pi,c:v.map(x=>x.c)});if(v.length&&E.deck.length){const x=v.reduce((a,b)=>(D(b).p||0)>(D(a).p||0)?b:a);E.hand.splice(E.hand.indexOf(x),1);draw(S,e,1);E.deck.push(x)}draw(S,pi,1)}
 if(k=='kanun'){p.law=1;for(const x of gens(S,pi,1)){delete x.q;S.ev.push({e:'trust',u:x.u})}for(const w of p.rows)if(w.some(x=>D(x).champ))for(const x of w)x.b+=3}
 if(k=='chaldiran'){for(const x of[...E.rows[1]])hurt(S,x.u,3,'strike');for(const x of p.rows[2])x.b++}
 if(k=='gale'){E.gale[a.r]=1;draw(S,pi,1)}
 if(k=='brothers'){const n=p.rows.flat().length<E.rows.flat().length?5:3;for(const x of p.rows[0])x.b+=n}
 if(k=='ranks'){let lo,hi=0;for(let r=0;r<3;r++)for(const x of p.rows[r])if(!D(x).champ&&!x.h){const v=power(S,pi,r,x);if(!lo||v<lo.v)lo={x,v};hi=Math.max(hi,v)}lo.x.b+=hi-lo.v;draw(S,pi,1)}
 if(k=='doubt2')doubt(S,find(S,a.tu).x);
 if(k=='scout'){expose(S,e);draw(S,pi,1)}
 if(k=='pay'){const g=gens(S,pi,1);for(const x of g){delete x.q;S.ev.push({e:'trust',u:x.u})}if(!g.length)draw(S,pi,1)}
 if(k=='turncoat'){const t=turn(S,e);E.rows[t.r].splice(E.rows[t.r].indexOf(t.x),1);p.rows[t.r].push(t.x);S.ev.push({e:'join',u:t.x.u})}
 if(k=='lure'){let b,m=1e9,R;for(let r=0;r<3;r++)for(const x of E.rows[r])if(!D(x).champ&&!x.h&&power(S,e,r,x)<m){m=power(S,e,r,x);b=x;R=r}E.rows[R].splice(E.rows[R].indexOf(b),1);p.rows[R].push(b);S.ev.push({e:'join',u:b.u})}
 if(k=='dig'){const x=mendable(S,pi).sort((x,y)=>D(y).p-D(x).p||x.u-y.u)[0];p.grave.splice(p.grave.indexOf(x),1);p.hand.push(x)}
 if(k=='seed')for(let r=0;r<3;r++)p.rows[r].push(mk(S,'sprout'));
 if(k=='patience')for(const x of p.rows.flat())x.b+=S.round>1?3:2;
 if(k=='bombard')for(let r=0;r<3;r++){shatter(S,e,r);const s=strongest(S,e,[r]);if(s.o[0])hurt(S,s.o[0].u,4,'strike')}
 if(k=='volley')for(const x of[...E.rows[a.r]])hurt(S,x.u,4,'strike');
 if(k=='muster')for(let i=0;i<3;i++)p.rows[0].push(mk(S,'redcoat'));}
function advance(S){const ag=S.again;delete S.again;let nx=ag?S.turn:1-S.turn;for(let g=0;g<3;g++){const q=S.p[nx];if(!q.pass&&!q.hand.length&&legal({...S,turn:nx},nx).length<2){q.pass=true;S.ev.push({e:'pass',pi:nx,auto:true})}
  if(S.p[0].pass&&S.p[1].pass)return endRound(S);if(!q.pass)break;nx=1-nx}
 S.turn=nx;if(!ag)for(const row of S.p[nx].rows)for(const x of row)if(D(x).a=='swell')x.b++;S.ev.push({e:'turn',pi:nx})}
function endRound(S){spring(S);const a=total(S,0),b=total(S,1),w=a==b?-1:a>b?0:1;S.hist.push([a,b]);if(w!=1)S.p[0].wins++;if(w!=0)S.p[1].wins++;S.ev.push({e:'end',w,a,b});
 for(let i=0;i<2;i++){const p=S.p[i];p.relics=[];for(let r=0;r<3;r++){for(const x of p.rows[r]){if(D(x).a=='legacy')p.relics.push(r);clean(S,x,i)}p.rows[r]=[]}p.drum=[0,0,0];p.gale=[0,0,0];p.shut=-1;p.amb=0;p.pass=false;p.first=true;p.shade=true}
 S.storm=[0,0,0];
 if(S.p[0].wins>1||S.p[1].wins>1){S.phase='over';S.winner=S.p[0].wins==S.p[1].wins?-1:S.p[0].wins>1?0:1;return}
 S.round++;S.cnt=0;dawn(S);for(let i=0;i<2;i++){const p=S.p[i];draw(S,i,-p.owe-(p.inf||0)+(p.f=='britain'&&w==1-i?2:1)+(S.fld=='supply'?1:0)+(p.bn.includes('draw')?1:0));if(p.bn.includes('heal')){const x=mendable(S,i).sort((a,b)=>D(b).p-D(a).p||a.u-b.u)[0];if(x){p.grave.splice(p.grave.indexOf(x),1);p.hand.push(x)}}for(const r of p.relics)p.rows[r].push(mk(S,'vet_'+p.f));p.owe=0;if(p.f=='mughal')p.rows[tideRow(S)].push(mk(S,'sapling'))}
 S.p[0].res=S.p[1].res=0;if(w>=0&&!S.nr)S.p[1-w].res=RES2;S.turn=w>=0?w:1-S.turn;S.ev.push({e:'round',n:S.round});
 for(let g=0;g<2;g++){const q=S.p[S.turn];if(!q.hand.length&&legal(S,S.turn).length<2){q.pass=true;if(S.p[1-S.turn].pass)return endRound(S);S.turn=1-S.turn}else break}}
// Practice opponent: tries every legal move on a copy of the game
// three rivals: 0 often plays without a plan, 1 looks one move ahead, 2 plays the rest of the match out many times in its head (never seeing your cards)
function botMove(S,pi,lv=1){const v=VIEW,h=VH;seeAs(pi,6);try{return bot_(S,pi,lv)}finally{seeAs(v,h)}}
function bot_(S,pi,lv){if(lv==2&&S.phase=='play'){const g=think(S,pi);let r;do {seeAs(pi,6);r=g.next()}while(!r.done);return r.value}
 if(lv==0&&S.phase=='play'){const L=legal(S,pi),pl=L.filter(a=>a.t!='pass'),done=S.p[1-pi].pass&&total(S,pi)>total(S,1-pi);if(done&&Math.random()<.5||S.p[pi].hand.length<8&&Math.random()<.07)return{t:'pass'};if(pl.length&&Math.random()<.9)return pl[Math.random()*pl.length|0]}
 return quick(S,pi)}
const cl=o=>JSON.parse(JSON.stringify(o));
function*think(S,pi,K=16,M=7){const L=legal(S,pi);if(L.length<2)return L[0];
 // a short list of sensible moves
 const me=total(S,pi)-total(S,1-pi),sc=L.map(a=>{if(a.t=='pass')return{a,s:-1e4,p:1};const c=cl(S);act(c,pi,a);return{a,s:c.phase=='over'?(c.winner==pi?1e5:-1e5):c.round==S.round?total(c,pi)-total(c,1-pi)-me+4*(c.p[pi].hand.length-S.p[pi].hand.length):0}}).sort((x,y)=>y.s-x.s);const pas=sc.find(x=>x.p);sc.length=Math.min(sc.length,M);if(!sc.includes(pas))sc.push(pas);const n=sc.length,w=new Array(n).fill(0);
 const t0=Date.now();for(let k=0;k<K&&(k<2||Date.now()-t0<1300);k++){const seed=Math.random()*2**31|0;for(let i=0;i<n;i++){const c=cl(S),e=c.p[1-pi],hid=e.rows.flat().filter(x=>x.h),all=[...e.hand,...e.deck],me2=c.p[pi];c.rng=seed;shuffle(c,all);hid.forEach((z,j)=>{const k=all.findIndex((x,i)=>i>=j*3&&D(x).unit&&D(x).p>=4);if(k>=0)[z.c,all[k].c]=[all[k].c,z.c]});e.hand=all.splice(0,e.hand.length);e.deck=all;shuffle(c,me2.deck);act(c,pi,sc[i].a);let g=0;while(c.phase!='over'&&g++<60){const q=c.turn;seeAs(q,6);act(c,q,quick(c,q))}seeAs(pi,6);if(c.phase=='over'){const h=c.hist[c.hist.length-1];w[i]+=(c.winner==pi?1:c.winner<0?.45:0)+Math.max(-20,Math.min(20,(h[pi]-h[1-pi])))*.006}yield}}
 let b=0;for(let i=1;i<n;i++)if(w[i]>w[b]+1e-9)b=i;return sc[b].a}
// numbers found by letting versions of this player compete (test/tune.js)
const Q={l1:14,b1:22,h1:3,l2:12,b2:10,h2:3,cw:7,cc:7,sw:5.8,ld:7,kn:2,am:1.5};
function quick(S,pi,q=Q){const p=S.p[pi],e=1-pi;if(S.phase=='mull'){const h=[...p.hand].sort((a,b)=>(D(a).p||6)-(D(b).p||6));return{t:'mull',s:h.slice(0,2).filter(x=>D(x).unit&&D(x).p<4&&!['kin','call'].includes(D(x).a)).map(x=>x.u)}}
 const E=S.p[e],me=total(S,pi),op=total(S,e),must=E.wins==1,can=p.wins==1&&!must,diff=me-op,hand=p.hand.length,eh=E.hand.length;
 if(E.pass&&diff>0)return{t:'pass'};
 if(!must&&!E.pass){const[l,b,h]=can?[q.l2,q.b2,q.h2]:[q.l1,q.b1,q.h1];if(diff>=l+(hand-eh)*0)return{t:'pass'};if(diff<=-b)return{t:'pass'};if(hand<=h)return{t:'pass'}}
 let best,bs=-1e9;for(const a of legal(S,pi)){if(a.t=='pass')continue;const c=cl(S);act(c,pi,a);if(c.phase=='over'&&c.winner==pi&&!E.rows.flat().some(x=>x.h))return a;
  const same=c.round==S.round,cd=a.t=='play'?D(p.hand.find(x=>x.u==a.u)):null,d=same?total(c,pi)-total(c,e):0;let s=(same?d-diff:0)+q.cc*(c.p[pi].hand.length-hand+1);if(S.round<3)s+=6*(c.p[e].owe-E.owe)-6*((c.p[pi].inf||0)-(p.inf||0));if(c.p[e].shut!=E.shut&&!E.pass)s+=3;if(c.turn==pi&&!E.pass)s+=4;
  if(cd){if(a.h){s+=q.am+(diff>4&&diff<16?2:0);if(cd.a=='hide')s+=3;if(['swell','kin','guard','rally'].includes(cd.a))s-=4}if(cd.champ&&!must)s-=q.cw;if(!cd.unit)s-=q.sw;if(cd.a=='swell')s+=hand*.6;if(cd.a=='kin'&&p.hand.some(x=>x.u!=a.u&&x.c==cd.id))s+=q.kn;if(cd.a=='wake'&&tideRow(S)!=a.r)s-=3}else s-=must?1:q.ld;
  if(E.pass)s=d>0?100-(cd?cd.p||4:6)-d*.1+(cd&&cd.a=='envoy'?6:0):s;
  if(s>bs){bs=s;best=a}}
 if(!best)return{t:'pass'};
 if(E.pass&&!must&&bs<50&&-diff>hand*4)return{t:'pass'};return best}
if(typeof module!='undefined')module.exports={ambMax,RES1,RES2,seeAs,gens,think,quick,Q,newGame,act,legal,botMove,total,power,tideRow};
