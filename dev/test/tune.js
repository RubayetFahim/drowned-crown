// hill climb: a changed copy of the simple player must beat the current one
const{varDeck,LEADERS}=require('../src/cards.js');const E=require('../src/engine.js');const F=Object.keys(LEADERS);
function duel(x,y,N){let w=0;for(let k=0;k<N;k++){const S=E.newGame(k*77+5,[varDeck(F[k%8]),varDeck(F[(k>>3)%8])],['a','b']);const s=k%2;while(S.phase!='over'){const pi=S.phase=='mull'?(S.p[0].ready?1:0):S.turn;E.act(S,pi,E.quick(S,pi,pi==s?x:y))}w+=S.winner==s?1:S.winner<0?.5:0}return w/N}
let best={...E.Q};const t0=Date.now(),step={l1:4,b1:5,h1:1,l2:4,b2:4,h2:1,cw:2,cc:1.5,sw:2,ld:3,kn:2};
while(Date.now()-t0<+process.env.T*1000){const c={...best};for(const k in c)if(Math.random()<.35)c[k]=+(c[k]+(Math.random()-.5)*2*step[k]).toFixed(1);let r=duel(c,best,240);if(r>.54){r=duel(c,best,700);if(r>.525){best=c;console.log(r.toFixed(3),JSON.stringify(best))}}}
console.log('vs start',duel(best,E.Q,1500).toFixed(3),JSON.stringify(best))