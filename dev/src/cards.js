// THE DROWNED CROWN - original card set. name|rows|power|ability|copies|icon|flavour   (rows: 0 Infantry, 1 Cavalry, 2 Artillery; * = champion)
const FACTIONS={
 rome:{name:'Rome',col:'#c0392b',icon:'laurel-crown',passive:'Fresh Cohorts: your first unit destroyed each round is replaced by a 6-power Cohort.',blurb:'Republic and Empire, from Scipio to Belisarius.'},
 mongol:{name:'Mongol Empire',col:'#2f9e94',icon:'horse-head',passive:'Speed of the Steppe: the tide of battle gives your units +2 instead of +1.',blurb:'The largest land empire in history, won from the saddle.'},
 mughal:{name:'Mughal Empire',col:'#7f9a2e',icon:'elephant',passive:'Royal Elephants: from round 2, a 4-power Elephant joins the favoured row.',blurb:'Gunpowder, elephants and gardens, from Kabul to Bengal.'},
 france:{name:'France',col:'#3f6fc4',icon:'fleur-de-lys',passive:'Elan: the first unit you play each round gets +2.',blurb:'From Joan of Arc to the marshals of Napoleon.'},
 ottoman:{name:'Ottoman Empire',col:'#d08a2a',icon:'turban',passive:'Great Guns: your units in the Artillery row get +2.',blurb:'Janissaries, galleys and the biggest guns of their age.'},
 britain:{name:'Britain',col:'#b83a5e',icon:'lion',passive:'Stubborn: if you lose a round, you draw 2 cards instead of 1.',blurb:'England and later Britain, from Agincourt to Victoria.'},
 russia:{name:'Russian Empire',col:'#6b8fb0',icon:'bear-head',passive:'General Winter: storms never weaken your units.',blurb:'Deep country, deep snow and very patient generals.'},
 japan:{name:'Japan',col:'#8a5cc0',icon:'samurai-helmet',passive:'Last Stand: while you hold 3 cards or fewer, units you play get +2.',blurb:'Samurai Japan, from the Genpei War to Osaka Castle.'},
 any:{name:'Tactics',col:'#d5a03a',icon:'crown',passive:'',blurb:'Weather and orders any army can use.'}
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
Pompey the Great|1|7||1|pompey|Cleared the Mediterranean of pirates in three months.
Triumph of Titus|2|4|rally|1|titus|Rome celebrates the capture of Jerusalem.
Legionaries|0|4|kin|2|h_legion|Short sword, large shield, steady line.
Gladiators|0|5||2|gladi1|They have been fighting for their lives for years.
Standard Bearers|0|3|rally|2|triumph6|Lose the eagle and you lose your honour.
Charioteers|1|4|kin|3|chariot0|Turning is optional. Speed is not.
The Senate|2|4|envoy|1|senate1|Speeches first. Knives later.
Siege Legion|2|6|purge|1|siege0|If the wall is high, Rome builds a higher ramp.
Roman Sentry|0|5|ward|2|pomp0|Sleeping on watch was punished by death.
Varus's Lost Legion|0|5|legacy|1|teuto0|Three legions marched into the Teutoburg forest.
War Galleys|2|6||2|actium0|Built to ram, crewed to board.
The Colosseum|2|3|swell|2|vest5|The longer the games go on, the louder the crowd.
Storming Party|0|3|call|3|carthage|Up the ladders at New Carthage.`,
mongol:`
Hulagu Khan|0|11*||1|hulagu4|Grandson of Genghis, who took Baghdad in 1258.
Batu Khan|1|10*||1|batu1|Led the Mongol armies into Russia and Hungary.
Empress Chabi|2|7*|envoy|1|chabi1|Kublai's wife and one of his most trusted advisers.
Subutai's Riders|1|9||1|jebe0|Subutai planned wars across thousands of miles.
Jebe's Vanguard|1|6|strike|2|jebe1|Jebe means arrow. The name fits.
Horse Archers|1|6|kin|3|jebe2|They shoot best while riding away.
Foot Archers|0|6|kin|2|invas0|Their arrows reached the samurai before their swords did.
Wall Breakers|2|6|purge|1|mong10|The city had very good walls.
Counterweight Crew|2|6|strike|2|mong40|Engineers from Persia and China, working for the Khan.
Steppe Hunter|1|7||2|kubhunt1|Practice for war, and also dinner.
Spare Horses|1|3|swell|2|horses2|Each rider brought several.
White Horse Riders|1|6|wake|2|horses1|First to arrive where the battle turns.
The Khan's Groom|0|4|mend|1|horses4|He knows every horse and most of the wounds.
Audience in Baghdad|0|5|envoy|1|hulagu5|Hulagu questions the last Caliph of Baghdad in 1258.
Assault on Alamut|0|7||2|hulagu6|The fortress was said to be impossible to take.
Raiders of Suzdal|0|4|call|3|batu0|Smoke first. Then hooves.
Ilkhanate Archer|012|7|roam|2|ilkh|Horse archers served Hulagu's heirs in Persia too.`,
mughal:`
Raja Man Singh|1|11*||1|mansingh1|Akbar's most trusted general, who governed Bengal.
Aurangzeb|1|10*||1|aurang4|Commanded armies for decades before and after taking the throne.
Mir Jumla|2|9*|strike|1|mirjumla0|Governor of Bengal who marched into Assam.
Shaista Khan|0|8*|rally|1|shaista3|Governor of Bengal who took Chittagong in 1666.
Nur Jahan|2|7*|envoy|1|nurj0|Empress, politician and a famously good shot.
Asaf Khan|0|7||1|asaf0|Grand vizier, and the father of Mumtaz Mahal.
Khan-i-Khanan|0|5|mend|1|rahim0|Abdul Rahim: general, poet and patron.
Khan Alam|012|4|roam|1|mug60|Falconer and ambassador to Persia.
Battle Elephants|1|6||1|mug42|Best viewed from far away.
Hawai the Elephant|1|6|wake|1|akb42|Akbar rode him across a bridge of boats.
Camel Drums|1|3|rally|2|camel1|You hear them long before you see them.
Royal Hunters|012|5|roam|2|cheetah3|The hunt was army training in disguise.
Mughal Horsemen|1|4|kin|3|mughcav0|A good horse is worth more than a good house.
Matchlock Men|0|3|kin|3|mugharch0|Slow to load. Hard to argue with.
Panipat Veterans|0|3|call|2|panipat0|They won in 1526 against far greater numbers.
Mine at Chittor|2|6|purge|1|chittor0|The tunnel took weeks. The rest took a second.
Guns of Daulatabad|2|5|strike|2|mug20|The hill fort held for months, not forever.
Garden of Fidelity|2|4|legacy|2|mug52|Babur planted gardens wherever he conquered.
River Fleet|2|7||2|boats0|In Bengal, the roads are made of water.`,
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
Hussars|1|3|call|2|hussar0|First in, loudest out.
The Last Cartridges|0|5|strike|1|lastc0|They counted every shot.
Horse Grenadiers|1|5||1|artil3|They sat under cannon fire at Eylau, waiting to charge.
War Balloon|2|3|swell|2|ballo0|Used at Fleurus in 1794 to watch the enemy.
Cantiniere|0|4|mend|1|cantin0|Brandy, bandages and no nonsense.
Young Drummer|0|3|rally|1|drummer0|The line walks at his speed.
Oath to the Eagles|2|4|rally|1|eagle1|Every regiment swore to die for its eagle.
Fire of Moscow|2|6|purge|1|moscow4|The city burned for days.`,
ottoman:`
Hayreddin Barbarossa|2|11*||1|barba|The admiral who won at Preveza in 1538.
Ibrahim Pasha|1|10*||1|ibrah|Suleiman's grand vizier, who fought at Mohacs.
Sokollu Mehmed Pasha|0|9*|rally|1|sokol|Grand vizier to three sultans in a row.
Kara Mustafa Pasha|2|8*|purge|1|kara|Led the second siege of Vienna in 1683.
Hurrem Sultan|2|7*|envoy|1|roxel|Suleiman's wife, who wrote to foreign kings.
Turgut Reis|2|7|strike|1|turgut|Admiral who helped take Tripoli in 1551.
Agha of the Janissaries|0|5|rally|1|agha|Commander of the sultan's infantry.
Janissaries|0|6|kin|3|o7|The sultan's standing infantry, famous for their tall caps.
Sipahi|1|5|kin|3|sipahi|Cavalry who held land in return for service.
Akinci Raiders|1|5|call|3|akinci|Light horsemen who rode ahead of the army.
Provincial Horse|1|6|wake|2|provcav|Called up from across the empire.
March to Mohacs|1|7||2|mohacsc|The army that beat Hungary in 1526.
Bashi-bazouk|012|6|roam|2|blade|Irregular soldiers who brought their own weapons.
The Dardanelles Gun|2|7|purge|1|bombard|A bronze siege gun cast in 1464.
Fleet at Preveza|2|7||2|preveza|It beat a much larger alliance fleet.
War Galley|2|5|strike|2|galley|Sails for distance, oars for battle.
Map of Piri Reis|2|3|swell|2|piri|Drawn in 1513 by an Ottoman admiral.
Audience at the Palace|0|4|envoy|1|divan|Ambassadors waited a long time to be seen here.
Devshirme Recruits|0|5|legacy|1|devsh|Boys taken from Christian villages to serve the sultan.
Council of War|0|4|mend|1|council|Outside Vienna, 1529: time to regroup.`,
britain:`
Duke of Wellington|0|11*||1|welling|Victor of Waterloo in 1815.
Horatio Nelson|2|10*||1|h_nelson|Won Trafalgar in 1805 and died there.
Duke of Marlborough|1|8*||1|marlb|Victor of Blenheim in 1704.
Oliver Cromwell|1|8*|rally|1|cromw|Cavalry commander who became Lord Protector.
Sir Francis Drake|2|8*|strike|1|drake|Sailed round the world, then fought the Armada.
General Wolfe|0|5|legacy|1|wolfe|Died at Quebec in 1759, as his army won.
Francis Walsingham|2|4|envoy|1|walsing|Elizabeth's spymaster. He read everyone's letters.
Sir Walter Raleigh|012|4|roam|1|raleigh|Soldier, explorer, writer and courtier.
Florence Nightingale|0|4|mend|1|lamp1|Transformed army nursing in the Crimean War.
Longbowmen|2|4|kin|3|longb|Archers drawn in the Luttrell Psalter, about 1330.
Men of Agincourt|0|4|call|2|agin|Outnumbered by the French in 1415. They won.
Grenadiers|0|4|kin|3|grenad|As painted for the army in the 1750s.
The Thin Red Line|0|5|ward|2|thinred|The 93rd Highlanders at Balaclava, 1854.
28th at Quatre Bras|0|5||2|quatre|They stood in square against French cavalry.
Scots Greys|1|5|wake|2|charge|They charged at Waterloo.
The Light Brigade|1|5||2|lbrig|About 670 men rode at the guns of Balaclava.
Royal Horse Artillery|2|5|strike|2|rha|Guns that could keep up with cavalry.
HMS Victory|2|5|purge|1|trafal|Nelson's flagship at Trafalgar.
The Temeraire|2|5||1|temer|Fought at Trafalgar beside Victory.
Fireships of 1588|2|6|purge|1|armada|They scattered the Spanish Armada at Calais.
Rorke's Drift|0|3|swell|1|rorke|About 150 men held the post in 1879.
Gates of Hougoumont|0|5|ward|1|hougou|Closed by hand, just in time, at Waterloo.
Royal Navy Sailor|012|3|roam|1|sailor|Months at sea, and still cheerful.
Drummer Boy|0|2|rally|1|drum|A drummer of the Crimean War.`,
russia:`
Alexander Suvorov|0|11*||1|suvor|Famous for never losing a major battle.
Mikhail Kutuzov|2|10*||1|kutuz|Let Moscow go in 1812, and saved the army.
Pyotr Bagration|0|9*|strike|1|bagrat|Mortally wounded at Borodino in 1812.
Barclay de Tolly|1|8*|rally|1|barcl|His long retreat wore Napoleon out.
Fyodor Ushakov|2|8*|purge|1|ushak|Admiral who captured Corfu in 1799.
Grigory Potemkin|2|5|envoy|1|potem|Catherine's statesman, who brought Crimea into the empire.
Pavel Nakhimov|2|7||1|nakh|Won at Sinope, and died defending Sevastopol.
Colonel Davydov|1|6||1|davyd|A Life Guards hussar painted by Kiprensky.
Nadezhda Durova|012|4|roam|1|durova|Joined the cavalry disguised as a man.
Yermak's Cossacks|0|3|call|3|yermak|They fought the Khanate of Sibir in the 1580s.
Over the Alps|0|6||2|suvalps|Suvorov's army crossed in the autumn of 1799.
Preobrazhensky Grenadiers|0|4|kin|3|preobr|Peter the Great's own guard regiment.
Horse Guards|1|5|kin|3|horsegd|They captured a French eagle at Austerlitz.
Kargopol Dragoons|1|6|wake|2|kargo|They charged French guns in 1812.
Raevsky Redoubt|2|6|purge|1|raevsk|The bloodiest ground at Borodino.
Guns of Poltava|2|5|strike|2|poltav|Peter the Great broke the Swedish army here in 1709.
Battle of Chesma|2|7||1|chesme|Russian fireships burned an Ottoman fleet in 1770.
Kunersdorf|2|6||1|kuners|Russians and Austrians beat Frederick the Great in 1759.
Defenders of Sevastopol|0|5|ward|2|sevas|They held out for 349 days.
Council at Fili|0|4|mend|1|kfili|Kutuzov's generals decide to give up Moscow.
Nikolay Pirogov|0|4|mend|1|pirog|Pioneer of field surgery in the Crimean War.
Vasilisa Kozhina|0|4|envoy|1|vassil|A village leader remembered as a partisan of 1812.
Fall of Kazan|0|4|legacy|1|kazan|Ivan the Terrible took the city in 1552.`,
japan:`
Takeda Shingen|1|11*||1|shing|Lord of Kai, feared for his cavalry.
Uesugi Kenshin|1|10*||1|kensh|Shingen's great rival at Kawanakajima.
Honda Tadakatsu|0|9*|strike|1|tadak|One of Ieyasu's four greatest generals.
Date Masamune|1|8*|rally|1|datem|The one-eyed lord who founded Sendai.
Kuroda Kanbei|2|7*|envoy|1|kanbei|Hideyoshi's brilliant strategist.
Kato Kiyomasa|0|7||1|katom|General and builder of Kumamoto Castle.
Sanada Yukimura|0|6|wake|1|yukim|Died charging Ieyasu's camp at Osaka in 1615.
Minamoto no Yoshitsune|1|6||1|yoshi|Won the sea battle of Dan-no-ura in 1185.
Tomoe Gozen|1|6||1|tomoe|A woman warrior praised in The Tale of the Heike.
Miyamoto Musashi|0|4|swell|1|musas|Swordsman who wrote The Book of Five Rings.
Yodo-dono|2|4|envoy|1|yodo|Mother of Hideyoshi's heir. She died at Osaka Castle.
Sen no Rikyu|0|4|mend|1|rikyu|Tea master to Nobunaga and Hideyoshi.
Takezaki Suenaga|1|5|ward|1|suenaga|He fought the Mongols, then had the story painted.
Mounted Samurai|1|5|kin|3|mountsam|The bow came first. The sword came later.
Riders of Kawanakajima|1|3|call|3|kawan|Takeda and Uesugi fought there five times.
Boarding Party of 1281|0|4|kin|3|board|Samurai attack a Mongol ship.
Arquebus Ashigaru|2|5|strike|2|teppo|Foot soldiers with matchlock guns.
Nagashino|2|6|purge|1|nagas|In 1575, guns behind fences stopped a cavalry army.
Night Attack at Horikawa|0|6||1|horik|Yoshitsune was attacked in Kyoto in 1185.
Siege of Osaka|0|6||2|osaka|In 1615 it ended the Toyotomi clan.
Castle Keep|2|5|ward|2|castle|A great tower, and the lord's last refuge.
Sekigahara|0|5|legacy|1|sekig|In 1600 it decided who would rule Japan.
Atakebune Fleet|2|6||2|ataka|Heavy warships of the coastal clans.
Banners at Nagashino|2|4|rally|1|nagas4|Every clan fought under its own flag.`};
const SPECIAL=`
Morning Fog|fog|3|fog|A storm on the Infantry. Units there on both sides are halved.|fog
Heavy Rain|squall|3|heavy-rain|A storm on the Cavalry. Units there on both sides are halved.|monsoon
Deep Snow|hail|3|ice-spear|A storm on the Artillery. Units there on both sides are halved.|snow
The Great Storm|monsoon|1|tornado|Storms on the Infantry and the Cavalry together.|squall
Clear Skies|clear|3|sunrise|Ends every storm. If there is none, draw 1 card.|sunset
Sharpened Blades|drum|3|crossed-swords|+3 to every unit in one of your rows this round.|forge
Wildfire|wildfire|2|wildfires|Destroys the strongest unit on the board. Ties all burn, yours too.|burning
Tactical Retreat|double|3|back-forth|Take one of your units on the board back into your hand.|mirage
Lightning Strike|bolt|2|heavy-lightning|Deals 6 damage to one enemy unit.|light
Field Medicine|kit|1|camp-cooking-pot|Return a fallen unit of yours to the board.|tea
Turn the Tide|turn|2|wave-crest|Move the tide of battle to another row for this round.|ninth`;
const LEADERS={
 rome:[['Julius Caesar','h_caesar','pyre','Destroy the strongest enemy in a row you choose.','erow'],['Trajan','trajan0','names','See 3 cards in the enemy hand and draw 1.'],['Nero','nero0','wildfire','Destroy the strongest unit on the board. Ties all burn, yours too.']],
 mongol:[['Genghis Khan','h_genghis','surge','Deal 3 damage to every enemy in the favoured row.'],['Kublai Khan','kublai0','lure','The weakest enemy unit joins your side.'],['Ogedei Khan','ogedei0','turn','Move the tide of battle to another row. Your units there get +1.','tide']],
 mughal:[['Akbar','akbar0','seed','A 3-power Mansabdar joins each of your rows.'],['Babur','babur0','herd','Your Infantry get +3.'],['Shah Jahan','shahjahan','dig','Return your strongest fallen unit to your hand.']],
 france:[['Napoleon Bonaparte','h_napoleon','drum','+3 to every unit in one of your rows this round.','row'],['Cardinal Richelieu','richel6','names','See 3 cards in the enemy hand and draw 1.'],['Louis XIV','louis1','light','End every storm. Your units in the favoured row get +3.']],
 ottoman:[['Mehmed the Conqueror','h_mehmed','bombard','Deal 4 damage to the strongest enemy in each row.'],['Suleiman the Magnificent','suley','rowup','Units in one of your rows get +3 for good.','row2'],['Selim I','selim','cav','Your Cavalry get +3.']],
 britain:[['Elizabeth I','h_elizabeth','cleardraw','End every storm and draw 1 card.'],['Henry V','henry5','herd','Your Infantry get +3.'],['Queen Victoria','victoria','muster','Three 3-power Redcoats join your Infantry.']],
 russia:[['Alexander I','alex1','gloom','Storms cover all three rows.'],['Peter the Great','peter','guns','Your Artillery get +3.'],['Catherine the Great','cath','reform','Draw 1 card. Your units in the favoured row get +2.']],
 japan:[['Oda Nobunaga','nobun','volley','Deal 2 damage to every enemy in a row you choose.','erow'],['Toyotomi Hideyoshi','hidey','lure','The weakest enemy unit joins your side.'],['Tokugawa Ieyasu','ieyas','patience','Every unit you have on the board gets +1.']]
};
const TOKENS={...Object.fromEntries(Object.keys(FACTIONS).filter(f=>f!='any').map(f=>['scout_'+f,['Scouts',2,f,{rome:'chariot0',mongol:'kubhunt1',mughal:'cheetah3',france:'hussar0',ottoman:'akinci',britain:'charge',russia:'kargo',japan:'mountsam'}[f]]])),sapling:['Royal Elephant',4,'mughal','akb42'],sprout:['Mansabdar',3,'mughal','mughcav0'],redcoat:['Redcoat',3,'britain','quatre'],shade:['Fresh Cohort',6,'rome','triumph6'],
 vet_rome:['Veterans',5,'rome','teuto0'],vet_mongol:['Veterans',5,'mongol','invas0'],vet_mughal:['Veterans',5,'mughal','panipat0'],vet_france:['Veterans',5,'france','guard6'],vet_ottoman:['Veterans',5,'ottoman','o7'],vet_britain:['Veterans',5,'britain','rolls'],vet_russia:['Veterans',5,'russia','sevas'],vet_japan:['Veterans',5,'japan','osaka']};
const ROWN=['Infantry','Cavalry','Artillery'];
const CARDS={},POOL=[];
const slug=s=>s.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'');
for(const f in RAW)for(const l of RAW[f].trim().split('\n')){const[n,r,p,a,c,i,t]=l.split('|');const id=slug(n);
 CARDS[id]={id,n,f,r:[...r].map(Number),p:parseInt(p),champ:p.includes('*'),a,c:+c,i:FACTIONS[f].icon,k2:i,t,unit:true};POOL.push(id)}
for(const l of SPECIAL.trim().split('\n')){const[n,k,c,i,t,k2]=l.split('|');const id=slug(n);CARDS[id]={id,n,f:'any',k,c:+c,i,t,k2,unit:false};POOL.push(id)}
for(const k in TOKENS){const[n,p,f,i]=TOKENS[k];CARDS[k]={id:k,n,f,p,i:FACTIONS[f].icon,k2:i,r:[0,1,2],a:'',unit:true,token:true,c:0,t:'Fades when the round ends.'}}
function deckProblem(d){if(!d||!FACTIONS[d.f]||d.f=='any'||!LEADERS[d.f][d.l]||!Array.isArray(d.c)||d.c.length>60)return'Not a valid deck';
 const n={};let u=0,s=0;for(const id of d.c){const c=Object.hasOwn(CARDS,id)&&CARDS[id];if(!c||c.token||(c.f!='any'&&c.f!=d.f))return'That card belongs to another civilization';n[id]=(n[id]||0)+1;if(n[id]>c.c)return'Too many copies of '+c.n;c.unit?u++:s++}
 if(u<22)return`Add ${22-u} more unit${u==21?'':'s'} (22 needed)`;if(s>10)return`Remove ${s-10} special${s==11?'':'s'} (10 allowed)`;return''}
// a different army every time: the same generals, but a random mix of troops and orders
function varDeck(f,R=Math.random){const sh=a=>{for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},U=POOL.map(i=>CARDS[i]).filter(c=>c.unit&&c.f==f),c=[];for(const x of U)if(x.champ)c.push(x.id);for(const x of sh(U.filter(x=>!x.champ))){if(c.length>=24)break;for(let i=0;i<x.c&&c.length<25;i++)c.push(x.id)}
 const sp=sh(POOL.filter(i=>!CARDS[i].unit).flatMap(i=>Array(CARDS[i].c).fill(i)));return{f,l:R()*3|0,c:[...c,...sp.slice(0,6)]}}
const FIELDS={plain:['Open plain','Cavalry units get +1.','horse-head'],walls:['Fortress walls','Artillery units get +1.','cannon'],camp:['Camp at dawn','Infantry units get +1.','spears'],mud:['Deep mud','Cavalry units get -1.','heavy-rain'],winter:['Winter march','Every round starts with snow on the Artillery.','ice-spear'],mist:['Morning mist','Every round starts with fog on the Infantry.','fog'],supply:['Supply lines','Both sides draw 1 more card between rounds.','card-draw'],tides:['Restless tide','The tide moves to the next row after every 4 cards.','wave-crest']};
const BOONS={inf:['Drill Masters','Your Infantry get +1.','spears'],cav:['Fine Horses','Your Cavalry get +1.','horse-head'],art:['Master Gunners','Your Artillery get +1.','cannon'],card:['Full Wagons','Start every match with 1 more card.','stack'],draw:['Fresh Recruits','Draw 1 more card between rounds.','card-draw'],lead:['Trusted Leader','Use your leader twice in a match.','crown'],proof:['Winter Coats','Storms never weaken your units.','ice-spear'],van:['Bold Vanguard','Your first unit each round gets +2.','wave-strike'],heal:['Field Surgeons','Your strongest fallen unit returns to your hand each new round.','healing'],swap:['Good Scouts','Swap up to 4 cards in your opening hand.','back-forth']};
function autoDeck(f){const w=c=>c.p+(c.champ?3:0)+({envoy:6,mend:5,kin:4,call:4,strike:3,purge:3,rally:2,swell:2,legacy:3,wake:2,ward:1,roam:1}[c.a]||0)+(c.f==f?1.5:0);
 const u=POOL.map(i=>CARDS[i]).filter(c=>c.unit&&(c.f==f||c.f=='any')).sort((a,b)=>w(b)-w(a));const c=[];for(const x of u){if(c.length>=24)break;for(let i=0;i<x.c;i++)c.push(x.id)}
 return{f,l:0,c:[...c,'sharpened-blades','lightning-strike','clear-skies','tactical-retreat','wildfire','morning-fog']}}
if(typeof module!='undefined')module.exports={varDeck,FIELDS,BOONS,FACTIONS,ABIL,LEADERS,TOKENS,ROWN,CARDS,POOL,deckProblem,autoDeck,SPECIAL};
