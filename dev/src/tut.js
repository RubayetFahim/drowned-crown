/* ---------- guided tutorial: one real match with fixed cards ---------- */
const TH=['gladiators','charioteers','charioteers','clear-skies','the-senate','storming-party','storming-party','war-galleys','siege-legion','belisarius'],TD=['scipio-africanus','sharpened-blades','legionaries','standard-bearers','storming-party','triumph-of-titus','roman-sentry'];
const BH=['the-light-brigade','grenadiers','heavy-rain','duke-of-wellington','drummer-boy','royal-navy-sailor','longbowmen','longbowmen','hms-victory','fireships-of'],BD=['horatio-nelson','rorke-s-drift','morning-fog','royal-navy-sailor','grenadiers'];
const mine=()=>total(G,0),theirs=()=>total(G,1),inHand=c=>`#hand [data-c="${c}"]`,row=(s,r)=>`.row[data-s="${s}"][data-r="${r}"]`,small=()=>innerWidth<=900||innerHeight<=520;
// one step: h title, t text, on what to point at, and either play / lead / pass (your move), bot (their move), free, or nothing (Next button)
const play=(c,r,x={})=>({play:c,r,on:()=>sel?row(CARDS[c].a=='envoy'?0:1,r):inHand(c),...x}),bot=(c,r)=>({bot:c,r});
const STEPS=[
 {over:1,h:'Welcome, commander',t:'This is a real match, played one step at a time. You lead <b>Rome</b>. Your rival leads <b>Britain</b>. It takes about 6 minutes.'},
 {over:1,h:'Your goal',t:'A match has up to 3 rounds. <b>Win 2 rounds</b> and you win the match. You win a round by having the <b>higher total power</b> on the board when both sides stop.'},
 {over:1,h:'Your opening hand',on:'#ov .grd',t:'These 10 cards must last the <b>whole match</b>. You get only 1 new card before each new round. In a normal match you may swap up to 2 cards here.'},
 {over:1,mull:1,h:'Keep these',on:'#mk',t:'This hand is good. Press <b>Keep this hand</b>.'},
 {h:'The board',on:[row(1,0),row(1,1),row(1,2)],t:'These 3 rows are <b>yours</b>: Infantry, Cavalry and Artillery. Your rival has the same 3 rows above the gold line.'},
 {h:'Reading a card',show:'gladiators',on:()=>small()?'#mob .card':'#pv .card',t:'The big number is <b>power</b>. The small round badge shows <b>which row</b> the card goes in. Below the name you find any special ability.'},
 {...play('gladiators',0),h:'Play your first card',t:()=>sel?'Good. Now tap the <b>glowing row</b>.':'Each turn you play <b>one card</b>. Tap <b>Gladiators</b>.'},
 {h:'Your total',on:'#pm',t:()=>`Gladiators have 5 power, so your total is <b>${mine()}</b>. This panel also shows your cards in hand, cards in your deck, and fallen cards.`},
 bot('the-light-brigade',1),
 {h:'The tide of battle',on:['.td',row(0,1)],t:()=>`The Light Brigade has 5 power, but it counts as <b>6</b>. Why? Each round the tide favours <b>one row</b>, and every unit there gets <b>+1</b>, on both sides. This round it is Cavalry${small()?', the row with the green waves':''}.`},
 {...play('charioteers',1),h:'Use the tide',t:()=>sel?'Place them in the <b>Cavalry</b> row, where the tide helps.':'You have cavalry too. Tap <b>Charioteers</b>.'},
 bot('grenadiers',0),
 {...play('charioteers',1),h:'Kinship',t:()=>sel?'Put them <b>beside the first ones</b>.':'Charioteers have <b>Kinship</b>: +3 for each other copy in the same row. Play the second one and watch both grow.'},
 {h:'Stronger together',on:row(1,1),t:()=>`Each is now 4 power, +3 Kinship, +1 tide = <b>8</b>. You lead <b>${mine()} to ${theirs()}</b>.`},
 bot('heavy-rain'),
 {h:'A storm',on:[row(1,1),row(0,1)],t:()=>`<b>Heavy Rain</b> hit the Cavalry. In a storm, a unit's own power is <b>cut in half</b>, on both sides. You fell to <b>${mine()}</b>. Fog hits Infantry, and snow hits Artillery.`},
 {play:'clear-skies',on:inHand('clear-skies'),h:'End the storm',t:()=>sel?'Tap <b>Clear Skies</b> again to use it.':'Cards with no number are <b>special cards</b>. They do something once and leave. Tap <b>Clear Skies</b>.'},
 bot('duke-of-wellington',0),
 {h:'A General',on:row(0,0),t:()=>`Gold frame means <b>General</b>. Wellington has 11 power, and storms and strikes cannot touch him. (Later you will learn to turn his own army against him.) It is now <b>${mine()} to ${theirs()}</b>.`},
 {lead:1,r:1,on:()=>sel?row(0,1):$('#ul')?'#ul':'#pm .lp',h:'Your leader',t:()=>sel?'Pick the enemy <b>Cavalry</b> row.':$('#ul')?'Caesar destroys the strongest enemy in a row you choose. Press <b>Choose a row</b>.':'Your leader has a power you can use <b>once per match</b>. Tap <b>Julius Caesar</b>.'},
 {bot:'pass'},
 {h:'Your rival passed',on:'#pe',t:()=>`Passing means they play <b>no more cards this round</b>. You lead <b>${mine()} to ${theirs()}</b>.`},
 {pass:1,on:'#pass',h:'Now you pass',t:'You are already winning, so playing more would <b>waste cards</b>. Press the <b>Pass</b> button to end the round.'},
 {h:'Round 1 is yours',on:'#pm .sh',t:'One gold crown: one round won. The board is cleared, and you both drew a card. Britain drew 2, because each army has its own <b>special strength</b>.'},
 {h:'A new tide',on:'.td',t:'In round 2 the tide favours <b>Infantry</b>. You can always see all 3 rounds ahead, so save the right cards.',big:1},
 {...play('the-senate',2),h:'An Envoy',t:()=>sel?'Yes, on <b>their</b> side. Tap the glowing row.':'<b>The Senate</b> is an Envoy. It stands on your <b>enemy\'s side</b> and gives them 4 power, but you <b>draw 2 cards</b>. More cards win matches.'},
 bot('drummer-boy',0),
 {...play('storming-party',0),h:'Call',t:()=>sel?'Place them in your <b>Infantry</b> row.':'<b>Storming Party</b> has <b>Call</b>: play one, and every copy in your hand and deck joins for free.'},
 {h:'Three for one',on:row(1,0),t:()=>`Three units in one turn, and the tide helps each of them. You lead <b>${mine()} to ${theirs()}</b>.`},
 bot('royal-navy-sailor',0),
 {h:'Think ahead',on:['#pm','#pe'],t:()=>`It is <b>${mine()} to ${theirs()}</b>. You could fight on. But you already won a round, so you can <b>afford to lose this one</b>. The cards you keep will decide round 3.`},
 {pass:1,on:'#pass',h:'Lose on purpose',t:'Press <b>Pass</b>. Your rival must now spend another card just to win this round.'},
 bot('longbowmen',2),
 {bot:'pass'},
 {h:'One round each',on:['#pm','#pe'],t:()=>`They won round 2, but look at the cards in hand: you have <b>${G.p[0].hand.length}</b> and they have <b>${G.p[1].hand.length}</b>. Saving cards is how good players win. The loser of a round also moves second.`},
 {h:'The last round',on:'.td',big:1,t:'Whoever wins this one wins the match. Now the tide favours <b>Artillery</b>, and you saved your best artillery for it.'},
 bot('hms-victory',2),
 {...play('war-galleys',2),h:'Answer them',t:()=>sel?'Into your <b>Artillery</b> row.':'Ships go in the Artillery row. Play your <b>War Galleys</b>.'},
 bot('longbowmen',2),
 {...play('siege-legion',2),h:'Purge',t:()=>sel?'Place it <b>facing</b> their Artillery.':()=>0},
 {h:'Direct hit',on:row(0,2),t:()=>`HMS Victory is gone. You lead <b>${mine()} to ${theirs()}</b>. Be careful: your rival can have Purge cards too.`},
 bot('fireships-of',2),
 {h:'They hit back',on:row(1,2),t:'Their Fireships burned your War Galleys. But this is <b>Rome\'s special strength</b>: your first unit destroyed each round is replaced by a <b>Fresh Cohort</b>.'},
 {play:'belisarius',r:2,over:1,on:()=>$('#ov').classList.contains('on')?'#ov [data-pick] .card':sel?row(1,2):inHand('belisarius'),h:'Bring them back',t:()=>$('#ov').classList.contains('on')?'Choose the <b>War Galleys</b>.':sel?'Place him in your <b>Artillery</b> row.':'<b>Belisarius</b> is a General with <b>Mend</b>: he returns a fallen unit to the board. Play him.'},
 bot('horatio-nelson',2),
 {h:'One last trick: the ambush',on:'#amb',t:'Once per round you may lay a unit <b>face down</b> with this button. Your rival sees only a hooded card and must guess. It is turned over when the round ends. Nothing can touch it before that.'},
 {h:'You are ready',on:'#hand',t:()=>`You lead <b>${mine()} to ${theirs()}</b> and hold 4 cards. Now <b>finish the match yourself</b>. Tip: Scipio is worth 11, and storms cannot touch him. If your rival passes while you lead, pass too.`},
 {free:1}
];
STEPS.find(s=>s.h=='Purge').t=()=>sel?'Place it <b>facing</b> their Artillery.':`<b>Siege Legion</b> has <b>Purge</b>: if the enemy row facing it totals 10 or more, it destroys the strongest unit there. Their Artillery totals <b>${rowSum(G,1,2)}</b>. Play it.`;
const NTALK=STEPS.filter(s=>s.h).length;
function tutorial(){if(NET)closeNet();const d={f:'rome',l:0,noScout:1,c:[...TH,...TD]},e={f:'britain',l:0,c:[...BH,...BD]};begin(1,[d,e],[myName()=='Player'?'You':myName(),'The Rival'],0,'tut');TUT={i:0};
 const fix=(p,h,k)=>{const a=[...p.hand,...p.deck],t=c=>a.splice(a.findIndex(x=>x.c==c),1)[0];p.hand=h.map(t);p.deck=k.map(t)};fix(G.p[0],TH,TD);fix(G.p[1],BH,BD);TUT.deck=[TD,BD];G.tide=[1,0,2];G.turn=0;G.p[1].ready=true;render();mulligan();$('#coach').classList.add('on');clearInterval(tutorial.iv);tutorial.iv=setInterval(coachMove,120);tutShow()}
function tutEnd(){if(!TUT)return;TUT=null;clearInterval(tutorial.iv);$('#coach').classList.remove('on');$('#spot').classList.remove('on')}
const step=()=>TUT&&STEPS[TUT.i],myStep=s=>s&&(s.play||s.lead||s.pass||s.free);
// which of the legal moves the current step allows
function tutOK(a){const s=step();if(!s)return false;if(s.free)return true;if(s.pass)return a.t=='pass';if(s.lead)return a.t=='lead'&&a.r==s.r;if(!s.play||a.t!='play')return false;const x=G.p[0].hand.find(h=>h.u==a.u);if(!x||x.c!=s.play||s.r!=null&&a.r!=s.r)return false;return a.tu==null||G.p[0].grave.some(y=>y.u==a.tu&&y.c=='war-galleys')}
function tutNope(){const c=$('#coach');SFX.pick();c.classList.remove('no');void c.offsetWidth;c.classList.add('no')}
function tutNext(){if(!TUT)return;const s=step();if(G.phase=='over')return;if(s.free){if(G.turn==1&&!G.p[1].pass)setTimeout(async()=>{if(TUT&&G.phase=='play'&&G.turn==1){await enqueue(1,botMove(G,1));tutNext()}},800*SPD());else tutShow();return}TUT.i++;tutShow()}
function tutShow(){const s=step(),t=TUT;if(!s)return;TUT.txt=null;if(s.bot){$('#coach').classList.add('hide');coachMove();setTimeout(async()=>{if(TUT!=t)return;const a=s.bot=='pass'?{t:'pass'}:legal(G,1).find(a=>a.t=='play'&&G.p[1].hand.find(h=>h.u==a.u).c==s.bot&&(s.r==null||a.r==s.r));await enqueue(1,a);if(TUT==t)tutNext()},500*SPD());return}
 $('#coach').classList.remove('hide');if(s.show)preview(s.show);else if(!s.free)render();if(s.free){$('#coach').classList.add('hide')}else{snd('say',{v:.5});const n=$('#cnx');coachMove();if(n&&n.offsetParent)n.focus({preventScroll:true})}}
async function tutAct(a){const t=TUT;$('#coach').classList.add('hide');if(a.t=='mull')a={t:'mull',s:[]};await enqueue(0,a);if(TUT!=t)return;if(a.t=='mull'){for(const i of[0,1]){const p=G.p[i],b=p.deck;p.deck=TUT.deck[i].map(c=>b.splice(b.findIndex(x=>x.c==c),1)[0])}render()}tutNext()}
// keep the bubble next to the thing it talks about, and out of its way
function coachMove(){const s=step(),c=$('#coach'),sp=$('#spot');if(!s||SCREEN!='match'){sp.classList.remove('on');return}
 const ov=$('#ov').classList.contains('on'),hid=c.classList.contains('hide')||ov&&!s.over&&!(s.lead&&$('#ul'));c.classList.toggle('off',hid);if(hid||busy&&!s.over){sp.classList.remove('on');return}
 const t=typeof s.t=='function'?s.t():s.t,k=STEPS.slice(0,TUT.i+1).filter(x=>x.h).length,key=TUT.i+t;if(TUT.txt!=key){TUT.txt=key;c.innerHTML=`<div class="cb"><i style="width:${k/NTALK*100}%"></i></div><h3>${s.h}</h3><p>${t}</p><div class="cf"><button class="cq" id="cqt">Leave tutorial</button><span>${k} of ${NTALK}</span>${myStep(s)||s.mull?'<b class="you">Your move</b>':'<button class="b f" id="cnx">Next</button>'}</div>`}
 const W=innerWidth,H=innerHeight,p=5;document.querySelectorAll('#hand .tc').forEach(e=>e.classList.remove('tc'));if(s.play&&!sel){const e=$(inHand(s.play));if(e)e.classList.add('tc')}
 let on=typeof s.on=='function'?s.on():s.on;on=on?[].concat(on):[];const R=on.flatMap(q=>[...document.querySelectorAll(q)].slice(0,s.play&&!sel?1:9)).map(e=>e.getBoundingClientRect()).filter(r=>r.width);
 sp.classList.toggle('on',!!R.length);const SH=R.length?`<path fill="#050304" fill-opacity="${myStep(s)?.38:.6}" fill-rule="evenodd" d="M0 0H${W}V${H}H0Z${R.map(r=>`M${r.x-p} ${r.y-p}h${r.width+2*p}v${r.height+2*p}h${-r.width-2*p}Z`).join('')}"/>${R.map(r=>`<rect x="${r.x-p}" y="${r.y-p}" width="${r.width+2*p}" height="${r.height+2*p}" rx="8"/>`).join('')}`:'';if(sp._h!=SH){sp.innerHTML=SH;sp._h=SH}
 const w=c.offsetWidth,h=c.offsetHeight,g=16;let x=(W-w)/2,y=(H-h)/2;if(R.length){const a=Math.min(...R.map(r=>r.x)),b=Math.max(...R.map(r=>r.right)),u=Math.min(...R.map(r=>r.y)),d=Math.max(...R.map(r=>r.bottom)),mx=(a+b)/2-w/2,my=(u+d)/2-h/2,cl=(v,m)=>Math.max(8,Math.min(m,v));
  const o=[...(myStep(s)?[[mx,u-h-g]]:[]),[b+g,my],[a-w-g,my],[mx,u-h-g],[mx,d+g],[mx,8],[mx,H-h-8]].map(([X,Y])=>[cl(X,W-w-8),cl(Y,H-h-8)]);let best=1e9;for(const[X,Y]of o){const hit=R.reduce((s,r)=>s+Math.max(0,Math.min(X+w,r.right+p)-Math.max(X,r.x-p))*Math.max(0,Math.min(Y+h,r.bottom+p)-Math.max(Y,r.y-p)),0);if(hit<best-1){best=hit;[x,y]=[X,Y]}}}
 c.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px)`}
$('#coach').onclick=e=>{if(e.target.id=='cnx'){TUT.i++;tutShow()}else if(e.target.id=='cqt'){tutEnd();unover();G=null;show('title')}};
function tutFinish(){const w=G.winner==0;if(w)store.set('tut',1);w?SFX.victory():SFX.defeat();tutEnd();over(`<h2>${w?'You did it!':'So close'}</h2><p>${w?'You won your first match, and you now know everything you need to play.':'Your rival took the last round. You know all the rules now, so the next match is yours.'}</p><div class="how"><p><b>Win 2 of 3 rounds</b> with the higher total.</p><p><b>Follow the tide.</b> The favoured row gives +1 to each unit.</p><p><b>Save cards.</b> Pass when you are safely ahead, or when a round costs too much.</p><p><b>Read abilities.</b> Kinship, Call and Purge win games when used at the right moment.</p><p><b>Generals</b> ignore storms and strikes. Beware of <b>doubt</b>: it halves them. A Bodyguard in the row, or Pay the Army, keeps the army loyal.</p><p><b>Lay an ambush</b> when the score is close. Your rival cannot count what they cannot see.</p><p><b>Your leader</b> works once. Do not forget it.</p></div><div class="bar"><button class="b f" id="tp1">Play the computer</button><button class="b g" id="tp2">Build a deck</button><button class="b g" id="tp3">Repeat tutorial</button><button class="b g" id="tp4">Title screen</button></div>`);
 store.set('tut',1);tutBtn();const go=f=>()=>{unover();G=null;show('title');f()};$('#tp1').onclick=go(()=>$('#prac').click());$('#tp2').onclick=go(()=>$('#deckb').click());$('#tp3').onclick=go(tutorial);$('#tp4').onclick=go(()=>0)}
function tutBtn(){const n=!store.get('tut',0);$('#tutb').textContent=n?'New here? Play the tutorial':'Tutorial';$('#tutb').classList.toggle('new',n)}
$('#tutb').onclick=tutorial;tutBtn();document.addEventListener('click',e=>{if(e.target.id=='tutr'){unover();tutorial()}});
