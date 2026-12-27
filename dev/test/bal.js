// win rate per civilization, leader and card: strong-ish players on random armies
const E=require('../src/engine.js');const F=Object.keys(FACTIONS).filter(f=>f!='any'),N=+(process.env.N||6000);
const w={},l={},c={},add=(o,k,v)=>{(o[k]=o[k]||[0,0]);o[k][0]+=v;o[k][1]++};let first=0,n=0,use={};
for(let g=0;g<N;g++){const a=F[g%8],b=F[(g%8+1+(g>>3)%7)%8],d=[varDeck(a),varDeck(b)],S=E.newGame(Math.random()*2**31|0,d,['a','b']);const f0=S.turn,pl=[new Set(),new Set()];let t=0;
 while(S.phase!='over'&&t++<300){const pi=S.phase=='mull'?(S.p[0].ready?1:0):S.turn,m=E.botMove(S,pi);const x=m.t=='play'&&S.p[pi].hand.find(q=>q.u==m.u);if(x)pl[pi].add(x.c);if(m.t=='lead')pl[pi].add('L');if(!E.act(S,pi,m))throw Error(JSON.stringify(m))}
 n++;if(S.winner==f0)first++;for(const i of[0,1]){const v=S.winner==i?1:S.winner<0?.5:0;add(w,d[i].f,v);add(l,LEADERS[d[i].f][d[i].l][0],v);for(const k of pl[i])add(c,k,v)}}
const pc=o=>Object.entries(o).map(([k,v])=>[k,v[0]/v[1]*100]).sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+' '+v.toFixed(0)).join(', ');
console.log('first',(first/n*100).toFixed(0));console.log(pc(w));console.log('LEAD',pc(l));console.log('CARDS vs own army avg:',Object.entries(c).filter(([k])=>CARDS[k]&&CARDS[k].a&&(ABIL[CARDS[k].a][3]||['any'].includes(CARDS[k].f))||CARDS[k]?.f=='any').map(([k,v])=>[k,CARDS[k].a,(v[0]/v[1]-(w[CARDS[k].f]?w[CARDS[k].f][0]/w[CARDS[k].f][1]:.5))*100,v[1]]).sort((a,b)=>b[2]-a[2]).map(x=>x[0]+'('+(x[1]||'')+') '+x[2].toFixed(0)).join(', '));
