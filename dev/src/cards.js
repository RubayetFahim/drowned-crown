// THE DROWNED CROWN - original card set. name|rows|power|ability|copies|icon|flavour   (rows: 0 Infantry, 1 Cavalry, 2 Artillery; * = champion)
const FACTIONS={
 rome:{name:'Rome',col:'#c0392b',icon:'laurel-crown',passive:'Fresh Cohorts: your first unit destroyed each round is replaced by a 6-power Cohort.',blurb:'Republic and Empire, from Scipio to Belisarius.'},
 mongol:{name:'Mongol Empire',col:'#2f9e94',icon:'horse-head',passive:'Speed of the Steppe: the tide of battle gives your units +2 instead of +1.',blurb:'The largest land empire in history, won from the saddle.'},
 mughal:{name:'Mughal Empire',col:'#7f9a2e',icon:'elephant',passive:'Royal Elephants: from round 2, a 6-power Elephant joins the favoured row.',blurb:'Gunpowder, elephants and gardens, from Kabul to Bengal.'},
 france:{name:'France',col:'#3f6fc4',icon:'fleur-de-lys',passive:'Elan: the first unit you play each round gets +3.',blurb:'From Joan of Arc to the marshals of Napoleon.'},
 ottoman:{name:'Ottoman Empire',col:'#d08a2a',icon:'turban',passive:'Great Guns: your units in the Artillery row get +2.',blurb:'Janissaries, galleys and the biggest guns of their age.'},
 britain:{name:'Britain',col:'#b83a5e',icon:'lion',passive:'Stubborn: if you lose a round, you draw 2 cards instead of 1.',blurb:'England and later Britain, from Agincourt to Victoria.'},
 russia:{name:'Russian Empire',col:'#6b8fb0',icon:'bear-head',passive:'General Winter: a storm takes only 1 power from each of your units, never half.',blurb:'Deep country, deep snow and very patient generals.'},
 japan:{name:'Japan',col:'#8a5cc0',icon:'samurai-helmet',passive:'Last Stand: while you hold 3 cards or fewer, units you play get +2.',blurb:'Samurai Japan, from the Genpei War to Osaka Castle.'},
 any:{name:'Tactics',col:'#d5a03a',icon:'crown',passive:'',blurb:'Weather and orders any army can use.'}
};
// name, what it does, symbol, where it comes from in history, what beats it
const ABIL={
 kin:['Kinship','+3 for each other copy of this card in the row.','family-tree','','Destroy one copy and the others shrink.'],
 envoy:['Envoy','Deploys on the enemy side. You draw 2 cards.','shaking-hands','','Use the free power they gave you.'],
 call:['Call','Also deploys every copy from your hand and deck.','ringing-bell','','Attacks on a whole row.'],
 mend:['Mend','Return a fallen unit of yours to the board.','healing','','Leave them nothing worth bringing back.'],
 rally:['Rally','+1 to every other unit in the row.','knight-banner','','Remove it first.'],
 strike:['Strike','Deals 4 damage to the strongest enemy in the facing row.','thrown-spear','','Ward, or Tortoise in that row.'],
 purge:['Purge','If the facing row totals 10+, destroys its strongest unit.','fire-zone','','Ward, or spread your army over three rows.'],
 roam:['Roamer','Can be played in any row.','back-forth','',''],
 swell:['Swell','+1 at the start of each of your turns.','big-wave','','Pass early, or strike it.'],
 legacy:['Legacy','When the round ends, leaves 5-power Veterans for the next one.','grave-flowers','','Win before the next round.'],
 ward:['Ward','Ignores storms and the first damage or destruction.','shield-reflect','','Bombard breaks it. So does any small hit.'],
 wake:['Wake','+4 if played into the favoured row.','wave-strike','','Turn the Tide first.'],
 hide:['Ambusher','+3 when it springs from an ambush.','hood','Teutoburg, Horikawa and a hundred mountain passes were won by men nobody saw.','Scouts and Scouting Report find it early.'],
 spy:['Lookout','Reveals the enemy ambush.','spyglass','',''],
 guard:['Bodyguard','Enemies cannot sow doubt or send assassins in this row.','guards','Every ruler here kept a household guard: Praetorians, Keshig, Solaks, Hatamoto.','Destroy the guard first. It cannot cure doubt that is already there.'],
 doubt:['Sow Doubt','The strongest enemy general loses his army\'s trust: half power, -1 to his row. No target: +2.','cracked-mask','Bribes, forged letters and rumours decided Plassey, Sekigahara and many palace revolts.','Bodyguard in his row, or Pay the Army.'],
 testudo:['Tortoise','Damage to any unit in this row is reduced by 2.','roman-shield','Roman legionaries locked shields in front and overhead: the testudo.','Bombard breaks it. Purge and storms ignore it.'],
 decimate:['Decimation','Destroys your weakest other unit in this row. The rest of the row gets +2.','skull-crossed-bones','Plutarch says Antony punished a beaten unit by killing one man in ten.','Attack the row afterwards: all his strength is in one place.'],
 feign:['Feigned Retreat','+4 if your side is behind when you play it.','return-arrow','Mongol riders pretended to run, then turned on the men who chased them.','Do not take the lead too early, or pass.'],
 terror:['Terror','Units of 3 power or less in the facing row run away, unless a trusted general is there.','screaming','The Mongols let stories of their cruelty travel ahead of them.','A trusted general holds the row. Rally makes small units bigger.'],
 charge:['Elephant Charge','2 damage to the whole facing row. When first hurt, it panics: 2 damage to its own row.','elephant','At Panipat in 1526, gunfire frightened the elephants into their own men.','Strike it and let it run wild.'],
 mansab:['Mansabdar','+2 for each trusted general on your board.','rank-3','Akbar ranked every officer, and the rank set how many horsemen he must bring.','Doubt about the generals.'],
 levee:['Mass Levy','Two 2-power Volunteers join the row.','flying-flag','In 1792 and 1793 the French Republic called ordinary citizens to arms.','Terror, storms, and attacks on a whole row.'],
 column:['Attack Column','+1 for each unit already in the row when you play it.','spears','French troops often attacked in deep columns, trusting mass and speed.','Fight the row early, before it fills.'],
 breach:['Bombard','Breaks Ward and Tortoise in the facing row, then 4 damage to its strongest unit.','cannon-shot','Mehmed\'s giant guns broke walls that had stood for a thousand years.','Keep your best unit in another row.'],
 proud:['Proud Corps','+2 while you have a trusted general. -3 while one of yours is doubted.','cauldron','Janissaries tipped over their soup cauldrons to start a revolt. Several sultans fell.','Doubt. One rumour turns the whole corps.'],
 stakes:['Arrow Storm','Deals 3 damage to the strongest unit in the enemy Cavalry row.','arrow-flights','At Agincourt in 1415, archers behind sharpened stakes stopped mounted knights.','Keep your Cavalry small, or play it late.'],
 press:['Press Gang','Forces a unit of 5 power or less from your deck to join the row.','handcuffs','The Royal Navy legally seized sailors in port to fill its ships.','Attacks on a whole row.'],
 scorch:['Scorched Earth','The enemy draws 1 card fewer before the next round.','burning-forest','In 1812 the Russians burned food and shelter ahead of Napoleon.','Envoys bring the cards back. It does nothing in round 3.'],
 winter:['Winter Soldiers','+3 while a storm covers this row.','snowflake-2','Russian armies crossed the Alps with Suvorov and wore out Napoleon in the cold.','Clear Skies.'],
 ninja:['Night Raid','5 damage to the strongest unit in the facing row, even a general. Shields do not help.','ninja-head','In 1562 men of Koka slipped into Kaminogo castle for Tokugawa Ieyasu and killed its lord.','A Bodyguard in the row catches them.'],
 bushido:['Honour','When it is destroyed, every other unit in its row gets +2.','katana','Samurai were expected to die well, and their comrades to avenge them.','Weaken it with storms instead of killing it.']
};
// which abilities belong to which people
const SIG={rome:['testudo','decimate'],mongol:['feign','terror'],mughal:['charge','mansab'],france:['levee','column'],ottoman:['breach','proud'],britain:['stakes','press'],russia:['scorch','winter'],japan:['ninja','bushido']};
const RAW={
rome:`
Scipio Africanus|0|11*||1|scipio3|The general who beat Hannibal at Zama.
Mark Antony|0|10*|decimate|1|antony0|Caesar's right hand, then Cleopatra's ally.
Gaius Marius|0|9*|strike|1|marius|Seven times consul, and maker of the professional legion.
Marcus Agrippa|1|8*|rally|1|agrippa|The commander behind Augustus's victory at Actium.
Belisarius|2|7*|mend|1|belis0|Retook Rome itself for the eastern empire.
Pompey the Great|1|7|hide|1|pompey|Cleared the Mediterranean of pirates in three months.
Triumph of Titus|2|4|rally|1|titus|Rome celebrates the capture of Jerusalem.
Legionaries|0|5|testudo|2|h_legion|Short sword, large shield, steady line.
Gladiators|0|5|hide|2|gladi1|They have been fighting for their lives for years.
Standard Bearers|0|3|rally|2|triumph6|Lose the eagle and you lose your honour.
Charioteers|1|4|kin|3|chariot0|Turning is optional. Speed is not.
The Senate|2|4|envoy|1|senate1|Speeches first. Knives later.
Siege Legion|2|6|purge|1|siege0|If the wall is high, Rome builds a higher ramp.
Roman Sentry|0|5|ward|2|pomp0|Sleeping on watch was punished by death.
Varus's Lost Legion|0|5|legacy|1|teuto0|Three legions marched into the Teutoburg forest.
War Galleys|2|6|hide|2|actium0|Built to ram, crewed to board.
The Colosseum|2|3|swell|2|vest5|The longer the games go on, the louder the crowd.
Praetorian Guard|0|5|guard|1|praet|They guarded the emperor. In 41 AD they also chose the next one.
The Ides of March|2|4|doubt|1|ides|His own friends held the knives.
Storming Party|0|3|call|3|carthage|Up the ladders at New Carthage.`,
mongol:`
Hulagu Khan|0|11*||1|hulagu4|Grandson of Genghis, who took Baghdad in 1258.
Batu Khan|1|10*||1|batu1|Led the Mongol armies into Russia and Hungary.
Empress Chabi|2|7*|envoy|1|chabi1|Kublai's wife and one of his most trusted advisers.
Subutai's Riders|1|9|hide|1|jebe0|Subutai planned wars across thousands of miles.
Jebe's Vanguard|1|6|strike|2|jebe1|Jebe means arrow. The name fits.
Horse Archers|1|6|feign|3|jebe2|They shoot best while riding away.
Foot Archers|0|6|kin|2|invas0|Their arrows reached the samurai before their swords did.
Wall Breakers|2|6|purge|1|mong10|The city had very good walls.
Counterweight Crew|2|6|strike|2|mong40|Engineers from Persia and China, working for the Khan.
Steppe Hunter|1|7|hide|2|kubhunt1|Practice for war, and also dinner.
Spare Horses|1|3|swell|2|horses2|Each rider brought several.
White Horse Riders|1|6|wake|2|horses1|First to arrive where the battle turns.
The Khan's Groom|0|4|mend|1|horses4|He knows every horse and most of the wounds.
Audience in Baghdad|0|5|envoy|1|hulagu5|Hulagu questions the last Caliph of Baghdad in 1258.
Assault on Alamut|0|6|terror|2|hulagu6|The fortress was said to be impossible to take.
Keshig|1|5|guard|1|keshig|The Khan's day and night watch, chosen from his best families.
The False Decrees|0|4|doubt|1|khanlet|Genghis sent out orders in the Shah's name to confuse his generals.
Raiders of Suzdal|0|4|call|3|batu0|Smoke first. Then hooves.
Ilkhanate Archer|012|7|roam|2|ilkh|Horse archers served Hulagu's heirs in Persia too.`,
mughal:`
Raja Man Singh|1|11*||1|mansingh1|Akbar's most trusted general, who governed Bengal.
Aurangzeb|1|10*||1|aurang4|Commanded armies for decades before and after taking the throne.
Mir Jumla|2|9*|strike|1|mirjumla0|Governor of Bengal who marched into Assam.
Shaista Khan|0|8*|rally|1|shaista3|Governor of Bengal who took Chittagong in 1666.
Nur Jahan|2|7*|envoy|1|nurj0|Empress, politician and a famously good shot.
Asaf Khan|0|7|hide|1|asaf0|Grand vizier, and the father of Mumtaz Mahal.
Khan-i-Khanan|0|5|mend|1|rahim0|Abdul Rahim: general, poet and patron.
Khan Alam|012|4|roam|1|mug60|Falconer and ambassador to Persia.
Battle Elephants|1|5|charge|1|mug42|Best viewed from far away.
Hawai the Elephant|1|6|wake|1|akb42|Akbar rode him across a bridge of boats.
Rajput Horse|1|5|guard|1|raj|Rajput princes and their riders served beside the emperor.
The False Letter|2|4|doubt|1|falselet|In 1681 one letter from Aurangzeb broke his rebel son's alliance.
Camel Drums|1|3|rally|2|camel1|You hear them long before you see them.
Royal Hunters|012|5|roam|2|cheetah3|The hunt was army training in disguise.
Mughal Horsemen|1|4|mansab|3|mughcav0|A good horse is worth more than a good house.
Matchlock Men|0|3|kin|3|mugharch0|Slow to load. Hard to argue with.
Panipat Veterans|0|3|call|2|panipat0|They won in 1526 against far greater numbers.
Mine at Chittor|2|6|purge|1|chittor0|The tunnel took weeks. The rest took a second.
Guns of Daulatabad|2|5|strike|2|mug20|The hill fort held for months, not forever.
Garden of Fidelity|2|4|legacy|2|mug52|Babur planted gardens wherever he conquered.
River Fleet|2|7|hide|2|boats0|In Bengal, the roads are made of water.`,
france:`
Louis-Nicolas Davout|0|11*||1|davout0|The Iron Marshal, famous for strict discipline.
Joachim Murat|1|10*||1|murat6|Cavalry commander, and later King of Naples.
Michel Ney|0|9*|strike|1|ney2|Napoleon called him the bravest of the brave.
Joan of Arc|0|8*|rally|1|h_joan|A farmer's daughter who broke the siege of Orleans.
General Dumas|012|7*|roam|1|dumas1|Born enslaved, he rose to command an army.
Marshal Turenne|1|6|hide|1|turenne1|Louis XIV's finest general.
Marshal Massena|2|6|hide|1|massena0|Held Genoa until the food ran out.
Lafayette|0|5|envoy|1|lafay0|Fought in two revolutions on two continents.
Empress Josephine|2|4|envoy|1|joseph0|Everyone told her everything.
The Old Guard|0|5|guard|2|guard6|They grumbled, and they never ran.
Guard Grenadiers|0|4|kin|3|guard3|The hats add a foot. The rest is real.
Cuirassiers|1|5|column|3|cuir1|Steel breastplate, very large horse.
Charging Chasseur|1|6|wake|2|charg0|Already halfway there.
Wounded Cuirassier|1|5|legacy|1|wounded0|Leaving the field, not the war.
Volunteers of 1792|0|3|levee|2|vol|The National Guard of Paris marches off to join the army.
Joseph Fouche|2|4|doubt|1|fouche|Napoleon's police minister, who kept a file on everyone.
Hussars|1|3|call|2|hussar0|First in, loudest out.
The Last Cartridges|0|5|strike|1|lastc0|They counted every shot.
Horse Grenadiers|1|5|hide|1|artil3|They sat under cannon fire at Eylau, waiting to charge.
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
Janissaries|0|6|proud|3|o7|The sultan's standing infantry, famous for their tall caps.
Sipahi|1|5|kin|3|sipahi|Cavalry who held land in return for service.
Akinci Raiders|1|5|call|3|akinci|Light horsemen who rode ahead of the army.
Provincial Horse|1|6|wake|2|provcav|Called up from across the empire.
March to Mohacs|1|7|hide|2|mohacsc|The army that beat Hungary in 1526.
Solaks|0|5|guard|1|solak|Archers who walked beside the sultan's horse.
Talk of the Coffeehouse|2|4|doubt|1|coffee|Sultans closed the coffeehouses when the talk turned dangerous.
Bashi-bazouk|012|6|roam|2|blade|Irregular soldiers who brought their own weapons.
The Dardanelles Gun|2|6|breach|1|bombard|A bronze siege gun cast in 1464.
Fleet at Preveza|2|7|hide|2|preveza|It beat a much larger alliance fleet.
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
Longbowmen|2|4|stakes|3|longb|Archers drawn in the Luttrell Psalter, about 1330.
Yeomen of the Guard|0|5|guard|1|yeoman|Royal bodyguards since Henry VII in 1485.
Robert Clive|0|4|doubt|1|clive|At Plassey in 1757 he had already bought the other side's general.
The Press Gang|2|3|press|1|press|A warm welcome to His Majesty's Navy.
Men of Agincourt|0|4|call|2|agin|Outnumbered by the French in 1415. They won.
Grenadiers|0|4|kin|3|grenad|As painted for the army in the 1750s.
The Thin Red Line|0|5|ward|2|thinred|The 93rd Highlanders at Balaclava, 1854.
28th at Quatre Bras|0|5|hide|2|quatre|They stood in square against French cavalry.
Scots Greys|1|5|wake|2|charge|They charged at Waterloo.
The Light Brigade|1|5|hide|2|lbrig|About 670 men rode at the guns of Balaclava.
Royal Horse Artillery|2|5|strike|2|rha|Guns that could keep up with cavalry.
HMS Victory|2|5|purge|1|trafal|Nelson's flagship at Trafalgar.
The Temeraire|2|5|hide|1|temer|Fought at Trafalgar beside Victory.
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
Pavel Nakhimov|2|7|hide|1|nakh|Won at Sinope, and died defending Sevastopol.
Colonel Davydov|1|6|hide|1|davyd|A Life Guards hussar painted by Kiprensky.
Nadezhda Durova|012|4|roam|1|durova|Joined the cavalry disguised as a man.
Yermak's Cossacks|0|3|call|3|yermak|They fought the Khanate of Sibir in the 1580s.
Over the Alps|0|5|winter|2|suvalps|Suvorov's army crossed in the autumn of 1799.
Preobrazhensky Grenadiers|0|5|guard|2|preobr|Peter the Great's own guard regiment.
The Streltsy|0|5|proud|2|streltsy|Musketeers who revolted so often that Peter disbanded them.
Alexei Orlov|2|4|doubt|1|orlov|Helped take the throne from Peter III and give it to Catherine.
Count Rostopchin|2|3|scorch|1|rost|Governor of Moscow when the city burned in 1812.
Horse Guards|1|5|kin|3|horsegd|They captured a French eagle at Austerlitz.
Kargopol Dragoons|1|6|wake|2|kargo|They charged French guns in 1812.
Raevsky Redoubt|2|6|purge|1|raevsk|The bloodiest ground at Borodino.
Guns of Poltava|2|5|strike|2|poltav|Peter the Great broke the Swedish army here in 1709.
Battle of Chesma|2|7|hide|1|chesme|Russian fireships burned an Ottoman fleet in 1770.
Kunersdorf|2|6|hide|1|kuners|Russians and Austrians beat Frederick the Great in 1759.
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
Kato Kiyomasa|0|7|hide|1|katom|General and builder of Kumamoto Castle.
Sanada Yukimura|0|6|wake|1|yukim|Died charging Ieyasu's camp at Osaka in 1615.
Minamoto no Yoshitsune|1|6|hide|1|yoshi|Won the sea battle of Dan-no-ura in 1185.
Tomoe Gozen|1|6|hide|1|tomoe|A woman warrior praised in The Tale of the Heike.
Miyamoto Musashi|0|4|swell|1|musas|Swordsman who wrote The Book of Five Rings.
Yodo-dono|2|4|envoy|1|yodo|Mother of Hideyoshi's heir. She died at Osaka Castle.
Sen no Rikyu|0|4|mend|1|rikyu|Tea master to Nobunaga and Hideyoshi.
Takezaki Suenaga|1|5|ward|1|suenaga|He fought the Mongols, then had the story painted.
Mounted Samurai|1|5|bushido|3|mountsam|The bow came first. The sword came later.
Riders of Kawanakajima|1|3|call|3|kawan|Takeda and Uesugi fought there five times.
Iga Shinobi|012|2|ninja|2|ninja|Spies and night raiders for hire. You know them as ninja.
Kobayakawa Hideaki|0|5|doubt|1|koba|He changed sides at Sekigahara and decided the battle.
Mori Ranmaru|0|5|guard|1|ranmaru|Died beside his lord Nobunaga at Honno-ji in 1582.
Boarding Party of 1281|0|4|kin|3|board|Samurai attack a Mongol ship.
Arquebus Ashigaru|2|5|strike|2|teppo|Foot soldiers with matchlock guns.
Nagashino|2|6|purge|1|nagas|In 1575, guns behind fences stopped a cavalry army.
Night Attack at Horikawa|0|6|hide|1|horik|Yoshitsune was attacked in Kyoto in 1185.
Siege of Osaka|0|6|hide|2|osaka|In 1615 it ended the Toyotomi clan.
Castle Keep|2|5|ward|2|castle|A great tower, and the lord's last refuge.
Sekigahara|0|5|legacy|1|sekig|In 1600 it decided who would rule Japan.
Atakebune Fleet|2|6|hide|2|ataka|Heavy warships of the coastal clans.
Banners at Nagashino|2|4|rally|1|nagas4|Every clan fought under its own flag.`};
const SPECIAL=`
Morning Fog|fog|3|fog|A storm on the Infantry: units there on both sides are halved. Draw 1 card.|fog
Heavy Rain|squall|3|heavy-rain|A storm on the Cavalry: units there on both sides are halved. Draw 1 card.|monsoon
Deep Snow|hail|3|ice-spear|A storm on the Artillery: units there on both sides are halved. Draw 1 card.|snow
The Great Storm|monsoon|1|tornado|Storms on the Infantry and the Cavalry. Draw 1 card.|squall
Clear Skies|clear|3|sunrise|Ends every storm. If there is none, draw 1 card.|sunset
Sharpened Blades|drum|3|crossed-swords|+3 to every unit in one of your rows this round.|forge
Wildfire|wildfire|2|wildfires|Destroys the strongest unit on the board. Ties all burn, yours too.|burning
Tactical Retreat|double|3|back-forth|Take one of your units back into your hand. It returns 3 stronger.|mirage
Lightning Strike|bolt|2|heavy-lightning|Deals 6 damage to one enemy unit.|light
Field Medicine|kit|1|camp-cooking-pot|Return a fallen unit of yours to the board.|tea
Seeds of Doubt|doubt2|2|cracked-mask|Choose an enemy general. His army stops trusting him: half power, and -1 to his row.|consp
Pay the Army|pay|2|coins-pile|Ends all doubt in your army. If there is none, draw 1 card.|coins
Turncoats|turncoat|1|backstab|The strongest unit serving beside a doubted enemy general joins your side.|desert
Scouting Report|scout|2|spyglass|Reveals the enemy ambush, so it can be attacked. Draw 1 card.|recon
Turn the Tide|turn|2|wave-crest|Move the tide to another row for this round. Your units there get +2.|ninth`;
const LEADERS={
 rome:[['Julius Caesar','h_caesar','alesia','Destroy the strongest enemy in a row. No more enemy units may be played there this round. Your units facing it get +2.','erow','Walls of Alesia','At Alesia in 52 BC he walled in the Gauls, then built a second wall against their rescuers.'],
  ['Trajan','trajan0','dacia','Draw 2 cards. Your weakest unit in hand goes to the bottom of your deck.','','Gold of Dacia','His Dacian wars brought home a fortune and paid for years of building.'],
  ['Nero','nero0','rowfire','Choose a row. Every unit there takes 5 damage, on both sides.','anyrow','The City Burns','Rome burned in 64 AD. People blamed Nero, though nobody proved it.']],
 mongol:[['Genghis Khan','h_genghis','submit','In the favoured row, enemies of 4 power or less are destroyed. The rest take 2 damage.','','Submit or Be Destroyed','Cities that opened their gates were usually spared. Those that fought were not.'],
  ['Kublai Khan','kublai0','paper','Draw 2 cards now. Draw 1 card fewer before every later round.','','Paper Money','He made paper notes the money of all China. Later, too many were printed.'],
  ['Ogedei Khan','ogedei0','yam','Move the tide to another row. Your units there get +2. Take another turn.','tide','The Relay Riders','He built up the Yam: relay stations with fresh horses across the empire.']],
 mughal:[['Akbar','akbar0','seed','A 3-power Mansabdar joins each of your rows.','','The Ranked Officers','His ranking system tied nobles of every faith and region to the throne.'],
  ['Babur','babur0','tulughma','The strongest enemy in each row takes 3 damage, +1 per Cavalry unit of yours (6 at most).','','Tulughma','At Panipat in 1526 his flanking riders wheeled round and struck from behind.'],
  ['Shah Jahan','shahjahan','dig','Return your strongest fallen unit to your hand.','','In Loving Memory','He built the Taj Mahal so that Mumtaz Mahal would never be forgotten.']],
 france:[['Napoleon Bonaparte','h_napoleon','mass','Choose a row. Each unit there gets +1 for every unit in it, plus 1 (5 at most).','row2','Strength at One Point','He gathered his force against one spot and broke the line there.'],
  ['Cardinal Richelieu','richel6','cabinet','See 3 enemy cards. The strongest goes under their deck and they draw another. You draw 1.','','He Reads Your Letters','He ran one of the best spy networks in Europe.'],
  ['Louis XIV','louis1','light','End every storm. Your units in the favoured row get +4. Draw 1 card.','','The Sun King','He chose the sun as his emblem.']],
 ottoman:[['Mehmed the Conqueror','h_mehmed','bombard','Break every enemy Ward and Tortoise, then 4 damage to the strongest enemy in each row.','','The Guns of 1453','He was 21 when his guns opened the walls of Constantinople.'],
  ['Suleiman the Magnificent','suley','kanun','Nobody can doubt your generals for the rest of the match. Units beside a general get +3.','','The Lawgiver','His own people called him Kanuni, the Lawgiver.'],
  ['Selim I','selim','chaldiran','Every enemy in the Cavalry row takes 3 damage. Your Artillery get +1.','','Chaldiran','In 1514 his cannon and muskets broke the famous Safavid cavalry.']],
 britain:[['Elizabeth I','h_elizabeth','gale','Choose an enemy row. A storm covers it on their side only. Draw 1 card.','erowany','The Protestant Wind','Storms wrecked much of the Spanish Armada on its way home in 1588.'],
  ['Henry V','henry5','brothers','Your Infantry get +3, or +5 if you have fewer units than the enemy.','','The Few','At Agincourt his tired, outnumbered army beat the French.'],
  ['Queen Victoria','victoria','muster','Three 3-power Redcoats join your Infantry.','','Soldiers of the Queen','In her reign the empire grew to about a quarter of the world.']],
 russia:[['Alexander I','alex1','gloom','Storms cover all three rows.','','The Winter of 1812','He refused to make peace, and let the cold do the rest.'],
  ['Peter the Great','peter','ranks','Your weakest unit on the board becomes as strong as your strongest one. Draw 1 card.','','Table of Ranks','From 1722 a commoner could rise to be a noble through service.'],
  ['Catherine the Great','cath','reform','Draw 1 card. Your units in the favoured row get +1.','','Friend of the Philosophers','She wrote to Voltaire for years and filled her court with new ideas.']],
 japan:[['Oda Nobunaga','nobun','volley','Deal 4 damage to every enemy in a row you choose.','erow','Guns of Nagashino','In 1575 his gunners, behind fences, broke the Takeda cavalry.'],
  ['Toyotomi Hideyoshi','hidey','lure','The weakest enemy unit joins your side.','','The Persuader','Born a peasant, he won over as many rivals as he fought.'],
  ['Tokugawa Ieyasu','ieyas','patience','Every unit you have on the board gets +2 in round 1 and +3 in later rounds.','','Patience','He waited out Nobunaga and Hideyoshi, then ruled Japan.']]
};
const TOKENS={...Object.fromEntries(Object.keys(FACTIONS).filter(f=>f!='any').map(f=>['scout_'+f,['Scouts',2,f,{rome:'chariot0',mongol:'kubhunt1',mughal:'cheetah3',france:'hussar0',ottoman:'akinci',britain:'charge',russia:'kargo',japan:'mountsam'}[f]]])),sapling:['Royal Elephant',6,'mughal','akb42'],sprout:['Mansabdar',3,'mughal','mughcav0'],redcoat:['Redcoat',3,'britain','quatre'],volunteer:['Volunteer',2,'france','vol'],shade:['Fresh Cohort',6,'rome','triumph6'],
 vet_rome:['Veterans',5,'rome','teuto0'],vet_mongol:['Veterans',5,'mongol','invas0'],vet_mughal:['Veterans',5,'mughal','panipat0'],vet_france:['Veterans',5,'france','guard6'],vet_ottoman:['Veterans',5,'ottoman','o7'],vet_britain:['Veterans',5,'britain','rolls'],vet_russia:['Veterans',5,'russia','sevas'],vet_japan:['Veterans',5,'japan','osaka']};
const ROWN=['Infantry','Cavalry','Artillery'];
const CARDS={},POOL=[];
const slug=s=>s.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'');
for(const f in RAW)for(const l of RAW[f].trim().split('\n')){const[n,r,p,a,c,i,t]=l.split('|');const id=slug(n);
 CARDS[id]={id,n,f,r:[...r].map(Number),p:parseInt(p),champ:p.includes('*'),a,c:+c,i:FACTIONS[f].icon,k2:i,t,unit:true};POOL.push(id)}
for(const l of SPECIAL.trim().split('\n')){const[n,k,c,i,t,k2]=l.split('|');const id=slug(n);CARDS[id]={id,n,f:'any',k,c:+c,i,t,k2,unit:false};POOL.push(id)}
for(const k in TOKENS){const[n,p,f,i]=TOKENS[k];CARDS[k]={id:k,n,f,p,i:FACTIONS[f].icon,k2:i,r:[0,1,2],a:k.startsWith('scout')?'spy':'',unit:true,token:true,c:0,t:'Fades when the round ends.'}}
// deck size: at least MINC cards in all, of which at most MAXS are specials
const MINC=32,MAXS=10;
function deckProblem(d){if(!d||!FACTIONS[d.f]||d.f=='any'||!LEADERS[d.f][d.l]||!Array.isArray(d.c)||d.c.length>60)return'Not a valid deck';
 const n={};let u=0,s=0;for(const id of d.c){const c=Object.hasOwn(CARDS,id)&&CARDS[id];if(!c||c.token||(c.f!='any'&&c.f!=d.f))return'That card belongs to another civilization';n[id]=(n[id]||0)+1;if(n[id]>c.c)return'Too many copies of '+c.n;c.unit?u++:s++}
 if(s>MAXS)return`Remove ${s-MAXS} special${s==MAXS+1?'':'s'} (${MAXS} allowed)`;const m=MINC-u-s;if(m>0)return`Add ${m} more card${m==1?'':'s'} (${MINC} needed)`;return''}
// a deck that is too small gets the best cards it does not hold yet: specials while there is room, then units
function topUp(d){const R=autoDeck(d.f).c,left=(k)=>{const n={};for(const i of d.c)n[i]=(n[i]||0)+1;return[...R,...POOL.filter(i=>CARDS[i].f==d.f)].find(i=>CARDS[i].unit==k&&(n[i]||0)<Math.min(CARDS[i].c,k?9:R.filter(x=>x==i).length))};
 while(d.c.length<MINC){const s=d.c.filter(i=>!CARDS[i].unit).length,i=s<MAXS&&left(false)||left(true);if(!i)break;d.c.push(i)}return d}
// a different army every time: the same generals, but a random mix of troops and orders
function varDeck(f,R=Math.random){const sh=a=>{for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},U=POOL.map(i=>CARDS[i]).filter(c=>c.unit&&c.f==f),c=[];for(const x of U)if(x.champ)c.push(x.id);for(const x of sh(U.filter(x=>!x.champ))){if(c.length>=MINC-MAXS)break;for(let i=0;i<x.c&&c.length<MINC-MAXS;i++)c.push(x.id)}
 const st=['fog','squall','hail','monsoon'];let w=0;const sp=sh(POOL.filter(i=>!CARDS[i].unit).flatMap(i=>Array(CARDS[i].c).fill(i))).filter(i=>!st.includes(CARDS[i].k)||w++<2);return{f,l:R()*3|0,c:[...c,...sp.slice(0,MAXS)]}}
const FIELDS={plain:['Open plain','Cavalry units get +1.','horse-head'],walls:['Fortress walls','Artillery units get +1.','cannon'],camp:['Camp at dawn','Infantry units get +1.','spears'],mud:['Deep mud','Cavalry units get -1.','heavy-rain'],winter:['Winter march','Every round starts with snow on the Artillery.','ice-spear'],mist:['Morning mist','Every round starts with fog on the Infantry.','fog'],supply:['Supply lines','Both sides draw 1 more card between rounds.','card-draw'],tides:['Restless tide','The tide moves to the next row after every 4 cards.','wave-crest']};
const BOONS={inf:['Drill Masters','Your Infantry get +1.','spears'],cav:['Fine Horses','Your Cavalry get +1.','horse-head'],art:['Master Gunners','Your Artillery get +1.','cannon'],card:['Full Wagons','Start every match with 1 more card.','stack'],draw:['Fresh Recruits','Draw 1 more card between rounds.','card-draw'],lead:['Trusted Leader','Use your leader twice in a match.','crown'],proof:['Winter Coats','Storms never weaken your units.','ice-spear'],van:['Bold Vanguard','Your first unit each round gets +2.','wave-strike'],heal:['Field Surgeons','Your strongest fallen unit returns to your hand each new round.','healing'],swap:['Good Scouts','Swap up to 4 cards in your opening hand.','back-forth']};
function autoDeck(f){const w=c=>c.p+(c.champ?3:0)+({envoy:6,mend:5,kin:4,call:4,strike:3,purge:3,rally:2,swell:2,legacy:3,wake:2,ward:1,roam:1,guard:2,doubt:3,testudo:2,decimate:1,feign:3,terror:2,charge:4,mansab:3,levee:4,column:2.5,breach:3,proud:2,stakes:3,press:5,scorch:5,winter:1.5,ninja:5,bushido:1.5,hide:1.5}[c.a]||0)+(c.f==f?1.5:0);
 const u=POOL.map(i=>CARDS[i]).filter(c=>c.unit&&(c.f==f||c.f=='any')).sort((a,b)=>w(b)-w(a));const c=[];for(const x of u){if(c.length>=MINC-MAXS)break;for(let i=0;i<x.c&&c.length<MINC-MAXS;i++)c.push(x.id)}
 return{f,l:0,c:[...c,'sharpened-blades','sharpened-blades','lightning-strike','scouting-report','field-medicine','seeds-of-doubt','turncoats','pay-the-army','clear-skies','wildfire']}}
if(typeof module!='undefined')module.exports={MINC,MAXS,topUp,SIG,varDeck,FIELDS,BOONS,FACTIONS,ABIL,LEADERS,TOKENS,ROWN,CARDS,POOL,deckProblem,autoDeck,SPECIAL};
