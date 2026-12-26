const E=require('../src/engine.js');const ic=require('@iconify-json/game-icons/icons.json').icons;
const all=new Set();for(const c of Object.values(CARDS))all.add(c.i);Object.values(ABIL).forEach(a=>all.add(a[2]));Object.values(FACTIONS).forEach(a=>all.add(a.icon));
console.log('missing icons',[...all].filter(i=>!ic[i]));console.log('cards',POOL.length,'copies',POOL.reduce((s,i)=>s+CARDS[i].c,0),'dupe icons',(()=>{const m={};POOL.forEach(i=>(m[CARDS[i].i]=m[CARDS[i].i]||[]).push(i));return Object.values(m).filter(x=>x.length>1)})());
const F=['rome','mongol','mughal','france','ottoman','britain','russia','japan'],w={},R=()=>Math.random();let draws=0,len=0,g=0,rounds=0;
for(const f of F)console.log(f,deckProblem(autoDeck(f))||'ok');
for(let k=0;k<+(process.env.N||3200);k++){const a=F[(k>>1)%8],b=F[(k>>4)%8],da=autoDeck(a),db=autoDeck(b);da.l=(k>>7)%3;db.l=((k>>7)/3|0)%3;
 if(k%2==0){for(const d of[da,db]){const pool=POOL.filter(i=>CARDS[i].f==d.f||CARDS[i].f=='any').flatMap(i=>Array(CARDS[i].c).fill(i)).sort(()=>R()-.5);d.c=[...pool.filter(i=>CARDS[i].unit).slice(0,24),...pool.filter(i=>!CARDS[i].unit).slice(0,10)]}}
 const S=E.newGame(k*7919,[da,db],['a','b']),log=[];const count=()=>S.p.reduce((s,p)=>s+[...p.hand,...p.deck,...p.grave,...p.rows.flat()].filter(x=>!CARDS[x.c].token).length,0),n0=count();let n=0;
 while(S.phase!='over'){let pi=S.phase=='mull'?(S.p[0].ready?1:0):S.turn;let m;if(k%2||S.phase=='mull')m=E.botMove(S,pi);else{const l=E.legal(S,pi);m=l[Math.floor(R()*l.length)]}
  if(!E.act(S,pi,m))throw Error('illegal '+JSON.stringify(m));log.push([pi,m]);if(count()!=n0)throw Error('card count');if(++n>300)throw Error('stuck')}
 const T=E.newGame(k*7919,[da,db],['a','b']);for(const[i,m]of log)E.act(T,i,m);if(JSON.stringify(T)!=JSON.stringify(S))throw Error('desync');
 if(k%2){g++;len+=n;rounds+=S.hist.length;if(S.winner<0)draws++;else if(a!=b){const x=S.p[S.winner].f,y=S.p[1-S.winner].f;(w[x]=w[x]||[0,0])[0]++;w[x][1]++;(w[y]=w[y]||[0,0])[1]++}}}
console.log('bot games',g,'avg actions',len/g,'avg rounds',rounds/g,'draws',draws,Object.fromEntries(Object.entries(w).map(([k,v])=>[k,(v[0]/v[1]*100).toFixed(0)+'%'])));
