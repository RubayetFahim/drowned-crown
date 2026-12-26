// THE DROWNED CROWN - original card set. name|rows|power|ability|copies|icon|flavour   (rows: 0 Bank, 1 Boats, 2 Heights; * = champion)
const FACTIONS={
 lantern:{name:'Lantern Court',col:'#e8622c',sky:['#35172f','#b23a26','#f2a04a'],icon:'lantern-flame',passive:'Lamplight: the first unit you play each round gets +2.',blurb:'River-city guilds who fight in close ranks and never let a light go out.'},
 tide:{name:'Tidebrood',col:'#23a79c',sky:['#07283a','#15747c','#8fd8c0'],icon:'giant-squid',passive:'High Water: the tide gives your units +2 instead of +1.',blurb:'Shell, tooth and undertow. They follow the tide and drag boats down.'},
 root:{name:'Rootkin',col:'#8aa336',sky:['#16241a','#4f6a26','#d8c65a'],icon:'plant-roots',passive:'Regrowth: from round 2, a 4-power Sapling rises in the tide row.',blurb:'Beasts and old spirits of the mangrove. Slow to anger, hard to clear.'},
 choir:{name:'Ashen Choir',col:'#c84a6c',sky:['#1f1426','#6b3355','#dfb9ae'],icon:'candle-skull',passive:'Unquiet: your first unit destroyed each round leaves a 6-power Shade.',blurb:'The unburied dead, singing. Every loss makes the song louder.'},
 any:{name:'Free Folk',col:'#d5a03a',sky:['#1c2745','#50608a','#f0c878'],icon:'wood-canoe',passive:'',blurb:'Fits in any deck.'}
};
const ABIL={
 kin:['Kinship','+3 for each other copy of this card in the row.','family-tree'],
 envoy:['Envoy','Deploys on the enemy side. You draw 2 cards.','shaking-hands'],
 call:['Call','Also deploys every copy from your hand and deck.','ringing-bell'],
 mend:['Mend','Return a fallen unit of yours to the board.','healing'],
 rally:['Rally','+1 to every other unit in the row.','knight-banner'],
 strike:['Strike','Deals 4 damage to the strongest enemy in the facing row.','thrown-spear'],
 purge:['Purge','If the facing row totals 10 or more, destroys its strongest unit.','fire-zone'],
 roam:['Roamer','Can be played in any row.','back-forth'],
 swell:['Swell','+1 at the start of each of your turns.','big-wave'],
 legacy:['Legacy','When the round ends, leaves a 5-power Relic for the next one.','grave-flowers'],
 ward:['Ward','Ignores storms and the first damage or destruction.','shield-reflect'],
 wake:['Wake','+4 if played into the tide row.','wave-strike']
};
const RAW={
lantern:`
Julius Caesar|0|11*||1|h_caesar|Roman general who crossed the Rubicon and ended a republic.
Napoleon Bonaparte|2|9*||1|h_napoleon|Artillery officer who became Emperor of the French.
Joan of Arc|0|8*|rally|1|h_joan|A farmer's daughter who broke the siege of Orleans at seventeen.
Elizabeth I|2|7*|envoy|1|h_elizabeth|Queen of England for 44 years. Her fleet faced the Armada.
Ysra, Sworn Regent|0|8||1|joan2|She kissed the blade and kept the oath.
Dorrin Halfmast|1|7||1|captain|Lost the ship. Kept the coat.
The Wickmother|2|6|rally|1|wick|Every flame in the city is her child.
Lady of the Slow Boat|1|5|mend|1|calla|She drifts to wherever the wounded are.
Quay Musketeer|0|3|kin|3|halberd|Stand close. Closer.
Guild Rower|1|4|kin|3|rower|One oar, one song, no hurry.
Carpet Courier|012|3|roam|2|carpet|Late only once. The wind was sorry.
Toll Captain|0|5|envoy|1|toll|Takes your coin, counts your men.
Silk Envoy|1|4|envoy|1|scribe|Writes your secrets in a lovely hand.
Canal Alchemist|2|5|mend|1|alch|Smells terrible. Works fine.
Fire Ships|1|6|purge|1|fires|Lit at dusk, aimed at pride.
Drummer Boy|0|3|rally|2|drum|The line holds while he plays.
Night Watch|0|5|call|2|watch|One whistle brings the whole street.
Gate Garrison|2|6|strike|2|gate|The gate has never once been polite.
Palace Guard|0|7||1|guard|Nobody passes twice.
City Archer|2|5||2|archer|Reads the wind, then ruins your day.
Lantern Fleet|1|2|call|3|venice|From far away it looks like sunrise.
Knight of the Quay|0|6|ward|1|knight|Distracted, but still in armour.
Festival Crowd|1|6|rally|1|fest|Loud on purpose.
Night Forge|2|7||1|forge|Tomorrow's swords, still orange.
Harbour Lookout|2|4|swell|1|harbour|The longer she watches, the more she knows.
Old Comrades|0|6|legacy|1|cossack|They wrote the enemy a very rude letter.`,
tide:`
Horatio Nelson|1|11*||1|h_nelson|The admiral who won Trafalgar and did not live to see its evening.
Cleopatra|2|10*||1|h_cleo|Last ruler of Ptolemaic Egypt, and mistress of its fleet.
Blackbeard|1|8*|strike|1|h_teach|Edward Teach, terror of the Atlantic coast for two short years.
Leif Erikson|012|8*|roam|1|h_leif|Norse sailor who reached North America about the year 1000.
The Undertow Queen|1|8||1|mermaid|She has never once raised her voice.
Old Grandfather Claw|0|8||1|claw|Older than the coast he walks on.
Watcher in the Pond|1|6|strike|1|pond|Two eyes. No ripples.
Glass Oracle|2|5|envoy|1|sipho|Predicts everything. Warns nobody.
Drowned Warriors|0|5|kin|3|seabed|Still holding formation.
Painted Shoal|1|2|call|3|shoal|One fish is lunch. This is not one fish.
Frog Scouts|012|4|roam|2|frogs|Land, water, your tent.
Pond Horse|1|6|wake|2|whitehorse|Do not climb on. Everyone climbs on.
Tide Priestess|2|4|rally|1|circe|Pours the sea back, one bowl at a time.
Shark of the Narrows|1|7|wake|1|shark|It heard you splash.
Ink Diplomat|1|5|envoy|1|octo|Signs with eight pens.
Shell Healers|2|4|mend|1|turtles|Slow medicine is still medicine.
Sea Serpent|1|5|strike|2|serpent|The captain logged it. Nobody believed him.
Shellback Guard|0|5|ward|2|shell|Moves the border one step a year.
Ninth Swell|2|3|swell|2|wave9|Count the first eight. Then hold on.
Swan Wife|1|7||2|swan|Lovely, until she is not.
Reef Breaker|0|6|purge|1|whale|Harbours are only suggestions.
Kraken|1|6|legacy|1|kraken|What sinks stays useful.
Boarding Party|2|8||2|galleon|Small boat. Big plans.
Horses of the Surf|0|5||2|surf|You hear hooves, then foam.
Breaking Wave|012|5|roam|1|great|Wherever you stood, it was coming.
Old Man of the Weir|1|3|mend|1|weir|Croaks. Someone always answers.`,
root:`
Genghis Khan|0|11*||1|h_genghis|United the Mongol tribes and built an empire on horseback.
Tipu Sultan|2|10*||1|h_tipu|The Tiger of Mysore, who met armies with war rockets.
Boudica|0|8*|rally|1|h_boudica|Queen of the Iceni, who led Britain's revolt against Rome.
Hannibal Barca|0|8*|purge|1|h_hannibal|Took war elephants over the Alps to reach Rome's door.
The Old Ones|2|8||1|trolls|They remember when the hills were soft.
The Antler King|0|8||1|stag|Crowned every spring, whether he likes it or not.
Rukh, Marsh Tiger|0|7|purge|1|tiger|The reeds go quiet out of respect.
Heron Who Waits|1|5|strike|1|heron|It has all day. You do not.
Hill Trolls|0|4|kin|3|hill|They only came to look. Mostly.
River Otters|1|4|kin|2|otter|They share everything except the fish.
Macaque Thief|012|3|envoy|2|macaque|Flowers for you. Your keys for him.
Wild Boar|0|6||2|boar|Has one idea. It is forward.
Walking Tree|2|2|swell|3|vine|Yesterday it was further away.
Red Foxes|2|2|call|3|fox|You saw one. There were three.
Eagle Matron|2|5|rally|1|eagle|Counts her young by the sound of wings.
Girl by the Pool|1|4|mend|1|pool|Sings, and things come back.
Snake Charmer|1|6|strike|1|snake|The flute is for you. The rest is for them.
Forest Troll|0|5|ward|2|troll|You have been standing on him.
The Shaggy Piper|0|4|rally|1|pan|The forest keeps his time.
Marsh Buffalo|1|7||2|buffalo|Pulls the plough. Or the gate.
The Oldest Oak|2|8||1|oak|Took a century to stand up.
Quiet Grove|0|3|legacy|2|birch|Bury a seed and see.
Roe Deer|012|5|roam|2|deer|Startles beautifully.
Old Lion|1|5|wake|1|lion|Not asleep.
Jungle Ambush|2|6|purge|1|jungle|The leaves had stripes.
Bear Family|0|6||1|bears|The small ones are the problem.`,
choir:`
Ivan the Terrible|2|11*||1|h_ivan|First Tsar of Russia, feared most by those nearest to him.
Attila the Hun|0|10*||1|h_attila|Rome paid him in gold to stay away. He came anyway.
Vlad the Impaler|0|9*|strike|1|h_vlad|Prince of Wallachia whose name later fed the vampire legends.
Grigori Rasputin|2|7*|mend|1|h_rasputin|Siberian mystic at the last Tsar's court. Famously hard to kill.
Angel of the Graves|2|8||1|angel|Green light in her hand. She came for one.
The Stone Widow|0|7|strike|1|medusa|Look away. You will not.
Bells of the Lost Abbey|2|6|mend|1|abbey|They ring. The wrong people get up.
Ferry to the Isle|1|8||1|isle|One way. Exact change.
Skull Choir|0|4|kin|3|skulls|Harmony comes easily to the dead.
Bone Rattler|0|3|call|3|rattle|Shake one, wake all.
Pale Procession|1|4|kin|2|wangel|Nobody asks what happened to her.
Moon Wisp|012|3|roam|2|moon|Follow it once.
The Sad Jester|0|5|envoy|1|jester|He read the news before the king did.
Death's Fiddler|2|3|envoy|1|fiddler|Plays right behind your ear.
Garden Keepers|0|4|mend|2|garden|They water everything that was ever loved.
Bats of Bad Sleep|2|5||2|bats|They come when reason naps.
Funeral Ship|1|5|legacy|2|pyre|Burns down to something useful.
Crow Parliament|2|6||2|crows|The vote was unanimous. It was you.
The Grim Knight|2|5|strike|1|grim|His company never leaves him.
Winter Wolves|0|7||1|wolves|They fetch. Not sticks.
Salt Witch|1|5|purge|1|witch|Draws a line. Nothing crosses it.
The Fallen Host|1|6|wake|2|fallen|Orders were to hold the ford.
Robed Enchantress|2|4|rally|1|robed|Every thread is a spell.
Candle Ghost|0|6|ward|1|flea|Blow it out. It lights again.
Growing Nightmare|2|3|swell|2|mare|It sits a little heavier each night.
Plague Rider|0|6||1|plague|The street was full this morning.
The Beaked Doctor|1|4|mend|1|beak|The cure is worse, but quicker.`,
any:`
Alexander the Great|0|10*||1|h_alex|Ruled from Greece to the Indus before he was thirty-three.
Saladin|0|9*||1|h_saladin|Sultan who retook Jerusalem and was praised by his own enemies.
Rani Lakshmibai|012|8*|roam|1|h_laksh|Queen of Jhansi, who rode into battle in 1858.
Mehmed the Conqueror|2|7*|purge|1|h_mehmed|Took Constantinople at twenty-one with giant cannon.
The Wolf Rider|012|6|roam|1|wolfr|Stole a horse, lost a horse, gained a wolf.
Tobin in the Fog|1|7||1|boat|Rows home by memory.
The Storm Rider|0|5|purge|1|valk|Arrives slightly before the thunder.
Three Old Riders|0|8||1|three|Retired twice. Bored both times.
Rice Farmer|0|3|kin|3|sower|Ask them who feeds the army.
River Trader|1|4|envoy|1|trader|Buys from both sides, sells to both sides.
Street Conjurer|012|4|roam|1|conj|Nobody watches the other hand.
Village Cook|0|3|rally|2|cook|Morale is mostly eggs.
Lighthouse Keeper|2|5|ward|1|light|Has not blinked since spring.
Long Road Walker|0|5|swell|1|walker|Walks slowly, arrives anyway.
Desert Riders|1|4|call|2|riders|First dust, then noise, then them.
Hired Blade|0|6||2|blade|Loyal until lunch.
The Giant|2|7||1|giant|Half the army ran from his back.
Old Stone Bridge|1|5|legacy|1|bridge|Someone always rebuilds it.
War Elephants|0|8||1|ele|They remember you.
Cavalry Charge|2|3|strike|2|charge|Too late to turn. For anyone.`};
const SPECIAL=`
River Fog|fog|3|fog|A storm on the Bank. Units there on both sides are halved.|fog
Squall|squall|3|heavy-rain|A storm on the Boats. Units there on both sides are halved.|squall
Deep Snow|hail|3|ice-spear|A storm on the Heights. Units there on both sides are halved.|snow
Monsoon|monsoon|1|tornado|Storms on the Bank and the Boats together.|monsoon
Clear Skies|clear|3|sunrise|Ends every storm.|sunset
War Drums|drum|3|drum|+3 to every unit in one of your rows this round.|march
Wildfire|wildfire|2|wildfires|Destroys the strongest unit on the board. Ties all burn, yours too.|burning
Mirage|double|3|back-forth|Take one of your units on the board back into your hand.|mirage
Lightning|bolt|2|heavy-lightning|Deals 6 damage to one enemy unit.|hunt
Healing Tea|kit|1|camp-cooking-pot|Return a fallen unit of yours to the board.|tea
Turn the Tide|turn|2|wave-crest|Move the tide to another row for this round.|ninth`;
const LEADERS={
 lantern:[['The Red Sentinel','sentry','drum','Sound War Drums in a row of yours.','row'],['Harbourmaster Quill','plume','draw2','Draw 2 cards.'],['The Lamplighter','lamp','light','End every storm. Your units in the tide row get +2.']],
 tide:[['The Sea Court','triumph','turn','Move the tide to another row for this round.','tide'],['The Weed Baron','seathing','surge','Deal 3 damage to every enemy in the tide row.'],['Siren Matriarch','siren','lure','The weakest enemy unit joins your side.']],
 root:[['Girl of the Dark Tarn','tarn','dig','Return your strongest fallen unit to your hand.'],['Horn of the Herd','stag2','herd','Your units on the Bank get +2.'],['The Seedkeeper','beguile','seed','A 3-power Sprout rises in each of your rows.']],
 choir:[['The Red Reaper','scythe','gloom','Storms cover all three rows.'],['Lady Emberveil','medea','pyre','Destroy the strongest enemy in a row you choose.','erow'],['Keeper of Names','pipe','names','See 3 cards in the enemy hand and draw 1.']]
};
const TOKENS={sapling:['Sapling',4,'root','oldtree'],sprout:['Sprout',3,'root','pines'],shade:['Shade',6,'choir','nokk'],relic:['Relic',5,'any','ruin']};
const ROWN=['Bank','Boats','Heights'];
const CARDS={},POOL=[];
const slug=s=>s.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'');
for(const f in RAW)for(const l of RAW[f].trim().split('\n')){const[n,r,p,a,c,i,t]=l.split('|');const id=slug(n);
 CARDS[id]={id,n,f,r:[...r].map(Number),p:parseInt(p),champ:p.includes('*'),a,c:+c,i:FACTIONS[f].icon,k2:i,t,unit:true};POOL.push(id)}
for(const l of SPECIAL.trim().split('\n')){const[n,k,c,i,t,k2]=l.split('|');const id=slug(n);CARDS[id]={id,n,f:'any',k,c:+c,i,t,k2,unit:false};POOL.push(id)}
for(const k in TOKENS){const[n,p,f,i]=TOKENS[k];CARDS[k]={id:k,n,f,p,i:FACTIONS[f].icon,k2:i,r:[0,1,2],a:'',unit:true,token:true,c:0,t:'Fades when the round ends.'}}
function deckProblem(d){if(!d||!FACTIONS[d.f]||d.f=='any'||!LEADERS[d.f][d.l]||!Array.isArray(d.c)||d.c.length>60)return'Not a valid deck';
 const n={};let u=0,s=0;for(const id of d.c){const c=Object.hasOwn(CARDS,id)&&CARDS[id];if(!c||c.token||(c.f!='any'&&c.f!=d.f))return'Card does not belong in this deck';n[id]=(n[id]||0)+1;if(n[id]>c.c)return'Too many copies of '+c.n;c.unit?u++:s++}
 if(u<22)return`Add ${22-u} more unit${u==21?'':'s'} (22 needed)`;if(s>10)return`Remove ${s-10} special${s==11?'':'s'} (10 allowed)`;return''}
function autoDeck(f){const w=c=>c.p+(c.champ?3:0)+({envoy:6,mend:5,kin:4,call:4,strike:3,purge:3,rally:2,swell:2,legacy:3,wake:2,ward:1,roam:1}[c.a]||0)+(c.f==f?1.5:0);
 const u=POOL.map(i=>CARDS[i]).filter(c=>c.unit&&(c.f==f||c.f=='any')).sort((a,b)=>w(b)-w(a));const c=[];for(const x of u){if(c.length>=24)break;for(let i=0;i<x.c;i++)c.push(x.id)}
 return{f,l:0,c:[...c,'war-drums','lightning','clear-skies','mirage','wildfire','river-fog']}}
if(typeof module!='undefined')module.exports={FACTIONS,ABIL,LEADERS,TOKENS,ROWN,CARDS,POOL,deckProblem,autoDeck,SPECIAL};
