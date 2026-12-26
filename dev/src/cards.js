// THE DROWNED CROWN - original card set. name|rows|power|ability|copies|icon|flavour   (rows: 0 Infantry, 1 Cavalry, 2 Artillery; * = champion)
const FACTIONS={
 rome:{name:'Rome',col:'#c0392b',icon:'laurel-crown',passive:'Fresh Cohorts: your first unit destroyed each round is replaced by a 6-power Cohort.',blurb:'Discipline over glory. Rome loses battles, never its nerve.'},
 mongol:{name:'Mongol Empire',col:'#2f9e94',icon:'horse-head',passive:'Speed of the Steppe: the tide of battle gives your units +2 instead of +1.',blurb:'The largest land empire in history, won from the saddle.'},
 mughal:{name:'Mughal Empire',col:'#7f9a2e',icon:'elephant',passive:'Royal Elephants: from round 2, a 4-power Elephant joins the favoured row.',blurb:'Gunpowder, elephants and gardens, from Kabul to Bengal.'},
 france:{name:'France',col:'#3f6fc4',icon:'fleur-de-lys',passive:'Elan: the first unit you play each round gets +2.',blurb:'Kings, a Cardinal and an Emperor, with marshals to match.'},
 any:{name:'Legends and Common Folk',col:'#d5a03a',icon:'crown',passive:'',blurb:'Fits in any army.'}
};
const ABIL={
 kin:['Kinship','+3 for each other copy of this card in the row.','family-tree'],
 envoy:['Envoy','Deploys on the enemy side. You draw 2 cards.','shaking-hands'],
 call:['Call','Also deploys every copy from your hand and deck.','ringing-bell'],
 mend:['Mend','Return a fallen unit of yours to the board.','healing'],
 rally:['Rally','+1 to every other unit in the row.','knight-banner'],
 strike:['Strike','Deals 4 damage to the strongest enemy in the facing row.','thrown-spear'],
 purge:['Purge','If the facing row totals 10+, destroys its strongest unit.','fire-zone'],
 roam:['Roamer','Can be played in any row.','back-forth'],
 swell:['Swell','+1 at the start of each of your turns.','big-wave'],
 legacy:['Legacy','When the round ends, leaves 5-power Veterans for the next one.','grave-flowers'],
 ward:['Ward','Ignores storms and the first damage or destruction.','shield-reflect'],
 wake:['Wake','+4 if played into the favoured row.','wave-strike']
};
const RAW={
rome:`
Scipio Africanus|0|11*||1|scipio3|The general who beat Hannibal at Zama.
Mark Antony|1|10*||1|antony0|Caesar's right hand, then Cleopatra's ally.
Gaius Marius|0|9*|strike|1|marius|Seven times consul, and maker of the professional legion.
Marcus Agrippa|1|8*|rally|1|agrippa|The commander behind Augustus's victory at Actium.
Belisarius|2|7*|mend|1|belis0|Retook Rome itself for the eastern empire.
Cincinnatus|0|7||1|cincin5|Left his plough to lead Rome, then went home to it.
Horatius at the Bridge|0|5|ward|1|horat0|One man, one bridge, one enemy army.
Sworn Brothers|0|4|kin|3|horatii0|Three swords, one oath.
Gladiators|0|6||2|gladi1|They have been fighting for their lives for years.
Standard Bearers|0|3|rally|2|triumph6|Lose the eagle and you lose your honour.
Charioteers|1|4|kin|3|chariot0|Turning is optional. Speed is not.
The Senate|2|4|envoy|1|senate1|Speeches first. Knives later.
Siege Legion|2|6|purge|1|siege0|If the wall is high, Rome builds a higher ramp.
Sentry of Pompeii|0|5|ward|2|pomp0|Nobody told him he could leave.
Varus's Lost Legion|0|5|legacy|1|teuto0|Three legions marched into the Teutoburg forest.
War Galleys|2|7||2|actium0|Built to ram, crewed to board.
The Colosseum|2|3|swell|2|vest5|The longer the games go on, the louder the crowd.
Storming Party|0|3|call|3|carthage|Up the ladders at New Carthage.`,
mongol:`
Hulagu Khan|0|11*||1|hulagu4|Grandson of Genghis, who took Baghdad in 1258.
Batu Khan|1|10*||1|batu1|Led the Mongol armies into Russia and Hungary.
Timur|2|9*|purge|1|timur1|A later conqueror who claimed the Mongol legacy.
Empress Chabi|2|7*|envoy|1|chabi1|Kublai's wife and one of his most trusted advisers.
Subutai's Riders|1|8||1|jebe0|Subutai planned wars across thousands of miles.
Jebe's Vanguard|1|6|strike|2|jebe1|Jebe means arrow. The name fits.
Horse Archers|1|5|kin|3|jebe2|They shoot best while riding away.
Foot Archers|0|5|kin|2|invas0|Their arrows reached the samurai before their swords did.
Wall Breakers|2|6|purge|1|mong10|The city had very good walls.
Counterweight Crew|2|6|strike|2|mong40|Engineers from Persia and China, working for the Khan.
Steppe Hunter|012|5|roam|2|kubhunt1|Practice for war, and also dinner.
Spare Horses|1|3|swell|2|horses2|Each rider brought several.
White Horse Riders|1|6|wake|2|horses1|First to arrive where the battle turns.
The Khan's Groom|0|4|mend|1|horses4|He knows every horse and most of the wounds.
Captive Caliph|0|5|envoy|1|hulagu5|Brought before the Khan to answer questions.
Assault on Alamut|0|6||2|hulagu6|The fortress was said to be impossible to take.
Raiders of Suzdal|0|3|call|3|batu0|Smoke first. Then hooves.
Steppe Camp|2|5|legacy|1|mong70|Packed up in an hour, somewhere new by night.
Timur's Guard|0|6|ward|1|timur5|They stood beside him at Ankara.`,
mughal:`
Raja Man Singh|1|11*||1|mansingh1|Akbar's most trusted general, who governed Bengal.
Aurangzeb|1|10*||1|aurang4|Commanded armies for decades before and after taking the throne.
Mir Jumla|2|9*|strike|1|mirjumla0|Governor of Bengal who marched into Assam.
Shaista Khan|0|8*|rally|1|shaista3|Governor of Bengal who took Chittagong in 1666.
Nur Jahan|2|7*|envoy|1|nurj0|Empress, politician and a famously good shot.
Asaf Khan|0|7||1|asaf0|Grand vizier, and the father of Mumtaz Mahal.
Khan-i-Khanan|0|5|mend|1|rahim0|Abdul Rahim: general, poet and patron.
Khan Alam|012|4|roam|1|mug60|Falconer and ambassador to Persia.
Battle Elephants|1|7||1|mug42|Best viewed from far away.
Hawai the Elephant|1|6|wake|1|akb42|Akbar rode him across a bridge of boats.
Camel Drums|1|3|rally|2|camel1|You hear them long before you see them.
Royal Hunters|012|5|roam|2|cheetah3|The hunt was army training in disguise.
Mughal Horsemen|1|4|kin|3|mughcav0|A good horse is worth more than a good house.
Matchlock Men|0|3|kin|3|mugharch0|Slow to load. Hard to argue with.
Panipat Veterans|0|4|call|2|panipat0|They won in 1526 against far greater numbers.
Mine at Chittor|2|6|purge|1|chittor0|The tunnel took weeks. The rest took a second.
Guns of Daulatabad|2|5|strike|2|mug20|The hill fort held for months, not forever.
Garden of Fidelity|2|4|legacy|2|mug52|Babur planted gardens wherever he conquered.
River Fleet|2|7||2|boats0|In Bengal, the roads are made of water.
Lady with a Hawk|1|3|swell|1|mug93|Patient. So is the hawk.`,
france:`
Louis-Nicolas Davout|0|11*||1|davout0|The Iron Marshal, famous for strict discipline.
Joachim Murat|1|10*||1|murat6|Cavalry commander, and later King of Naples.
Michel Ney|0|9*|strike|1|ney2|Napoleon called him the bravest of the brave.
Joan of Arc|0|8*|rally|1|h_joan|A farmer's daughter who broke the siege of Orleans.
General Dumas|012|7*|roam|1|dumas1|Born enslaved, he rose to command an army.
Marshal Turenne|1|6||1|turenne1|Louis XIV's finest general.
Marshal Massena|2|6||1|massena0|Held Genoa until the food ran out.
Lafayette|0|5|envoy|1|lafay0|Fought in two revolutions on two continents.
Empress Josephine|2|4|envoy|1|joseph0|Everyone told her everything.
The Old Guard|0|5|ward|2|guard6|They grumbled, and they never ran.
Guard Grenadiers|0|4|kin|3|guard3|The hats add a foot. The rest is real.
Cuirassiers|1|4|kin|3|cuir1|Steel breastplate, very large horse.
Charging Chasseur|1|6|wake|2|charg0|Already halfway there.
Wounded Cuirassier|1|5|legacy|1|wounded0|Leaving the field, not the war.
Hussars|1|4|call|2|hussar0|First in, loudest out.
The Last Cartridges|0|5|strike|1|lastc0|They counted every shot.
Horse Grenadiers|1|6||1|artil3|They sat under cannon fire at Eylau, waiting to charge.
War Balloon|2|3|swell|2|ballo0|Used at Fleurus in 1794 to watch the enemy.
Cantiniere|0|4|mend|1|cantin0|Brandy, bandages and no nonsense.
Young Drummer|0|3|rally|1|drummer0|The line walks at his speed.
Oath to the Eagles|2|4|rally|1|eagle1|Every regiment swore to die for its eagle.
Fire of Moscow|2|6|purge|1|moscow4|The city burned for days.`,
any:`
Alexander the Great|0|10*||1|h_alex|Ruled from Greece to the Indus before he was thirty-three.
Attila the Hun|1|9*||1|h_attila|Rome paid him in gold to stay away. He came anyway.
Saladin|0|9*||1|h_saladin|Sultan who retook Jerusalem. Even his enemies praised him.
Tipu Sultan|2|9*||1|h_tipu|The Tiger of Mysore, who met armies with war rockets.
Horatio Nelson|2|9*||1|h_nelson|The admiral who won Trafalgar and did not live to see its evening.
Ivan the Terrible|2|8*||1|h_ivan|First Tsar of Russia, feared most by those nearest to him.
Vlad the Impaler|0|8*|strike|1|h_vlad|Prince of Wallachia whose name later fed the vampire legends.
Boudica|1|8*|rally|1|h_boudica|Queen of the Iceni, who led Britain's revolt against Rome.
Hannibal Barca|1|8*|purge|1|h_hannibal|Took war elephants over the Alps to reach Rome's door.
Cleopatra|2|7*|envoy|1|h_cleo|Last ruler of Ptolemaic Egypt.
Mehmed the Conqueror|2|7*|purge|1|h_mehmed|Took Constantinople at twenty-one with giant cannon.
Rani Lakshmibai|012|7*|roam|1|h_laksh|Queen of Jhansi, who rode into battle in 1858.
Elizabeth I|2|7*|envoy|1|h_elizabeth|Queen of England for 44 years. Her fleet faced the Armada.
Leif Erikson|012|6*|roam|1|h_leif|Norse sailor who reached North America about the year 1000.
Blackbeard|0|7*|strike|1|h_teach|Edward Teach, terror of the Atlantic coast for two short years.
Grigori Rasputin|2|6*|mend|1|h_rasputin|Siberian mystic at the last Tsar's court. Famously hard to kill.
Three Old Riders|1|7||1|three|Retired twice. Bored both times.
Hired Blade|0|6||2|blade|Loyal until lunch.
City Archer|2|5||2|archer|Reads the wind, then ruins your day.
Old Comrades|0|6|legacy|1|cossack|They wrote the enemy a very rude letter.
Desert Riders|1|4|call|2|riders|First dust, then noise, then them.
Musketeer|0|3|kin|3|halberd|Stand close. Closer.
Rice Farmer|0|3|kin|3|sower|Ask them who feeds the army.
Village Cook|0|3|rally|2|cook|Morale is mostly eggs.
Alchemist|2|4|mend|1|alch|Smells terrible. Works fine.
Court Scribe|2|4|envoy|1|scribe|Writes your secrets in a lovely hand.
Street Conjurer|012|4|roam|1|conj|Nobody watches the other hand.
Lighthouse Keeper|2|5|ward|1|light|Has not blinked since spring.
Long Road Walker|0|4|swell|1|walker|Walks slowly, arrives anyway.
Cavalry Charge|1|3|strike|2|charge|Too late to turn. For anyone.
Old Stone Bridge|2|5|legacy|1|bridge|Someone always rebuilds it.`};
const SPECIAL=`
Morning Fog|fog|3|fog|A storm on the Infantry. Units there on both sides are halved.|fog
Heavy Rain|squall|3|heavy-rain|A storm on the Cavalry. Units there on both sides are halved.|monsoon
Deep Snow|hail|3|ice-spear|A storm on the Artillery. Units there on both sides are halved.|snow
The Great Storm|monsoon|1|tornado|Storms on the Infantry and the Cavalry together.|squall
Clear Skies|clear|3|sunrise|Ends every storm.|sunset
War Drums|drum|3|drum|+3 to every unit in one of your rows this round.|drum
Wildfire|wildfire|2|wildfires|Destroys the strongest unit on the board. Ties all burn, yours too.|burning
Tactical Retreat|double|3|back-forth|Take one of your units on the board back into your hand.|retreat0
Lightning Strike|bolt|2|heavy-lightning|Deals 6 damage to one enemy unit.|hunt
Field Medicine|kit|1|camp-cooking-pot|Return a fallen unit of yours to the board.|tea
Turn the Tide|turn|2|wave-crest|Move the tide of battle to another row for this round.|ninth`;
const LEADERS={
 rome:[['Julius Caesar','h_caesar','pyre','Destroy the strongest enemy in a row you choose.','erow'],['Trajan','trajan0','names','See 3 cards in the enemy hand and draw 1.'],['Nero','nero0','gloom','Storms cover all three rows.']],
 mongol:[['Genghis Khan','h_genghis','surge','Deal 3 damage to every enemy in the favoured row.'],['Kublai Khan','kublai0','lure','The weakest enemy unit joins your side.'],['Ogedei Khan','ogedei0','turn','Move the tide of battle to another row for this round.','tide']],
 mughal:[['Akbar','akbar0','seed','A 3-power Mansabdar joins each of your rows.'],['Babur','babur0','herd','Your Infantry get +2.'],['Shah Jahan','shahjahan','dig','Return your strongest fallen unit to your hand.']],
 france:[['Napoleon Bonaparte','h_napoleon','drum','Sound War Drums in a row of yours.','row'],['Cardinal Richelieu','richel6','draw2','Draw 2 cards.'],['Louis XIV','louis1','light','End every storm. Your units in the favoured row get +2.']]
};
const TOKENS={sapling:['Royal Elephant',4,'mughal','ele'],sprout:['Mansabdar',3,'mughal','mughcav0'],shade:['Fresh Cohort',6,'rome','triumph6'],relic:['Veterans',5,'any','march']};
const ROWN=['Infantry','Cavalry','Artillery'];
const CARDS={},POOL=[];
const slug=s=>s.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'');
for(const f in RAW)for(const l of RAW[f].trim().split('\n')){const[n,r,p,a,c,i,t]=l.split('|');const id=slug(n);
 CARDS[id]={id,n,f,r:[...r].map(Number),p:parseInt(p),champ:p.includes('*'),a,c:+c,i:FACTIONS[f].icon,k2:i,t,unit:true};POOL.push(id)}
for(const l of SPECIAL.trim().split('\n')){const[n,k,c,i,t,k2]=l.split('|');const id=slug(n);CARDS[id]={id,n,f:'any',k,c:+c,i,t,k2,unit:false};POOL.push(id)}
for(const k in TOKENS){const[n,p,f,i]=TOKENS[k];CARDS[k]={id:k,n,f,p,i:FACTIONS[f].icon,k2:i,r:[0,1,2],a:'',unit:true,token:true,c:0,t:'Fades when the round ends.'}}
function deckProblem(d){if(!d||!FACTIONS[d.f]||d.f=='any'||!LEADERS[d.f][d.l]||!Array.isArray(d.c)||d.c.length>60)return'Not a valid deck';
 const n={};let u=0,s=0;for(const id of d.c){const c=Object.hasOwn(CARDS,id)&&CARDS[id];if(!c||c.token||(c.f!='any'&&c.f!=d.f))return'Card does not belong in this deck';n[id]=(n[id]||0)+1;if(n[id]>c.c)return'Too many copies of '+c.n;c.unit?u++:s++}
 const lg=d.c.filter(i=>CARDS[i].champ&&CARDS[i].f=='any').length;if(lg>3)return`Remove ${lg-3} Legend${lg==4?'':'s'} (3 allowed)`;if(u<22)return`Add ${22-u} more unit${u==21?'':'s'} (22 needed)`;if(s>10)return`Remove ${s-10} special${s==11?'':'s'} (10 allowed)`;return''}
function autoDeck(f){const w=c=>c.p+(c.champ?3:0)+({envoy:6,mend:5,kin:4,call:4,strike:3,purge:3,rally:2,swell:2,legacy:3,wake:2,ward:1,roam:1}[c.a]||0)+(c.f==f?1.5:0);
 const u=POOL.map(i=>CARDS[i]).filter(c=>c.unit&&(c.f==f||c.f=='any')).sort((a,b)=>w(b)-w(a));const c=[];let lg=0;for(const x of u){if(c.length>=24)break;if(x.champ&&x.f=='any'&&++lg>3)continue;for(let i=0;i<x.c;i++)c.push(x.id)}
 return{f,l:0,c:[...c,'war-drums','lightning-strike','clear-skies','tactical-retreat','wildfire','morning-fog']}}
if(typeof module!='undefined')module.exports={FACTIONS,ABIL,LEADERS,TOKENS,ROWN,CARDS,POOL,deckProblem,autoDeck,SPECIAL};
