// nom|créateur ou marque|prix en euros|lien|options (r = épuisé, d = à partir de, ? = stock non affiché, n = nouveauté)
// Liens : c: m: p: n: = Magic Dream, b: = Magie en Ligne, x: = Merlin Magie, a: = Abracadabreizh, g: = Magica Planet, k: = Climax
const TOURS={
"Cartes":`Snow Deck|Yoan Tanuji|40|c:snow-deck
Sixpack|Ferry de Riemer|44.9|c:magie-tour-de-magie-sixpack
Eden|Sylvain Mirouf|45|c:eden-sylvain-mirouf-magic-dream
2 tours offerts par Bernard Bilis|Bernard Bilis|0|c:2-tours-offerts-bernard-bilis
Jeu Invisible (Invisible Deck Bicycle)||15|c:jeu-invisible
Choice|Jérôme Sauloup|44.9|c:choice-jerome-sauloup-tour-de-magie
Portraits|Olivier Zaragosa|36.9|c:portraits-olivier-zaragosa
Pinned Card Reborn|Damien Vappereau|26.9|c:pinned-card-reborn-damien-vappereau
Passport Project|Yoan Tanuji|34.9|c:passport-project-yoan-tanuji-bicycle
ACAAD, Any Card At Any Dice|Mathieu Cima|44.9|c:a-c-a-a-d
L'Arche Magique|Les Clefs de la Magie|15|c:arche-magique
La Carte Ascenseur|Les Clefs de la Magie|15|c:la-carte-ascenseur-les-clefs-de-la-magie
Le Jeu Infini|Les Clefs de la Magie|15|c:jeu-infini-les-clefs-de-la-magie
Dream Deck|Les Clefs de la Magie|25|c:dream-deck-jeu-rainbow-magic-dream|r
Huile et Eau Recto Verso 2.0|Philippe Molina|29.9|c:huile-eau-recto-verso-2-0-version-integrale|r
Joker Orchestra|Yoan Tanuji|24.9|c:joker-orchestra-yoan-tanuji
Universal Plunger|Mathieu Bich|39.9|c:universal-plunger
Stand Up Monte|Garrett Thomas|19.9|c:dvd-stand-up-monte|d
Jeu à forcer Bicycle||9.9|c:jeu-a-forcer-bicycle|d
Demi Deck|Angelo Carbone|85|c:demi-deck-angelo-carbone
Ice Breaker 3|Francis Girola|39.9|c:ice-breaker-3-edition-jeu-de-societe
Jeu Radio, Svengali Deck Bicycle||15|c:bicycle-jeu-radio-svengali
Impossible|Hank|24.9|c:impossible-hank-himitsu-magic
Vive le Vent|Bernard Bilis|0|c:vive-le-vent-bernard-bilis-telechargement
The Last Rise|Andrew|70|c:the-last-rise
À la Lavand|Robin Deville|29.9|c:a-la-lavand|r
Constellations|Thibault Ternon|35|c:constellations-thibault-ternon
Drop|Thomas Badar|44.9|c:drop-thomas-badar
The Grail, Complete Edition|Mike Rose|59.9|c:the-grail-the-complete-work-mike-rose|r
PLM (Pretty Little Men), Pro Edition|Vincent Roca|29.9|c:pretty-little-men-vincent-roca-pro
Instant T|Les French Twins|39.9|c:instant-t
Atomic Deck|Craig Petty|59.9|c:atomic-deck-craig-petty|r
Tool|David Stone|29.9|c:tool
Savant Deck|Craig Petty et Lloyd Barnes|39.9|c:savant-deck-craig-petty-lloyd-barnes
Tree Deck|Yoan Tanuji|40|c:tree-deck-yoan-tanuji
Bicycle Gaff Index (+15 effets)||25|b:bicycle-gaff-index-15-effects|r
Mis Prediction||14|b:copie-de-mis-prediction
4D Cards|Tora Magic|28|b:4d-cards-by-tora-magic
Guillotine Finger Card, Bicycle||15|b:guillotine-finger-card-bicycle
Invisible Deck Bicycle, Supreme Line||16.5|b:invisible-deck-bicycle-supreme-line|r
Zebra Code Prediction|Astor|34.9|x:tours-de-magie-avec-cartes/776-zebra-code-prediction-by-astor.html|?
Your Card|Damien Vappereau|15|x:tours-de-magie-avec-cartes/477-your-card-damien-vappereau.html|?
Wild Cards Bicycle||10.3|x:tours-de-magie-avec-cartes/121-wild-cards-bicycle.html|?
White Back Prediction|Damien Vappereau et Marc Celiandre|37|x:tours-de-magie-avec-cartes/1649-white-back-prediction-damien-vappereau-marc-celiandre.html|?
Visions 20/20|Matthew Wright|37|x:tours-de-magie-avec-cartes/208-visions-20-20-by-matthew-wright.html|?
Unsighted||25|x:tours-de-magie-avec-cartes/508-unsighted.html|?
United AnyStates|Damien Vappereau|9.9|x:tours-de-magie-avec-cartes/230-united-anystates-damien-vapperreau.html|?
Unholy Sh*t|Paul Gordon|22|x:tours-de-magie-avec-cartes/857-unholy-sht-by-paul-gordon.html|?
Ultimate Free Choice|Alexander Hermann|25|x:tours-de-magie-avec-cartes/496-ultimate-free-choice-by-alexander-hermann.html|?
Triumph|Merlin Magie|5|x:tours-de-magie-avec-cartes/347-triumph-by-merlin.html|?
Trio Trick n°1, 3 tours de cartes||28|x:close-up-/1822-trio-trick-n1-3-tours-de-cartes-1-bonus-avec-cartes-speciales-incluses.html|?
Travel Aces|Marc Celiandre|9.9|x:tours-de-magie-avec-cartes/1134-travel-aces-by-marc-celiandre.html|?
Transpo Cards Bicycle||11|x:tours-de-magie-avec-cartes/249-transpo-cards-original-bicycle-cards.html|?
Tour du Monde||5|x:tours-de-magie-avec-cartes/346-tour-du-monde.html|?
To Shop|Damien Vappereau|14|x:tours-de-magie-avec-cartes/476-to-shop-damien-vappereau.html|?
The Whole Thing Stage|Daryl|20|x:tours-de-magie-avec-cartes/1102-the-whole-thing-stage-with-online-instruction-by-daryl-trick.html|?
The Twin Discovery|Merlin Magie|39.9|x:tours-de-magie-avec-cartes/1325-115-the-twin-discovery-merlin-magie-production.html|?
The Sticker 2.0|Mago G|14.5|x:tours-de-magie-avec-cartes/129-the-sticker-20-by-mago-g.html|?
The Red Prediction|Daryl|8|x:tours-de-magie-avec-cartes/1103-the-red-prediction-gimmicks-and-online-instruction-by-daryl-trick.html|?
The Painting|Nikolas Mavresis|27|x:tours-de-magie-avec-cartes/1728-the-painting-by-nikolas-mavresis.html|?
The Only Queen||9.9|x:tours-de-magie-avec-cartes/70-the-only-queen.html|?
LorD|Peter Kamp|34.9|n:lord-peter-kamp
Jupiter|Thomas Badar|44.9|n:jupiter|d
Spex|Magic Dream|14.9|n:spex
Ice Breaker 2, édition cinéma|Francis Girola|49.9|n:ice-breaker-2-edition-cinema-francis-girola|r
Knock'Em Dead (version française)|Peter Nardi|36.9|n:knock-em-dead-version-francaise|r
Vascular Spell|Andrew|29.9|n:vascular-spell|r
Cube 52|Craig Petty|44.9|n:cube-52-craig-petty
Inferno|Joshua Jay|39.9|n:inferno-joshua-jay-cardshark
Fast 'N' Genious|Yoan Tanuji|20|n:magie-jeu-de-cartes-bicycle-fast-n-genious|r
Fake 'N' Genious|Yoan Tanuji|20|n:fake-n-genious
Fake 'N' Genious 2|Yoan Tanuji|25|n:fake-n-genious-2
Inverto|Liam Levanon|34.9|n:inverto-liam-levanon
Lotricks|Yoan Tanuji|34.9|n:lotricks-yoan-tanuji
Box Office|Jeremy Marouani|29.9|n:box-office-jeremy-marouani
Lumino|Thomas Badar|59.9|n:lumino-thomas-badar
MDL|Markobi|10|n:mdl-markobi-levee-double-download|r
MDL Project (français)|Markobi|39.9|n:mdl-project-fr
Wow Triple Change||29.9|n:tour-de-magie-wow-triple|r
Twisted Sisters 2.0|John Bannon|19.9|n:twisted-sisters
Sure Split Invisible Deck Bicycle|Murphy's Magic|16.9|n:sure-split-invisible-deck-bicycle-murphys-magic|d
Zoltar's Opener|Peter Nardi|36.9|n:zoltar-s-opener-peter-nardi|r
L'Imprimerie en Bicycle, nouveau climax|Dominique Duvivier|19.9|n:l-imprimerie-en-bicycle-climax
Fatum|La Servente|14.9|n:fatum-la-servente-fr|d
Les Lunettes à Révélation|Les Clefs de la Magie|15|n:les-lunettes-a-revelation
Crystal Deck||24.9|n:crystal-deck
Omni Deck|Jerry Andrus|39.9|n:omni-deck|r
Tiny Grand Illusion|Sven Bosch|24.9|n:the-tiny-grand-illusion-the-assistant-green-lemon|d
Unliftable|Iñaki Zabaletta|39.9|n:unliftable-inaki-javier-franco|r
Monkey D. Banana (Bicycle)|TrickTok|14.9|n:starving-monkey-bicycle
Diminish|Damian Surr|95|n:diminish-damian-surr|r
Entourage|Gordon Bean|29.9|n:entourage-gordon-bean-penguin-magic
Phantom Deck|Joshua Jay|39.9|n:tour-de-magie-phantom-deck-magicien-joshua-jay
4 Switch (français)|Pierre Acourt|49.9|n:4-switch-fr
Ortsa|Peter Kamp|24.9|n:ortsa-peter-kamp|r
French Monte, bonneteau à 3 cartes|Mickael Stutzinger|26.9|n:french-monte-bonneteau-3-cartes-mickael-stutzinger
Ace|Richard Sanders|29.9|n:tour-de-magie-ace-magicien-richard-sanders
SMS|Mathieu Cima|19.9|n:sms
Youtest|Jérôme Sauloup|24.9|n:youtest-jerome-sauloup
Solday|Mathieu Cima|19.9|n:solday
Ovni|Mathieu Cima|19.9|n:ovni
Caméléons en carton|Philippe Molina|16.9|n:cameleons-en-carton-philippe-molina
Folie Express|TrickTok|14.9|n:folie-express
Surprising Girls (Femmes Fatales)||14.9|n:femmes-fatales-jumbo|d
Bonneteau Subliminal|Philippe Molina|15|n:bonneteau-subliminal-philippe-molina
My First Twist|TrickTok|12.9|n:my-first-twist
Chameleon Backs||12.9|n:chameleon-backs
B'Wave Deluxe|Max Maven|26.9|n:b-wave
Perro Verde|Mario Lopez|39.9|n:perro-verde-mario-lopez-cardshark
Poker Packet Trick|William Tyrrell|34.9|n:poker-packet-trick-william-tyrell-vanishing-inc
Spectrus|TrickTok|9.9|n:spectrus|r
Royal Karnage|Mickael Stutzinger|29.9|n:royal-karnage-mickael-stutzinger
Numbers, petit paquet|Damien Vappereau|12.9|n:numbers-damien-vappereau
Espionage|Charlie Frye|39.9|n:espionage
Espionage: Point Blank||49.9|n:espionage-point-blank-card-shark
My Poker Collection|Martin Braessas|19.9|n:my-poker-collection-martin-braessas
My Prince Will Come||12.9|n:my-prince-will-come
Let's Swap a Card|Vincenzo Di Fatta|12.9|n:lets-swap-a-card
Quintastic Packet Trick|John Bannon|29.9|n:john-bannons-quintastic-packet-trick
Princess on the Go|Josh Burch|24.9|n:princess-on-the-go-josh-burch
Mad Max|Sylvain Mirouf|24.9|n:mad-max-sylvain-mirouf
The (W)hole Thing|Daryl|29.9|n:the-whole-thing-daryl-salon|d
Naughty or Nice Monte||109.9|n:naughty-or-nice-monte
Voodoo|Chris Congreave|39.9|n:voodoo-chris-congreave
Reset rapide|Jean-Pierre Vallarino|2.5|n:magie-telechargement-reset-rapide-magicien-vallarino
Waves|Guillaume Botta|14.9|n:waves-thomas-rembault-guillaume-botta-telechargement
Polish Poker|Michal Kociolek|49.9|n:polish-poker-michal-kociolek-cardshark|d
Very Wild|Boris Wild|36.9|n:very-wild-boris-wild-cardshark
Mark Jenest's Magicard|Magic Smith|19.9|n:mark-jenests-magicard-by-magic-smith-trick
Mirage Deck Bicycle||14.9|n:jeu-mirage
Le Jeu Mirage (Bicycle)|Magic Dream|20|n:le-jeu-mirage|r
Sun Deck|Yoan Tanuji|40|n:sun-deck-yoan-tanuji
Tech Deck|Craig Petty|69.9|n:tech-deck-craig-petty-penguin-magic
Deck Stab 3.0|Adrian Vega|39.9|n:deck-stab-3-adrian-vega|d
Fuel|Craig Petty|44.9|n:fuel-lloyd-barnes-craig-petty
Print on Demand (Reverse Mental Photography Deck)|Erik Tait|29.9|n:reverse-mental-photography-deck-print-on-demand-erik-tait-penguin-magic
Rise|Peter Turner|119.9|n:rise-acaan-peter-turner-ellusionist
Vanishing Deck||11.9|n:vanishing-deck
Bicycle Froots|Yoan Tanuji|14.9|n:froots
Lucky Ladybug|Joshua Ray|26.9|n:lucky-ladybug-joshua-ray
Jumbo Invisible Deck Bicycle||36.9|n:magie-jeu-invisible
Jumbo Card-Toon Remastered|Dan Harlan|49.9|n:jumbo-card-toon-remastered
Bicycle Special Numbers (+11 routines)||30|b:bicycle-special-numbers-11-routines-dos-bleu
Bicycle Super Gaff Deck||20|b:bicycle-super-gaff-deck|r
Transparent|Smagic Productions|64.8|b:transparent-by-smagic-productions
Final Dot|Andrew|35|b:final-dot-by-andrew|r
Holy Wood|Hanson Chien et Yao|180|b:holy-wood-by-hanson-chien-yao
Lettered Out||15|b:lettered-out|r
Zig Zag Card Bicycle||18|b:zig-zag-card-bicycle
Bicycle Impossible Search||25|b:bicycle-impossible-search|r
Cheek to Cheek Bicycle||18|b:cheek-to-cheek-bicycle-rouge
Transpo Cards Bicycle||16|b:transpo-cards-original-bicycle-cards|r
Botania Deck||15|b:botania-deck
The Fabulous Egg||4|x:tours-de-magie-avec-cartes/55-the-fabulous-egg.html|?
The Coincidenc3||68.9|x:tours-de-magie-avec-cartes/1761-the-coincidenc3.html|?
The Card Craftsman|John Cheung et Amor Magic|52|x:close-up-/663-the-card-craftsman-by-john-cheung-amor-magic.html|?
The Bound Deck|Juan Luis Rubiales et Bacon Magic|56|x:tours-de-magie-avec-cartes/1416-the-bound-deck-by-juan-luis-rubiales-and-bacon-magic.html|?
The Bending Spoon (Bicycle)||10|x:tours-de-magie-avec-cartes/223-the-bending-spoon-bicycle-cards.html|?
Le Sharaku|Tenyo|21|x:tours-de-magie-avec-cartes/59-tenyo-le-sharaku.html|?
Surprising Girls||4|x:close-up-/125-surprising-girls.html|?
Super Showdown|Nick Trost|14|x:close-up-/1817-128-super-showdown-nick-trost.html|?
Super Gaff Deck Bicycle||18.5|x:tours-de-magie-avec-cartes/430-super-gaff-deck-bicycle.html|?
Sucker Card Vanish Box||21.5|x:close-up-/112-sucker-card-vanish-box.html|?
Stripper Deck Bicycle||10|x:carte/906-stripper-deck-bicycle-blue-by-us-playing-card.html|?
Strangers Gallery 2.0|John Bannon|20|x:tours-de-magie-avec-cartes/1050-strangers-gallery-20-by-john-bannon.html|?
Starving Monkey Bicycle||8.9|x:tours-de-magie-avec-cartes/53-starving-monkey-bicycle.html|?
Spectral|Paul Gordon|24|x:tours-de-magie-avec-cartes/856-spectral-by-paul-gordon.html|?
Revolution|Greg Wilson|28.5|x:tours-de-magie-avec-cartes/1099-revolution-gimmick-and-online-instructions-by-greg-wilson-trick.html|?
René Dés Cartes|Merlin Magie|25|x:tours-de-magie-avec-cartes/151-rene-des-cartes-by-merlin.html|?
Raid Tue Mouches||15|x:tours-de-magie-avec-cartes/516-raid-tue-mouches.html|?
Quick Change Kings||8|x:tours-de-magie-avec-cartes/69-quick-change-kings.html|?
Queen Choice|Damien Vappereau|14|x:tours-de-magie-avec-cartes/88-queen-choice-damien-vappereau.html|?
PTSD|Mark Lemon|38.9|x:tours-de-magie-avec-cartes/775-ptsd-by-mark-lemon.html|?
Princess Card Trick Plus (Bicycle)||7|x:tours-de-magie-avec-cartes/222-princess-card-trick-plus-bicycle.html|?
Poker transformation Bicycle||8|x:tours-de-magie-avec-cartes/72-poker-transformation-bicycle.html|?
Poker transformation||9.9|x:tours-de-magie-avec-cartes/1662-poker-transformation.html|?
Plastic You Can Count On||18.9|x:tours-de-magie-avec-cartes/1048-plastic-you-can-count-on.html|?
Pirates Island|Damien Vappereau|13.9|x:tours-de-magie-avec-cartes/227-pirates-island-damien-vappereau.html|?
Pictorial|Kimoon Do|18|x:tours-de-magie-avec-cartes/903-pictorial-by-kimoon-do.html|?
Perfo|Alexis Touchard|20|x:tours-de-magie-avec-cartes/352-perfo-by-alexis-touchard.html|?
Perfect Stab|Hank|44|x:close-up-/1815-122-perfect-stab-by-hank.html|?
Pack Damien Vappereau, 11 tours|Damien Vappereau|58|x:tours-de-magie-avec-cartes/760-pack-damien-vappereau-11-tours.html|?
Open Travelers Reimagined||12.9|x:tours-de-magie-avec-cartes/1759-open-travelers-reimagined-cartes-voyageuses-sous-la-main-du-spectateur.html|?
Open Prédiction|Gaëtan Bloom|24.9|x:tours-de-magie-avec-cartes/545-open-prediction-gaetan-bloom.html|?
One Card|Daniel Garcia|45|x:close-up-/1678-one-card-by-daniel-garcia.html|?
Omni Deck||16|x:tours-de-magie-avec-cartes/1683-omni-deck.html|?
Omega|Max Major|42|x:tours-de-magie-avec-cartes/321-omega-by-max-major.html|?
Numerology|Damien Vappereau|11.5|x:tours-de-magie-avec-cartes/231-numerology-damien-vappereau.html|?
Numbers|Damien Vappereau|9.9|x:tours-de-magie-avec-cartes/232-numbers-damien-vappereau.html|?
NumberGround|Mickael Chatelain|25|x:tours-de-magie-avec-cartes/412-numberground-mickael-chatelain.html|?
The Final Cut|Nicholas Lawrence|49|x:tours-de-magie-avec-cartes/1046-nicholas-lawrence-presents-the-final-cut.html|?
Bluff|Jean-Pierre Vallarino|34.5|g:tour-magie_11732_5_26_bluff.html
Blur (Bicycle)|Mathieu Bich|46|g:tour-magie_14991_5_26_bicycle-blur-red-mandolin-back.html
Bolted|Jared Manley|68.5|g:tour-magie_11305_5_26_bolted.html
Bonneteau Magique||6.5|g:tour-magie_6917_5_28_bonneteau-magique.html
Bonneteau Mental|Dominique Duvivier|27.5|g:tour-magie_8528_5_26_bonneteau-mental.html
Bonneteau Subliminal|Philippe Molina|15|g:tour-magie_16169_5_26_bonneteau-subliminal.html|r
Brain Waved|Jean-Pierre Vallarino|52.5|g:tour-magie_10918_5_26_brain-waved.html
Brain-Rêve Finale|Manolo|18|g:tour-magie_1356_5_26_brain-reve-finale.html|r
Breath|Peter Eggink|30|g:tour-magie_9459_5_27_breath.html
Building Blocks|Calen Morelli|69.5|g:tour-magie_16350_5_26_building-blocks.html
Cakes and Adders|Ricky McLeod|35|g:tour-magie_7350_5_28_cakes-and-adders.html
Camouflage|Jay Sankey|30|g:tour-magie_7481_5_27_camouflage.html
Cannibal|Kevin Reylek|23.5|g:tour-magie_10693_5_26_cannibal.html
Capsoul||36|g:tour-magie_6860_5_27_capsoul.html
Captured|Sébastien Calbry|39.5|g:tour-magie_9603_5_26_captured.html
Card Artistry 2|Justin Flom|29.5|g:tour-magie_6202_5_26_card-artistry-2.html|r
Card Captured||24.5|g:tour-magie_12796_5_27_card-captured.html|r
Card Changing Frame||8.5|g:tour-magie_9190_5_27_card-changing-frame.html
Card Epic|Astor|24.5|g:tour-magie_15701_5_26_card-epic.html
Card Frame|Astor|25|g:tour-magie_4316_5_27_card-frame.html
Card on Ribbon|Mickael Chatelain|32.5|g:tour-magie_15839_5_26_card-on-ribbon.html
Snow Deck|Yoan Tanuji|29.5|g:tour-magie_14946_5_26_snow-deck.html
Shapet||28.5|g:tour-magie_13947_5_27_shapet.html
Cartes folles ESP||1.75|g:tour-magie_9240_5_28_cartes-folles-esp.html
Ghost Deck|Murphy's Magic|19.9|n:ghost-deck-murphys-magic
Mirage Box|Dory|44.9|n:mirage-1
Brainwave Deck Bicycle||15|n:jeu-brainwave-bicycle
Bicycle Super Gaff Deck||24.9|n:jeu-bicycle-super-gaff-deck
Evaporate|Henry Ferris|39.9|n:evaporate-henry-ferris-alakazam-magic|r
Prescience|Les Clefs de la Magie|25|n:trilogy-version-2-0-prescience-magic-dream|r
Héritage|Gabriel Werlen|39.9|n:heritage
Ultimate 3 Card Monte|Michael Skinner|16.9|n:ultimate-3-card-monte
Ultimate Forcing Deck|JT|39.9|n:ultimate-forcing-deck-jt
Jokerz|Peter Nardi|36.9|n:jokerz-peter-nardi-alakazam-magic|r
I Hate F*****g Triumphs|Joel Pablos|54.9|n:i-hate-f-g-thriumphs-joel-pablos|r
Ishihara Test|Liam Levanon|29.9|n:ishihara-test-liam-levanon
ACAAN 23|Guillaume Botta|24.9|n:acaan-23-guillaume-botta-telechargement
Zenith|David Stone|29.9|n:zenith
Shinkansen|Max Maven|19.9|n:shinkansen-max-maven-murphys-magic
Blink Flap|Ji Luc|15.9|n:blink-flap|r
Raid Tue Mouches|Philippe Molina|19.9|n:raid-tue-mouches-philippe-molina
Invisible Deck Ultimate|Vincenzo Di Fatta|29.9|n:invisible-deck-ultimate-vincenzo-difatta
The Houdini Deck|Vincenzo Di Fatta|29.9|n:the-houdini-deck-vincenzo-difatta
Reverse Logic|Joshua Jay|119.9|n:reverse-logic-by-joshua-jay-vanishing-inc
The Void|Lloyd Barnes|59.9|n:the-void-murphys-javier-fuenmayor-lloyd-barnes
Touch Deck|Mickael Chatelain|34.9|n:touch-deck-mickael-chatelain|d
Jeu Nudiste, Mental Photography|Les Clefs de la Magie|25|n:photo-mentale|r
Find the Lady, bonneteau jumbo||49.9|n:bonneteau-aux-cartes-jumbo
Svengali Album|TCC|44.9|n:svengali-album-winston-tcc-magic|d
The Opener|Adrian Vega|119.9|n:the-opener-adrian-vega
The Amazing Standing Card|Gaëtan Bloom|24.9|n:the-amazing-standing-card-gaetan-bloom
Omnitool|Julien Losa|44.9|n:omnitool-julien-losa-edition|r
Outside the Box|Thomas Badar|44.9|n:outside-the-box-thomas-badar
Missing in Action|Craig Petty|39.9|n:missing-in-action-craig-petty-mandy-roth|d
Foursome|Harry Robson|32.9|n:foursome-harry-robson
Flexible Wave|Wang Zhe|36.9|n:flexible-wave-wang-zhe-bacon-magic
Ethereal Deck|Vernet|42|a:ethereal-deck-vernet
Mortenn's Deck Switching Shell|Mortenn Christiansen et CrazyJokers|59.9|a:mortenns-deck-switching-shell-red-by-mortenn-christiansen-and-crazyjokers
New Age|Andrew|50|x:tours-de-magie-avec-cartes/164-new-age-by-andrew.html|?
Never Late|Damien Vappereau et Marc Celiandre|12|x:tours-de-magie-avec-cartes/546-never-late-damien-vappereau-marc-celiandre.html|?
My Rebus|Laurent Villiger|25|x:tours-de-magie-avec-cartes/1645-my-rebus-by-laurent-villiger.html|?
My Opener|Jean-Pierre Vallarino|29|x:tours-de-magie-avec-cartes/329-my-opener-by-jean-pierre-vallarino.html|?
My King's Trip|Manolo|22.5|x:close-up-/1826-my-king-s-trip-by-manolo.html|?n
Multi coupe||5|x:tours-de-magie-avec-cartes/349-multi-coupe.html|?
Mis Prediction||7|x:tours-de-magie-avec-cartes/168-mis-prediction.html|?
Mini Rising|Andrew|22|x:tours-de-magie-avec-cartes/351-mini-rising-by-andrew.html|?
Merveilles du monde||22|x:tours-de-magie-avec-cartes/66-merveilles-du-monde.html|?
MerlinDini Cards|Marc Celiandre|20|x:tours-de-magie-avec-cartes/1111-98-merlindini-cards-by-marc-celiandre.html|?
Melt Card|Mickael Chatelain|60|x:tours-de-magie-avec-cartes/413-melt-card-red-by-mickael-chatelain-trick.html|?
Matrix 360|Mickael Chatelain|55|x:tours-de-magie-avec-cartes/512-matrix-360-mickael-chatelain.html|?
Matching ESP Card||27.5|x:tours-de-magie-avec-cartes/450-matching-esp-card.html|?
Master Con|Greg Wilson|63|x:tours-de-magie-avec-cartes/1677-master-con-by-greg-wilson.html|?
Lumino|Thomas Badar|52.5|x:tours-de-magie-avec-cartes/1304-lumino-bleu-par-thomas-badar.html|?
Link Card|Mickael Chatelain|22|x:tours-de-magie-avec-cartes/513-link-card-de-mickael-chatelain.html|?
Let's Swap a Card|Vincenzo Di Fatta|10|x:tours-de-magie-avec-cartes/166-let-s-swap-a-card.html|?
La Sourici-Card Surprise||14|x:tours-de-magie-avec-cartes/852-la-sourici-card-surprise.html|?
L'Huile et l'Eau|Merlin Magie|5|x:tours-de-magie-avec-cartes/466-huile-et-eau.html|?
L'Huile et l'Eau 2.0|Marc Celiandre et Damien Vappereau|13|x:tours-de-magie-avec-cartes/1640-l-huile-et-l-eau-20-marc-celiandre-damien-vappereau.html|?
L'Antenne Radio||15|x:tours-de-magie-avec-cartes/101-l-antenne-radio.html|?
Knock Out Prediction||9.9|x:tours-de-magie-avec-cartes/65-knock-out-prediction.html|?
Kid Canvas|Adrian Vega|31|x:tours-de-magie-avec-cartes/1045-kid-canvas-by-adrian-vega.html|?
McDonald's Aces, Jumping Aces||14|x:tours-de-magie-avec-cartes/286-jumping-aces-mcdonalds-aces.html|?
Joker Assistant|Merlin Magie|5|x:tours-de-magie-avec-cartes/150-joker-assistant-by-merlin.html|?
Destiny|Marco Markiewicz|44.9|n:destiny-red-by-marco-markiewicz|n
Spell It|Ickle Pickle Magic|14.9|n:spell-it-by-ickle-pickle-magic|n
Flash Restored|Sorcier|44.9|n:flash-restored-red-by-sorcier|n
Cash Out|Marco Markiewicz|39.9|n:cash-out-red-by-marco-markiewicz|n
Time Traveler|Ickle Pickle Magic|24.9|n:time-traveler-by-ickle-pickle-magic|n
Feldman Under Fire Holdout|Michael Feldman|199.9|n:feldman-under-fire-holdout-by-michael-feldman|n
Feldman Under Fire Holdout|Michael Feldman|175|k:feldman-under-fire-holdout-michael-feldman|n
Panic Pro|Aaron Fisher|39.9|n:panic-pro-aaron-fisher|n
Panic Pro|Aaron Fisher|34.9|a:panic-pro-aaron-fisher|n
Matrix Millenium|Mickael Chatelain|99|n:matrix-millenium-by-mickael-chatelain|n
Matrix Millenium|Mickael Chatelain|93|k:matrix-millenium-mickael-chatelain|n
Wormhole Nail|Classicho|69.9|n:wormhole-nail-by-classicho|n
Wormhole Nail|Classicho|59.9|a:wormhole-nail-by-classicho|n
Wormhole Nail|Classicho|64|k:wormhole-nail-classicho|n
Mini Fusion Folio|TCC et Terry Chou|74.9|n:mini-fusion-folio-by-terry-chou-tcc-magic|n
Mini Fusion Folio|TCC et Terry Chou|68|k:mini-fusion-folio-terry-chou-tcc-magic|nr
Universal Deck|Adriano Zanetti|52|k:universal-deck-adriano-zanetti|n
Ouroboros Deck|Martin Braessas|35|k:ouroboros-deck-red-martin-braessas|n
Fusion ChromaCard|Nikolas Mavresis|35|k:fusion-chromacard-nikolas-mavresis|nr
Identity|Sylvain Mirouf|33|k:identity-sylvain-mirouf|n
Clipped|Marco Markiewicz|36|k:clipped-blue-marco-markiewicz|n
Clipped|Marco Markiewicz|29.9|a:clipped-blue-by-marco-markiewicz|nr
Next Level|Kevin Aust|39.9|a:next-level-kevin-aust|n
DreamWonder|Jean-Pierre Vallarino|19.9|a:dreamwonder-jean-pierre-vallarino|n
Bloomeries|Gaëtan Bloom|39|a:bloomeries-gaetan-bloom|n
Mad Max|Sylvain Mirouf|24.9|a:mad-max-sylvain-mirouf|n
Trio Trick n°1, 3 tours de cartes|Damien Vappereau|29.9|a:trio-trick-n1-damien-vappereau|n
Melero Deck|Ernesto Melero et TCC Magic|42|k:melero-deck-ernesto-melero-tcc-magic|n
Ghost Card|Rubén Goñi|35|k:ghost-card-ruben-goni|n
Metamorphosis|Rubén Goñi|29|k:metamorphosis-ruben-goni|n
Impact|Rubén Goñi|29|k:impact-ruben-goni|n
Portal|Mickael Chatelain|35|k:portal-blue-mickael-chatelain|n
Canvas Deck|Jakey|34|k:canvas-deck-jakey|nr
Unison|Hyde Ren|69|k:unison-hyde-ren|n
Change in Flight||10|x:tours-de-magie-avec-cartes/1840-change-in-flight.html|n?
Bonneteau Passe-Pas|Climax|23|k:bonneteau-passe-pas-climax|
Bonneteau Auto Jumbo|Climax|79|k:bonneteau-auto-jumbo|
Out / In|Cameron Francis|14.9|n:out-in-cameron-francis|
Adcaan|Alan Rorrison|20.9|n:adcaan-alan-rorrison|
Threek|Bizzaro|30.9|n:threek-bizzaro|
Virtual Triumph|Adrian Lacroix|20.9|n:virtual-triumph-adrian-lacroix|
Wallet Wallop|Hen Fetsch|20.9|n:wallet-wallop-hen-fetsch|
Walk on the Wild Side|Dan Harlan|20.9|n:walk-on-the-wild-side-dan-harlan|
Transporter|Joshua Jay|30.9|n:transporter-joshua-jay|
Torched and Restored|Brent Braun|14.9|n:torched-and-restored-brent-braun|
TINacious|Scott Alexander|54.9|n:tinacious-scott-alexander|
Super Shuffle System|Mark Calabrese|44.9|n:super-shuffle-system-mark-calabrese|
St. Patrick's Day Monte|Dan Harlan|15.9|n:st-patrick-s-day-monte-dan-harlan|
Simpatico Plus|David Regal|25.9|n:simpatico-plus-david-regal|
Royal Redo|Bill Wisch|20.9|n:royal-redo-bill-wisch|
R.I.P. (Restored in Pieces)|Cameron Francis|20.9|n:r-i-p-restored-in-pieces-cameron-francis|
Diminish|Damian Surr|83|x:tours-de-magie-avec-cartes/1772-diminish-by-damian-surr.html|?
Cardboard Chameleons|Daryl|19|x:tours-de-magie-avec-cartes/205-cardboard-chameleons-by-daryl.html|?
Jeu Radio, Svengali Deck Bicycle||13.2|x:tours-de-magie-avec-cartes/319-bicycle-svengali-deck-blue-back.html|?
Perfect Open Prediction|Boris Wild|25.9|n:perfect-open-prediction-boris-wild|
Pipe Dream|Josh Maddocks|15.9|n:pipe-dream-josh-maddocks|
Open|Marcus Eddie|20.9|n:open-marcus-eddie|
ODD|Marcus Eddie|14.9|n:odd-marcus-eddie|
Miracle Monte|Anthony Owen|20.9|n:miracle-monte-anthony-owen|
Lightning Bolt|Jay Sankey|16.9|n:lightning-bolt-jay-sankey|
Lone Stranger|Paul Richards|20.9|n:lone-stranger-paul-richards|
Loaded|Marcus Eddie|14.9|n:loaded-marcus-eddie|
iSolation|Peter Eggink|35.9|n:isolation-peter-eggink|
In a Bind|Jay Sankey|15.9|n:in-a-bind-jay-sankey|
Her Card His Card|Cody Fisher|25.9|n:her-card-his-card-cody-fisher|
Fine Print|Jay Sankey|20.9|n:fine-print-jay-sankey|
Easy Aces|Martin Braessas|30.9|n:easy-aces-martin-braessas|
Electro|Josh Burch|10.9|n:electro-josh-burch|
Diamonds are Forever|Rick Lax|20.9|n:diamonds-are-forever-rick-lax|
DiVision|Luke Dancy|15.9|n:division-luke-dancy|
Compressed Deck|Luke Dancy|20.9|n:compressed-deck-luke-dancy|
Colossal Blizzard 2.0|Magick Balay|30.9|n:colossal-blizzard-2-0-magick-balay|
Big Finish|Jay Sankey|20.9|n:big-finish-jay-sankey|
Starstruck, l'étoile|Alex Latorre|29.9|n:starstruck-alex-latorre|
StarStruck Red|Jay Sankey|69.9|n:starstruck-red-dvd-and-gimmicks-by-jay-sankey-trick|
Bicycle Six Card Repeat||9.9|n:bicycle-six-card-repeat|
The 6 Cards|Mayette Magie Moderne|30.9|n:the-6-cards-by-mayette-magie-moderne|
Bicycle Haunted Deck||11.9|n:bicycle-haunted-deck|
Bicycle Impossible Search||16.9|n:bicycle-impossible-search|
Bite Card Bicycle||4.9|n:bite-card-bicycle|r
Color Changing Deck|Gianfranco Preverino|9.9|n:color-changing-deck-by-gianfranco-preverino|
Magnetic Card Box||21.9|n:magnetic-card-box|
Card to Wallet||16.9|n:card-to-wallet|
Card to Wallet, No Palm||16.9|n:card-to-wallet-no-palm|
Portefeuille Himber classique||9.9|n:himber-wallet|r
Wild Joker||4.9|n:wild-joker|r
Transpo Cards|Magic Dream|4.9|n:transpo-cards|
Oil and Water (Bicycle)|My Magical Project|9.9|n:oil-and-water-bicycle|
Mis Prediction|Vincenzo Di Fatta|4.9|n:mis-prediction|
The Ultimate Wow|Dan et Dave Buck|4.9|n:the-ultimate-wow|
Cards Across Plus|Casey Tang|49.9|n:cards-across-plus-red-backs|
Instant Transformation||5.9|n:instant-transformation|d
Bicycle One Way, jeu à forcer||9.9|n:bicycle-supreme-line-one-way-forcing-deck|
Bicycle Mental Photography||14.9|n:mental-photography|d
Bicycle Mental Photography, Supreme Line||15.9|n:bicycle-mental-photography-deck-supreme-line|
Invisible Deck Bicycle, Supreme Line||10.9|n:bicycle-supreme-line-invisible-deck|
Bicycle Big Box Invisible, jeu géant||26.9|n:bicycle-big-box-invisible-red-back|
Bicycle X-Ray Deck|Magic Dream|15.9|n:bicycle-x-ray-deck-1|
Bicycle Brainwave Deck||9.9|n:bicycle-brainwave-deck|
Bicycle Svengali Deck||10.9|n:bicycle-svengali-deck|
The Deck That Shuffles Itself|Dominique Duvivier|39.9|n:the-deck-that-shuffles-itself-gimmick-and-online-instructions-by-dominique-duvivier-trick|
Double Mental|Dominique Duvivier|44.9|n:double-mental-red-by-dominique-duvivier|
Barking Dog|Etienne Pradier|30.9|n:barking-dog-by-etienne-pradier|
The Trick That Cannot Be Explained|Roberto Giobbi|30.9|n:the-trick-that-cannot-be-explained-by-roberto-giobbi|
M-Case|Mickael Chatelain|44.9|n:m-case-red-by-mickael-chatelain|
The Last Prediction|Kneill X|24.9|n:bigblindmedia-presents-the-last-prediction-by-kneill-x|
R & B Phenomena|Iñaki Zabaletta|59.9|n:r-b-phenomena-blue-by-inaki-zabaletta-and-vernet-magic-dvd|
Hole 2.0|Mickael Chatelain|39.9|n:hole-2-0-red-by-mickael-chatelain-trick|
Pick Me|Mickael Chatelain|49.9|n:pick-me-red-by-mickael-chatelain-trick|
Trisection|Mickael Chatelain|44.9|n:trisection-red-by-mickael-chatelain|
Impossible, l'enveloppe|Mickael Chatelain|49.9|n:impossible-red-by-mickael-chatelain|
VIP|Mickael Chatelain|44.9|n:vip-by-mickael-chatelain-trick|
Magical Plunger|Tenyo|30.9|n:magical-plunger-2016-by-tenyo-co-trick|
Magical Plunger|Tenyo|22.5|g:tour-magie_7822_7_44_magic-plunger.html|
X-Ray Vision|Magic Apple|19.9|n:x-ray-vision-updated-by-magic-apple|
Another World|Rob Zabrecky|30.9|n:another-world-by-rob-zabrecky-and-magic-apple-trick|
Shadow Wallet|Dee Christopher|84.9|n:shadow-wallet-leather-gimmick-and-online-instructions-by-dee-christopher-and-1914-trick|
Four Stack|Zihu|39.9|n:four-stack-blue-by-zihu-trick|
The Poliza|Adrian Vega|39.9|n:the-poliza-japan-by-adrian-vega-trick|r
Mirrorize|Loran|30.9|n:mirrorize-poker-by-loran-trick|
Materialize|Anthony Vasquez|44.9|n:materialize-kd-by-anthony-vasquez-twister-magic|
Stickman Bob, la silhouette|Kieron Johnson|64.9|n:the-return-of-stickman-bob-gimmicks-and-online-instructions-by-kieron-johnson-trick|
The Card Pickers T-Shirt||79.9|n:the-card-pickers-t-shirt|
Get Sharky|Christoph Borer|99.9|n:get-sharky-large-index|
Spoon Cards||2.25|g:tour-magie_9242_2_4_spoon-cards.html|
Dessin kinesthésique (Bicycle)||8.5|g:tour-magie_15715_8_47_dessin-kinesthesique-bicycle.html|
Houlette impromptue||8.5|g:tour-magie_931_8_47_houlette-impromptue.html|
Ambitious Brick|Julio Montoro|39.5|g:tour-magie_12995_7_45_ambitious-brick.html|
Another Pocket Illusion|Astor et Aldo Colombini|25|g:tour-magie_15669_7_45_another-pocket-illusion.html|r
Avatar Cards|Astor|31.5|g:tour-magie_15668_7_45_avatar-cards.html|
Bermuda|Nicholas Lawrence|39.5|g:tour-magie_12997_7_45_bermuda.html|
52 B'Wave Jumbo 2.0|Iñaki Zabaletta|59.5|g:magie-paranormal_48_mentalisme.html#52-bwave|
52 to 1 Deck|Wayne Fox|34.5|g:magie-paranormal_48_mentalisme.html#52-to-1|
A Cut Above|Kenton Knepper|29.5|g:magie-paranormal_48_mentalisme.html#cut-above|
ACAALI|Ali Nouira|30|g:magie-paranormal_48_mentalisme.html#acaali|r
In Air|Mickael Chatelain|44.9|n:in-air-red-by-mickael-chatelain|
One by One|Mickael Chatelain|74.9|n:one-by-one-blue-by-mickael-chatelain|
The Stolen Cards|Lennart Green et Hanson Chien|49.9|n:the-stolen-cards-limited-edition-by-lennart-green-takumi-takahashi-and-hanson-chien|
Ambihole 2.0|Mickael Chatelain|44.9|n:ambihole-2-0-red-by-mickael-chatelain|
Scaandal is Back|Adrian Vega|49.9|n:scaandal-is-back-red-by-adrian-vega|
Quick Change Kings|Vincenzo Di Fatta|14.9|n:quick-change-kings-by-vincenzo-di-fatta-1|
Ouroboros Deck|Martin Braessas|39.9|n:ouroboros-deck-by-martin-braessas|
Universal Deck|Adriano Zanetti|59.9|n:universal-deck-by-adriano-zanetti|
Card to Bell, la sonnette|TCC et Ernesto Melero|44.9|n:card-to-bell-by-ernesto-melero-tcc-magic|r
Portal|Mickael Chatelain|39.9|n:portal-by-mickael-chatelain|
Impact|Rubén Goñi|29.9|n:impact-by-ruben-goni|
Canvas Deck|Jakey|34.9|n:canvas-deck-by-jakey|r
Miracle 3|Peter Duffie|36.9|n:miracle-3-peter-duffie|
Holographic Card||10.9|n:holographic-card|
En ordre||5.9|n:en-ordre|
Metamorphosis|Rubén Goñi|34.9|n:metamorphosis-by-ruben-goni|
Ghost Card|Rubén Goñi|39.9|n:ghost-card-by-ruben-goni|
Houdini's Metamorphosis|Joe Hernandez|34.9|n:houdinis-metamorphosis-blue-by-joe-hernandez|d
Bicycle Paradox, la prédiction parfaite|Vincenzo Di Fatta|14.9|n:bicycle-paradox-vincenzo-di-fatta-la-prediction-parfaite|
Framed, la prédiction encadrée||49.9|n:framed-la-prediction-encadree|
Glitch, l'étui qui se transforme|Stefanus Alexander|9.9|n:glitch-stefanus-alexander-letui-qui-se-transforme|r
Cigarette Through Card, Bicycle||9.9|n:cigarette-through-card-bicycle-la-cigarette-a-travers-la-carte|
Four Kings, Bicycle||9.9|n:four-kings-bicycle-les-quatre-rois|
The Vampire||9.9|n:the-vampire-le-vampire|
Floating Card||9.9|n:floating-card-la-carte-flottante|
Three Card Monte||9.9|n:three-card-monte-le-bonneteau|
The Haunted Card||9.9|n:the-haunted-card-gimmick-seul|
Instant Change||14.9|n:instant-change-la-carte-reconstituee|
Bicycle Cheek to Cheek||9.9|n:bicycle-cheek-to-cheek-mixte-bleu-et-rouge|
Just That Ultimate||9.9|n:just-that-ultimate|
Royal Transposition, cartes géantes||64.9|n:royal-transposition-la-transposition-royale|
Rising Card, la carte qui monte||9.9|n:rising-card-la-carte-qui-monte|
Frogy|Ilusionista Snake|59.9|n:frogy-ilusionista-snake|
Sinked|Anthony Andres|34.9|n:sinked-anthony-andres|
Oil & Water, l'huile et l'eau||9.9|n:oil-water-lhuile-et-leau|
Ghost Ink|Red Dragon|9.9|n:ghost-ink-red-dragon|
Zig Zag Card, jumbo||14.9|n:zig-zag-card-jumbo|
Royal Prevision|Vincenzo Di Fatta|54.9|n:royal-prevision-vincenzo-di-fatta|
Crystal Thought Condenser||9.9|n:crystal-thought-condenser-le-cube-de-cristal|
Reverse One|Tony Binarelli|19.9|n:reverse-one-tony-binarelli|
Poker Transformation Bicycle||9.9|n:poker-transformation-bicycle|
Blow Out!, les allumettes||9.9|n:blow-out-les-allumettes-soufflees|
Connections|Vincenzo Di Fatta|9.9|n:connections-vincenzo-di-fatta|
Super Prediction, les trois dames||9.9|n:super-prediction-les-trois-dames|
Sintonia|Vincenzo Di Fatta|24.9|n:sintonia-vincenzo-di-fatta|
Selfie King|Julio Montoro et Victor Sanz|34.9|n:selfie-king-julio-montoro-victor-sanz|
Jump|Jordan Victoria|24.9|n:jump-jordan-victoria|
Ascendio, la carte qui monte||24.9|n:ascendio-carte-montante|
Jumping Aces, les as voyageurs||9.9|n:jumping-aces-les-as-voyageurs|
Magic Frame|Christophe Rossius|30|n:magic-frame-christophe-rossius|
Jeu biseauté, Stripper Deck éco||9.9|n:jeu-biseaute-stripper-deck-modele-eco|
The One|Vincenzo Di Fatta|19.9|n:the-one-vincenzo-di-fatta|
Ripped Travel|Craziest|34.9|n:ripped-travel-craziest|
Knock Out Prediction||9.9|n:knock-out-prediction|
Card Bowl, coupe à cartes||24.9|n:card-bowl-coupe-a-cartes|
Push, la carte à travers le billet|Sultan Orazaly|19.9|n:push-sultan-orazaly-la-carte-a-travers-le-billet|
3 Deck|Adrian Vega|49.9|n:3-deck-adrian-vega-crazy-jokers|
Hole Shake, les trous qui se déplacent||9.9|n:hole-shake-les-trous-qui-se-deplacent|
Prediction Metamorphosis||9.9|n:prediction-metamorphosis-la-prediction-qui-se-transforme|
Shrinking Cards||9.9|n:shrinking-cards-les-cartes-qui-retrecissent|
Jeu Bicycle jumbo à forcer|Bicycle|24.9|n:jeu-bicycle-jumbo-a-forcage-one-way-forcing-deck|
Moving Point|Andrew|34.9|n:moving-point-andrew|
Stamp Matrix||29.9|n:stamp-matrix-devil|
L'Imprimerie, Printing|Dominique Duvivier|14.9|n:limprimerie-printing-dominique-duvivier|
Telepathy, grand modèle||9.9|n:telepathy-grand-modele-cartes-de-telepathie|
No F*ing Way!|Vincenzo Di Fatta|9.9|n:no-f-ing-way-vincenzo-di-fatta|
Magic Card Box||9.9|n:magic-card-box-boite-a-transformation|
Incredible Change, Wow||9.9|n:incredible-change-wow-changement-de-carte|
Jeu Svengali standard||9.9|n:jeu-svengali-standard|
Splice, la coupe invisible|Tony Parx|29|n:splice-tony-parx|
Show Biz Card, la carte de visite animée|Guy Bavli|34|n:show-biz-card-la-carte-de-visite-animee|
Striking Match, prédiction jumbo|Dan Harlan|18|n:striking-match-la-prediction-jumbo|
Ricochet!|R. Paul Wilson|25|n:ricochet-the-ultimate-reset|
Cards to Money||16|n:cards-to-money-les-cartes-deviennent-des-billets|
Visible Invisibility|Jeff Ezell|15|n:visible-invisibility-jeff-ezell|
Sudden Deck 2|David Regal|54|n:sudden-deck-2-david-regal|
Hollow 2|Menny Lindenfeld|39|n:hollow-2-menny-lindenfeld|
Backward in Time, la carte Albo|Michael Ammar|24.4|n:backward-in-time-la-carte-albo-de-michael-ammar|
Astro Magic|Philippe Molina|12.9|n:astro-magic-philippe-molina|
Melero Deck|Ernesto Melero|44.9|n:melero-deck-by-ernesto-melero-tcc-magic|
Étui à disparition|MagicPro|19.9|n:etui-a-disparition-coffret-magicpro|
Don't Blink|Salvador Sufrate|50|n:don-t-blink-salvador-sufrate|
Postcards|Hernán Macagno|60|n:postcards-hernan-macagno-tango-magic|
Print Card|Mickael Chatelain|35|n:print-card-mickael-chatelain|
Jumbo Sexy Vision||35|n:jumbo-sexy-vision|
Mental Card Transposition||14|n:mental-card-transposition|
Revolution Box, carte signée|Alexis de la Fuente|39.9|n:revolution-box-alexis-de-la-fuente|
Diagonal, Bicycle||16|n:diagonal-le-jeu-bicycle-coupe-en-diagonale|
Erazed|Mathieu Bich|39|n:erazed-mathieu-bich|
Magic Show, le magicien animé|MagicPro|19.9|n:magic-show-le-magicien-anime|
NFW|Gary Freed|18.94|n:nfw-gary-freed|
Card Changing Tripod||30|n:card-changing-tripod-le-trepied-a-transformation|
Incredible Reverse||4|n:incredible-reverse-les-cartes-acrobatiques|
Impossible Search||22.5|n:impossible-search-recherche-impossible|
Frame-Up, le cadre aux 52 cartes||25|n:frame-up-le-cadre-aux-52-cartes|
Shock Deck|J.B. Chevalier|22|n:shock-deck-le-jeu-qui-change-de-couleur|
Fan To See||9|n:fan-to-see-l-eventail-grandissant|
Biting Through a Card, la carte mordue|Funtime Magic|11.95|n:biting-through-a-card-la-carte-mordue|
Twist Card|Mickael Chatelain|25|n:twist-card|
Just Name It|Jay Sankey|22.5|n:just-name-it-la-prediction-de-jay-sankey|
Card Shark|Jeff Case|17.8|n:card-shark-le-requin-de-jeff-case|
Final Aces My Way|Jean Merlin|30|n:final-aces-my-way|
Tricycle, étuis Bicycle|Jean Merlin|30|n:tricycle-les-etuis-de-jean-merlin|
Dots Impossible|Royal Magic|7.9|n:dots-impossible|
DNA, l'empreinte de la carte|Mark Jenest|31|n:dna-l-empreinte-de-la-carte|
Poor Man's Casino|Mathieu Bich|36.9|n:poor-man-s-casino|
Heartbeat, la carte au cœur|Mark Mason|17.9|n:heartbeat-la-carte-au-coeur|
Technicolor Thunder|David Solomon|20|n:technicolor-thunder|
Odd Couple|Aldo Colombini|20|n:odd-couple|
Biting Sensations|Meir Yedid|28|n:biting-sensations|
Rider, The Runaway Deck|Fantasio|22|n:rider-the-runaway-deck|
Fusion Card|Henry Evans|15.9|n:fusion-card|
Dream Queen, la dame rêvée|Funtime Magic|8.9|n:dream-queen-dame-revee-funtime-poker|
The Cartoon Hole|Kyle Purnell|29.9|n:the-cartoon-hole-kyle-purnell|r
Fan-Tastic Message, ventilateur|Vincenzo Di Fatta|14|n:fan-tastic-message|
Vegas Visit, cartes et DVD|Joshua Jay|40|n:vegas-visit-joshua-jay-cartes-dvd|
Ambihole 2.0|Mickael Chatelain|34.5|g:tour-magie_16504_5_26_ambi-hole-20.html|n
Portal|Mickael Chatelain|32.5|g:tour-magie_16503_5_26_portal.html|n
My Christmas Tree||9.5|g:tour-magie_15318_5_28_my-christmas-tree.html|n
Ultimate Bicycle Jumbo 3 Card Monte|Michael Skinner|18|g:tour-magie_16370_9_49_ultimate-bicycle-jumbo-3-card-monte.html|n
Transpa Vision, Tenyo|Tenyo|17|g:tour-magie_16464_7_44_transpa-vision.html|n
Sun Deck|Yoan Tanuji|39.5|g:tour-magie_16451_5_27_sun-deck.html|n
Tree Deck|Yoan Tanuji|39.5|g:tour-magie_16450_5_27_tree-deck.html|n
Fracture|Rizki Nanda|30|g:tour-magie_16363_5_26_fracture.html|n
PIC|Mickael Chatelain|31.5|g:tour-magie_15836_5_26_pic.html|n
6ème Sens|Mickael Chatelain|34.5|g:tour-magie_15841_5_26_6eme-sens.html|n
Chronocard|Mickael Chatelain|34.5|g:tour-magie_15846_5_26_chronocard.html|n
Seventh Sense|Astor|24.5|g:tour-magie_15693_5_26_seventh-sense.html|n
Impact|Rubén Goñi|24.9|t:close-up-et-micromagie/cartes/impact-by-ruben-go-i.html|n
Find the Queen (Bicycle)||14.9|n:find-the-queen-bicycle
CardiFly|TrickTok|19.9|n:cardifly
Le Joker Orchestra|Les Clefs de la Magie|20|n:le-joker-orchestra
Jeu électrique Bicycle||14.5|g:tour-magie_713_15_88_jeu-electrique-bicycle-38-cartes.html
Jeu électrique, 44 cartes||9.5|g:tour-magie_4447_15_88_jeu-electrique-44-cartes.html
Jeu électrique, Electric Deck||10|x:jeux-de-cartes-truques/1838-electric-deck.html|n?
Illusion d'optique éventail||2.5|g:tour-magie_13423_2_6_illusion-doptique-eventail.html`,
"Pièces":`Follow|Maxence Vire|65|p:follow
La Pièce à travers le Verre||15|p:la-piece-a-travers-le-verre-les-clefs-de-la-magie-debutants-magic
Pièce à travers le T-shirt|Tango|69.9|p:piece-a-travers-tee-shirt-gimmick-tango|d
Vegas Dream|Bill Cheung|79|p:vegas-dream-chinam-leung-bill-cheung
Scotch and Soda magnétique (2 € et 50 c)|Tango|79|p:scotch-and-soda-euros-magie-pieces-tango
Super Scotch and Soda magnétique (2 € et 50 c)|Tango|89|p:super-scotch-and-soda-2-euros-et-50-centimes-tango-magic
The Code (version française)|Fenik|90|p:the-code-fenik
Glint Project|Ji Luc|20|p:glint-project-ji-luc
La Pièce Fantôme||15|p:la-piece-fantome-les-clefs-de-la-magie
La Pièce Caméléon||25|p:la-piece-cameleon-les-clefs-de-la-magie
Sucker Punch Revolutions|Murphy's Magic|59.9|p:sucker-punch-revolutions-mark-southworth-murphys-studio
The Salt Shaker|Magic Dream|120|p:the-salt-shaker
Les Pièces Voyageuses|Magic Dream|15|p:les-pieces-voyageuses
Elevated Matrix|Anthony Owen|39.9|p:elevated-matrix
Copper Silver (2 € et 50 c)|Tango|34.9|p:magie-copper-silver-2-euro-50-cts
The Tunnel|TCC|69.9|p:the-tunnel
Foulard à disparition de pièce||14.9|p:foulard-a-disparition-de-piece-noir
Bow and Arrow|Bacon Magic|19.9|p:bow-and-arrow-bacon-magic
Sweet Prediction + foulard à disparition|Ted Bogusta|99|p:sweet-prediction-ted-bogusta|r
Deadman's Hand|Matthew Wright|46.9|p:deadmans-hand-matthew-wright|d
Vanishing Nickel|John Cornelius|29.9|p:vanishing-nickel-john-cornelius
The Secret, Red Edition|Sylvain Vip et Maxime Schucht|75|p:the-secret-3eme-edition|r
Threaded|Avi Yap|69.9|p:threaded-avi-yap|r
Coin Thru Coin, 2 euros||14.9|p:coin-thru-coin-2-euro
Coin Thru Coin, 2 euros||15|b:coin-thru-coin-2-euro
Pierced Coins||15|b:pierced-coins|?
Okito Box Natural||14.9|p:okito-box-natural
Boston Box Natural||14.9|p:boston-box-natural
The Night Shade Project|Craig Petty|295|p:the-night-shade-project-set-de-pieces|rd
Bottle, Pocket Edition|Mickael Chatelain|49.9|p:bottle-pocket-gentlemens-magic-mickael-chatelain-urbain
Double Cross|Mark Southworth|69.9|n:double-cross-chris-smith
Python Pen, le stylo pour la torsion de pièces|Magic Makers|56|n:python-pen-le-stylo-pour-la-torsion-de-pieces
Sucker Punch|Mark Southworth|35|x:close-up-/206-sucker-punch-by-mark-southworth.html|?
Porte-monnaie d'apparition||20|x:tours-de-magie-de-pieces/17-porte-monnaie-d-apparition.html|?
Boston Box, format 2 euros||14.9|n:boston-box-2-euro-size
Coin Shackles|TCC|19.9|n:coin-shackles-tcc-magic
Boîte Okito, laiton|Tango|24.9|n:magie-boite-okito-2-euro|d
Cat Burglar|Davio Wu|29.9|n:cat-burglar
Sword Reward|Tenyo|24.9|n:sword-reward
The Ying Yang Poker Chips||34.9|n:the-ying-yang-poker-chips
Mirage Coin Set Extreme|Craig Petty|195|n:mirage-coin-set-extreme-edition|r
Catch|Vanishing Inc.|29.9|n:catch-vanishing-inc-disparition-piece
Lethal Tender|Tango|34.9|n:lethal-tender-1-2
Coin Flash|Andrew|49.9|n:coin-flash-andrew
The Sandwich! Coin Set|Mario Lopez|179|n:the-sandwich-coin-set-mario-lopez
The Challenge|Mario Lopez|74.9|n:the-challenge-mario-lopez-cardshark
Kings Secret|Matthew Wright|36.9|n:kings-secret|r
Duvivier Coin Box|Dominique Duvivier|89|n:divivier-coin-box
Air Vanish|Ellusionist|49.9|n:air-vanish-ellusionist
Hopping Half chinoise|Olivers Magic|59.9|n:hopping-half-chinoise-morgan|r
Pen Through Coin|Michael Ammar|24.9|n:pen-through-coin-michael-ammar|d
Prokito|Brian Watson|90|n:prokito-brian-watson
PPP2|Ponta the Smith|36.9|n:ppp2-ponta-the-smith
Mirror Heart|N2G|34.9|n:mirror-heart-n2g|d
Super Picks|Josh Burch|39.9|n:super-picks-josh-burch-penguin-magic
Super Coin 2.0|Mago Flash|29.9|n:super-coins-2
Money Illusion||10|x:tours-de-magie-de-pieces/921-money-illusion.html|?
Liberty Vanish 1.1|Masuda|25|x:close-up-/491-liberty-vanish-11-by-masuda-trick.html|?
The Ickle Pickle Nickel 2.0|Ickle Pickle Magic|19.9|n:the-ickle-pickle-nickel-2-0-by-ickle-pickle-magic|n
Purse Box|Magic's Express|179.9|n:purse-box-half-dollar-size-by-juan-colas-and-magics-express|n
Okito Box et 5 pièces Morgan|Bacon Magic|64.9|n:okito-box-one-dollar-version-5-replica-morgan-coins-by-bacon-magic|n
Okito Box et 5 pièces Morgan|Bacon Magic|57|k:okito-box-5-replica-morgan-coins-bacon-magic|n
The Fate Coin|Murphy's Magic|9.9|n:the-fate-coin-yes-no-by-murphys-magic|n
The Fate Coin|Murphy's Magic|5|k:the-fate-coin-yes-no-murphys-magic|n
Bottle Infinity|Urbain et Mickael Chatelain|79.9|n:bottle-infinity|n
Bottle Infinity|Urbain et Mickael Chatelain|95|k:bottle-infinity-urbain-m-chatelain-gentlemens-magic|nr
Okito Cookie|Quique Marduk|29|k:okito-cookie-quique-marduk|n
Super Scotch and Soda Morgan|Tango|70|k:super-scotch-and-soda-morgan-tango-magic|n
Fire to Liberty|Giacomo Bertini|69|k:fire-to-liberty-giacomo-bertini|nr
Miracle Pickpocket|R. Paul Wilson|20.9|n:miracle-pickpocket-r-paul-wilson|
Slapped Flat|Chris Larson|15.9|n:slapped-flat-chris-larson|
Zag|Mike Gallo|35.9|n:zag-by-mike-gallo-mike-gallo|
Silverado|Curtis Kam|30.9|n:silverado-curtis-kam|
Raven Mini Penny||20.9|n:raven-mini-penny-requires-raven-starter-kit|
Raven Mint||20.9|n:raven-mint|
Impression Vanish|Peter Boie|30.9|n:impression-vanish-peter-boie|
Grab Bag|Rick Lax|20.9|n:grab-bag-rick-lax|
Fist Full of Dollars|Gregory Wilson|89.9|n:fist-full-of-dollars-gregory-wilson|
Energy Coins|Matt Mello|54.9|n:energy-coins-matt-mello|
Curious George|The Other Brothers|25.9|n:curious-george-the-other-brothers|
Coin Fusion|Gregory Wilson|44.9|n:coin-fusion-gregory-wilson|
Coin Collector|Jay Sankey|10.9|n:coin-collector-jay-sankey|
Coinnect|Seth Race|30.9|n:coinnect-seth-race|
Coinception|Roddy McGhie|44.9|n:coinception-roddy-mcghie|
Champ|Rick Merrill|20.9|n:champ-rick-merrill|
CBS (Copper Brass Silver)|Paul Vigil|89.9|n:cbs-copper-brass-silver-paul-vigil-paul-vigil|
Banjo Coin|The Other Brothers|25.9|n:banjo-coin-the-other-brothers|
Okito Box Half Dollar|Tango|34.9|n:okito-box-half-dollar-b0005-by-tango-magic|
Magnetic Cards|Chazpro Magic|15.9|n:magnetic-cards-2-pack-double-back-blue-by-chazpro-magic-trick|
Banked, bouteille|Taiwan Ben|44.9|n:banked-red-coca-cola-gimmicks-and-online-instructions-by-taiwan-ben-trick|
Super Triple Coin|Johnny Wong|159.9|n:double-face-super-triple-coin-copper-peace-dollar-version-by-johnny-wong|
Innocence Coin||14.9|n:innocence-coin-gold|
Distancia (demi-dollar)|Les French Twins|139.5|g:tour-magie_12808_8_47_distancia-demi-dollar.html|
Benz|Sean Fields|34.5|g:tour-magie_13642_8_47_benz.html|
Coin Bender||16.5|g:tour-magie_8953_8_47_coin-bender.html|
Double Cross|Mark Southworth|56.5|g:tour-magie_11172_7_38_double-cross.html|
Fire Coin, pièce en feu||59.9|n:fire-coin-joke|
Fantastic Coins, 0,50 €||9.9|n:fantastic-coins-pieces-de-0-50|
Chinese Coin Palace||79.9|n:chinese-coin-palace-le-palais-de-la-piece-chinoise|
Okito Box, format poche||14.9|n:okito-box-format-poche|
Coin Thru Glass, la pièce à travers le verre||9.9|n:coin-thru-glass-la-piece-a-travers-le-verre|
Scotch and Soda, demi-dollar||9.9|n:scotch-soda-half-dollar-centavos-mexicain|
Coin Exchange, l'échange de pièces||14.9|n:coin-exchange-lechange-de-pieces|
No Way!, la pièce dans les boîtes||9.9|n:no-way-de-la-piece-aux-boites-gigognes|
Flipper Half Dollar éco||9.9|n:flipper-half-dollar-coin-modele-eco|
Pierced Coins||9.9|n:pierced-coins-les-pieces-transpercees|
Ghost Coin éco||9.9|n:ghost-coin-modele-eco-la-piece-fantome|
Coin Bag, sac à pièce jumbo||9.9|n:coin-bag-sac-a-piece-jumbo|
Space Coins||9.9|n:space-coins|
Pull Coin, 2 euros|Tango Magic|22.5|n:pull-coin-piece-de-2-euros-tango-magic|
Hung, Drawn & Quartered|Mark Mason|120|n:hung-drawn-quartered-mark-mason|
H€ros|David Ethan|25|n:h-ros-david-ethan|
Coin Card|Danny Archer|20|n:coin-card|
Flying Coins|Marvin's Magic|24|n:flying-coins-les-pieces-voyageuses|
Dollar and Quarter|Henry Evans|18|n:dollar-and-quarter|
Mummy Hand|Hanson Chien|39.9|n:mummy-hand-hanson-chien|
Coin-Centric, Tenyo|Tenyo|16.5|g:tour-magie_16465_7_44_coin-centric.html|n
Sucker Punch Revolutions|Mark Southworth|49.5|g:tour-magie_16380_7_38_sucker-punch-revolutions.html|n
Coin Fantasy||119.9|t:close-up-et-micromagie/pieces/coin-fantasy.html|n
The Key Coin Mystery, TrickStarters|Theory11|24.9|n:trickstarters-the-key-coin-mystery-zach-kind-theory11`,
"Billets":`Cash Flow||45|b:cash-flow
Le Stylo à travers le Billet|Les Clefs de la Magie|15|n:le-stylo-a-travers-le-billet-les-clefs-de-la-magie-debutants-magic
Instant Paper to Money|Miguel Pizarro|59.9|n:instant-paper-to-money-miguel-pizarro
Instant Paper to Money, version enfants|Miguel Pizarro|59.9|n:instant-paper-to-money-kid-version-euro-miguel-pizarro-crazy-jokers
Anything To Matchbox (ATM)|Axel Vergnaud|39.9|n:anything-to-matchbox-axel-vergnaud|r
L'Imprimerie Merveilleuse|Magic Dream|15|n:l-imprimerie-merveilleuse
Cash-Cash|Philippe Molina|19.9|n:cash-cash-philippe-molina
Cashflow|Conjuring Lab|49.9|n:cashflow-yves-doumergues-conjuring-lab
Extreme Burn 2.0: Locked & Loaded|Richard Sanders|44.9|n:dvd-extreme-burn-2
Canvas (euro)|KimTung Lim|54.9|n:tour-de-magie-canvas|rd
Write-Thru|Bizzaro|54.9|n:write-thru-bizzaro
Phoenix (euro)|Hanson Chien|49.9|n:phoenix-hanson-chien-higar
Paper 2 Cash (Tierce Cash)|JC Rosenberg|24.9|n:paper-2-cash-jc-rosenberg
Bill Flash Card|Mickael Chatelain|34.9|n:bill-flash-card-mickael-chatelain
Slide Project|Sébastien Calbry|29.9|n:slide-project-sebastien-calbry|r
Money Money|Mickael Chatelain|39.9|n:money-money-mickael-chatelain
Flash Cash|Zach King et Theory11|24.9|n:trickstarters-flash-cash-zach-king-theory11
Gravity|Mickael Chatelain|34.9|n:gravity-mickael-chatelain|r
Infinite Money (euro)|Tora Magic|34.9|n:infinite-money-euro-tora-magic
Blink Blank (The Cash)|Tenyo|19.9|n:blink-blank-tenyo-2022
Blink Blank|Tenyo|16|x:close-up-/1739-tenyo-blink-blank.html|?
Inflation|Patrick Kun|79.9|n:inflation-patrick-kun
Petty Cash|Craig Petty|36.9|n:petty-cash-craig-petty|r
Chop|Craig Petty|44.9|n:chop-craig-petty
Instant Transfer|William Tyrrell|49.9|n:instant-transfer-will-tyrrell
Spring Bills|Alan Wong|32.9|n:spring-bills-euros-alan-wong
B.H. Bill Production 2.0|Juan Pablo Ibañez|54.9|n:bh-bill-production-2-0-juan-pablo-eur
No Print|Mickael Chatelain|34.9|n:no-print-mickael-chatelain
Slim Bill Tube|Olivers Magic|29.9|n:slim-bill-tube-laiton
Premonition|Mickael Chatelain|34.9|n:premonition-mickael-chatelain
Fruitfull 2.0|Juan Pablo Ibañez|34.9|n:fruitfull-2-juan-pablo-ibanez|r
Pierced|Murphy's Magic|19.9|n:pierced-murphys-magic
Blank Night, édition 2025|John Archer|36.9|n:blank-night-2025-john-archer
Dissolve|Chiam Yu Sheng|36.9|n:dissolve-chiam-yu-sheng
Maverick Trick|Dee Christopher|85|n:maverick-dee-christopher
Money Maker 2.0|Smagic Productions|49.9|n:money-maker-2-0-smagic-productions
Money Talks|Tora Magic|24.9|n:money-talks-tora-magic
Money Switch|Mickael Chatelain|29.9|n:tour-de-magie-money-switch
Black Lips|Julio Montoro, Victor Sanz et Ultrabello|49.9|n:black-lips-julio-montoro-victor-sanz-ultrabello
Spring Money|Tora Magic|44.9|n:spring-money-tora-magic
Moneyball Production|Bond Lee|39.9|n:moneyball-bond-lee
FireInk|Marcos Cruz|29.9|n:fire-ink-marcos-cruz
Card Cash|Arteco Production|14.9|n:card-cash-arteco-production
Misled Pen|Timothy Wenk|39.9|n:misled-pen-timothy-wenk
Push Plus|Sultan Orazaly|39.9|n:push-plus-sultan-orazaly
Flash|Chris Webb|34.9|n:flash-chris-webb
Easy Money|Spencer Kennard|39.9|n:easy-money-spencey-kennard
Bankable (euro)|Eric Stevens|56|k:bankable-euro-eric-stevens|nr
Card Cash|Arteco Production|14.9|a:card-cash|n
Bills to Cash|Tora Magic|29.9|k:bills-to-cash-tora-magic|n
Rainmaker|Karl Hein|20.9|n:rainmaker-karl-hein|
Melt 2.0|Matthew Johnson|14.9|n:melt-2-0-matthew-johnson|
Misled|Timothy Wenk|25.9|n:misled-timothy-wenk|
Treasury|Derek Ostovani|44.9|n:treasury-derek-ostovani|
Thru|Alan Rorrison|20.9|n:thru-alan-rorrison|
Smooth|Nicholas Lawrence|44.9|n:smooth-by-nicholas-lawrence-nicholas-lawrence|
Revamp|Nicholas Lawrence|44.9|n:revamp-by-nicholas-lawrence-nicholas-lawrence|
Breach|Patrick Kun|20.9|n:breach-patrick-kun|
Bill-usion|Eric Stevens|30.9|n:bill-usion-eric-stevens|
Money Printer, grand modèle||24.9|n:money-printer-big|r
Avid Cardboards, Triple Change||9.9|n:avid-cardboards-triple-change|
Mysterious Cardboards|Magic Dream|4.9|n:mysterious-cardboards|
Flick Envelope||9.9|n:flick-envelope|r
Pen Thru Anything|Vincenzo Di Fatta|4.9|n:pen-thru-anything-by-vincenzo-di-fatta|
Mystery Key Test, les clés|Sorcier Magic|129.9|n:mystery-key-test-by-sorcier-magic-trick|
Money Maker, imprimerie de scène||29.9|n:imprimerie-de-billets-version-scene-money-maker-stage-size|
Marker à travers le billet||8.9|n:marker-a-travers-le-billet-magic-trick-marker|
Bill Boxes From Empty Bag, sac vide||24.9|n:bill-boxes-from-empty-bag-boites-billets-du-sac-vide|
Floating Currency, le billet flottant||9.9|n:floating-currency-le-billet-flottant|
Money to Card||9.9|n:money-to-card-du-billet-a-la-carte|
Paper to Bill Box||14.9|n:paper-to-bill-box-du-papier-aux-billets|
Illusion Envelope|Smagic|59.9|n:illusion-envelope-smagic|
Myser Envelope||9.9|n:myser-envelope-apparition-de-billet|
Dollars to Gift Boxes||9.9|n:dollars-to-gift-boxes-des-billets-aux-boites-cadeaux|
Misled|Timothy Wenk|28|n:misled-le-crayon-a-travers-le-billet|
Always Win, toujours gagnant||30|n:always-win-toujours-gagnant|
Portefeuille à change|Funtime Magic|19.9|n:portefeuille-a-change-funtime-imitation-leather-change-wallet|
Bankable, version dollar|Eric Stevens|56|k:bankable-us-dollar-eric-stevens|n
No Print|Mickael Chatelain|29.5|g:tour-magie_13660_4_24_no-print.html|n`,
"Mentalisme":`Taroad|Viki Gong|39.9|m:taroad-viki-gong-amor-magic
Klever Kut Deck|Ian Adair|7.9|m:klever-kut-deck-ian-adair
Silky Prediction, la prédiction aux trois foulards|Sreenivas|24.9|m:silky-prediction-funtime-magic
Color Choice, la prédiction en quatre couleurs||12.9|m:color-choice-funtime-magic
Costume Capers|Sam Dalal|14.9|m:costume-capers-funtime-magic
Loaded Dice, lot de 8 dés||19.9|m:loaded-dice-lot-de-8-des-funtime-magic
Mon roi préféré|Royal Magic|7.9|m:mon-roi-prefere-my-favorite-king-royal-magic
Métamorphose|Mickael Chatelain|32.9|m:metamorphose-mickael-chatelain
Mental Parano|Mickael Chatelain|36.9|m:mental-parano-mickael-chatelain
Numberground|Mickael Chatelain|42.9|m:numberground-mickael-chatelain
Mental Ball|Climax|44.9|m:mental-ball-climax
Tahiti Prédiction|Climax|34.9|m:tahiti-prediction
Prédiction virtuelle|Climax|34.9|m:prediction-virtuelle-climax
Infra-Red Box|Werry|24.9|m:infra-red-box
30th Century Super Slate|Günther Glückert|29.9|m:30th-century-super-slate-l-ardoise-du-30e-siecle
The BAT|Alan Wong|119.9|m:the-bat-alan-wong-takuya|r
Thaumaturge|Brian Caswell|149.9|m:thaumaturge-brian-caswell
Surnaturel|OID Magic|24.9|m:surnaturel-ecrous-megagic
Le Secret des 4 Reines|OID Magic|19.9|m:le-secret-des-4-reines-megagic
Le Cadran de la chance|Climax|49.9|m:le-cadran-de-la-chance
Mental Jackpot Jumbo, version scène|Astor|159.9|m:mental-jackpot-jumbo-version-scene-astor
ESP Boxes, les cinq boîtes|Astor|44.9|m:esp-boxes-les-cinq-boites-astor
Psycho Gravity|Tenyo|49.9|m:psycho-gravity-tenyo
Mental Bento|Tenyo|44.9|m:mental-bento-tenyo
Le Clou de Thulé||16.9|m:le-clou-de-thule-mind-bending-brass-nail
Psychic Spinning Rings||6.9|m:psychic-spinning-rings-les-anneaux-qui-tournent
Double Whammy|John Kennedy|34.9|m:double-whammy-double-chance-john-kennedy
Hyper Smith|Richard Mark|24.9|m:hyper-smith-mot-et-symbole-penses-richard-mark
Gyp Necklace, le collier au nombre|Vernet|24.9|m:gyp-necklace-le-collier-au-nombre-vernet-magic
Eureka, The Ultimate ACAAN|Roberto Mansilla|39.9|m:eureka-the-ultimate-acaan-roberto-mansilla
Supermind, sept cartes pensées|Henry Evans|32.9|m:supermind-sept-cartes-pensees-henry-evans
Keen Sense of Touch|Henry Evans|39.9|m:keen-sense-of-touch-les-cartes-au-toucher-henry-evans
Just a Second|Henry Evans|44.9|m:just-a-second-les-deux-cartes-au-toucher-henry-evans
Invisible Prediction|Bazar de Magia|24.9|m:invisible-prediction-la-prediction-sur-la-feuille-signee-bazar-de-magia
X-Ray Box|Bazar de Magia|24.9|m:x-ray-box-la-radiographie-de-la-carte-bazar-de-magia
Spirit Clock Dial, l'horloge spirite|Bazar de Magia|149.9|m:spirit-clock-dial-l-horloge-spirite-bazar-de-magia
Mental Cubes|Astor|78|m:mental-cubes-astor
Card Epic|Astor|25|m:card-epic
X-Ray Resistant Cards|Astor|45|m:x-ray-resistant-cards
Lip Power|Astor|25|m:lip-power
Cartoon Nail|Astor|19|m:cartoon-nail
Black Holes Prediction|Astor|31|m:black-holes-prediction
Virtual Dice, le dé virtuel|Astor|50|m:virtual-dice-le-de-virtuel
ESP Chips|Astor|52|m:esp-chips
Zodiac Test|Astor|32|m:zodiac-test
Desire Test|Astor|50|m:desire-test
Motel Destiny|Astor|49|m:motel-destiny
Black Pearl|Victor Zatko et Zatko Family|78|b:black-pearl-by-victor-zatko-zatko-family
Iarvel Pad Pro||320|b:iarvel-pad-pro-plastic
Tear No Tear Pad||15|b:tear-no-tear-pad
ESP Chipsational|Viking Magic|135|b:esp-chipsational-par-viking-magic
Cube Sum|Gregorio Samà|25|b:cube-sum-by-gregorio-samà|r
Mummy Mystery||13|b:mummy-mystery-deluxe-plastic
Force Shopping Bag||12|b:force-shopping-bag-net
Jeu ESP Bicycle||12|b:jeu-de-cartes-esp-bicycle
Clairvoyance||12|b:clairvoyance
Royal Prevision||45|b:royal-prevision
Z Wallet||8.5|x:mentalisme/1738-z-wallet-tour-de-magie.html|?
WizBox Deluxe||115.9|x:mentalisme/104-wizbox-deluxe.html|?
TV Card Frame||59|x:mentalisme/126-tv-card-frame.html|?
The Winner's Prediction|Kaifu Wang et N2G|34|x:mentalisme/1415-the-winner-s-prediction-by-kaifu-wang-n2g.html|?
Emoji Prediction|Les Clefs de la Magie|15|n:emoji-prediction-clefs-de-la-magie
Le Dé du Mentaliste|Les Clefs de la Magie|15|n:le-de-du-mentaliste-les-clefs-de-la-magie-debutants-magic
Crazy Sam's Mind|Sam Huang|39.9|n:crazy-sams-mind-hanson-chien
Dictionnaire Ejo Book Test|Yoan Tanuji|24.9|n:dictionnaire-ejo-book-test|d
Ejo, Book Test|Yoan Tanuji|69|n:ejo-book-test
NOT ESP|Jake Keane|39.9|n:not-esp-jake-keane
Letters|Jérôme Sauloup|159.9|n:letters-scrabble-jerome-sauloup
Numbers|Jérôme Sauloup|159.9|n:numbers-jerome-sauloup
Balloon Oracle|Henry Harrius|149.9|n:balloon-oracle-henry-harrius
Contact, PK Touch|Rafael D'Angelo|39.9|n:contact
Larry's Force Bag|Mago Larry|69.9|n:larrys-bag|rd
Predicta Colour||11.9|n:predicta-colour
Predicshuns|Roddy McGhie|39.9|n:predicshuns-1
The Crystal Billet Box|David Regal|189|n:the-crystal-billet-box|d
Pen Writer|Vernet|24.9|n:pen-writer-vernet
Fraud|Peter Turner|24.9|n:fraud-peter-turner|r
Inspector Puddlewick and the Case of the Murdered Millionaire|Stan Windhorn|29.9|n:inspector-puddlewick-and-the-case-of-the-murdered-millionaire-stan-windhorn
ESP Made Easy||45|n:esp-made-easy
Kontrol Key, le cadenas aux clés||40|n:kontrol-key-le-cadenas-aux-cles
Metal Blind Fold, le bandeau métallique|Vincenzo Di Fatta|25|n:metal-blind-fold-le-bandeau-metallique
ABC Deck, le jeu de lettres|Piatnik|10|n:abc-deck-le-jeu-de-lettres-piatnik
Le Jeu ESP|Piatnik|12|n:le-jeu-esp-de-piatnik
1-2-3 Deck, le jeu de chiffres|Piatnik|10|n:1-2-3-deck-le-jeu-de-chiffres-piatnik
Hot Spirit Writing, ardoises spirites de poche||6|n:hot-spirit-writing-les-ardoises-spirites-de-poche
Phenomena ESP Deck|Angelo Stagnaro|25|n:phenomena-esp-deck
Tout le monde gagne|Edwin Hooper|20|n:tout-le-monde-gagne-edwin-s-everyone-wins
Quad Forecast, la quadruple prédiction||40|n:quad-forecast-la-quadruple-prediction
Cube Sum|Gregorio Samà|25|n:cube-sum
Quick Addition|Eduardo Kozuch|20|n:quick-addition
Sentimental Postcards|Diamond Jim Tyler|48|n:sentimental-postcards
Deck Test|Jean-Baptiste Chevalier|25|n:deck-test
Psychic Trainer|Christian Chelman|19.06|n:psychic-trainer
Bonneteau Mental|Dominique Duvivier|34.9|n:bonneteau-mental
Prédiction Surprise|Climax|14.9|n:prediction-surprise-climax
ESP Test|Climax|34.9|n:esp-test-climax
Prédi Logo|Climax|44.9|n:predi-logo
Mental Balloons Twisted|Climax|24.9|n:mental-balloons-twisted
Math-O-Magic, scène|Climax|59.9|n:math-o-magic-scene
Clairvoyance|Climax|69.9|n:clairvoyance-climax
Tossed Out Tarot|Christoph Borer|79.9|n:tossed-out-tarot-christoph-borer-cardshark
Overboard|Paul Stone|224.9|n:overboard-paul-stone-cardshark
Everyone's a Winner|Paul Stone|39.9|n:everyones-a-winner-paul-stone-cardshark
Angel|Christian Knudsen|54.9|n:angel-christian-knudsen-cardshark
Supermentalism Deck|Tony Binarelli|29.9|n:supermentalism-deck-tony-binarelli-cardshark
Rex Ignis 3.0|ParaLabs|519.9|n:rex-ignis-3-0-paralabs-cardshark
Paranormal Wallet|ParaLabs|249.9|n:paranormal-wallet-paralabs-cardshark
Mind Power Traveler|Cardshark|54.9|n:mind-power-traveler-cardshark
In2ition|Anca et Lucca|79.9|n:in2ition-anca-et-lucca-cardshark
McCombical Deck|Billy McComb|54.9|n:mccombical-deck-billy-mccomb-cardshark
Blox|David Jonathan|39.9|n:blox-david-jonathan|r
Nonono|Philippe de Perthuis|36.9|n:nonono-philippe-de-perthuis-mayette
Ultra Prediction|Marco Markiewicz|39.9|n:ultra-prediction-red-by-marco-markiewicz
Mountebank|Mark Lemon|149.9|n:mountebank-peek-mark-lemon
Transfer|Marco Markiewicz|42.9|n:transfer-marco-markiewicz
The White Doors|Luca Volpe|36.9|n:the-white-doors-luca-volpe
Magic Tats|Chris Philpott|49.9|n:magic-tats-by-chris-philpott
Cristal|Gonzalo Albiñana|75|n:cristal-gonzalo-albinana-crazy-jokers
Angels & Demons: Dominion|Simon Duggan|34.9|n:angels-demons-dominion-simon-duggan
Celebrity Smart-Ass Deluxe|Bill Abbott|229|n:celebrity-smart-ass-deluxe-taylor-swift-bill-abbott
Celebrity Presage, book test|Brett Barry|109.9|n:svenpad-celebrity-presage-brett-barry-mike-maione-booktest
The Peek: In Plain Sight|Casper Ryan|39.9|n:the-peek-in-plain-sight
Invisible Touches|Lior Manor|29.9|n:invisible-touches
Time|Yoan Tanuji|195|n:time-yoan-tanuji
Marqueurs et Dico, David Stone Words Book Test|Yoan Tanuji|34.9|n:dictionnaire-david-stone-words-book-test
HYbNOSIS (version française)|Menny Lindenfeld|349|n:hybnosis-menny-lindenfeld|r
Prime Box|George Iglesias|49.9|n:prime-box-george-iglesias|d
Acro Index Dry Erase|Blake Vogt|59.9|n:acro-index-dry-erase-blake-vogt|d
The Eye|Rocco Kult|49.9|n:the-eye-rocco-kult
iLevel Pro|Mark Elsdon|39.9|n:ilevel-pro-mark-elsdon-hanson-chien
Hoodoo, Haunted Voodoo Doll|Mark Traversoni|49.9|n:hoodoo
Foods For Thought|Martin Peirce|44.9|n:foods-for-thought-alakazam
Color Prediction|Julio Montoro|46.9|n:color-prediction-julio-montoro
Predicto|Jonathan Sadowski|29.9|n:predicto-jonathan-sadowski
Illusion Envelope|Smagic Productions|55|b:illusion-envelope-by-smagic
The Experiment|Joel Dickinson|33|x:close-up-/907-the-experiment-by-joel-dickinson.html|?
Wildlife Wizard|Tenyo|20|x:mentalisme/1741-tenyo-wildlife-wizard-merlin-magie.html|?
Shocking Passcase|Tenyo|30|x:mentalisme/779-tenyo-shocking-passcase.html|?
Psycho Gravity|Tenyo|28|x:tours-de-magie-tenyo/357-tenyo-psycho-gravity.html|?
Telepatik||14.5|x:mentalisme/165-telepatik.html|?
Telepathy, grand modèle||8.5|x:mentalisme/1783-telepathy-big.html|?
Teddy|Michel Huot|77|x:mentalisme/1320-teddy-by-michel-huot.html|?
Tear No Tear Pad||10|x:mentalisme/454-tear-no-tear-pad.html|?
Stick Imposter|John Morton|60|x:mentalisme/1420-stick-imposter-by-john-morton.html|?
Artist Series|Luka Kratsashvili|34.9|x:mentalisme/568-skymember-presents-artist-series-luka-kratsashvili-trick.html|?
PsyWatch|Marc Celiandre et Damien Vappereau|39.9|x:mentalisme/1758-psywatch-marc-celiandre-damien-vappereau.html|?
Psi-Con Ruse|Max Maven|16|x:close-up-/1816-psi-con-ruse-by-max-maven.html|?
Prediction Sketch Book||14|x:close-up-/1847-prediction-sketch-book.html|?n
Prediction Notebook||10|x:mentalisme/532-carnet-a-forcer.html|?
Prédiction mentale, lettres||14|x:enfant-/23-prediction-mental-lettre.html|?
Prédiction mentale, cartes||14|x:mentalisme/22-prediction-mental.html|?
Prediction Book 3.0 (Fruit)||12|x:mentalisme/1664-prediction-book-30-fruit.html|?
Prédiction Book||9.5|x:mentalisme/93-prediction-book.html|?
Predicta Colour||9.9|x:mentalisme/138-predicta-colour.html|?
Postcard|Marco Markiewicz|38|x:mentalisme/1724-postcard-by-marco-markiewicz.html|?
Pigmento|Jordan Victoria|47|x:mentalisme/1424-pigmento-by-jordan-victoria.html|?
Phantom Wallet (cuir)|TCC Magic|60|x:mentalisme/1723-phantom-wallet-by-tcc-magic-leather.html|?
Pack Mentalisme, 7 tours|Merlin Magie|56|x:nouveaute/1842-pack-mentalisme-merlin-magie-7-tours.html|?n
No Fail|Marc Celiandre|8.9|x:mentalisme/1731-no-fail-by-marc-celiandre.html|?
No Bag Force|Gonzalo Albiñana|30|x:mentalisme/341-no-bag-force-by-gonzalo-albinana.html|?
No Way To Peek|Magic's Express|69.9|n:no-way-to-peek-magics-express
Iarvel Keychain|Iarvel Magic|199|n:iarvel-keychain-iarvel-magic
Presto Planet|Stefanus Alexander|29.9|n:presto-planet-stefanus-alexander-fun-inc
Dominoes Prediction|Juan Luis Rubiales|36.9|n:dominoes-prediction-juan-luis-rubiales
Domino Prédiction||4.5|g:tour-magie_15460_7_38_domino-prediction.html
Book Test Universel|Jean-Baptiste Chevalier|95|n:book-test-universel-jb-chevalier
Book Test Hypnose, la paire|Jean-Baptiste Chevalier|79|n:book-test-hypnose-la-paire-jb-chevalier
Book Test Tandem|Julien David|75|n:book-test-tandem-julien-david
Book Test The Abyss|Sylvain Vip et Maxime Schucht|199|n:booktest-the-abyss-nouvelle-edition
The Jungle Book Test|Ellusionist|19.9|n:the-jungle-book-test-ellusionist|r
Revolution Book Test|Ellusionist|34.9|n:revolution-book-test-ellusionist|r
Stellar|Derrick Chan|44.9|n:stellar-derrick-chan
Black Swan||449|n:black-swan-sun-mj
Cocktail Cards, Margarita|Svenpad|129.9|n:cocktail-cards-margarita-svenpad
Cocktail Cards, Espresso Martini|Svenpad|129.9|n:cocktail-cards-espresso-martini-svenpad
Forcing Card Pad||12.9|n:forcing-card-pad|r
Chips|Alan Wong|85|n:chips-jasper-blakeley-alan-wong-peter-turner|r
Sketch8||149.9|n:sketch8
Destiny Key|TCC|75|n:destiny-key-magic-class-tcc-magic
Destiny Key||52.5|g:tour-magie_16355_7_45_destiny-key.html
Revelio|Magic's Express|44.9|n:revelio-magics-express
Coincidence|JT|36.9|n:coincidence-patricio-teran-jt-magic
Spirit Echo, Peek Reveal Board|Electricks|749|n:spirt-echo-peek-reveal-board
Teleport, Color E-Ink Reveal Device|Electricks|555|n:teleport-color-e-ink-reveal-device
Kordex|Matthew Wright|59.9|n:kordex-matthew-wright
Kordex|Matthew Wright|50|x:close-up-/1809-kordex-matthew-wright.html|?
The Date|Sean Goodman|44.9|n:the-date-sean-goodman
Parallax Prediction|Manoj Kaushal|24.9|n:parallax-manoj-kaushal
The Bookmark|Manoj Kaushal|89|n:the-bookmark-manoj-kaushal
Inpsynch|Manoj Kaushal|42.9|n:inpsynch-manoj-kaushal
Four Colour Flower Prediction||14.9|n:four-colour-flower-prediction
Prédiction de la Fleur||8.5|g:tour-magie_16459_9_55_prediction-de-la-fleur.html
Screen Cube|Tora Magic|59.9|n:screen-cube-tora-magic
The Luscher Protocol, Dice Edition|Doosung Hwang|44.9|n:the-luscher-protocol-dice-edition-doosung-ab
MBTI Match||36.9|n:mbti-match-youyou
Traitors|Matthew Wright|29.9|n:traitors-matthew-wright
Tarot Project|Iarvel Magic|99|n:tarot-project-casey-tang-iarvel-magic
Prestige 2.0, scène|Sergey Koller|359.9|n:prestige-2-0-dry-erase-scene-sergey-koller
Scribe|Christian Grace|39.9|n:scribe-christian-grace-ellusionist|r
Cubelt|Magic Dream|14.9|n:cubelt
LavaPad|Les French Twins|299|n:lava-pad-les-french-twins-x-david-sy
Color Match Taskmaster|Tony Anverdi|179|n:color-match-taskmaster-tony-anverdi
Six-Sided Psychic|Tenyo|26.9|n:six-sided-psychic-tenyo-magic-2025
Prophekey|Paul Fowler|44.9|n:prophekey-paul-fowler
Free Will Deluxe|Deddy Corbuzier|49.9|n:free-will-deluxe-deddy-cobuzier
Prédiction au ruban|Climax|76|a:prediction-au-ruban-climax
The Red Envelope|David Sousa et Luis de Matos|32|a:the-red-envelope-david-sousa-et-luis-de-matos
Mental Dust version ESP||19.5|g:tour-magie_13659_5_27_mental-dust-esp.html
Mental Dust|Quique Marduk|38|x:mentalisme/355-mental-dust-by-quique-marduk-king-of-clubs.html|?
Pigmento|Jordan Victoria|39.5|g:tour-magie_15319_8_48_pigmento.html
Cadre à prédictions Fantastique||16.5|g:tour-magie_9084_5_26_cadre-a-predictions-fantastique.html|r
Nexus Wallet|Javier Fuenmayor|80|x:mentalisme/1095-nexus-wallet-gimmick-online-instructions-by-javier-fuenmayor-trick.html|?
Mystery Solved 2.0|David Penn et TCC Magic|35|x:mentalisme/46-mystery-solved-2-0-by-david-penn-tcc-magic.html|?
MVP|Gonzalo Albiñana|48|x:mentalisme/354-mvp-by-gonzalo-albinana.html|?
Mummy Mystery||8.5|x:mentalisme/371-mummy-mystery.html|?
Mind Roulette||9.9|x:enfant-/539-mind-roulette.html|?
Metal Wire Prediction||11|x:close-up-/455-metal-wire-prediction.html|?
Mental Epic, bois||68.5|x:mentalisme/1122-mental-epic-wood.html|?
Mental Cubes|Tora Magic|109|x:mentalisme/1703-mental-cubes-by-tora-magic.html|?
Medic|Damien Vappereau et Marc Celiandre|22|x:mentalisme/1691-medic-damien-vappereau-marc-celiandre.html|?
Mathematical Genius||7|x:mentalisme/1779-mathematical-genius.html|?
Magical Sneaker|Tenyo|13|x:mentalisme/492-magical-sneaker-by-tenyo-magic.html|?
Magic Prédiction Mug||6|x:mentalisme/538-magic-prediction-mug-10-de-coeur.html|?
Magic Entanglement||9|x:mentalisme/379-magic-entanglement.html|?
Loong Card Pen||7.5|x:mentalisme/281-loong-card-pen.html|?
King Pop|Andrew et Ednei Ernesto|22|x:mentalisme/248-king-pop-by-andrew-and-ednei-ernesto.html|?
Jewel Box Prediction||33|x:mentalisme/1658-jewel-box-prediction.html|?
PITATA Master ACAAN||239.9|n:pitata-master-acaan|n
PITATA Master ACAAN||219.9|k:pitata-master-acaan|n
PITATA Signed Card Frame||299|k:pitata-signed-card-frame|n
Mental Voice 2 (iOS)|Umesh|329.9|n:blackbox-magic-creations-presents-mental-voice-2-ios-by-umesh|n
Lucky Chip|Jojo|49.9|n:lucky-chip-by-jojo|n
Lucky Chip|Jojo|44|k:lucky-chip-jojo|n
Pi Revelations A4|David Penn|69.9|n:pi-revelation-a4-by-david-penn|n
Pi Revelations A4|David Penn|64|k:pi-revelation-a4-david-penn|n
Maât|Féodor et Dual Magic|119.9|n:maat-by-feodor-and-dual-magic|n
Maât|Féodor et Dual Magic|94.9|a:maat-by-feodor-and-dual-magic|n
Maât|Féodor et Dual Magic|105|k:maat-feodor-and-dual-magic|n
EZ-Force|Matthew Wright|129.9|n:ez-force-by-matthew-wright|n
EZ-Force|Matthew Wright|116|k:ez-force-matthew-wright|n
The Locked Room Mystery|David Regal|175|k:the-locked-room-mystery-david-regal|n
The Locked Room Mystery|David Regal|169.9|a:the-locked-room-mystery-by-david-regal|n
Dust|Mathieu Cima|59|a:dust-mathieu-cima-prof|n
Ultra Prediction|Marco Markiewicz|31.9|a:ultra-prediction-red-by-marco-markiewicz|n
Ultra Prediction|Marco Markiewicz|38|k:ultra-prediction-red-marco-markiewicz|n
Transfer|Marco Markiewicz|31.9|a:transfer-red-by-marco-markiewicz|n
Transfer|Marco Markiewicz|39|k:transfer-blue-marco-markiewicz|n
Nonono|Philippe de Perthuis|35.9|a:nonono-philippe-de-perthuis|n
Geometrical Mystery|Pavel|24.9|a:geometrical-mystery|n
Geometrical Mystery|Pavel|32|k:geometrical-mystery-pavel|nr
Spectra Pad|Eric LeClerc|58|k:spectra-pad-blank-eric-leclerc|n
Mind FlipBook Ultra|3 Monkeys|58|k:mind-flipbook-ultra-3-monkeys|n
Kangaroo Wallet|Hernan Maccagno|234|k:kangaroo-wallet-hernan-maccagno|n
Timeless 2.0|João Miranda|464|k:timeless-2-0-black-edition-joao-miranda-magic|n
ESPerience|Adrian Vega|70|k:esperience-adrian-vega-red|n
Mountebank|Mark Lemon|146|k:mountebank-mark-lemon|n
Blox|David Jonathan|35|k:blox-david-jonathan|nr
Taroad|Viki Gong|35|k:taroad-viki-gong-amor-magic|n
Inspector Puddlewick and the Case of the Murdered Millionaire|Stan Windhorn|29|k:inspector-puddlewick-and-the-case-of-the-murdered-millionaire-stan-windhorn|n
The BAT|Alan Wong|115|k:the-bat-alan-wong-takuya|nr
Predicta|Nicolás Guaman|70|k:predicta-nicolas-guaman|n
Mind Trio Sunny Read|Viki Gong|11|k:mind-trio-sunny-read-viki-gong-amor-magic|n
Mind Trio Starry Mood|Viki Gong|11|k:mind-trio-starry-mood-viki-gong-amor-magic|n
Mind Trio Shady Mood|Viki Gong|11|k:mind-trio-shady-mood-viki-gong-amor-magic|n
Revelio|Magic's Express|59.9|k:revelio-magics-express-2|
No Way To Peek|Magic's Express|89.9|k:no-way-to-peek-magics-express|
Parallax Prediction|Manoj Kaushal|21|k:parallax-manoj-kaushal|
Teleport, Color E-Ink Reveal Device|Electricks|599|k:teleport-color-e-ink-reveal-device-electricks|
Spirit Echo, Peek Reveal Board|Electricks|699|k:spirt-echo-peek-reveal-board-electricks|
Prestige Mini||249|k:prestige-mini|
Book Test Universel|Jean-Baptiste Chevalier|95|k:book-test-universel-jb|
Time|Yoan Tanuji|199|k:time-yoan-tanuji|
Mental Slates, ardoises mentales|Climax|99|k:mental-slates-ardoises-mental|
Mental Icon|Climax|23|k:mental-icon|
Cross Choice|Climax|58|k:cross-choice|
Cadeau !|Climax|79|k:cadeau-2|
À prendre ou à laisser !|Climax|269|k:a-prendre-ou-a-laisser|
Baguettes mentales, Mental Wands|Climax|89|k:baguettes-mentales-mental-wands|
Baguettes mentales, Mental Wands|Climax|89|a:baguettes-mentales-climax|
Emoji|Climax|29|a:emoji-climax|
Like Prediction|Climax|199|a:like-prediction-climax|
Rebelle|Climax|23|a:rebelle-climax|
Mental Balloons Twisted|Climax|19|a:mental-balloons-twisted-climax|
The Imaginary Object|Matt Mello|20.9|n:the-imaginary-object-matt-mello|
Free Will|Deddy Corbuzier|15.9|n:free-will-deddy-corbuzier|
Die-Cipher 2.0|Chuck Leach|89.9|n:die-cipher-2-0-chuck-leach|
Trinity Book Test|Alex Latorre|64.9|n:trinity-book-test-alex-latorre|
Taken|The Other Brothers|30.9|n:taken-the-other-brothers|
Real Viewer|Mandy Roth|44.9|n:real-viewer-mandy-roth|
Phoenix Prophecy|Shaun Robison|35.9|n:phoenix-prophecy-shaun-robison|
Lacuna|Brandon Queen|20.9|n:lacuna-brandon-queen|
Gidrah|Dan Huffman|20.9|n:gidrah-dan-huffman|
Forgotten Princess|Alexander Marsh|20.9|n:forgotten-princess-alexander-marsh|
Ctrl-C|Chris Rawlins|219.9|n:ctrl-c-chris-rawlins|
Clear Close-up Switch Bag, sachet|Jay Sankey|10.9|n:clear-close-up-switch-bag-jay-sankey|
Calendar|Rick Lax|20.9|n:calendar-rick-lax|
Blind Man's Wallet|Menny Lindenfeld|89.9|n:blind-man-s-wallet-menny-lindenfeld|
Beyond Perfect ESP|John George|20.9|n:beyond-perfect-esp-john-george|
Voodoo, la prédiction|Ludovic Mignon|24.9|n:voodoo-ludovic-mignon-marchand-de-trucs|
Impossible Prediction Die, dé||11.9|n:impossible-prediction-die|
Billet Forcing Box, boîte||29.9|n:billet-forcing-box|
Wonders of the World||21.9|n:wonders-of-the-world|r
Double Vision|Lee Earle et Larry Becker|159.9|n:double-vision-more-of-europe-by-larry-becker-lee-earle|
Fuse, Spirit Fire Writing|David Evangelista|39.9|n:fuse-trick-spirit-fire-writing-solution-by-david-evangelista|
Clairvoyance|Vincenzo Di Fatta|14.9|n:clairvoyance-by-vincenzo-di-fatta|
David Stone Words, book test|David Stone|129.9|n:david-stone-words|
Mental Post Cards|Alan Wong|39.9|n:mental-post-cards-by-mystikos-magic-alan-wong-trick|
Chalk Writer|Sorcier Magic|29.9|n:chalk-writer-by-sorcier-magic-trick|
Alice's Adventures in Wonderland Book Test|Josh Zandman|69.9|n:alices-adventures-in-wonderland-book-testonline-instructions-by-josh-zandman|
How to Control Minds Kit, coffret|Peter Turner|209.9|n:how-to-control-minds-kit-by-peter-turner-trick|
How to Read Minds Kit, coffret|Ellusionist|199.9|n:how-to-read-minds-kit-by-ellusionist-trick|
Orphic Business Card, portefeuille|Lewis Lé Val|99.9|n:orphic-business-card-size-in-leather-gimmick-and-online-instructions-by-lewis-le-val-and-the-1914-trick|
Change Pad|Zihu|49.9|n:change-pad-large-by-phuc-and-zihu-trick|r
Magic at the Movies|Phil Shaw|30.9|n:magic-at-the-movies-by-phil-shaw-trick|
Room 66|Yoan Tanuji|49.9|n:room-66-black-by-yoan-tanuji-magic-dream|
Invisible Date|Mathew Knight|64.9|n:mathew-knights-invisible-date-trick|
Smart Printer|Pitata|739.9|n:smart-printer-by-pitata-magic-1|
Iarvel Watch|Iarvel Magic|309.9|n:iarvel-watch-by-iarvel-magic|d
Obsidian|Fraser Parker|169.9|n:obsidian-ios-android-by-fraser-parker|
Emoticon Prediction|Magic Dream|30.9|n:emoticon-prediction-by-magic-dream|
Iarvel Magic Post-It Pad|Iarvel Magic|429.9|n:the-iarvel-magic-post-it-pad-yellow-by-iarvel-magic|
Coco Trick, la coccinelle|Damien Vappereau|25.9|n:coco-trick-by-damien-vappereau-marc-celiandre-1|
Keychain Prediction|Pitata|329.9|n:keychain-prediction-by-pitata-1|
1912, changez le cours de l'Histoire|Ludovic Mignon|39|g:tour-magie_9336_8_48_1912-changez-le-cours-de-lhistoire.html|r
4 Color Blind|Guillaume Bienne|64.5|g:magie-paranormal_48_mentalisme.html#4-color-blind|
A Lousa|Alejandro Muniz|95|g:magie-paranormal_48_mentalisme.html#a-lousa|r
Absolute Free Will|Gabriel Werlen|30|g:magie-paranormal_48_mentalisme.html#absolute-free-will|
Airplane Mode|George Iglesias|86.5|g:magie-paranormal_48_mentalisme.html#airplane-mode|
Akkelian Envelopes|Spidey|34.5|g:magie-paranormal_48_mentalisme.html#akkelian|
Al'Predi|Ali Nouira|25|g:magie-paranormal_48_mentalisme.html#alpredi|r
Alluminati|Chris Oberle|35|g:magie-paranormal_48_mentalisme.html#alluminati|
Ardoises à prédictions||75|g:magie-paranormal_48_mentalisme.html#ardoises|
Ardoises spirituelles magnétiques||95|g:magie-paranormal_48_mentalisme.html#ardoises-magnetiques|r
Astor Epic Ultimate|Astor|485|g:magie-paranormal_48_mentalisme.html#astor-epic|r
Astor Mental|Astor|245|g:magie-paranormal_48_mentalisme.html#astor-mental|
Akronym|Yves Doumergue|89|g:magie-paranormal_48_mentalisme.html#akronym|
Cadenas à prédiction, petit modèle||12.5|g:tour-magie_5585_8_48_cadenas-a-prediction-petit-modele.html|
Bingo Game|JL Magic|13.5|g:tour-magie_13392_7_45_bingo-game.html|
Balance|Benoit Campana|49.5|g:tour-magie_13153_7_45_balance.html|
Bandeau de mentaliste||19.5|g:tour-magie_5237_9_59_bandeau-de-mentaliste-truque.html|
Bandeau de mentaliste Eco||8.5|g:tour-magie_9103_9_59_bandeau-de-mentaliste-truque-eco.html|
Bandeau et cagoule||32.5|g:tour-magie_5201_9_59_bandeau-et-cagoule-truques.html|r
PITATA Inversion Whiteboard|Pitata|1619.9|n:pitata-inversion-whiteboard-1|
PITATA Inversion Board Ultra|Pitata|2129.9|n:pitata-inversion-board-ultra-1|
F-Force Stick|MGI Company|289.9|n:f-force-stick-by-mgi-company|
Mind FlipBook Ultra|3 Monkeys|60|n:mind-flipbook-ultra-by-3-monkeys|
The Locked Room Mystery|David Regal|199.9|n:the-locked-room-mystery-by-david-regal|
Spectra Pad|Eric LeClerc|64.9|n:spectra-pad-blank-by-eric-leclerc|
Passing Thoughts|Lee Earle|179|n:passing-thoughts-by-lee-earle|
Prestige Mini|Sergey Koller|275|n:prestige-mini-hide-project|
Unison|Hyde Ren|79|n:unison-by-hyde-ren|
Numbers Origin|Marchand de Trucs|16.9|n:numbers-origin-marchand-de-trucs|
Predicta|Nicolás Guaman|74.9|n:predicta-by-nicolas-guaman|
Sensitive, le pendule|Pierre Acourt|45|n:sensitive-pierre-acourt|
Tubes de couleurs divinatoires||20.9|n:tubes-de-couleurs-divinatoires|
Die Vision, la vision du dé||9.9|n:die-vision-la-vision-du-de|
Sahara Casket||81.9|n:sahara-casket|
Mental Balloon, ballons||109.9|n:mental-balloon-le-ballon-mental|
Magic Prediction Mug, tasse||9.9|n:magic-prediction-mug-le-mug-prediction|
Mini ardoises spirites||19.9|n:mini-ardoises-spirites-a-verrouillage|r
Prediction Box, petit modèle|Maurizio Visconti|59.9|n:prediction-box-petit-modele-maurizio-visconti|
Dual Prediction, cubes||149.9|n:dual-prediction-cubes-de-prediction|
Prediction Pad, le carnet animé||9.9|n:prediction-pad-le-carnet-anime|
Egg Prediction, les œufs||74.9|n:egg-prediction-la-prediction-de-loeuf|
You Can't Get It Wrong, roulette du clou||34.9|n:you-cant-get-it-wrong-sans-electronique-roulette-du-clou|
Mind Game Pro|Tora Magic|69.9|n:mind-game-pro-tora-magic|
Jeu Bicycle ESP, 55 cartes|Bicycle|14.9|n:jeu-bicycle-esp-55-cartes-zener|
Mental Dust, roi de trèfle|Quique Marduk|54.9|n:mental-dust-quique-marduk-roi-de-trefle|
Mathematical Genius||9.9|n:mathematical-genius-le-genie-des-maths|
Magic Entanglement||9.9|n:magic-entanglement-le-de-et-la-toupie-intriques|
Mummy Mystery, la momie||9.9|n:mummy-mystery-le-mystere-de-la-momie|
Tear No Tear Pad||9.9|n:tear-no-tear-pad-bloc-indechirable|
Magical Menu|Tora Magic|79.9|n:magical-menu-tora-magic|
Pocket Watch, argent|Iarvel Magic|519.9|n:pocket-watch-by-iarvel-magic-argent|
Big Ben, argent|Iarvel Magic|449.9|n:big-ben-by-iarvel-magic-argent|
PITATA Smart Printer Mini|Pitata|539.9|n:pitata-smart-printer-mini|
Iarvel Whiteboard Impression|Iarvel Magic|879.9|n:iarvel-whiteboard-impression|
PITATA Photo Prediction|Pitata|859.9|n:pitata-photo-prediction-1|
PITATA Infinite Tag|Pitata|429.9|n:pitata-infinite-tag|
PITATA Smart Chalkboard|Pitata|799.9|n:pitata-smart-chalkboard-1|
Pick Your Dream Car|Erez Moshe|25|n:pick-your-dream-car-la-voiture-de-vos-reves|
Light the World|Erez Moshe|32|n:light-the-world-la-prediction-aux-boites-d-allumettes|
Top Color Force, la toupie||10|n:top-color-force-la-toupie-de-prediction|
Magnetic Domino||40|n:magnetic-domino-le-domino-du-spectateur|
Ghost Gavel, le marteau fantôme||72|n:ghost-gavel-le-marteau-fantome|
Mind Trio|Viki Gong|14.9|n:mind-trio-shady-mood-by-viki-gong-amor-magic|
Ghost Writer|Spider|36|n:ghost-writer-spider-tango-magic|
Mind Writer|Marcelo Insúa|60|n:mind-writer-the-best-boon-ever|
Color Vision, le dé aux six couleurs|Funtime Magic|4.9|n:color-vision-de-six-couleurs-funtime|
Symbologic|Hen Fetsch|16.9|n:symbologic-hen-fetsch-elmwood-magic|
Nostromo II|Fred Darevil|42.9|n:nostromo-ii-fred-darevil|
Wire Prediction||18.9|n:wire-prediction-deux-fils|
Mystère de la momie|Funtime Magic|9.9|n:mystere-de-la-momie-funtime-plastique|
Seven Eleven Dice, dés||5|n:seven-eleven-dice-sept-ou-onze|
Street Books, Robin Hood, book test|Josh Zandman|64|k:street-books-robin-hood-josh-zandman|n
Inversion Board Ultra, PITATA|Pitata|1590|g:tour-magie_16057_8_48_inversion-board-ultra.html|n
PITATA Photo Prediction|Pitata|735|g:tour-magie_16372_8_48_photo-prediction.html|n
Spirit Echo, ardoise|Electricks|695|g:tour-magie_16460_8_48_spirit-echo-peek-reveal.html|n
Revelio|Magic's Express|43.5|g:tour-magie_16490_7_45_revelio.html|n
Stick Imposter|John Morton|89.5|g:tour-magie_16037_8_48_stick-imposter.html|n
Sympathy|Astor|36.5|g:tour-magie_15689_8_48_sympathy.html|n
License Plate Prediction, version française||128.5|g:tour-magie_16260_8_48_license-plate-prediction-version-francaise.html|n
The Crystal Billet Box, boîte|David Regal|205|g:tour-magie_16385_9_60_the-crystal-billet-box.html|n
Les Dés Bavards éco||3.5|g:tour-magie_16325_8_48_les-des-bavards-eco.html|n
Ice Breaker 3, jeu de société|Francis Girola|39.5|g:tour-magie_16172_8_48_ice-breaker-3.html|n
Ice Breaker 2|Francis Girola|49.5|g:tour-magie_16171_8_48_ice-breaker-2.html|n
My Forcing Stack|Jordan Victoria|11.5|g:tour-magie_14741_8_48_my-forcing-stack.html|n
My Forcing Stack|Jordan Victoria|11.5|t:mentalisme/jordan-victoria-my-forcing-stack.html|n
Forcing Card Pad||12|g:tour-magie_16457_8_48_forcing-card-pad.html|n
Dark Side|Evgeny Gorlanov et Alex Shishuk|54.9|t:mentalisme/dark-side.html|n
Magnet O Pro|Henry Harrius|139.9|t:mentalisme/henry-harrius-magnet-o-pro.html|n
Mind Prediction Board|Apprentice Magic|14.9|n:mind-prediction-board-apprentice-magic
La Pensée Impossible|Marc Celiandre|12.9|x:mentalisme-pour-debutants/1841-la-pensee-impossible-marc-celiandre.html|?n`,
"Télékinésie":`Mangle|Christopher J. Smith|64.9|n:mangle-christopher-j-smith|
Alchemist Screw Driver|Taiwan Ben|134|g:tour-magie_9627_8_47_alchemist-screw-driver.html|
Ampoule magique en verre||15|g:tour-magie_190_8_47_ampoule-magique-en-verre.html|r
Anima|Michel et Greco|75|g:tour-magie_6445_8_47_anima.html|
Animated Cigarette|John Kennedy|68|g:tour-magie_5399_8_47_animated-cigarette.html|
BioniK|David Penn|125|g:tour-magie_5935_8_47_bionik.html|
Celebrikey|Matthew Wright|34.5|g:tour-magie_12101_8_47_celebrikey-batman.html|
Clip|Taiwan Ben|55|g:tour-magie_7361_8_47_clip.html|
Clou kinesthésique||18|g:tour-magie_7938_8_47_clou-kinesthesique.html|
Coil, clou|Jay Sankey|39.5|g:tour-magie_9708_8_47_coil.html|
Control|Darryl Vanamburg|70|g:tour-magie_9104_8_47_control.html|
Crashing|Robby Constantine|28.5|g:tour-magie_13358_8_47_crashing.html|
Crazy Sam's Mind|Sam Huang|38|g:tour-magie_14646_8_47_crazy-sams-mind.html|
Cuillère à torsion||13.5|g:tour-magie_7109_8_47_cuillere-a-torsion.html|
Cuillère à torsion Eco||7.5|g:tour-magie_14194_8_47_cuillere-a-torsion-eco.html|
Dark Light 4.0|Marc Antoine|395|g:tour-magie_6646_8_47_dark-light-40.html|r
Daruma magique||8|g:tour-magie_13188_8_47_immortal-dharma.html|
Dessin kinesthésique||4.5|g:tour-magie_7129_8_47_dessin-kinesthesique.html|
Écrou kinesthésique||35|g:tour-magie_9202_8_47_ecrou-kinesthesique-automatique.html|
La Clef du Mystère||16.5|g:tour-magie_556_8_47_la-clef-du-mystere.html|
Haunted Key Deluxe, clé hantée||19.5|g:tour-magie_12578_8_47_haunted-key-deluxe.html|
Shine 3.0||95|g:tour-magie_15579_8_47_shine-30.html|
Evil Spirits, la bouteille||24.9|n:evil-spirits|
Space System|Allen Gao|249.9|n:space-system-by-allen-gao|r
Les allumettes qui sautent|Henry Mayol|21.9|n:les-allumettes-qui-sautent-henry-mayol|
Stylo sauteur||4.9|n:stylo-sauteur-jumping-pen|
Magic Bulb, l'ampoule magique||9.9|n:magic-bulb-lampoule-magique|
Psychokinetic Bolt, écrou||9.9|n:psychokinetic-bolt-lecrou-qui-se-devisse-tout-seul|
Impossible Screw, la vis||24.9|n:impossible-screw-la-vis-impossible|
Bendable Pen, le stylo qui se tord|John Cornelius|25|n:bendable-pen-le-stylo-qui-se-tord|
Jump!, stylo|John Kennedy|350|n:jump-john-kennedy|
Key Spirited, clé|Vincenzo Di Fatta|19.9|n:key-spirited-cle-qui-tourne-di-fatta|
Rising Business Card Case|John Cornelius|17|n:rising-business-card-case|
T-Fork, fourchette|Henry Harrius|75|g:tour-magie_16382_8_47_t-fork.html|n
Telekinetic Boxes|Astor|46.5|g:tour-magie_15694_7_45_telekinetic-boxes.html|n
La Carte Télécinétique||8.5|g:tour-magie_16319_8_47_la-carte-telecinetique.html|n`,
"Close-up":`L'Ovni Mystérieux||20|p:voyager-les-clefs-de-la-magie-debutants-magic
Impossiballoon|Robert Ray|29.9|p:impossiballoon-robert-ray-gray-penguin-magic
Crystal Pyramid|Tenyo|29.9|p:crystal-pyramid-tenyo-magic-2025
Mystery Showcase|Tenyo|29.9|p:mystery-showcase-tenyo
Erase Away|Tenyo|25|p:erase-away-tenyo-2026
Les points du dé|Bernard Bilis|0|c:les-points-du-de-bernard-bilis-telechargement
Deux élastiques en un|Bernard Bilis|0|c:deux-elastiques-en-un-bernard-bilis-telechargement
Ash Pen Pro|Damien Vappereau|16.9|c:ash-pen-pro
Switch Cup, ASH Edition|Jérôme Sauloup|44.9|c:switch-cup-ash-edition
Grandma's Miracle|TCC Magic et Chen Yang|40|b:grandma-s-miracle-by-tcc-magic-chen-yang|r
The Baby Hand|Hanson Chien|40|b:the-baby-hand-by-hanson-chien
Sword & Ring Mystery||15|b:sword-ring-mystery|r
Pen Twister||10|b:pen-twister|r
Jailbreak|Tenyo|25|b:tenyo-jailbreak
Mister Danger|Tenyo|30|b:tenyo-mister-danger
Cocotrick|Damien Vappereau et Marc Celiandre|20|b:cocotrick-damien-vappereau-marc-celiandre
Pen Thru Anything||18|b:pen-thru-anything-strong
Ufo Dice||15|b:ufo-dice
Jumping Key Chain||16|b:jumping-key-chain
Zig Zag 2|Mickael Chatelain|34|x:close-up-/1832-zig-zag-2-by-mickael-chatelain.html|?n
Yellow Candies||17|x:close-up-/970-yellow-candies-in-blister-pack.html|?
Wonder Wallet||20|x:close-up-/1665-wonder-wallet.html|?
Treasure Box||14|x:close-up-/225-treasure-box.html|?
Vis évasion||16|x:close-up-/4-vis-evasion.html|?
Toupie magique||10|x:accueil/343-toupie-magique.html|?
The Marvelous Memory|Trickbox|18.5|x:close-up-/1854-the-marvelous-memory-de-trickbox.html|?n
The Magic Tube (M&Ms)||36|x:close-up-/531-the-magic-tube-mms.html|?
The Lucky Key||35|x:close-up-/334-the-lucky-key-close-up.html|?
Fragrance|Calix|65|n:fragrance-calix
Les Lucioles Dansantes|Les Clefs de la Magie|15|n:les-lucioles-dansantes-dlight
Grandma's Miracle|Chen Yang|39.9|n:grandma-s-miracle-tcc
Repo: A Chain of Unusual Events|Tobias Dostal|75|n:repo-a-chain-of-unusual-events-tobias-dostal
Repo: A Chain of Unusual Events|Tobias Dostal|50|x:close-up-/323-repo-a-chain-of-unusual-events-by-tobias-dostal.html|?
30 Seconds to Stun|Richard Sanders|39.9|n:30-seconds-to-stun-richard-sanders
Candyman|Tobias Dostal|49.9|n:candyman-tobias-dostal
Liquid Spectrum|Tobias Dostal|99|n:liquid-spectrum-tobias-dostal-ellusionist
Eye Candy, Tic Tac|Hanson Chien|44.9|n:eye-candy-hanson-chien
Taste It|Andrew|44.9|n:taste-it-andrew-andre-previato|r
Orbit|Jon Fox|34.9|n:orbit-global-magic
The Impossible Charger|TCC|69.9|n:the-impossible-charger-tcc
Didget Spinner|Tim Star|54.9|n:didget-spinner-tim-star-johan-stahl
Tongue Tied|Mario Lopez|39.9|n:tongue-tied-mario-lopez
Fusion|Mickael Chatelain|39.9|n:fusion-mickael-chatelain
Overdraft|Paul Fowler|59.9|n:overdraft-paul-fowler-the-1914
Rubi Cup|Rúbi Férez|129.9|n:rubi-ferez-cup-ellusionist|r
B_Clear|Axel Vergnaud|39.9|n:b-clear-axel-vergnaud-alexis-touchard|r
Total Recall|Liam Levanon|44.9|n:total-recall-liam-levanon-alakazam-magic|r
Twizted 2.0|Eric Jones|65|n:twizted-20-eric-jones|r
Ritual|Dan Harlan|39.9|n:ritual-dan-harlan
The Lucky Key, standard||54.9|n:the-lucky-key
Cube 3|Steven Brundage|44.9|n:tour-de-magie-cube-3-steven-brundage
Socks, les chaussettes|Michel Huot|49.9|n:socks-michel-huot
Insta Box|Taiwan Ben|55|n:insta-box-taiwan-ben
RD Insta Lite, cube|Henry Harrius|49.9|n:rd-insta-lite-henry-harrius-cube-magic
RD Regular Shell, cube|Henry Harrius|59.9|n:rd-regular-shell-henry-harrius|r
Extractor E2|Peter Nardi|95|n:extractor-e2-peter-nardi-alakazam-magic|r
Z Fold Wallet 2.0|TCC|29.9|n:z-fold-wallet-locking2-0-tcc
The Noble One|Mark Bennett|119.9|n:the-noble-one-mark-bennett-matthew-wright
On The Rise|Casshan Wallace|69.9|n:on-the-rise-casshan-wallace
Level Up|Craig Petty|69.9|n:level-up-craig-petty-penguin-magic
Airport|Seth Race|49.9|n:airport-seth-race
Evolution Wallet|Javier Fuenmayor|104.9|n:evolution-wallet-javier-fuenmayor|d
Magic Sponge Ball Prismatica|Javier Fuenmayor|16.9|n:magic-sponge-ball-prismatica-javier-fuenmayor-murphys-magic
Crystal Tablet|N2G|59.9|n:crystal-tablet-pure-ou-white-edge-n2g
In Air|Mickael Chatelain|41.98|n:in-air-mickael-chatelain
Mini Double Cross|Magic Smith|59.9|n:mini-double-cross-magicsmith
T-1000 Plus|Hanson Chien|42.9|n:t-1000-plus-nemo-hanson-chien
WGM Sponge Balls|Murphy's Magic|19.9|n:wgm-sponge-balls-murphys-magic
Optix Pro|Tobias Dostal|119.9|n:optix-pro-tobias-dostal-henry-harrius
ProCaps|Lloyd Barnes|46.9|n:procaps
Homebound|Peter Eggink|54.9|n:homebound-peter-eggink
Captivate|Christian Grace|69.9|n:captivate-christian-grace
Glass Pierce X|JT|79|n:glass-pierce-x-chaow-jt-magic
Sticker Kicker|Roddy McGhie|19.9|n:sticker-kicker-jamie-williams-roddy-mcghie|d
Lucky Star|Hanson Chien|29.9|n:lucky-star
Hopping Keys|Bond Lee|179|n:hopping-keys-bond-lee-ms-magic
Organic Switch Box|Julio Montoro|49.9|n:organic-switch-box-julio-montoro
Liquid Metal Necklace|LT Magic|54.9|n:liquid-metal-necklace-lt-magic
Flip In Print|Jota|49.9|n:flip-in-print-jota
Trapped|Ruben Vilagrand|89|n:trapped-ruben-vilagrand|r
Magical Emoji|André Previato|24.9|n:magical-emoji-andrew-andre-previato
Mysterious Ring, Eco||10|b:mysterious-ring-eco|r
Dice Bomb Plus||13|b:dice-bomb-plus
Ball & Vase||10|b:ball-vase
The Fly Lite|Marcos Waldemar|43.5|x:nouveaute/1820-the-fly-lite-by-marcos-waldemar.html|?
The Final Load (Baby Chicks)|Murphy's Magic|44|x:close-up-/1727-the-final-load-baby-chicks-by-murphy-s-magic.html|?
The Egg|Murphy's Magic|13|x:close-up-/1818-the-egg-by-murphy-s-magic.html|?
The Ghost Light Professional, 2 gimmicks||9|x:close-up-/1685-the-ghost-light-professional-2-gimmicks.html|?
The Ghost Light Professional, 1 gimmick||5.5|x:enfant-/1145-the-ghost-light-professional-1-gimmick.html|?
The Coaster|TCC Magic et Terry Chou|32|x:close-up-/50-the-coaster-by-tcc-magic-terry-chou.html|?
Ultimate Shocking Pen|Tenyo|21|x:close-up-/1742-tenyo-ultimate-shocking-pen.html|?
Mystery Showcase|Tenyo|19.9|x:close-up-/77-tenyo-mystery-showcase.html|?
Substance X|Alien Magic|39|x:close-up-/1051-substance-x-by-alien-magic.html|?
Stolen|Urbain|48|x:close-up-/1136-stolen-by-urbain.html|?
Stamp Matrix|Devil|24.9|x:close-up-/521-stamp-matrix-by-devil.html|?
Snicky|Patricio, Bond Lee et MS Magic|51|x:close-up-/1049-snicky-by-patricio-bond-lee-ms-magic.html|?
Silhouette|Tobias Dostal|67|x:close-up-/563-silhouette-by-tobias-dostal.html|?
Sexy Surprise||9|x:close-up-/1800-sexy-surprise.html|?
Dés de forçage, vert|Iarvel Magic|9.8|x:close-up-/1752-set-de-des-de-forcage-par-iarvel-magic-des-de-forcage-et-normaux-vert.html|?
Rubik's Cube 3D Advertising||35|x:close-up-/1776-rubik-s-cube-3d-advertising.html|?
Qui paye l'apéro|JC Rosenberg|13.9|x:nouveaute/1823-qui-paye-l-apero-de-jc-rosenberg.html|?
Print|Marco Markiewicz|29|x:close-up-/1791-print-by-marco-markiewicz.html|?
Prank Blowpipe|808 Magic|15|x:close-up-/845-prank-blowpipe-by-808-magic.html|?
Portal|Mickael Chatelain|32.9|x:nouveaute/1836-130-portal-de-mickael-chatelain.html|?n
Pepinbles, routines de dés à coudre|Pepin Banzo|89|x:close-up-/1679-pepinbles-original-thimble-routines-by-pepin-banzo.html|?
The Baby Hand|Hanson Chien|46.9|n:the-baby-hand-hanson-chien-michael-ammar
Bag Reborn|Craig Petty|59.9|n:bag-reborn-craig-petty-alakazam-magic|r
Magnet-0 Pro|Henry Harrius|139.9|n:magnet-0-pro-by-henry-harrius-armando-c
The Table|TCC|59.9|n:the-table-tcc
Project Polaroid|Julio Montoro|19.9|n:project-polaroid-skymember|d
Jailbreak|Tenyo|25|n:jailbreak-tenyo-2026
Real Man's Wallet|Steve Draun|54.9|n:magie-portefeuille-real-man-s-wallet
The Fly Lite|Marcos Waldemar|46.9|n:the-fly-lite-marcos-waldemar-invisible-compass
Silhouette|Tobias Dostal|89|n:silhouette
Popschticle|Deuce Gala Magic|29.9|n:popschticle-chocolate-pop-haydn-deuce-gala-magic
Venom Cube|Henry Harrius|189|n:venom-cube-henry-harrius
Mister Danger|Tenyo|22.5|g:tour-magie_13021_7_44_mister-danger.html
Phone Appetit|Tenyo|9.5|g:tour-magie_13356_7_44_phone-appetit.html
Digital Materialization||169|g:tour-magie_16356_7_45_digital-materialization.html
Boîte X-Ray||28|g:tour-magie_2808_5_27_boite-x-ray.html|r
Astrophère Micro||12|a:astrophere-micro
Neurosia|Marc Celiandre et Damien Vappereau|49.9|x:effet-wow-garanti/1777-neurosia-marc-celiandre-damien-vappereau.html|?
Nest of Wallet||14|x:close-up-/197-nest-of-wallet.html|?
Necklace|Tora Magic|22|x:close-up-/76-necklace-by-tora-magic.html|?
Mind Game Pro|Tora Magic|49|x:close-up-/1793-mind-game-pro-by-tora-magic.html|?
Magic Bandz, élastiques|Robin Bernard et Taiwan Ben|12|x:close-up-/570-magic-bandz-by-robin-bernard-and-taiwan-ben.html|?
Liquify|Tobias Dostal|53|x:close-up-/322-liquify-de-tobias-dostal.html|?
La Bague aux lacets||22|x:close-up-/184-la-bague-aux-lacets.html|?
Key Spirited||9.9|x:close-up-/1839-key-spirited.html|?n
Jumbo Linking Pins|Magic's Express|41|x:close-up-/1767-jumbo-linking-pins-by-magic-s-express.html|?
Shine 3.0 Max|Bond Lee|139.9|n:shine-3-0-max-by-bond-lee-ms-magic|n
Devil's Can|Peter Eggink|229.9|n:devils-can-by-peter-eggink|n
Ultimate RD Shell, cube|Takamiz Usui et Henry Harrius|179.9|n:ultimate-rd-shell-by-takamiz-usui-henry-harrius|n
Ultimate RD Shell, cube|Takamiz Usui et Henry Harrius|163|k:ultimate-rd-shell-takamiz-usui-henry-harrius|n
Holster Purse|Alex Ng|64|k:holster-purse-alex-ng-quiver|nr
Flexi-Lighter|Horace Ng et Henry Harrius|119.9|n:flexi-lighter-by-horace-ng-henry-harrius|n
Flexi-Lighter|Horace Ng et Henry Harrius|111|k:flexi-lighter-horace-ng-henry-harrius|n
Flash Phone|Evgeny Gorlanov et Efimov Flash|329.9|n:flash-phone-by-evgeny-gorlanov-and-efimov-flash|n
Flash Phone|Evgeny Gorlanov et Efimov Flash|292|k:flash-phone-evgeny-gorlanov|nr
Bubball|Colin et TCC Magic|99.9|n:bubball-by-colin-tcc-magic|n
Bubball|Colin et TCC Magic|93|k:bubball-colin-tcc-magic|n
Ball and Tube Mystery|Murphy's Magic|16.9|n:ball-and-tube-mystery-by-murphys-magic|n
Ball and Tube Mystery|Murphy's Magic|11|k:ball-and-tube-mystery-murphys-magic|n
SanDial|Zhengis Aitzhanov|140|k:sandial-zhengis-aitzhanov|n
Iarvel Pen|Iarvel Magic|23|k:iarvel-pen|n
The Big Con|David Forrest|35|k:the-big-con-david-forrest|n
Cell Matrix|Chris Philpott|52|k:cell-matrix-chris-philpott|n
Cookie Monster|Bizzaro et Hanson Chien|46|k:cookie-monster-bizzaro-and-presented-hanson-chien|nr
Magic Pocket, Eggs to Heart|Viki Gong|11|k:magic-pocket-4-eggs-to-heart-viki-gong-amor-magic|n
Magic Pocket, Pistachio Through Glass|Viki Gong|11|k:magic-pocket-4-pistachio-through-glass-viki-gong-amor-magic|n
Magic Pocket, Ring to Egg|Viki Gong|11|k:magic-pocket-4-ring-to-egg-viki-gong-amor-magic|n
Combo Cups and Balls Set, gobelets|Murphy's Magic|46|k:combo-cups-and-balls-set-aluminum-murphys-magic|n
Cups and Balls Set, gobelets|Murphy's Magic|35|k:cups-and-balls-set-aluminum-murphys-magic|n
Chop Cup Set, gobelet|Murphy's Magic|29|k:chop-cup-set-aluminum-murphys-magic|n
Magnet-0 Pro|Henry Harrius|140|k:magnet-0-pro-henry-harrius-armando-c|n
Magnet-0 Pro|Henry Harrius|134.9|a:magnet-0-pro-by-henry-harrius-armando-c|n
Stop Light Paddle|Marchand de Trucs|39.9|a:stop-light-paddle-brown-by-marchand-de-trucs|n
Vanish Seal|Taiwan Ben|36|k:vanish-seal-red-cap-taiwan-ben|
Nest of Wallet, jumbo||19|k:nest-of-wallet-jumbo|nr
Viral Magic Kit|PAS Magic|54.9|n:viral-magic-kit-pas-magic|
Tag-O-Magic|Cameron Francis|20.9|n:tag-o-magic-cameron-francis|
Kung Fu Kap|Roddy McGhie|15.9|n:kung-fu-kap-roddy-mcghie|
Hellophane|Dan Huffman|14.9|n:hellophane-dan-huffman|
Bently|Chris Hanowell|20.9|n:bently-chris-hanowell|
Ultimate Bill Switch Kit|Jay Sankey|15.9|n:ultimate-bill-switch-kit-jay-sankey|
Super Quick Cube|Syouma|44.9|n:super-quick-cube-by-syouma-and-takamiz-usui-syouma|
Stone Purse|Nathan Kranzo|30.9|n:stone-purse-nathan-kranzo|
Shape Shifter, bague|Jay Sankey|25.9|n:shape-shifter-jay-sankey|
Presence|G|20.9|n:presence-by-g-g|
Promo|Marcus Eddie|14.9|n:promo-marcus-eddie|
Uncrush, bouteille|Eric Ross|14.9|n:uncrush-eric-ross|
Néo couteau à travers la veste|Climax|59|k:neo-couteau-a-travers-la-veste|
In the Clear|Nicholas Lawrence|44.9|n:in-the-clear-nicholas-lawrence|
Code Red|Cody Nottingham|25.9|n:code-red-cody-nottingham|
As Real As It Gets|Losander|25.9|n:as-real-as-it-gets-dirk-losander|
Incredible Traffic Light||4.9|n:incredible-traffic-light|
Chinese Boxes, boîtes gigognes||4.9|n:chinese-boxes|
Impossible Case||14.9|n:impossible-case|r
Imp Bottle, petite bouteille||4.9|n:imp-bottle|d
Wandering Lipstick Set|Stan Payne|89.9|n:wandering-lipstick-set-viking|
Perfect Peas, coquilles|Whit Haydn|24.9|n:perfect-peas-green-by-whit-hayden-and-chef-antons-school-for-scoundrels|
Burglar Ball|Tenyo|14.9|n:burglar-ball-t-163-by-tenyo-magic-trick|
Ultimate Shocking Pen|Tenyo|44.9|n:ultimate-shocking-pen-t-214-by-tenyo-magic-trick|
Phone Appetit|Tenyo|19.9|n:phone-appetit-2022-by-tenyo-magic-trick|
The Sharpen, le feutre|Alain Vachon|64.9|n:the-sharpen-by-alain-vachon|
Hit Pen|Alain Vachon|44.9|n:hit-pen-by-alain-vachon|
Street Thief, portefeuille|A.G.|49.9|n:paul-harris-presents-street-thief|
Vanishing & Appearing Necklace|Mr. Magic|49.9|n:vanishing-appearing-necklace-by-mr-magic-trick|r
Midas Pot|Mr. Magic|34.9|n:midas-pot-plastic-by-mr-magic-trick|r
Professional Jumbo Shells, coquilles|Chef Anton et Pop Haydn|1139.9|n:professional-jumbo-shells-by-chef-anton-and-pop-haydn|
Opus|Garrett Thomas|129.9|n:opus-24-mm-gimmick-and-online-instructions-by-garrett-thomas|
GumTool +|Mike Clark|44.9|n:skymember-presents-gumtool-sweet-mint-by-mike-clark-trick|
Transparency|Alexis Touchard|44.9|n:transparency-red-gimmicks-and-online-instructions-by-alexis-touchard-trick|r
The Long and Short of It|David Regal|49.9|n:the-long-and-short-of-it-english-by-david-regal|
Bingo, origami|Pilato|30.9|n:bingo-by-pilato-1|
Silk to Egg|Vernet|21.9|n:silk-to-egg-by-vernet-trick|
Sponge Bananas, bananes en mousse|Alan Wong|30.9|n:sponge-bananas-by-alan-wong|
Sponge Carrots, carottes en mousse|Alan Wong|30.9|n:sponge-carrots-by-alan-wong-trick|
Crazy Eyes|Tom Burgoon|14.9|n:crazy-eyes-by-tom-burgoon-trick|r
A-bag-cadabra, sac||18|g:tour-magie_2765_7_45_a-bag-cadabra.html|
Aimant or not Aimant|Jadugar Uday|13.5|g:tour-magie_15380_7_45_aimant-or-not-aimant.html|
Airline Concept|Jean-Pierre Vallarino|49|g:tour-magie_9614_7_45_airline-concept.html|
Angel Book|Tora Magic|18.5|g:tour-magie_12541_7_45_angel-book.html|r
Angelux|Tango|25|g:tour-magie_5749_7_45_angelux.html|
Anti Gravity, bouteille||4.5|g:tour-magie_14087_7_45_anti-gravity.html|
Anything Thru Mirror|TCC|69.5|g:tour-magie_16227_7_45_anything-thru-mirror.html|
Artistic Chop Cup, gobelets|TCC|139.5|g:tour-magie_15015_7_45_artistic-chop-cup-and-balls-brass.html|
B_Clear, briquet|Axel Vergnaud|39.5|g:tour-magie_12213_7_45_b-clear.html|
Baguette trans-corps||4.5|g:tour-magie_5838_7_45_baguette-trans-corps.html|
Ballon transpercé||19|g:tour-magie_419_7_45_ballon-transperce.html|
Band on Fire, élastiques|Bacon Fire|25|g:tour-magie_12720_7_45_band-on-fire.html|
Band on Fire 2, élastiques|Bacon Fire|29.5|g:tour-magie_12719_7_45_band-on-fire-2.html|
Band on Fire 3+, élastiques|Bacon Fire|34.5|g:tour-magie_12721_7_45_band-on-fire-3.html|
Bigger|Nikolas Mavresis|24.5|g:tour-magie_14307_7_45_bigger.html|
Black Hole|Richard Griffin|43.5|g:tour-magie_13383_7_45_black-hole.html|
Funnel Vision, pièce|Tenyo|32|g:magie-close-up_44_tenyo.html#funnel|r
Future Puzzle|Tenyo|20|g:magie-close-up_44_tenyo.html#puzzle|r
Ghost Camera, téléphone|Tenyo|25|g:magie-close-up_44_tenyo.html#camera|r
Ghost Lamp, light|Tenyo|55|g:magie-close-up_44_tenyo.html#lamp|r
Journal déchiré et reconstitué Pro|Tenyo|25|g:magie-close-up_44_tenyo.html#journal|r
La Mallette de la 4e dimension|Tenyo|34|g:magie-close-up_44_tenyo.html#mallette|r
La Porte magique, clé|Tenyo|36|g:magie-close-up_44_tenyo.html#porte|r
Le Coffret de Merlin|Tenyo|28|g:magie-close-up_44_tenyo.html#coffret|r
Le Tapis volant|Tenyo|45|g:magie-close-up_44_tenyo.html#volant|r
Salted 2.0||69.5|g:tour-magie_12440_9_60_salted-20.html|
SanDial, téléphone|Zhengis Aitzhanov|159.9|n:sandial-by-zhengis-aitzhanov|
Dark Side|Evgeny Gorlanov et Alex Shishuk|59.9|n:dark-side-by-evgeny-gorlanov-alex-shishuk|
Chop Cup en bois, gobelet||27.9|n:chop-cup-seul-en-bois-chop-cup-wood|
Les perles Houdini||2.9|n:les-perles-houdini-houdini-beads|
Mallette impossible||17.9|n:mallette-impossible-impossible-case|
Boussole magique||5.9|n:boussole-magique-magic-arrow|
Dés à coudre argent|Vernet|16.9|n:des-a-coudre-magic-thimbles-vernet|
Papier Renelis||10.9|n:papier-renelis-folding-paper-mystery|
Évasion évidente, Clear Escape|Vincenzo Di Fatta|26.9|n:evasion-evidente-clear-escape-vdf|
Crayon à travers le ballon||10.9|n:crayon-a-travers-le-ballon-balloon-penetration|
Stylo idéal du magicien||5.9|n:stylo-ideal-du-magicien-ideal-magicians-pen|
TV en noir et blanc||2.9|n:tv-en-noir-et-blanc-black-and-white-tv|
Stylo pénétrant||6.9|n:stylo-penetrant-premier-prix-pencil-penetration|
Collier de mamie||5.9|n:collier-de-mamie-grandmas-necklace|
Bâtonnet du diable||4.9|n:batonnet-du-diable-snapper-puzzle|
Dé grossissant||5.9|n:de-grossissant-growing-dice|
Impossible Disappearances, foulard||9.9|n:impossible-disappearances-disparition-du-foulard|
Cups and Balls, gobelets et muscades||9.9|n:cups-and-balls-gobelets-et-muscades|
Cups and Balls Set, gobelets|Murphy's Magic|34.9|n:cups-and-balls-set-aluminum-by-murphys-magic|
Cubomagia, cube|Hyde|44.9|n:cubomagia-hyde-magie-avec-le-cube|
Brass Disc Escape||24.9|n:brass-disc-escape-levasion-du-disque-en-laiton|
Ball Balance, le défi des billes||9.9|n:ball-balance-le-defi-des-billes|
The Houdini Disk||9.9|n:the-houdini-disk-le-disque-houdini|
Needle Through Balloon, ballon||9.9|n:needle-through-balloon-laiguille-a-travers-le-ballon|
Pen to Necklace||9.9|n:pen-to-necklace-du-stylo-au-collier|
Coin Safe, coffre en laiton||9.9|n:coin-safe-le-coffre-fort-en-laiton|
Malini Egg Bag, l'œuf||9.9|n:malini-egg-bag-le-sac-a-loeuf|
Vanishing Lighter, le briquet||9.9|n:vanishing-lighter-le-briquet-qui-disparait|
Silk Thru Phone, foulard|Jeimin Lee|9.9|n:silk-thru-phone-jeimin-lee|
Astro Sphere Mini||14.9|n:astro-sphere-mini-la-sphere-flottante|
Ball and Vase, la boule et le vase||9.9|n:ball-and-vase-la-boule-et-le-vase|
Imp Bottle, petite bouteille en bois||24.9|n:imp-bottle-bois-la-bouteille-ensorcelee|r
The Ghost Light Junior, light||9.9|n:the-ghost-light-junior-lumiere-fantome|
Smart Cube Deluxe, les colonnes de dés||139.9|n:smart-cube-deluxe-les-colonnes-de-des|
The Magic Cube, cube||69.9|n:the-magic-cube-economique|
Nest of Wallets||14.9|n:nest-of-wallets-les-porte-monnaie-gigognes|
Mini Guillotine à doigt, teck||139.9|n:mini-guillotine-guillotine-a-doigt-en-teck|
Spirit Nut, l'écrou fantôme||9.9|n:spirit-nut-lecrou-fantome|
Sneaky Ball, balle||9.9|n:sneaky-ball-la-balle-qui-traverse-la-boite|
Ball to Cube, cube||44.9|n:ball-to-cube-de-la-balle-au-cube|
Jumping Key Chain, le mousqueton||14.9|n:jumping-key-chain-le-mousqueton-sauteur|
Combo Cups and Balls, aluminium|Murphy's Magic|44.9|n:combo-cups-and-balls-set-aluminum-by-murphys-magic|
Chop Cup Set, aluminium|Murphy's Magic|29.9|n:chop-cup-set-aluminum-by-murphys-magic|
Vanishing Pencil, crayon||9.9|n:vanishing-pencil-le-crayon-transforme|
Sword & Ring Mystery||9.9|n:sword-ring-mystery|
Bounce No Bounce, balle||9.9|n:bounce-no-bounce-ball-balle-seule|
One, Two, Three, 4, mousse|Joker Magic|9|n:one-two-three-4-joker-magic|
Pips-A-Poppin', mousse|Tony L. Lewis|19|n:pips-a-poppin-les-quatre-enseignes-en-mousse|
La Rose inséparable|Vincenzo Di Fatta|9.5|n:la-rose-inseparable-di-fatta|
Chop Cup Combo, trois gobelets||26|n:chop-cup-combo-trois-gobelets-rouge-blanc-et-bleu|
Micro Astrosphere|Uday|16|n:micro-astrosphere-uday|
Dice Bomb Large, dé noir|Funtime Magic|9.5|n:dice-bomb-large-funtime-magic|
Dice Bomb, dé blanc|Vincenzo Di Fatta|8|n:dice-bomb-l-explosion-des-des|
Dice Atomizer, dé||6|n:dice-atomizer-le-de-qui-se-desintegre|
Crack, les lunettes cassées||26.95|n:crack-les-lunettes-cassees-et-restaurees|
Locking Finger Chopper|Funtime Magic|9.9|n:locking-finger-chopper-funtime-magic|
Sponge Club Sandwich, mousse|Goshman|19.9|n:sponge-club-sandwich-goshman|
Nut & Bolt Penetration, chaînette||45|n:nut-bolt-penetration-l-ecrou-et-la-chainette|
Spirit Can, canette|David Ethan|15.9|n:spirit-can|
Linking Rubber Band, élastiques|Henry Evans|25|n:linking-rubber-band-les-elastiques-enclaves|
Bashful Lock, le cadenas timide||5|n:bashful-lock-le-cadenas-timide|
Flying Dice, les dés voyageurs|Vincenzo Di Fatta|10|n:flying-dice-les-des-voyageurs|
Time Flies!, montre|Bob Kohler|26|n:time-flies|
Cubic Feat, cube|Petrick & Mia|23|n:cubic-feat|
Changing Die, dé|Vincenzo Di Fatta|32|n:changing-die-le-de-a-transformation|
Reverse Wallet, portefeuille|Dominique Duvivier|29.9|n:reverse-wallet|
Razzle Dazzle, les perles|Trickmaster|14.9|n:razzle-dazzle-perles-changement-couleur|
Extra Credit, DVD et cartes|Joshua Jay|40|n:extra-credit-dvd-et-cartes|
Magic Pocket 4, Ring to Egg|Viki Gong|14.9|n:magic-pocket-4-ring-to-egg-viki-gong-amor-magic|
Magic Pocket 4, Pistachio|Viki Gong|14.9|n:magic-pocket-4-pistachio-through-glass-viki-gong-amor-magic|
Magic Pocket 4, Eggs to Heart|Viki Gong|14.9|n:magic-pocket-4-eggs-to-heart-viki-gong-amor-magic|
Magic Pocket 4, Biu, mousse|Viki Gong|19.9|n:magic-pocket-4-biu-viki-gong-amor-magic|
Key Through Marker, feutre|Alex Latorre|49.9|n:key-through-marker-alex-latorre|r
Gobelets et balles, plastique|Funtime Magic|4.9|n:gobelets-balles-plastique-funtime-magic|
Incredible Traffic Light||5|n:incredible-traffic-light-le-feu-tricolore|
Graphite, crayon|Romuald Barbey|43.5|g:tour-magie_16493_6_graphite.html|n
Chameleon Dice, Tenyo, dé|Tenyo|16.5|g:tour-magie_16491_7_44_chameleon-dice.html|n
Cookie Monster|Hanson Chien|48.5|g:tour-magie_16463_7_45_cookie-monster.html|n
Switch Cup, version cendrier|Jérôme Sauloup|39.5|g:tour-magie_16448_7_38_switch-cup-ash-edition.html|n
A Sponge Heart Routine, mousse|Goshman|14.5|g:tour-magie_16205_3_16_a-sponge-heart-routine.html|n
The Flying Thimbles, dés à coudre|Vernet|19.5|g:tour-magie_16090_7_45_the-flying-thimbles.html|n
Cups and Balls Set, gobelets|Murphy's Magic|29.9|t:close-up-et-micromagie/autres/gobelets-cups-and-balls-set-aluminium-murphy-s-magic.html|n
Scorpion Moth|Mac King et Peter Studebaker|19.9|n:scorpion-moth-by-mac-king-and-peter-studebaker|
The Vanishing Car, TrickStarters|Theory11|29.9|n:trickstarters-the-vanishing-car-zach-kind-theory11
The Conjuring Crayon, TrickStarters|Theory11|24.9|n:trickstarters-the-conjuring-crayon-zach-king-theory11
OreWow|TrickTok|14.9|n:orewow
Sure Shot Dice|Apprentice Magic|14.9|n:sure-shot-dice
Imp Bottles|Apprentice Magic|14.9|n:imp-bottles-apprentice-magic
Multiplying Rabbits, lapins|Apprentice Magic|14.9|n:multiplying-rabbits-gimmicks-and-instructions-by-apprentice-magic-trick
Anti Gravity Ball||12|g:tour-magie_5503_2_6_anti-gravity-ball.html
Anti Gravity Ball, plastique||3.5|g:tour-magie_6331_2_6_anti-gravity-ball-plastique.html
Ball Balance||2.5|g:tour-magie_6925_2_6_ball-balance.html`,
"Bagues":`Flight 101|Roddy McGhie|44.9|n:flight-101-roddy-mcghie|
Ring to Shoelace|Adrián Carratalá|299.9|n:adrian-carratalas-ring-to-shoelace|
Ring to Shoelace|Adrián Carratalá|229|g:tour-magie_13501_7_39_anillo-al-zapato.html|
Vortex Wallet, portefeuille|Infiniti et Thomas Sealey|119.9|n:vortex-wallet-by-infiniti-and-thomas-sealey|
Chained|Ickle Pickle Magic|14.9|n:chained-by-ickle-pickle-magic|
Rattle Box, teck|Vincenzo Di Fatta|25.9|n:rattle-box-teak|
Anneau optique||11.5|g:tour-magie_742_7_39_anneau-optique-argente.html|r
AppeaRing|Silver Wing|159.5|g:tour-magie_9828_7_39_appearing.html|
AppeaRing V2|Silver Wing|85|g:tour-magie_15040_7_39_appearing-v2.html|
Ash and Ember, argent|Zach Heath|49.5|g:tour-magie_7170_7_39_ash-and-ember-arrondi-argent-1819-mm.html|
Ash and Ember, or|Zach Heath|49.5|g:tour-magie_7179_7_39_ash-and-ember-biseau-or-1819-mm.html|
Bague au porte-clefs||19.5|g:tour-magie_5181_7_39_bague-au-porte-clefs.html|
Flying Ring||36|g:tour-magie_3272_7_39_flying-ring.html|
Himber Ring||19.5|g:tour-magie_7135_7_39_himber-ring.html|
Nova Rings||268.5|g:tour-magie_16047_7_39_nova-rings.html|
Odyssey (21 mm)||39.5|g:tour-magie_14919_7_39_odyssey-21-mm.html|
L'Épée à travers la bague|Tenyo|25|g:magie-close-up_44_tenyo.html#epee|r
Odyssey, l'anneau qui saute|Calen Morelli|54.9|n:odyssey-calen-morelli-lanneau-qui-saute|
Nut & Bolt Mystery, écrou et bague||19.9|n:nut-bolt-mystery-lecrou-le-boulon-et-la-bague|
OverFlight|Takemiya Masaru|79.9|n:overflight-takemiya-masaru|
Honey Comb, les anneaux|Tenyo|27.9|n:honey-comb-tenyo|
Ring on Rod Ultimate|Vincenzo Di Fatta|84.9|n:ring-on-rod-ultimate-anneau-sur-baguette|`,
"Lévitation et fil invisible":`WGM Gypsy Thread (UV Glow)|Murphy's Magic|31|x:close-up-/497-wgm-gypsy-thread-uv-glow-by-murphy-s-magic.html|?
Mesika Ring Flight|Yigal Mesika|95|n:mesika-ring-flight-yigal-mesika
The Web Returns|Murphy's Magic|24.9|n:the-web-returns-1
Spider Pen X|Yigal Mesika|119.9|n:spider-pen-x-yigal-mesika
Sapin de Noël volant|Andrely|159|n:the-flying-christmas-tree|r
Airborne (Wine), bouteille|Richard Griffin Productions|78|a:airborne-wine-by-richard-griffin-productions
Airborne Glass, bouteille bec verseur||42|g:tour-magie_4987_8_46_airborne-glass-bouteille-bec-verseur.html|r
Airborne Glass Eco, bouteille||12.5|g:tour-magie_7974_8_46_airborne-glass-eco-bouteille.html|r
Airborne Wine Glass, bouteille||59|g:tour-magie_7421_8_46_airborne-wine-glass-bouteille.html
Ante Gravity, Floating 3 Fly Chip Routine|Matthew Wright|59.5|g:tour-magie_11112_8_46_ante-gravity-floating-3-fly-chip-routine.html
Baguette magique à lévitation, 25 cm||5|g:tour-magie_9919_8_46_baguette-magique-a-levitation-25-cm.html
Baguette magique à lévitation, 33 cm||8.5|g:tour-magie_7151_8_46_baguette-magique-a-levitation.html
Boule de feu volante||49|g:tour-magie_7608_8_46_boule-de-feu-volante.html
Carte de crédit en lévitation||8.5|g:tour-magie_15262_8_46_carte-de-credit-en-levitation.html
Cosmosis|Ben Harris|15|g:tour-magie_3083_8_46_cosmosis.html
Cosmosis Wallet Converter||29.5|g:tour-magie_10637_8_46_cosmosis-wallet-converter.html
Deck TR V2|Sean Bogunia|495|g:tour-magie_6162_8_46_deck-tr.html|r
The Floating Ball (EMC)|Luis de Matos|36|g:tour-magie_7339_8_46_emc-the-floating-ball.html|r
Floating Christmas Tree, sapin volant||149.5|g:tour-magie_15853_8_46_floating-christmas-tree.html
Guéridon volant, léger et stable||365|g:tour-magie_10038_8_46_gueridon-volant-leger-et-stable-new-system.html
Guéridon volant|Climax|371|a:gueridon-volant-climax
Table en lévitation, guéridon volant||120|a:table-en-levitation-gueridon-volant
The Thread of Life Lite|Wayne Dobson et Alan Wong|29.9|a:the-thread-of-life-lite-wayne-dobson-and-alan-wong
WGM Gypsy Thread (UV Glow)|Murphy's Magic|34.9|n:wgm-gypsy-thread-uv-glow-murphys-magic
Guéridon volant|Climax|370|k:gueridon-volant-floating-table|
Guéridon Flight Pratico 2.0|Climax|499|k:gueridon-flight-pratico-2-0|
Dancing Cane, la canne dansante||9.9|n:dancing-cane-elegance-la-canne-dansante|
Floating Table Pro, table||319.9|n:floating-table-pro-table-volante|
Float, la carte en lévitation|Mark Mason|43.8|n:float-la-carte-en-levitation|
Hummer Card, la carte volante|Jon Jensen|14.9|n:hummer-card-la-carte-volante|
Mac Fly|David Ethan|90|n:mac-fly|
Boule Zombie métal|Funtime Magic|39.9|n:boule-zombie-metal-funtime|`,
"Cordes et foulards":`Vanishing Ring Hanky||10.5|x:close-up-/1855-vanishing-ring-hanky.html|?n
Silk to Egg|Michael Ammar|29.5|x:close-up-/1697-silk-to-egg-by-michael-ammar.html|?
Silk Paradox|N2G et Magic Class|32|x:close-up-/1421-silk-paradox-by-n2g-magic-class.html|?
Zombie Ball avec foulard||31|x:salon-scene/292-zombie-ball.html|?
Tube Blendo (Blowing Blendo), foulards||24.9|n:tube-blendo
Slydini's Knotted Silks|Slydini|39.9|n:slydinis-knotted-silks|d
Four Nightmares DX, cordes|Toru Suzuki|69.9|n:four-nightmare-dx|r
Amazing Acrobatic Knot, corde|Daryl|46.9|n:acrobatic-knot-daryl-noeud-voyageur-magie-des-cordes
Dancing Silk, le foulard dansant||12.9|n:tour-de-magie-foulard-dansant
Haunted Handkerchief, foulard hanté|Apprentice Magic|14.9|n:haunted-handkerchief-apprentice-magic
Silk to Panties||12.5|x:enfant-/174-silk-to-panties.html|?
Enclavor Liberator|Duraty|29|a:enclavor-liberator-duraty
Les 3 Lacets|Quoc Tien Tran|39.9|a:les-3-lacets-quoc-tien-tran
4 Nightmares DX, cordes|Tenyo|65|a:4-nightmares-dx-tenyo|r
Rainbow Ropes Remix|Daryl|33.9|a:rainbow-ropes-remix-daryl-2-versions
La Corde à sauter|Yves Durève|89|a:la-corde-a-sauter-yves-dureve
Pompons, corde||115|a:pompons
The End Of My Rope (DVD)|Chris Philpott|35|a:the-end-of-my-rope-chris-philpott-dvd
Le Fil Coupé de Bloom|Gaëtan Bloom|29|a:le-fil-coupe-de-bloom-tour-gaetan-bloom
Perthuis Rope, DVD et gimmick|Philippe de Perthuis|16.5|a:perthuis-rope-dvd-et-gimmick
La Montre sauteuse, corde||25|a:la-montre-sauteuse
Out of the Rope||39|a:out-of-the-rope
Anneau de corde des rois||36|a:anneau-de-corde-des-rois
Triplette, corde||19|a:triplette
Professor's Nightmare, cordes|Murphy's Magic|29.9|n:wgm-professors-nightmare-murphys-magic
Bonneteau aux cordes||6|g:tour-magie_13201_5_28_bonneteau-aux-cordes.html
Chameleon Hanky, foulard|Hyunsoo Kim et Ethan Yip|74.9|a:chameleon-hanky-by-hyunsoo-kim-and-ethan-yip
Slydini's Knotted Silks|Slydini|37.9|a:slydinis-knotted-silks-foulards-slydini
The Magic Frog, foulard|Defma|45|a:the-magic-frog-magic-and-trick-defma
Foulards du 20e siècle classiques||40|a:foulards-du-20eme-siecle-classiques|r
Foulard du 20e siècle, version gag||35|a:foulard-20eme-iecle-culotte-ou-soutien-gorge
Silk to Egg Pro|Joao Miranda|65|a:silk-to-egg-pro-version-brune-joao-miranda
Streamer géant 10 m, foulard||45|a:streamer-geant-10m-foulard
Multiplayer Handkerchief, noir||27.9|x:close-up-/567-multiplayer-handkerchief-black.html|?
Breakthrough, foulard|Murphy's Magic|26.9|n:breakthrough-by-murphys-magic|n
Breakthrough, foulard|Murphy's Magic|23|k:breakthrough-murphys-magic|nr
Umbrella Production Silk, foulards|Mr. Magic|49.9|n:umbrella-production-silk-by-mr-magic-4-umbrellas|
Chain Breaker Thumb Tie|Losander|84.9|n:chain-breaker-thumb-tie-by-losander|
Seven Nightmares, cordes|Climax|59|k:seven-nightmares-7-cauchemars|
La Corde à sauter|Yves Durève|89|k:corde-a-sauter-yves-dureve|
Cord Box, corde|Climax|179|k:cord-box-2|
3 to 1 Rope Pro, corde|Climax|34|a:3-to-1-rope-pro-climax|
Four Square Blendo, foulards||49.9|n:four-square-blendo|
Sitta Chessboard Blendo, foulards|Alberto Sitta|14.9|n:sitta-chessboard-blendo-black-and-white-30-cm-12|r
Chameleon Silks Tube, foulards|Vincenzo Di Fatta|9.9|n:chameleon-silks-tube-3-9-inch-silks-by-vincenzo-di-fatta|
20th Century Silks, foulards 45 cm||44.9|n:20th-century-silks-45-cm-18-inches|
Visible Cut, corde|Vincenzo Di Fatta|14.9|n:visible-cut-by-vincenzo-di-fatta|
Anneaux à la corde|Pavel|49.5|g:magie-salon-scene_50_cordes.html#anneaux|r
2 cordes en 1||5|g:magie-salon-scene_50_cordes.html#deux|r
Anneaux de corde enclavés||13.5|g:magie-salon-scene_50_cordes.html#enclaves|r
Carte à la corde Deluxe||18.5|g:magie-salon-scene_50_cordes.html#carte|r
Ciseaux à lames détachables, gag corde||70|g:magie-salon-scene_50_cordes.html#detach|r
Ciseaux à lames tordues, gag corde||65|g:magie-salon-scene_50_cordes.html#tordues|r
Ciseaux bloqués, gag corde||60|g:magie-salon-scene_50_cordes.html#bloques|r
Instant Silk Change, foulard|Vincenzo Di Fatta|34.9|n:instant-silk-change-by-vincenzo-difatta-1|
Boîte à foulards, Wonder Silk Box||21.9|n:boite-a-foulard-wonder-silk-box|
Mon tour de corde favori|Royal Magic|6.9|n:mon-tour-de-corde-favori-my-favorite-rope-trick|
Foulards du XXe siècle, culotte||43.9|n:foulards-du-xxe-siecle-culotte|
Anneaux de cordes multicolores||7.9|n:anneaux-de-cordes-multicolores-multicolor-rope-link|
Triplette, corde||10.9|n:triplette|
Chaîne de foulards en étoile|Alberto Sitta|39.9|n:sitta-chaine-de-foulards-en-etoile-3-foulards-45-cm|
Leopard Silk, foulard|Alberto Sitta|79.9|n:sitta-leopard-silk-le-foulard-leopard|
Dalmatian Silk Set, foulards|Vincenzo Di Fatta|29.9|n:dalmatian-silk-set-vincenzo-di-fatta|
Dancing Hanky, le mouchoir fantôme|Vincenzo Di Fatta|9.9|n:dancing-hanky-le-mouchoir-fantome-vincenzo-di-fatta|
This is Another One, foulard||9.9|n:this-is-another-one-cest-un-autre|
Foulards damier, 30 cm||14.9|n:foulards-damier-30-cm-chessboard-silks|
Silk in Bottle, foulard||34.9|n:silk-in-bottle-le-foulard-dans-la-bouteille|
Crystal Tube Mini, foulards||9.9|n:crystal-tube-mini|
Foulards caméléon, 20 cm||9.9|n:foulards-cameleon-polyester-20-cm|
Rope to 3 Silks, corde et foulards||9.9|n:rope-to-3-silks-de-la-corde-aux-3-foulards|
Vanishing Hanky, foulard||9.9|n:vanishing-hanky-le-foulard-qui-disparait|
Crystal Silk & Ball Cylinder, foulards||44.9|n:crystal-silk-ball-cylinder-des-foulards-aux-balles|
Foulard à travers le verre||79.9|n:dove-through-glass-petit-modele-foulard-a-travers-le-verre|
Rose Silk Change, fleur|JL Magic|109.9|n:rose-silk-change-jl-magic|
Chessboard Blendo, damier|Alberto Sitta|29.9|n:sitta-chessboard-blendo-blendo-damier|
Card Blendo, roi de trèfle|Alberto Sitta|49.9|n:sitta-card-blendo-roi-de-trefle|
Instant Blendo|Alberto Sitta|34.9|n:sitta-instant-blendo|
Circle Blendo|Alberto Sitta|34.9|n:sitta-circle-blendo|
Checker Blendo, 90 cm|Alberto Sitta|59.9|n:sitta-checker-blendo-90-x-90-cm|
Traffic Light Silk Set, foulards|Alberto Sitta|29.9|n:sitta-traffic-light-silk-set-le-feu-tricolore|
Jumble Number Streamer||14.9|n:jumble-number-streamer-les-chiffres-qui-se-remettent-en-ordre|
Card Silk, dame de cœur||9.9|n:card-silk-dame-de-coeur-45-cm|
Blendo géant, foulards||40|n:blendo-geant-les-quatre-foulards-reunis|
Visible Cut, la corde||7.5|n:visible-cut-la-corde-coupee-a-vue|
La Corde à sauter|Yves Durève|89|n:la-corde-a-sauter-yves-dureve|
Color Changing Streamer, écharpe|Vincenzo Di Fatta|29.9|n:color-changing-streamer-l-echarpe-qui-change-de-couleur|
Cut No Cut Scissors, corde|Bazar de Magia|65|n:cut-no-cut-scissors-bazar-de-magia|
Dice and Rope, dé|Tora Magic|99.9|n:dice-and-rope-tora-magic|
Penetrating Silk, foulard|Vincenzo Di Fatta|11.9|n:penetrating-silk-foulard-qui-traverse-di-fatta|
Flashosilk, foulard|Jean Merlin|36|n:flashosilk-le-foulard-dans-le-verre|
Impossible Cut, corde|TCC|48.5|g:tour-magie_16357_7_45_impossible-cut.html|n
La Corde Fusion||12|g:tour-magie_16320_9_50_la-corde-fusion.html|n
Le Foulard qui traverse le ballon||79.5|g:tour-magie_15805_9_60_le-foulard-qui-traverse-le-ballon.html|n
20th Century Brassiere Eco, foulards||13.5|g:tour-magie_5162_15_88_20th-century-brassiere-eco.html|r
20th Century Panties, foulards||19.5|g:tour-magie_7612_15_88_20th-century-panties-elegant.html`,
"Feu et fumée":`Portefeuille en feu, Fire Wallet Professional||29.9|n:portefeuille-en-feu-fire-wallet-professional
Portefeuille à change en feu||39.9|n:portefeuille-a-change-en-feu-wallet
Volcano|Mickael Castrale Bela|39.9|n:volcano
Etna|Sébastien Calbry|29.9|n:etna-sebastien-calbry-axel-vergnaud|r
Haze, fumée|Wonder Makers|29.9|n:haze-wonder-makers|d
Floating Match||12|b:floating-match
Lynx Smoke|Lynx Magic|180|b:lynx-smoke-by-lynx-magic
ZAP Wallet, portefeuille en feu électronique|Panda Magic|85|n:portefeuille-en-feu-electronique|r
Universal Smoke Watch|Joao Miranda|299|n:universal-smoke-watch-joao-miranda
Thumb Tip Effect System|Menzi Magic et Zhao Xinyi|76.9|a:thumb-tip-effect-system-by-menzi-magic-zhao-xinyi
ZAP Wallet, portefeuille en feu électronique|Panda Magic|79|a:zap-wallet-panda-magic
Smoke Cube|João Miranda|269|a:smoke-cube-gimmick-and-online-instructions-by-joao-miranda-trick
Blaze 2, bougie automatique|Mickey Mak, Alen L. et MS Magic|259|a:blaze-2-bougie-automatique-mickey-mak-alen-l-ms-magic|r
Blaze 2, The Auto Candle|Bond Lee|295|n:blaze-2-the-auto-candle-bond-lee|r
Flame Take|Lukas Hilken et Mysteries|42|a:flame-take-lukas-hilken-and-mysteries
Fire Bullet Single, droitier|Sun|80|a:fire-bullet-single-droitier-sun
Portefeuille en feu, cuir||37.9|a:portefeuille-en-feu-cuir|r
Bougie à changement de couleur et à disparition||12.54|a:bougie-a-changement-de-couleur-et-a-disparition
Burning Wand|Panda Magic|11|a:burning-wand-panda-magic
Torche en canne||8|a:torche-en-canne
Livre en feu||29|a:livre-en-feu
Le Livre enflammé||36|g:tour-magie_119_10_62_le-livre-enflamme.html
Torche en rose||15|a:torche-en-rose
Torche en rose Pro||18.5|g:tour-magie_12634_10_63_torche-en-rose-pro.html
La Force Infernale||49|a:la-force-infernale
Feu au bout des doigts||9|a:feu-au-bout-des-doigts
Flamme au bout des doigts, à l'unité||5|g:tour-magie_926_10_63_flamme-au-bout-des-doigts-a-lunite.html
FP flamme||15|a:fp-flamme
Feu dans les mains||39|a:feu-dans-les-mains
Feu dans les mains (la paire)||28.5|g:tour-magie_307_10_63_feu-dans-les-mains-la-paire.html
Feu dans la main, à l'unité||16.5|g:tour-magie_2318_10_63_feu-dans-la-main-a-lunite.html
Baguette double flash mécanique, bleu et doré|Victor Voitko|36.5|g:tour-magie_10165_10_63_baguette-double-flash-mecanique-bleu-et-noir.html
Baguette double flash mécanique, noir et blanc||26.5|g:tour-magie_4843_10_63_baguette-double-flash-mecanique-deluxe.html
Bougie à disparition Eco||18.5|g:tour-magie_5806_10_63_bougie-a-disparition-eco.html
Bougie volante||6.5|g:tour-magie_7711_10_62_bougie-volante.html
BurnOUT|Victor Voitko|135|g:tour-magie_11247_10_62_burnout.html|r
Canne à apparition métal pour torche||42|g:tour-magie_7689_10_63_canne-apparition-metal-pour-torche.html
Crystal Fire Drawer Box, 3 charges|Tora Magic|215|g:tour-magie_8979_10_62_crystal-fire-drawer-box-3-charges.html
Exchange Drawer Box, 3 charges|Tora Magic|175|g:tour-magie_9308_10_62_exchange-drawer-box-3-charges.html
Fire Drawer Box|Tora Magic|95|g:tour-magie_9279_10_62_fire-drawer-box.html
Efesto||35|g:tour-magie_13930_10_63_efesto.html
Finger Flasher||12|g:tour-magie_7634_10_63_finger-flasher.html
Fire Bowl||34.5|g:tour-magie_12958_10_62_fire-bowl.html
Fire Kit|Martin Braessas|39.5|g:tour-magie_12726_10_63_fire-kit.html
Portefeuille Kaps en feu||29.5|g:tour-magie_13244_10_62_portefeuille-kaps-en-feu.html
Hot|Alexander Marsh|49.9|n:hot-alexander-marsh
JL Smoke Wand||109|a:jl-smoke-wand|r
Flash Lighter|Efimov Flash|76|k:flash-lighter-efimov-flash|n
Flash Marker|Efimov Flash|76|k:flash-marker-efimov-flash|n
Flash Revolver|Efimov Flash|76|k:flash-revolver-efimov-flash|nr
Volcano|Mickael Castrale Bela|56|k:volcano-michael-castrale-bela-magic-dream|n
Fire Change Bag|Mr. Magic|28|k:fire-change-bag-mr-magic|nr
Fire Wallet, portefeuille en feu||25|k:fire-wallet-portefeuille-en-feu|n
Torch to Bouquet, fleur||29.9|k:torch-to-bouquet-2|
Flare|Nicholas Lawrence|109.9|n:flare-nicholas-lawrence|
Fire Book, livre en feu|Premium Magic|34.9|n:fire-book-hot-book-by-premium-magic|
Match to Rose, fleur|Mr. Magic|5.9|n:match-to-rose-by-mr-magic|
Spirit Fire Clip|TCC et Conan Liu|129.9|n:spirit-fire-clip-by-tcc-conan-liu|
Sun Smoke with Vanisher 2.0|Sun|329.9|n:sun-smoke-with-vanisher-2-0-by-sun|
Dragon's Breath, flacon|Ickle Pickle Magic|9.9|n:dragons-breath-in-a-squeeze-bottle-1-ounce-by-ickle-pickle|
La Force Infernale, foulard||58.9|n:la-force-infernale-the-fire-box|
Flames at Fingertips, flammes||9.9|n:flames-at-fingertips-les-flammes-au-bout-des-doigts|r
Card to Fire Wallet, portefeuille en feu||29.9|n:card-to-fire-wallet-portefeuille-en-feu-a-la-carte|r
Lynx Smoke, montre à fumée|Lynx Magic|409.9|n:lynx-smoke-lynx-magic-montre-a-fumee|
Hot Book, livre en feu||39.9|n:hot-book-le-livre-de-feu|
Fire Bowl||34.9|n:fire-bowl-coupe-de-feu-en-bouquet|
Royal Fire Book, livre en feu|Tora Magic|69.9|n:royal-fire-book-tora-magic-livre-enflamme|
Flame, flamme en bouquet|Tora Magic|159.9|n:flame-tora-magic-flamme-en-bouquet|
Flaming Torch to Cane, torche||14.9|n:flaming-torch-to-cane-torche-en-canne|
Bougie à disparition, blanche||9.9|n:bougie-a-disparition-blanche|
Fire From Hands, main||9.9|n:fire-from-hands-feu-dans-les-mains|
Torch to Bouquet, torche||29.9|n:torch-to-bouquet|`,
"Liquides et verres":`Liquify|Tobias Dostal|85|n:liquify-tobias-dostal
Spellbound Water Bowls|Murphy's Magic|26.9|n:enchanted-water-bowls-murphys-magic
Refilled|Henry Harrius|14.9|n:refilled-henry-harrius|d
The Clink (Cap in Bottle)|Iarvel Magic et Wonder House|57|x:close-up-/1052-the-clink-cap-in-bottle-by-iarvel-magic-and-wonder-house-heineken.html|?
Perfect Water Glass|Henry Harrius|36.5|x:close-up-/1312-perfect-water-glass-par-henry-harrius.html|?
Perfect Champagne Glass|Henry Harrius|35|x:close-up-/1311-perfect-champagne-glass-par-henry-harrius.html|?
Plateau de guéridon brise-verre, sans pied|Climax|249.9|m:plateau-de-gueridon-brise-verre-sans-pied
Infinity W, l'eau en vin|Peter Kamp|120|n:infinity-wine-peter-kamp-eau-en-vin
Splash Bottle|David Stone|39.9|n:splash-bottle-l-original
Free Drinks|Peter Kamp|109.9|n:free-drinks-peter-kamp
Appearing Glass, le verre à apparition|Steve Thompson|54.9|n:appearing-glass-steve-thompson-1
Ultimate Vanishing Bottle|Henry Harrius|99|n:ultimate-vanishing-bottle-coke-version-henry-harrius|r
C-Life, le poisson|Jérôme Sauloup|69.9|n:c-life-jerome-sauloup-poisson
Animated Drink||14.9|n:animated-drink
Fishbowl Production|Murphy's Magic|89.9|a:fishbowl-production-by-murphys-magic
Max Shot|Sinbad Max et Ochiu Magic|69.9|a:max-shot-by-sinbad-max-and-ochiu-magic
Max Shot|Sinbad Max et Ochiu Magic|70|x:close-up-/1721-max-shot-by-sinbad-max-and-ochiu-magic.html|?
Miracle Wine Bottles|TCC|195|a:miracle-wine-bottles-by-tcc
Super Drink|Juan Pablo Ibañez|69|a:super-drink-by-juan-pablo
Carson's Drink|Juan Pablo Ibañez|75|a:carsons-drink-juan-pablo
Astonishing Bottle|João Miranda et Ramon Amaral|119|a:astonishing-bottle-by-joao-miranda-and-ramon-amaral-trick
Flash Fish Production, poisson|LT Magic|65|a:flash-fish-production-by-lt-magic
Multiplication de bouteilles de vin, x6||169|a:multiplication-de-bouteilles-de-vin-qualite-professionnelle-x6
Multiplying Wine Bottles Professional||79.9|n:multiplying-wine-bottles-professionnal|d
Refilled|Henry Harrius|84.9|a:refilled-henry-harrius
WBD, Water Balloon Dropper|Ochiu Studio et Hanson Chien|104.9|a:wbd-water-balloon-dropper-ochiu-studio-hanson-chien
Appearing Glass, le verre à apparition|Steve Thompson|49.9|a:appearing-glass-steve-thompson
Infinity W, l'eau en vin|Peter Kamp|119|a:infinity-wine-peter-kamp
C-Life, le poisson|Jérôme Sauloup|65|a:c-life-jerome-sauloup
Rainbow Pro|Mirko Callaci|135|a:rainbow-pro-mirko-callaci
Bottle Production|David Penn|35|a:bottle-production-david-penn
Lait grandissant Pro, verre||75|a:lait-grandissant-pro-tour|r
Eclipse, verre|Dee Christopher et The 1914|40|a:eclipse-dee-christopher-the-1914
Perfect Water Glass|Henry Harrius|44.9|n:perfect-water-glass-henry-harrius
Classicho Immortal Wineglass|TCC|119.9|n:classicho-immortal-wineglass-tcc
Bouteille de vin à disparition||48|g:tour-magie_8941_15_88_bouteille-de-vin-a-disparition.html
Bouteille Coca à disparition||28.5|g:tour-magie_9261_15_88_bouteille-coca-200-ml-a-disparition-vide.html
Coke to Chips, bouteille|MS Magic|129.9|n:coke-to-chips-by-ms-magic-dream-factory|n
Miracle Wine Bottles, modèle champagne|TCC|234|k:miracle-wine-bottles-champagne-model-tcc-magic|n
Ancient Chinese Water Bowl 2.0|JT|93|k:ancient-chinese-water-bowl-2-0-jt|n
Water & Ice, verre|Rick Lax|20.9|n:water-ice-rick-lax|
New Twister Airborne, cola||74.9|k:new-twister-airborne-cola|
Airborne Glass, canette||9.9|n:airborne-glass|r
Multum in Parvo, verre|Bazar de Magia|94.9|n:multum-in-parvo-by-bazar-de-magia|
Liquid Suspension Tube, verre||21.9|n:liquid-suspension-tube|r
Splash Bottle 2.0|David Stone et Damien Vappereau|64.9|n:splash-bottle-2-0-by-david-stone-damien-vappereau-magic-dream|
Vanishing Wine Bottle, bouteille||54.9|n:vanishing-wine-bottle-bouteille-de-vin-a-disparition|
Canette de Coca à disparition||16.9|n:canette-de-coca-a-disparition|
Verre et liquide qui disparaissent|Royal Magic|5.9|n:verre-et-liquide-qui-disparaissent-vanishing-glass-liquid|
Milk Glass Ultra, verre||9.9|n:milk-glass-ultra-le-verre-de-lait-inepuisable|
Milk Bottle, bouteille||19.9|n:milk-bottle-la-bouteille-de-lait-qui-se-vide|
The Magic Grail, verre||29.9|n:the-magic-grail-le-graal-magique|
Tricky Turvy Bottle, bouteilles||59.9|n:tricky-turvy-bottle-fais-comme-moi-aux-bouteilles|
Bottle Production Box, bouteilles||109.9|n:bottle-production-box-la-boite-a-bouteilles|
Lota Vase, eau, aluminium||24.9|n:lota-vase-aluminium-1|
Foo Can, eau, petit modèle||24.9|n:foo-can-petit-modele|
Comedy Funnel, l'entonnoir||14.9|n:comedy-funnel-lentonnoir-comique|
C-Thru, boisson|Salvador Sufrate|79.9|n:c-thru-salvador-sufrate|
The Bottle, bouteille|Adrian Vega|129.9|n:the-bottle-adrian-vega-1|
Picture to Real Bottle, bouteille||14.9|n:picture-to-real-bottle-de-limage-a-la-bouteille|
Have a Drink, verre||14.9|n:have-a-drink-le-verre-dans-le-dossier|
Le lait dans le journal||7.4|n:le-lait-dans-le-journal-milk-magazine-fake|
Water Suspension, verre||15|n:water-suspension-le-verre-et-le-tube|
Verre Okito Plus|El Duco|17.9|n:okito-glass-plus-el-duco|
Foo Can mini, eau, inox|Funtime Magic|39.9|n:foo-can-mini-inox-funtime-magic|
Foo Can Deluxe, eau|Funtime Magic|59.9|n:foo-can-deluxe-funtime-magic|
Miracle Wine Bottles, champagne|TCC|199.9|t:magie-scene-et-salon/miracle-wine-bottles-version-champagne.html|n
Ancient Chinese Water Bowl 2.0, eau||85|t:magie-scene-et-salon/ancient-chinese-water-bowl-2-0.html|n
Apparition et disparition de liquide Pro||9.5|g:tour-magie_8972_15_84_apparition-disparition-de-liquide-pro.html|r`,
"Scène et salon":`Pop Money|Tora Magic|30|b:pop-money-by-tora-magic
Les Anneaux Chinois chromés, 30 cm||70|b:les-anneaux-chinois-chromé-30cm|r
Quick Bubbles||49.9|b:quick-bubbles
The Ghost Light Professional||22|b:the-ghost-light-professional-2-gimmicks
Backstage, Elephant Vanish||90|b:backstage-elephant-vanish
Sitta Card Blendo, roi de trèfle||60|b:sitta-card-blendo-dame-de-coeur
Snow Storm|Vincenzo Di Fatta|15|b:snow-storm-by-vincenzo-di-fatta
Thumb Tip 20th Century Frame||55|x:salon-scene/311-thumb-tip-20th-century-frame.html|?
Sonore, édition créateur|Valentin Danneville|119.9|n:sonore-valentin-danneville
Firefly|Titanas|69.9|n:firefly-titanas-murphys-magic
Stitch|Titanas|59.9|n:stitch-titanas-murphys-magic
Ultra Light|Magic Dream|69.9|n:ultra-light|r
Mr. Gloves|Juan Pablo Ibañez|69.9|n:mr-gloves-juan-pablo
The Cheese|Jérôme Sauloup|44.9|n:the-cheese-jerome-sauloup|r
Pro Light 3.0|Marc Antoine|79.9|n:pro-light-3-marc-antoine|rd
X-Light|Kingsley Xu|219.9|n:x-light-kingsley-xu
Canne à apparition métallique||34.9|n:canne-a-apparition-metallique|r
Boule de Noël, 7 de cœur||5|n:boule-de-noel-7-de-coeur
The Green Neck System 1|Gabriel Werlen|54.9|n:the-green-neck-system-2eme-edition
Magic Box|George Iglesias|54.9|n:magic-box-george-iglesias|d
CanTastic 2.0|Maurizio Visconti|209.9|n:cantastic-2-0-maurizio-visconti
Spring Flowers|Murphy's Magic|39.9|n:spring-flowers-2-pk-paper-murphys-magic
Juicy News|Tora Magic|34.9|n:juicy-news-tora-magic
Special Disappearing Dice|Tora Magic|214|x:salon-scene/1667-special-disappearing-dice-by-tora-magic.html|?
Swallowing Sword||14.9|x:salon-scene/1830-swallowing-sword.html|?n
Chinese Linking Rings, 4 anneaux||9.9|n:mini-anneaux-chinois-13-cm|d
Anneaux chinois silencieux|Dominique Duvivier|25|a:anneaux-chinois-silencieux-d-duvivier
Sleightly Absurd|Charlie Frye|99|n:sleightly-absurd-charlie-frye
The Complete Zombie|Vernet|54.9|n:the-complete-zombie-vernet-magic
Boule Zombie argent ou or|Vernet|24|a:boule-zombie-argent-ou-or-vernet
Blufff|Juan Pablo Ibañez|45|a:blufff-juan-pablo-magic
Canne à changement de couleur et à disparition||37|a:canne-a-chagement-de-couleur-et-a-disparition
Boîte miroir||59|a:boite-mirroir
Color Changing Wreaths||39.9|a:color-changing-wreaths|r
Animal Appearance, requin|MS Magic|509.9|n:animal-appearance-shark-by-jc-magic-ms-magic|n
Animal Appearance, panda|MS Magic|509.9|n:animal-appearance-panda-by-jc-magic-ms-magic|n
Rabbit Appearance, 120 cm|Bond Lee|419.9|n:rabbit-appearance-medium-by-bond-lee-ms-magic-jc-magic|n
Rabbit Appearance, 160 cm|Bond Lee|509.9|n:rabbit-appearance-large-by-bond-lee-ms-magic-jc-magic|n
Alchemist's Chest Grande, coffre|Bond Lee|329.9|n:alchemists-chest-large-by-bond-lee-waylon-ms-magic|n
The Snow Fan|Richard Griffin et Kevin James|429.9|n:the-snow-fan-by-richard-griffin-and-kevin-james|n
The Snow Fan|Richard Griffin et Kevin James|380|k:the-snow-fan-richard-griffin-and-kevin-james|n
Ball to Cube Tunnel|Mr. Magic|29.9|n:ball-to-cube-tunnel-by-mr-magic|n
Ball to Cube Tunnel|Mr. Magic|28|k:ball-to-cube-tunnel-mr-magic|nr
AmazeBox Kraft|Mark Shortland|70|k:amazebox-kraft-mark-shortland|n
Linking Rings, anneaux or rose|TCC|87|k:linking-rings-tcc-presents-rose-gold|n
Linking Rings, anneaux acier|TCC|87|k:stainless-steel-linking-rings-tcc-presents-silver|n
Canne à disparition en acier||24|x:salon-scene/1844-vanishing-cane-red-professional-metal.html|n?
Break Away Rose, fleur|Mr. Magic|9.9|n:break-away-rose-by-mr-magic|
Enchanted Block||99|k:enchanted-block|
Cube Card|Tora Magic|58.9|k:cube-card-tora-magic|
Visual Feathers, bouquet de fleurs||14.9|k:visual-feathers-bouquet-of-flowers|
Ether Light|Alan et Zazza|59.9|k:ether-light-alan-zazza|
Magic Burger|Tora Magic|52.9|k:magic-burger-tora-magic-2|r
Pan, casserole à production||69.9|k:pan-large-double-stainless-steel|
Bead Separation, grand modèle||14.9|k:bead-separation-large|
Tabouret à neige japonaise|Climax|590|k:tabouret-a-neige-japonaise-climax|
Guéridon pour neige japonaise|Climax|590|k:gueridon-pour-neige-japonaise|
Guéridon brise-verre double action, avec pied|Climax|290|k:gueridon-brise-verre-double-action-avec-pied|
Dé baladeur jumbo, Die Box|Climax|199|k:de-baladeur-jumbo-die-box-jumbo|
Boîte miroir grande capacité|Climax|230|k:boite-miroir-grande-capacite-climax|
Cadre pour apparition|Climax|195|k:cadre-pour-apparition-climax|
Essoreuse|Climax|399|k:essoreuse-climax|
Surprise Box|Climax|245|k:surprise-box|
Seau aux confettis|Climax|56|k:seau-aux-confettis|
Master Prediction, coffre et guéridon|Climax|850|k:master-prediction-flight-gueridon|
Puzzle Paradoxe, version scène|Climax|490|k:puzzle-paradoxe-version-scene|n
Les Chaussettes !|Climax|69|k:les-chaussettes|r
Iron Box|Climax|249|k:iron-box-climax|r
Devil's Cabinet, la boule de verre|Climax et Ron MacMillan|56.9|a:devils-cabinet-ron-macmillan-climax-la-boule-en-verre|r
No Tear Torn and Restored Newspaper|Tony Stevens|30.9|n:no-tear-torn-and-restored-newspaper-tony-stevens|r
Jumbo Re-Appearing Die, dé||9.9|n:jumbo-re-appearing-die|r
Split Die Box, dé|Vincenzo Di Fatta|94.9|n:split-die-box|d
Appearing Cane, noire||9.9|n:appearing-cane-black|
Vanishing Cane, métal||11.9|n:vanishing-cane-metal|
Vanishing Cane to Flowers||54.9|n:vanishing-cane-to-flowers|d
Flowers for Vanishing Cane, fleurs||44.9|n:flowers-for-vanishing-cane|
Traveling Pencils, crayons|Twister Magic|69.9|n:traveling-pencils-by-twister-magic|
Surprise Box, tiroir|Tora Magic|84.9|n:surprise-box-by-tora-magic|r
The Fantastic Box|Vincenzo Di Fatta|4.9|n:the-fantastic-box|r
Card Changing Tripod||16.9|n:card-changing-tripod-plastic|r
Super Flower Kit, fleur|Mago Flash|119.9|n:super-flower-kit-by-mago-flash|r
Rainbow Pop|Rubén Goñi|49.9|n:rainbow-pop-by-ruben-goni|
Wand to Ball, baguette|JL Magic|79.9|n:wand-to-ball-white-by-jl-magic|r
Pro Ball Holder|Sorcier Magic|15.9|n:pro-ball-holder-by-sorcier-magic-trick|
Senor Mardo Egg Bag|Martin Lewis|99.9|n:senor-mardo-egg-bag-blue-by-martin-lewis-trick|
Lot parapluies et foulards||62.5|g:magie-paranormal_48_mentalisme.html#parapluies|
Compact Mirror Box||65.9|n:compact-mirror-box|
Poêle à apparition, grand modèle||64.9|n:poele-a-apparition-aluminium-grand-modele|
Carte à points géante||17.9|n:carte-a-points-geante-hoppin-spots|
Acrobatic Blocks, les dés acrobates||64.9|n:acrobatic-blocks-les-des-acrobates|
Find the Lady, scène||64.9|n:find-the-lady-scene-le-bonneteau-geant|
Linking Rings, anneaux acier|TCC|94.9|n:stainless-steel-linking-rings-by-tcc-presents-black|
Blooming Bouquet, 8 fleurs||29.9|n:blooming-bouquet-8-fleurs|
Bouquet métallisé à apparition, fleurs||19.9|n:bouquet-metallise-a-apparition|
Sleeve Bouquet, 12 fleurs||14.9|n:sleeve-bouquet-en-tissu-12-fleurs|
Space Die, le dé géant|Vincenzo Di Fatta|9.9|n:space-die-le-de-geant-vincenzo-di-fatta|
Split Die Box, noire, dé||189.9|n:split-die-box-noir-la-boite-a-de-separable|
Die Box, la boîte à dé||89.9|n:die-box-la-boite-a-de|d
Visible Color Changing CDs|Vincenzo Di Fatta|9.9|n:visible-color-changing-cds-vincenzo-di-fatta|
Phantom Tube, le tube fantôme||59.9|n:phantom-tube-le-tube-fantome|
Fantasy Wallet, fleurs||14.9|n:fantasy-wallet-le-portefeuille-a-fleurs|
Thumb Tip 20th Century Frame, foulard||74.9|n:thumb-tip-20th-century-frame-cadre-xxe-siecle-au-pouce|
Silk and Flowers, fleurs||54.9|n:silk-and-flowers-les-bouquets-du-foulard|
Dice and Silk, zébré, dé|Tora Magic|169.9|n:dice-and-silk-zebra-tora-magic|
Multiplying Dice, dés|Tora Magic|209.9|n:multiplying-dice-tora-magic|
Dice From Empty Bag, dés||14.9|n:dice-from-empty-bag-des-sortis-dun-sac-vide|
Flying Cube, le cube voyageur||84.9|n:flying-cube-le-cube-voyageur|
Drawer Box, tiroir à filet||79.9|n:drawer-box-net-boite-a-tiroir-a-filet|
Tricky Turvy Plumes||9.9|n:tricky-turvy-plumes-fais-comme-moi-aux-plumeaux|
Incredible Die Transformation, dé||74.9|n:incredible-die-transformation-pois-du-de-au-foulard|
Flip Over Box, bois||84.9|n:flip-over-box-bois-boite-a-disparition|
Square Circle, oriental||79.9|n:square-circle-oriental-boite-de-production|
Tube of Wonders, grand modèle||84.9|n:tube-of-wonders-grand-modele-le-tube-aux-merveilles|
Split Cube Box, cube||74.9|n:split-cube-box-boite-au-cube-voyageur|
Block Escape, l'évasion des blocs||74.9|n:block-escape-levasion-des-blocs|
Replicating Spheres, balles||9.9|n:replicating-spheres-les-balles-multiplicatrices|
Gambler, édition Collector|Julien Labigne|109.9|n:gambler-by-julien-labigne-and-marchand-de-trucs-1|
Matching Color Changing Plumes||9.9|n:matching-color-changing-plumes-plumeau-cameleon|
Choco Choco, chocolats|Tora Magic|54.9|n:choco-choco-tora-magic|
Flower in Pot, fleurs||24.9|n:flower-in-pot-special-baguette-a-eventail|
Canne à apparition Pro, métal||9.9|n:canne-a-apparition-pro-metal-argente|
Canne à apparition, métal rouge|Funtime Magic|36|n:canne-a-apparition-metal-rouge-funtime-magic|
Canne à disparition, multicolore||14.9|n:canne-a-disparition-en-metal-multicolore|
Production Drum, tambour||9.9|n:production-drum-le-tambour-a-production|
Strato Ball Vanish, balles||159.9|n:strato-ball-vanish-les-balles-dans-les-tubes|
Necklace, collier|Tora Magic|19.9|n:necklace-tora-magic-collier-coupe-et-reconstitue|
Fancy Cube, cube|Tora Magic|109.9|n:fancy-cube-tora-magic-nouvelle-version|
Plumeau en bouquet, fleurs||49.9|n:super-plumes-to-bouquet-plumeau-en-bouquet|
Plumeau en ombrelle||49.9|n:giant-plumes-to-umbrella-plumeau-en-ombrelle|
Lampe en vase de fleurs||109.9|n:table-lamp-to-flower-vase-lampe-en-vase-de-fleurs|
MagicBox Large, boîte noire|Twister Magic|99.9|n:magicbox-large-noire-twister-magic|
Super Flower Box, fleurs|Tora Magic|219.9|n:super-flower-box-tora-magic|
Baguette en bouquet Deluxe, fleurs||59.9|n:vanishing-wand-to-bouquet-deluxe-baguette-en-bouquet|
Baguette géante à apparition||64.9|n:appearing-jumbo-wand-baguette-geante-a-apparition|
Bare Hand Flower Production, fleurs||9.9|n:bare-hand-flower-production-10-fleurs|
Sucker Smily Box||94.9|n:sucker-smily-box|
Transformation Box Antique, boîte||60|n:transformation-box-antique-la-boite-a-double-production|
Baguette à disparition argentée|Fantasio|35|n:baguette-a-disparition-argentee-fantasio|
Flower Power, fleur|Salvador Sufrate|48|n:flower-power-salvador-sufrate|
Multiplying Golf Balls, balles|Empire|18|n:multiplying-golf-balls-empire|
Bengal Net, le filet||58|n:bengal-net-le-filet-du-bengale|
Jumbo Re-Appearing Die, dé||20|n:jumbo-re-appearing-die-le-de-qui-revient|
Ghost Tube, tube fantôme|Funtime Magic|20|n:ghost-tube-tube-fantome-standard|
Appearing Rose in Tube, rose|Vincenzo Di Fatta|20|n:appearing-rose-in-tube-la-rose-au-pot|
Sucker Twin Die Box, dé|Funtime Magic|129.9|n:sucker-twin-die-box-de-baladeur-funtime|
Anneaux chinois, set de 8|Funtime Magic|49.9|n:anneaux-chinois-funtime-8-anneaux-20-cm|
Production Clocks, six réveils|Vincenzo Di Fatta|50|n:production-clocks-six-reveils-a-apparition|
Sweet Candy Vase, grand|Vincenzo Di Fatta|35.9|n:sweet-candy-vase-grand-difatta|
L'éventail qui se casse||10|n:l-eventail-qui-se-casse|
Baguette en bouquets, fleurs||29.5|g:tour-magie_16496_9_55_baguette-en-bouquets.html|n
Ether Light|Alan et Zazza|68.5|g:tour-magie_16481_9_54_ether-light.html|n
Pot de roses qui fleurissent, télécommandé, fleurs||235|g:tour-magie_15776_3_9_pot-de-fleurs-qui-fleurissent-roses-telecommande.html|n
Jolie fleur||98.5|g:tour-magie_5876_9_55_jolie-fleur.html|n
Passe Passe Wand, baguette||16.5|g:tour-magie_5205_9_60_passe-passe-wand.html|n
Vase de fleurs en lampe de nuit|Tora Magic|435|g:tour-magie_4787_9_55_flower-vase-to-night-lamp.html|n
Magic Christmas Wreaths, Noël|Alan Wong|34.9|t:magie-scene-et-salon/alan-wong-magic-christmas-wreaths.html|n
Chicken Pan simple||21.5|g:tour-magie_11517_11_64_chicken-pan-simple.html|
Chicken Pan double|Bazar de Magia|38|g:tour-magie_2740_11_64_chicken-pan-double-bazar-de-magia.html|r
Dove Pan simple|Bazar de Magia|49.5|g:tour-magie_2742_11_64_dove-pan-simple-bazar-de-magia.html|
Dove Pan double|Bazar de Magia|58|g:tour-magie_2741_11_64_dove-pan-double-bazar-de-magia.html|r
Dove Pan double avec pied||59.5|g:tour-magie_14189_11_64_dove-pan-double-avec-pied.html|
Dream Pan||125|g:tour-magie_12519_11_64_dream-pan.html|`,
"Grandes illusions":`Big Headline|Dave Kaplan|349|a:big-headline-dave-kaplan
Floating Table Pro||249|a:floating-table-pro
Rubik's Wall|Bond Lee, D.K. Wong et Happy|539|a:rubiks-wall-bond-lee-d-k-wong-happy
Double Guillotine à bras||95|a:double-guillotine-a-bras
Fontaine de cartes deluxe télécommandée||149|a:fontaine-de-cartes-deluxe-telecommandee|r
Tête aux Sabres|Climax|376|a:tete-aux-sabres-climax
Tête aux Sabres||295|g:tour-magie_1406_12_tete-aux-sabres.html
La Tête aux Sabres||269|x:salon-scene/1798-la-tete-aux-sabres.html|?
Asrah moderne|Tora Magic|495|g:tour-magie_4068_12_asrah-moderne.html
Gambler, version luxe|Julien Labigne|79|a:gambler-version-luxe-julien-labigne
Magical Chest||79.5|g:tour-magie_16328_9_60_magical-chest.html
Les Grandes Illusions, tome 5 (livre)||120|a:les-grandes-illusions-tome-5
La Magie de Yogano (livre)||70|a:la-magie-de-yogano
Building Your Own Illusions, 6 DVD|Gerry Frenette|149|a:building-your-own-illusions-dvds-x6-gerry-frenette|r
Building Your Own Illusions, partie 2, 6 DVD|Gerry Frenette|149|a:building-your-own-illusions-part-2-dvds-x6-gerry-frenette|r
Tri-Section Illusion|Climax|750|k:tri-section-illusion|
SP Illusion Box, V2|Climax|1190|k:sp-illusion-box|
Danger Box Illusion|Climax|1190|k:danger-box-illusion-climax|
Danger Box Illusion|Climax|1190|a:danger-box-illusion-climax|
Crazy Balloon Pop Table|Climax|699|k:crazy-ballon-pop-table|
Crazy Balloon Pop Table|Climax|699|a:crazy-ballon-pop-table-climax|
Tête aux ballons|Climax|269|k:tete-aux-ballons-ajustee|
Sword Thru Neck, collier|Mr. Magic|99.9|n:sword-thru-neck-2-pcs-items-by-mr-magic|
Épée à travers le bras||35.9|n:epee-a-travers-le-bras|
Arm Apart, le bras coupé||129.9|n:arm-apart-le-bras-coupe|
Sword Thru Head, la tête transpercée||469.9|n:sword-thru-head-la-tete-transpercee|
Arm Chopper Frame, guillotine|Funtime Magic|119.9|n:arm-chopper-frame-funtime|`,
"Évasion":`Camisole de force||95|g:tour-magie_6287_9_59_camisole-de-force-eco.html|
Chaînes Houdini, nouveau modèle||18.5|g:tour-magie_7262_9_59_chaines-houdini-nouveau-modele.html|
Chaînes Houdini Deluxe||32.5|g:tour-magie_170_9_59_chaines-houdini-deluxe.html|
Chaîne sibérienne||7|g:tour-magie_282_9_59_chaines-siberienne.html|
Menottes à fourrure||3.5|g:tour-magie_1742_9_59_menotte-a-fourrure.html|r
Menottes au cou Houdini||42|g:tour-magie_5725_9_59_menottes-au-cou-houdini.html|
Menottes aux chevilles||22|g:tour-magie_7412_9_59_menottes-aux-chevilles.html|
Menottes aux pouces||5|g:tour-magie_175_9_59_menottes-aux-pouces.html|r
Menottes aux poignets et au cou Houdini||48|g:tour-magie_5724_9_59_menottes-de-poignets-et-cou-houdini.html|
Menottes aux pouces Pro||26.5|g:tour-magie_254_9_59_menottes-pouces-pro.html|r
Menottes U.S.A.||9.5|g:tour-magie_171_9_59_menottes-usa-magic.html|r
Menottes au cou Houdini||41.9|n:menotte-a-cou-houdini-houdini-neck-iron-escape|
Houdini, chaîne en boîte||10.9|n:houdini-chaine-en-boite|
Chaînes d'Houdini, avec cadenas||9.9|n:houdinis-chains-les-chaines-dhoudini|
Camisole de force||99.9|n:the-straitjacket-escape-la-camisole-de-force-truquee|`,
"Halloween et frissons":`Poupée Voodoo||11|x:close-up-/463-poupee-voodoo.html|?
Agatha's Haunted Key|Penguin Magic|29.9|n:agathas-haunted-key-penguin-magic
Bekos 4.0, Ghost|Jeff McBride|79|n:bekos-4-0-ghost|r
Box of Darkness|Alan Wong|19.9|n:box-of-darkness-alan-wong
Celebrity Scorch|Mathew Knight|79|n:celebrity-scorch-mathew-knight|r
Dead Shoot Zombie|Ma Arif|36.9|n:dead-shoot-zombie-ma-arif-and-esya-g
Deja Voodoo|Dan Harlan|29.9|n:deja-voodoo-dan-harlan
Demon Hand|Hanson Chien|34.9|n:demon-hand|r
Finger Off Extreme|Luca Bono|29.9|n:finger-off-extreme-luca-bono|r
Halloween Costume Bag|Bazar de Magia|49.9|n:halloween-costume-bag-by-bazar-de-magia-trick
Halloween Exchange, close-up|Luis Zavaleta|44.9|n:halloween-exchange-close-up-by-luis-zavaleta-nox-trick
Halloween Exchange, salon|Luis Zavaleta|66|n:halloween-exchange-parlor-by-luis-zavaleta
Haunted Key Deluxe, clé hantée||19.9|n:haunted-key-deluxe-cle-hantee
Headache|Tobias Dostal|49.9|n:headache-tobias-dostal
Hook|Eric Ross|34.9|n:hook
Magic Bones|Leonardo Arvelaez|34.9|n:magic-bones-leonardo-arvelaez
Mental Monster|Luis Zavaleta|69.9|n:mental-monster-luis-zavaleta
My Pet Boris, l'araignée|Ian Pidgeon|26.9|n:my-pet-boris-ian-pidgeon
Neck Cracker||11.9|n:neck-cracker
Neck Cracker||6|x:enfant-/1780-neck-cracker.html|?
Neck Cracker||4.5|g:tour-magie_8540_15_88_neck-cracker.html
Ominous Deck|Diamond Jim Tyler|44.9|n:ominous-deck-omni-deck-magie
Haunted 2.0|Mark Traversoni|44.9|n:paul-harris-presents-haunted-2-0-gimmick-and-online-instructions-by-mark-traversoni-and-peter-eggink-trick
Roger the Ghost|Cardshark|44.9|n:roger-the-ghost-cardshark
Specula|Midnight Spell|119.9|n:specula-midnight-spell
Spirit Coffin|Nathan Kranzo|69.9|n:spirit-coffin-nathan-kranzo|r
Sponge Eyeballs, 4 yeux en mousse|Alan Wong|16.9|n:sponge-eyeballs-alan-wong
Super Sponge Spiders, araignées en mousse||24.9|n:super-sponge-spiders-sponge-ball-set
The Ghost|Apprentice Magic|14.9|n:the-ghost-apprentice-murphys-magic
The Halloween Fusion Mosaic Phenomenon|Phill Smith|59.9|n:the-halloween-fusion-mosaic-phenomenon-phill-smith
Trick or Snow|Luis Zavaleta|85|n:trick-or-snow-luis-zavaleta-nox
Unmasked Joker|Solange Kardinaly|49.9|n:unmasked-arkadio-solange-joker|r
Unmasked Venom|Solange Kardinaly|54.9|n:unmasked-arkadio-solange-venom|r
Voodoo Doll|Top Hat Productions|14.9|n:voodoo-doll-top-hat-productions
Candy Ghost|Andrew|14.9|n:candy-ghost|d
Devil's Bell|Magos Artesanos|850|n:devils-bell-magos-artesanos
Living Hand||42|x:salon-scene/1831-living-hand.html|?n
Run-Run Zombie|Climax|169|k:run-run-zombie|
Vital Arm, la main vivante||20|n:vital-arm-la-main-vivante|
Le Petit Vampire||3.5|n:le-petit-vampire|
Papier déchiré en chapeau de sorcier, 12|Funtime Magic|19.9|n:papier-dechire-chapeau-sorcier-funtime|
Bone Cracker||8|g:tour-magie_6301_15_88_bone-cracker.html|r
L'aiguille à travers la langue||8.9|n:laiguille-a-travers-la-langue-spike-thru-tongue|`,
"Enfants":`Harry Potter Self-Coloring Book|Theory11|28|b:harry-potter-self-coloring-book-by-theory11
Magic Coloring Book, grand format||16|b:magic-coloring-book-large
My Egg (Bicycle)||15|b:my-egg-bicycle|r
Squeaky Wand||10|b:squeaky-wand
The Raccoon||38|b:the-raccoon-100-synthetic-fur|r
The Raccoon||29|x:close-up-/221-the-raccoon-100-synthetic.html|?
Sun & Moon Mystery||98.9|b:sun-moon-mystery
Crayon Vanishing Box||15|b:crayon-vanishing-box
The Houdini Disk||9.9|x:enfant-/135-the-houdini-disk.html|?
Les Gobelets Fantastiques|Les Clefs de la Magie|15|n:les-gobelets-fantastiques-les-clefs-de-la-magie-debutants-magic
Jeu de cartes Mystère de Noël|Magic Dream|9.9|n:jeu-de-cartes-mystere-de-noel
Les Balles Éponges|Les Clefs de la Magie|15|n:les-balles-eponges-les-clefs-de-la-magie-debutants-magic
Cartoon|Les Clefs de la Magie|20|n:cartoon-magic-tour-de-magie-cardtoon-les-clefs-de-la-magie|r
Magic Show Coloring Book|Murphy's Magic|9.9|n:magic-show-coloring-book|d
Magic Show Coloring Book, 4 volets avec crayons||24.9|n:magic-show-coloring-book-deluxe-set-4-volets
Magic Show Coloring Book, 3 volets||19.9|n:magic-show-coloring-book-standard-set-3-volets
The Raccoon||36.9|n:le-raccoon
Froots|Yoan Tanuji|20|n:froots-les-clefs-de-la-magie
L'Incroyable Crayon|Les Clefs de la Magie|15|n:lincroyable-crayon-les-clefs-de-la-magie
Harry Potter Self Coloring Book|Theory11|26.9|n:harry-potter-self-coloring-book-theory11
Stixx|Eric Stevens|54.9|n:stixx-eric-stevens
Color Changing Sponge Balls|Murphy's Magic|19.9|n:magic-color-changing-sponge-balls-murphys-magic|r
Color Changing Sponge Balls to Square|Murphy's Magic|11.9|n:magic-color-changing-sponge-balls-to-square-murphys-magic|d
Magic Toy, Teddy Bear|Tora Magic|44.9|n:magic-toy
Growing Sponge Ball|Murphy's Magic|11.9|n:magic-growing-sponge-ball-rouge-murphys-magic
Surprising Dots, domino|Vincenzo Di Fatta|19.9|n:surprising-dots-magie-domino
Miracle Wand to Flower|Murphy's Magic|14.9|n:miracle-wand-to-flower-murphys-magic
Multiplying Bananas, 5 bananes en mousse||36.9|n:les-bananes-en-mousse|r
Inflatable Wand||9.9|n:inflatable-wand|d
Wonder Pop, apparition de sucette|Gonçalo Gil|46.9|n:wonder-pop-apparition-sucette-goncalo-gil-danny-weiser
Wonder Pop 2, sucette|Gonçalo Gil|49.9|n:wonder-pop-2-danny-weiser-gustavo-sereno-goncalo-gil
Flower in Pot Deluxe, baguette à fleur||19.9|n:tour-de-magie-baguette-a-fleur|r
Flower in Pot Ultra||24.9|n:flower-in-pot-ultra|r
Appearing Teddy Bear|Bond Lee|119.9|n:appearing-teddy-bear|d
Super Gag Balloon Pump|Mago Flash|44.9|n:super-gag-balloon-pump
In and Out|Les Clefs de la Magie|15|n:in-and-out-tour-de-magie-les-clefs-de-la-magie
Morphing Plush, éléphant vers lapin|JT|49.9|n:morphing-plush-jackie-zhao-jt-magic
Magic Sponge Bunny Rabbit Set|Murphy's Magic|11.9|n:magic-sponge-bunny-rabbit-set-jumbo-rouge-murphys-magic
Egg Bag|Bacon Magic|24.9|n:egg-bag-bacon-magic
Twisty Worm||9.9|n:twisty-worm
Magic Sponge Ball to Square|Murphy's Magic|11.9|n:magic-sponge-ball-to-square-rouge-murphys-magic|d
Dizzy Dots|Per Eklund|34.9|n:dizzy-dots-per-eklund|r
Chinese Sticks, les bâtons chinois||11.9|n:tour-de-magie-les-batons-chinois
Magic Clown||11.9|n:magic-clown
The Dog|Harry Yang|44.9|n:the-dog-tcc-harry-yang
Pocketmon|Gustavo Raley|29.9|n:pocketmon-gustavo-raley
The Ghost Light Junior, 2 gimmicks||10|x:enfant-/1686-the-ghost-light-junior-size-2-gimmicks.html|?
Super Sponge Balls|Tenyo|32|x:enfant-/848-super-sponge-balls-t-217-by-tenyo-magic.html|?
Sneaky Ball||9.95|x:enfant-/294-sneaky-ball.html|?
Magical Blocks|Apprentice Magic|10.5|x:enfant-/839-magical-blocks-by-apprentice-magic.html|?
Magic Cookie||12|x:enfant-/182-magic-cookie.html|?
Magic Clown||5|x:close-up-/427-magic-clown.html|?
Magic Book, coloring||9|x:close-up-/429-magic-book.html|?
Paddle|Leo Smetsers|12.5|x:enfant-/1094-leo-smetsers-paddle.html|?
Hip Hop Classic|Joshua Kaufmann|93|k:hip-hop-classic-joshua-kaufmann|nr
Hip Hop Nope|Joshua Kaufmann|93|k:hip-hop-nope-joshua-kaufmann|n
Kids Fly|Craziest|46|k:kids-fly-craziest|n
Magic Christmas Wreaths, sapin et couronnes de Noël|Alan Wong|40|k:magic-christmas-wreaths-alan-wong|n
Christmas Box of Magic, coffret de Noël|Murphy's Magic|46|k:christmas-box-of-magic-murphys-magic|n
Coloring Book Evolution|Damien Perez|34.9|a:coloring-book-evolution-damien-perez|n
Animal Coloring Book Evolution|Damien Perez|34.9|k:animal-coloring-book-evolution-d-perez|
Rabbit in Hat Puppet, lapin|Tora Magic|63|x:salon-scene/1835-rabbit-in-hat-puppet-by-tora-magic.html|nr
Bingo !|Climax|179|k:bingo|
Run-Run Rocky Raccoon|Climax|169|k:run-run-rocky-raccoon|
Rocky the Mind Reader, raccoon|Climax|179|k:rocky-the-mind-reader|
Rocky the Mind Reader, raccoon|Climax|179|a:rocky-the-mind-reader-climax|
Zig Zag Raccoon|Climax|189|k:zig-zag-raccoon-rouge-noir|
X-Ray Raccoon|Climax|199|k:x-ray-raccoon-climax|
Pop the Magician|Climax|179|k:pop-the-magician|
Rabbit vs Monster, lapin|Climax|269|k:rabbit-vs-monster|
Circus Hippity Hop|Climax|249|k:circus-hippity-hop|
Jumbo Santa Hippity Hop, Noël|Climax|590|k:jumbo-santa-hippity-hop|
Grinch vs Santa, Noël|Climax|259|k:grinch-vs-santa|
Grinch vs Santa, Noël|Climax|259|a:grinch-vs-santa-climax|
Saint Nicolas vs Robber, Noël|Climax|259|k:st-nicolas-vs-robber|
Run-Run Père Noël|Climax|199|k:run-run-pere-noel|
Run-Run Père Noël|Climax|199|a:run-run-pere-noel-climax|
Le Père Noël joue à cache-cache|Climax|189|a:le-pere-noel-joue-a-cache-cache-climax|
Lettre au Père Noël, V2|Climax|185|k:lettre-au-pere-noel-dan-taylor|
Saint Nicolas perd la tête !|Climax|230|k:saint-nicolas-perd-la-tete|
Les Soldats Casse-Noisettes, Noël|Climax|139|k:les-soldats-casse-noisettes|
Les Soldats Casse-Noisettes, Noël|Climax|139|a:les-soldats-casse-noisettes-climax|
Run-Run Wizard|Climax|169|k:run-run-wizard|
Danger Flip Over Box|Climax|149|k:danger-flip-over-box|
Bundle de Noël Standard, coffret 3 tours|Climax|359|k:bundle-de-noel-standard|
Bundle de Noël Deluxe, coffret 4 tours|Climax|469|k:bundle-de-noel-deluxe|
Esther et Fripon|Gérard Bakner et Dan Taylor|280|a:esther-et-fripon-gerard-bakner-et-dan-taylor|
Jolie Fleur|Climax|99|a:jolie-fleur-climax|
Magic Coloring Book, petit||4.9|n:magic-coloring-book-small|
Candy Factory, bonbons||21.9|n:candy-factory|r
The Magical Arch|Magic Dream|30.9|n:the-magical-arch-by-magic-dream|
Christmas Stocking Tote Bag, Noël|Ickle Pickle Magic|49.9|n:christmas-stocking-tote-bag-by-ickle-pickle|
Apparition d'une petite rose, fleur||9.5|g:tour-magie_7561_7_45_apparition-dune-petite-rose.html|
Ali Bongo's Growing Hat, chapeau|Alan Wong|34.5|g:magie-paranormal_48_mentalisme.html#bongo|
Prédiction Arithmetic Animal, scène||49.9|n:prediction-arithmetic-animal-scene|
3D Birthday Card Surprise, gâteau||34.9|n:3d-birthday-card-surprise-le-gateau-danniversaire-en-3d|
Hip Hop Classic|Joshua Kaufmann|85|n:hip-hop-classic-by-joshua-kaufmann|dr
The Fabulous Egg, l'œuf||9.9|n:the-fabulous-egg-loeuf-fabuleux|
Clown Who Lost His Head||109.9|n:clown-who-lost-his-head-le-clown-qui-a-perdu-la-tete|
Sun & Moon Mystery, nuages||109.9|n:sun-moon-mystery-le-soleil-dans-les-nuages|
Crayon Vanishing Box||9.9|n:crayon-vanishing-box-les-crayons-qui-disparaissent|
Santa's Snowbag, Noël|Jonas Haag|84.9|n:santas-snowbag-jonas-haag|
Instant Magician Dress||74.9|n:instant-magician-dress-la-veste-du-magicien-instantane|
Toon Balloon|Gustavo Raley|109.9|n:toon-balloon-gustavo-raley-1|
Melting Rabbit, lapin||119.9|n:melting-rabbit|
Chick Cake, gâteau en mousse|Goshman|30|n:chick-cake-gateau-d-anniversaire-en-mousse|
Enchanted Picture, lapin||10|n:enchanted-picture-le-lapin-dans-le-chapeau|
Papier en chapeau de père Noël, 12|Funtime Magic|19.9|n:papier-dechire-chapeau-pere-noel-funtime|
Magic Toy, ours|Tora Magic|39.5|g:tour-magie_16135_9_60_magic-toy.html|n
Teddy Picture Frame, ours|Tora Magic|99.5|g:tour-magie_16331_9_60_teddy-picture-frame.html|n
Teddy Prediction, ours|Tora Magic|96.5|g:tour-magie_16329_9_60_teddy-prediction.html|n
Hip Hop Classic|Joshua Kaufmann|89.9|t:close-up-et-micromagie/autres/joshua-kaufmann-hip-hop-classic.html|n
My Christmas Tree||9.5|t:magie-enfant/my-christmas-tree.html|n`,
"Numérique":`Hacker|Les French Twins|189|n:hacker-les-french-twins
Mozaic (application iPhone)|Les French Twins|59.9|n:mozaic-application-les-french-twins
Distancia|Les French Twins|159|n:distancia|d
Flash Me|Les French Twins|65|n:flash-me-les-french-twins
Icons (application)|Les French Twins|50|n:icons-app-les-french-twins
Below (application)|Les French Twins|70|n:below
Spix|Les French Twins|44.9|n:spix-les-french-twins
Akronym|Yves Doumergue|95|n:akronym-yves-doumergue
Algorithm|Yves Doumergue|54.9|n:algorithm-copie-physique-yves-doumergue
The Algorithm|Yves Doumergue|44|x:tours-de-magie-numerique/363-the-algorithm-yves-doumergue.html|?
Sekitan (application iPhone)|Thanh|90|n:sekitan-application-thanh
Topix|Sébastien Macak et Pierre Acourt|49.9|n:topix-sebastien-macak-pierre-acourt|r
Collectricks, Revil Eye|Jean-Charles Briand|34.9|n:application-magie-numerique-revil-eye|r
Collectricks, Starter Pack|Jean-Charles Briand|55|n:magic-collectricks-2-starter-pack-application-magie-numerique-iphone
Inject 2 (application iOS)|Greg Rostami|119.9|n:inject-2-system
Realist (application iPhone)|Greg Rostami|59.9|n:realist-greg-rostami-application
Blackout|Quentin Bouchardon|65|n:blackout-quentin-bouchardon
Gogole (application)|Mathieu Cima|45|n:gogole
Revelacode (application)|Mathieu Cima|20|n:revelacode-application
Proface (crédit application)|Mathieu Cima|10|n:proface-credit-application|d
Showcase 2.0 (Universal)|Mark Traversoni|75|n:showcase-2-0-universal-mark-traversoni
Deqode|David Jonathan|65|n:deqode-david-jonathan-kevin-aust
Synergy|David Jonathan|54.9|n:synergy-david-jonathan
Instrumental|David Jonathan|39.9|n:instrumental-david-jonathan-nikolas-mavresis
VRTX|Guillaume Bellut|49.9|n:vrtx-guillaume-bellut-eddy-bouchenak|rd
Calculetter 2.0|Toby Z|29.9|n:calculetter-2-0-by-toby-z-video-download
Sigaba|Calix|49.9|n:sigaba-calix-vincent
Social Assistant|Calix|49.9|n:social-assistant-calix-vincent-application|r
Maxim|Lloyd Barnes|29.9|n:maxim
Now (application)|Mariano Goni|64.9|n:now|r
Neovision (iPhone et Android)|Mariano Goni|59.9|n:neovision-iphone-android
Music Madness 2 (application)|Mariano Goni|69.9|n:music-madness-2-app-mariano-goni
Any Web|Magic Pro Ideas|44.9|n:any-web
Photomental|Maureen|14.9|n:photomental-maureen
Emojinary|Neta Bresler|49.9|n:emojinary-neta-bresler
Svengallery (application)|Not For Laymen|79|n:svengallery-app-not-for-laymen
Devios|Mark Lemon|69.9|n:devios-mark-lemon
Crashed Pro|Bacon Magic|44.9|n:crashed-pro-ji-feng-baogo-bacon-magic
QR Queens|Paul Fowler|29.9|n:qr-queens-paul-fowler
AMI|Matthew Wright|119.9|n:ami-matthew-wright
Notes Forces Anything (application iPhone)|Richard Zeng|24.9|n:notes-app-forces-anything-richard-zeng-bacon-magic
Leviosa Phone|Joao Miranda|299|n:leviosa-phone-joao-miranda-julio-montoro
SenseTag|Joao Miranda|119.9|n:sensetag-joao-miranda
Charge Card||29.9|n:charge-card-technologie
QRP, Quick Respons Prediction|Marc Celiandre|290|x:tours-de-magie-numerique/1669-quick-respons-prediction-by-marc-celiandre.html|?
QR Sound|Marc Celiandre et Damien Vappereau|50|x:creations-marc-celiandre/1734-qr-sound-marc-celiandre-damien-vappereau-la-magie-sonore-invisible.html|?
QR Muséum|Marc Celiandre et Damien Vappereau|50|x:tours-de-magie-numerique/1736-qr-museum-by-marc-celiandre-damien-vappereau.html|?
QR Match Color|Marc Celiandre et Damien Vappereau|49.9|x:tours-de-magie-numerique/1748-qr-match-color-marc-celiandre-damien-vappereau.html|?
Predic|Damien Vappereau et Marc Celiandre|25|x:tours-de-magie-numerique/1133-predic-by-damien-vappereau-marc-celiandre.html|?
QR Prediction|Gustavo Raley|69.9|n:qr-prediction
Akronym (application)|Yves Doumergue|129.9|n:akronym-app-by-yves-doumergue-and-conjuring-lab
Algorithm (application)|Yves Doumergue|64.9|n:algorithm-instant-download-app-by-yves-doumergue
Any Song at Any Card (application)|John O'Toole|64.9|n:any-song-at-any-card-app-by-john-otoole
Black Mirror Project|David Jonathan|49.9|n:black-mirror-project-by-david-jonathan-instant-download
Cogita (livre + application)|Pierre Acourt|40|n:cogita-pierre-acourt
Digital Visions|Matthew Wright|36|n:digital-visions-by-matthew-wright-video-download
Music Madness|Mariano Goni|58|x:tours-de-magie-numerique/900-music-madness-by-mariano-goni.html|?
Murder Matching|Damien Vappereau et Marc Celiandre|40|x:tours-de-magie-numerique/1733-murder-matching-by-damien-vappereau-marc-celiandre.html|?
AnyWeb 2||48.5|g:magie-paranormal_48_mentalisme.html#anyweb-2|
Akronym + IMF|Yves Doumergue|115|g:magie-paranormal_48_mentalisme.html#akronym-imf|
iShatter, téléphone|Mathieu Bich|35.1|n:ishatter-mathieu-bich|
Clockstoppers, application|Calen Morelli|69.5|g:tour-magie_16352_8_48_clockstoppers.html|n`,
"Accessoires":`Cartes Bicycle face blanche dos blanc||9.9|n:carte-bicycle-face-blanche-dos-blanc
Credit Card Holder (Bicycle)|Joker Magic|14.9|n:credit-card-holder-bicycle-joker-magic
Tattoos, tatouage de carte à jouer||9.9|n:tatouage-carte-a-jouer-tattoos
Pièce 2 euros jumbo|Magic Dream|34.9|p:magie-piece-2euro-jumbo|r
Morgan Dollar, set luxe|Olivers Magic|49.9|p:set-de-5-piece-morgan-plus-deux-coquilles|r
Walking Liberty, set classique|Olivers Magic|44.9|p:walking-liberty-set-5-piece-1-coquille
Pièce chinoise N2G|N2G|10.9|n:piece-chinoise-n2g-couleur-taille-au-choix|d
CCS, pièces Copper Silver|N2G|79.9|n:ccs-n2g|d
Purse Frames, montures de porte-monnaie|Goshman|23.9|x:close-up-/904-purse-frames-silver-12-in-one-pack-goshman.html|?
Pièce demi-dollar jumbo classique||14.9|n:magie-piece-demi-dollar-jumbo-classique
Dollar Morgan jumbo||12.9|n:magie-piece-morgan-jumbo|r
Dollar Morgan aimantable||9.9|n:magie-piece-dollar-morgan-aimantable
Coquille expansée 2 €|Tango|64.9|n:magie-coquille-2-euros
Coquille expansée 0,50 € aimantable|Tango|44.9|n:magie-coquille-50-centimes
Copper Silver, demi-dollar et penny|Tango|26.9|n:magie-piece-copper-silver-demi-doller-penny
Professional Coin Purse|Amor Magic|17.9|n:professional-coin-purse
RBG|N2G|79|n:rbg-n2g|r
FPS Coin Wallet|Brent Braun|34.9|n:fps-coin-wallet-brent-braun
Ultimate Copper Silver Brass|Olivers Magic|69.9|n:ultimate-copper-silver-brass
Copper Silver Brass Morgan|Olivers Magic|65|n:copper-silver-brass-morgan-dollar|r
Pièce 2 € double face|Tango|44.9|n:magie-piece-2-double-face|r
Pièce Flipper 0,50 €|Tango|49.9|n:flipper-050
Pièce demi-dollar magnétique Strong|Tango|44.9|n:magie-piece-demi-dollar-super-magnetique
Triple TUC|Tango|109.9|n:triple-t-u-c-dollar|d
Magnetic BUG Holder|Vernet|59.9|m:magnetic-bug-holder-mine-grasse-vernet-magic
Ultimate Card Index|Bazar de Magia|26.9|m:ultimate-card-index-bazar-de-magia
Indexpress 2.0|Vernet|59.9|n:indexpress-2-0-vernet
Para Pad|ParaLabs|99|n:para-pad-paralabs-cardshark
Forster Johnson Pad|ParaLabs|134.9|n:forster-johnson-pad-paralabs-cardshark
Nail Writer Botia|Edu Gutiérrez|65|n:nail-writer-botia-by-edu-gutierrez
Replica Impression Pad|Ellusionist|39.9|n:replica-pocket-size-impression-pad-ellusionist
Topit 180 (droitier)|David Penn|59.9|x:close-up-/1055-topit-180-right-handed-by-david-penn.html|?
Balles mousse rouges, pack de 4|Murphy's Magic|7.9|n:balles-mousse-rouge-murphys-magic-sponge-balls|d
Faux pouce classique|Vernet|6|n:faux-pouce-classique
Hand Picked Astonishments, faux pouce|Joshua Jay|34.9|n:hand-picked-astonishments-thumb-tips-joshua-jay-murphys-magic
FP Blendo, faux pouce|Vernet|12.9|n:fp-blendo
Simplified Powerpull||14.9|x:close-up-/566-simplified-powerpull.html|?
Business Card Stickers|Alan Wong|16.5|g:tour-magie_10060_5_29_business-card-stickers.html
FP invisible, faux pouce|Vernet|19|a:fp-invisible-vernet
Loops New Generation (pack de 8)|Yigal Mesika|15.9|n:loops
Covert Reel, fil invisible|Uday Jadugar|24.9|n:covert-reel-uday-jadugar-fil-invisible
Fil invisible dénudé|Murphy's Magic|7.9|n:invisible-thread-stripped-murphys-magic|d
Barillet de scène Pro (Power Reel)|John Kennedy|115|g:tour-magie_10147_8_46_barillet-de-scene-pro-power-reel.html|r
Fil invisible||6|g:tour-magie_121_8_46_fil-invisible.html
Fil invisible super résistant||16.5|g:tour-magie_6216_8_46_fil-invisible-super-resistant.html
Fil invisible élastique Mesika|Yigal Mesika|28.5|g:tour-magie_2550_8_46_fil-invisible-elastique-mesika.html
Fil invisible de scène, 10 m||4.5|g:tour-magie_4333_8_46_fil-invisible-de-scene-10-m.html|r
Fil invisible de scène Pro, 1450 m|Sean Bogunia|39.5|g:tour-magie_6217_8_46_fil-invisible-de-scene-pro-1450-m.html|r
Loops||15|g:tour-magie_3141_8_46_loops.html
Loops New Generation|Yigal Mesika|13|x:close-up-/316-loops-new-generation-by-yigal-mesika.html|?
Foulard en soie||2|n:foulard-en-soie|d
Corde blanche||1.1|n:corde-blanche|d
Corde Professional Rope, 15 m||19.9|n:corde
Foulard Diamant rouge||4.9|n:foulard-diamand-rouge
Corde de magicien en coton, au mètre||1|a:corde-de-magicien-coton-au-metre|d
Papier flash, feuille 20 x 25 cm||10|x:close-up-/136-papier-flash-feuille-20x25cm.html|?
Poudre de lycopode, Dragon's Breath||8|a:poudre-de-lycopode-dragon-s-breath
Canne auto Flash||45|a:canne-auto-flash
Papier flash, grandes feuilles x5||19.9|a:papier-flash-grandes-feuilles-x5
Coton flash||19|a:coton-flash
Fire Reel 3.0||38.5|g:tour-magie_15288_10_63_fire-reel-30.html
Change Bag||19|b:change-bag-rip-apart
Change Bag rouge, Repeat à fermeture||35|b:change-bag-red-repeat-with-zipper
Mouth Coil, boîte de 12||12.9|n:mouth-coils|r
Chapeau claque deluxe||39.9|n:collapsible-top-hat-deluxe-chapeau-claque-large
Table de magicien||75|x:close-up-/765-table-de-magicien.html|?
Chapeau claque avec poche secrète||39.9|n:chapeau-claque-avec-poche-secrete|d
Folding Top Hat, chapeau à poche secrète||40|b:folding-top-hat-with-secret-pocket-black
Stage Table ronde||69.5|b:stage-table-ronde
Balles de manipulation Excelsiors|Bond Lee|99|n:balles-de-manipulations-excelsiors|d
Piédestal à apparition||39|a:piedestal-a-apparition
Neige japonaise, 12 pièces||9.9|x:salon-scene/224-neige-japonaise-12-pieces.html|?
Mouth Coils arc-en-ciel||11.5|x:salon-scene/1737-mouth-coils-rainbow.html|?
Mouth Coils||10.5|x:close-up-/1144-mouth-coils.html|?
Professional Mouth Coils, lot de 12|Murphy's Magic|14.9|n:professional-mouth-coils-60ft-blanc-lot-de-12-murphys-magic
Mouth Coil|Bazar de Magia|14|b:mouth-coil-by-bazar-de-magia
Queteuse 2 poches||29.9|n:queteuse-2-poches
Queteuse 3 poches||39.9|n:queteuse-3-poches
Apprentice Magic Wand, baguette magique|Murphy's Magic|4.9|n:pack-apprentice-magic-wand-murphys-magic|d
Mini baguettes magiques, à l'unité||5|x:enfant-/1309-mini-baguettes-magiques-pack-de-12.html|?
MATT+ Standard Pack|Yoan Tanuji|350|n:matt-guillaume-donzeau-bienne-yoan-tanuji
MATT+ Premium Pack|Yoan Tanuji|950|n:matt-premium-pack
Profoto (application)|Mathieu Cima|60|n:profoto
Bicycle Supreme Line, double dos||10|b:bicycle-supreme-line-double-back-red-blue
Bicycle Supreme Line, double face||10|b:bicycle-supreme-line-double-face-bleu
Bicycle Supreme Line, double face blanche||15|b:bicycle-supreme-line-double-face-blanche
Bicycle double dos ou faces blanches|Bicycle|9.9|n:bicycle-cartes-truquees-en-vrac-double-dos-faces-blanches
PeekSmith 3||299|k:peeksmith-3-black|
Atom 2 Smart Remote|Electricks|299|k:atom-2-smart-remote-electricks|
Packet Protector||22.9|a:packet-protector|n
Miracle Wine Bottles, sac de transport|TCC|76|k:miracle-wine-bottles-champagne-model-carrying-bag-tcc|n
Miracle Wine Bottles, étiquettes de rechange||5|k:miracle-wine-bottles-champagne-extra-sticker-labels|n
Chip Reader, pack d'extension|David Forrest|22|k:dave-forrests-chip-reader-expansion-pack|n
Nail Writer Botia|Edu Gutiérrez|58|k:nail-writer-botia-edu-gutierrez|n
Butterfly X, recharges|Alan Wong|28|k:butterfly-x-refills-alan-wong|
Guéridon Climax à roulettes|Climax|99|k:gueridon-climax-a-roulettes|
Guéridon Climax trépied|Climax|99|k:gueridon-climax-tripod|
Guéridon Climax type coffre|Climax|160|k:gueridon-climax-type-coffre|
Street Table, guéridon de rue|Climax|399|k:street-table-gueridon-special-magie-de-rue|
Marchepied pour coffre à prédiction|Climax|490|k:marchepied-pour-coffre-a-prediction|
Master Prediction, tube seul|Climax|105|k:master-prediction-tube-seul|
Fil blanc pour fil coupé|Climax|9|k:fil-blanc-pour-routine-de-fil-coupe|
Mini tapis de close-up|Climax|9|k:mini-tapis|
Faux sang professionnel, 30 ml|Climax|6|k:faux-sang-professionnel-30ml|
Baguettes gigognes jumbo|Climax|59|k:baguettes-gigognes-couleur-jumbo|r
Cage Blammo|Climax|590|k:cage-blammo|
Décor Run-Run Rocky Raccoon|Climax|59|k:run-run-rocky-raccon-decor-seul|
Décor Grinch vs Santa|Climax|59|k:grinch-vs-santa-decor|
Décor Rabbit vs Monster|Climax|69|k:rabbit-vs-monster-decor|
Fanning Powder, poudre||9.9|n:fanning-powder-2oz-57grams|
Finger Tip, faux doigt|Vernet|4.9|n:finger-tip-by-vernet-trick|
Pièce Flipper 2 €|Tango|99.9|n:flipper-coin-2-euro-by-tango-magic|
Folding Coin, demi-dollar pliant|Tango|39.9|n:folding-coin-half-dollar-internal-systemd0022-tango|
Coquille chinoise expansée, laiton|Tango|39.9|n:expanded-shell-chinese-coin-made-in-brass-blue-by-tango|
Pièce chinoise noire et rouge|Tango|10.9|n:chinese-coin-ch0019-black-red-by-tango-magic|
Pièce chinoise rouge et jaune|Tango|10.9|n:chinese-coin-ch0020-red-yellow-by-tango-magic|
Pièce chinoise noire et rouge, format dollar|Tango|14.9|n:dollar-size-chinese-coin-black-and-red-by-tango-ch037|
Pièce chinoise noire jumbo|N2G|39.9|n:chinese-coin-black-jumbo-by-n2g-trick|r
Secret Servante|Sean Goodman|49.9|n:secret-servante-by-sean-goodman-trick|
Deck Shooter|Hanson Chien|24.9|n:deck-shooter-black-by-hanson-chien|
Carat X3x2, coffret à cartes|Carat Case Creations|39.9|n:carat-x3x2-holds-6-decks|
Sac à change rouge à fermeture|Bazar de Magia|29.9|n:change-bag-zipper-red|
Professional Rope, corde|TCC|14.9|n:professional-rope-by-tcc-trick|
Foulard Syouma rouge|Tejinaya Magic|21.9|n:syouma-silk-red-by-tejinaya-magic|
Clown Silk, foulard 114 cm|Magic by Gosh|24.9|n:clown-silk-45-inches-by-laflin-from-magic-by-gosh-trick|
Foulard rose vif, 90 cm|Magic by Gosh|9.9|n:silk-36-inch-hot-pink-magic-by-gosh-trick|
Foulard vert, 90 cm|Magic by Gosh|9.9|n:silks-36-green-by-magic-by-gosh|
Foulard The End, 45 cm|Magic by Gosh|9.9|n:silk-18-inch-the-end-by-magic-by-gosh-and-david-ginn-trick|
Card Silk, 2 foulards cartes|Duane Laflin|24.9|n:card-silk-green-60-cm-24-set-of-2-cards|r
Nez de clown en mousse, 50 pièces||44.9|n:noses-1-5-inch-bag-of-50|
Couineurs à deux sons, 12 pièces||9.9|n:squeaker-accordian-double-voice-medium-12-pack-trick|
Balles au crochet, 5 pièces|Mr. Magic|14.9|n:crochet-5-ball-combo-set-1-yellow-by-mr-magic|
Balle au crochet, 19 mm||4.9|n:crochet-ball-75-inch-single|
TBC Box 2, boîte simple|Luca Volpe|24.9|n:tbc-box-2-ungimmicked-box-only-by-luca-volpe-paul-mccaig-and-alan-wong-trick|
Cherry Stamp, version Fragrance|Magic Smith|44.9|n:cherries-stamp-for-double-cross-for-fragrance-by-calix-by-magic-smith-x-magic-dream|
4 Color Blind, recharge|Guillaume Bienne|19.5|g:magie-paranormal_48_mentalisme.html#4-color-blind-recharge|
Appmazing Thumb Controller||189.5|g:magie-paranormal_48_mentalisme.html#appmazing|
Animated Cigarette, recharges|John Kennedy|13.5|g:tour-magie_5406_8_47_animated-cigarette-recharges.html|r
Crazy Sam's Mind, recharge|Sam Huang|9.5|g:tour-magie_14647_8_47_crazy-sams-mind-recharge.html|r
Bague aimantée miroir||24|g:tour-magie_7582_7_39_bague-aimantee-miroir-19-mm.html|
Ciseaux à lames bloquées||60|g:magie-salon-scene_50_cordes.html#lames-bloquees|r
Corde blanche, 10 mm, 15 m||16|g:magie-salon-scene_50_cordes.html#10mm|r
Corde blanche, 12 mm, 10 m||12|g:magie-salon-scene_50_cordes.html#12mm|r
ViBring, bague vibrante||118.5|g:tour-magie_13965_7_39_vibring-20-mm.html|
Foulard vert Pro, 90 cm|Murphy's Magic|19.9|n:pro-silk-green-36-by-murphys-magic|
Couineurs coussin, 12 moyens|Murphy's Magic|9.9|n:pillow-squeaker-single-voice-12pk-medium-by-murphys-magic|
Couineurs coussin, 12 géants|Murphy's Magic|10.9|n:pillow-squeaker-single-voice-12pk-jumbo-by-murphys-magic|
Sac à course à forcer||10.9|n:sac-a-course-a-forcer-force-shopping-bag|
Pièce de 2 € géante||38.9|n:piece-de-2-geante|
Pompe de poche pour ballons|Qualatex|6.9|n:pompe-de-poche-qualatex-pocket-pump|
Presse à cartes de collection||142.9|n:presse-a-carte-de-collection-collectors-card-press|
Faux pouce XXL|Vernet|4.9|n:f-p-xxl-vernet|
Strobus, lumières stroboscopiques, la paire||119.9|n:strobus-lumieres-stroboscopiques-la-paire|
Bicycle Shim Card, carte magnétique||9.9|n:bicycle-shim-card-carte-magnetique|
Bicycle dos blanc, faces normales|Bicycle|9.9|n:bicycle-supreme-line-dos-blanc-faces-normales-short|
Flash Revolver|Efimov Flash|84.9|n:flash-revolver-by-efimov-flash|r
Jeu à éventails, Fanning Deck|Alberto Sitta|9.9|n:sitta-fanning-deck-jeu-a-eventails|
Ardoise assortie PITATA|Pitata|179.9|n:ardoise-non-truquee-assortie-pour-pitata-smart-chalkboard-inversion-board|
Super OOM, faux lait, 59 ml|U. F. Grant|12|n:super-oom-concentre-de-faux-lait-59-ml|
Liliput, mini quêteuse|Bazar de Magia|25|n:liliput-mini-queteuse-bazar-de-magia|
Mini quêteuse|Vincenzo Di Fatta|14.9|n:mini-queteuse-di-fatta|
Superbag, sac transparent|Bazar de Magia|16|n:superbag-bazar-de-magia|
Erazed, recharge de 24|Mathieu Bich|25|n:erazed-recharge-de-24-presentations|
Marqueur vibrant, accessoire Matt+|Magic Dream|60|n:marqueur-vibrant-accessoire-matt-magic-dream|
T-Fork, recharge de 20 fourchettes|Henry Harrius|36|g:tour-magie_16383_8_47_t-fork-recharge-20-fourchettes.html|n
Ultra Lite Case, mallette de magicien|JT|85|g:tour-magie_16387_3_19_mallette-de-magicien-ultra-lite-case.html|n
Télécommande PITATA|Pitata|139.5|g:tour-magie_16043_8_48_telecommande-pitata.html|n
Coquille demi-dollar Slippery éco||18.5|g:tour-magie_15803_4_20_coquille-demi-dollar-slippery-eco.html|n
Dés transparents à forcer, set de 9|Iarvel Magic|10.35|g:tour-magie_16225_7_45_set-de-9-des-transparents-a-forcer.html|n
Balles en mousse Pro, 5 cm, par 4|Goshman|8.5|g:tour-magie_16409_3_16_balles-goshman-pro-2-par-50.html|n
Tapis de magie professionnel||30|n:tapis|d
Tapis de close-up VDF, 40 x 27 cm||10.8|x:close-up-/1845-132-tapis-de-close-up-vdf.html|?n
Digit Moistener|Vernet|19.9|n:digit-moistener-vernet-magic
Aimants fins, 10 x 0,5 mm||7.9|n:aimants-fins-neodymes-0-5-mm
Aimants Neo-Magnet, 5 x 3 mm, boîte de 10||6|b:neo-magnet-disc-5-x-3-mm-10-pcs-per-box
Aimant Surnaturel, 40 x 20 x 10 mm||18|g:tour-magie_86_8_46_aimant-surnaturel-40-x-20-x-10-mm.html
Porte-cartes avec poche secrète||3|b:card-holder
Card Holder, un compartiment||2|b:card-holder-single-compartment
Étui plastique à cartes||3|c:magie-etui-plastique-a-carte
Playing Cards Box MD||3.5|n:playing-cards-box-md|d
Pièce demi-dollar||3|p:demi-dollar|d
Pièce quarter dollar||1|p:quarter-dollar-a-l-unite|d
Pièce chinoise||8.95|p:piece-chinoise|d
Pièce dollar Eisenhower||11.9|p:piece-dollar-eisenhower|r
Demi-dollar extra fin aimantable||4.9|n:tour-de-magie-demi-dollar-extra-fin|r
Recharge pour l'aiguille au ballon, 25 ballons||17.9|n:la-recharge-pour-l-aiguille-au-ballon-25-ballons
Ballons Sempertex 260S, sachet de 100||16.9|n:paquet-de-100-ballons-260s-fashion-tropical
Ballons 260Q, sachet de 100||14.9|n:ballons-260q-assorted-balloons-sachet-de-100
Ballons Twistex 260, sachet de 100||6|x:close-up-/1109-twistex-balloons-260-100-pcs.html|?
WGM Gypsy Thread, bobine de recharge|Murphy's Magic|19.9|n:wgm-gypsy-thread-uv-glow-bobine-de-recharge
Infinity W, recharge|Peter Kamp|39.9|n:infinity-wine-recharge-peter-kamp
Mallette avec support trépied||99|n:case-table
Super Mark Refill Pen|Raymond Iong|6.9|n:super-mark-refill-pen-raymond-iong
Cherry Stamp, tampon cerise pour Double Cross|Magic Smith|34.9|n:cherry-stamp-tampon-cerise-pour-double-cross-magic-smith
Balles mousse bleues, pack de 4|Murphy's Magic|7.9|n:balles-mousse-bleu-murphys-magic-sponge-balls|rd
Balles mousse vertes, pack de 4|Murphy's Magic|7.9|n:balles-mousse-vert-murphys-magic-sponge-balls|d
Balles mousse jaunes, pack de 4|Murphy's Magic|7.9|n:balles-mousse-jaune-murphys-magic-sponge-balls|d
Balles mousse orange, pack de 4|Murphy's Magic|7.9|n:balles-mousse-orange-murphys-magic-sponge-balls|d
Balles mousse noires, pack de 4|Murphy's Magic|7.9|n:balles-mousse-noir-murphys-magic-sponge-balls|d
Bouteilles supplémentaires x3 pour multiplication||65|a:bouteilles-supplementaires-x3-pour-multiplication-bouteilles-pro
Drink Card Kit pour Astonishing Bottle|João Miranda et Ramon Amaral|45|a:drink-card-kit-for-astonishing-bottle-gimmick-and-online-instructions-by-joao-miranda-and-ramon-amaral-trick
Chargeur pour Leviosa|Joao Miranda|48.5|g:tour-magie_14493_8_46_chargeur-pour-leviosa.html
Foulard en soie, 30 x 30 cm||12|b:foulard-en-soie-30x30cm
Foulard en soie, 20 x 20 cm||10|b:foulard-en-soie-20x20cm
Fil invisible de scène Pro, 30 m|Victor Voitko|9.5|g:tour-magie_6370_8_46_fil-invisible-de-scene-pro-30m.html|r
Fil invisible E-Z Strip|Steve Fearson|13.5|g:tour-magie_6800_8_46_fil-invisible-e-z-strip-john-haar.html|r`,
"Jeux marqués et de collection":`Blank Marked Deck + explications|Yoan Tanuji|34.9|c:blank-marked-deck-bmd-yoan-tanuji
Jeu marqué Jumbox|Yoan Tanuji|35|c:jeu-marque-geant-jumbox
Ultimate Marked Deck (UMD)|Magic Dream|55|n:ultimate-marked-deck-umd
Jeu marqué Jumbox Half Way|Magic Dream|25|n:jeu-marque-jumbox-half-way
Bicycle Marked Deck, Glance Edition||25|b:bicycle-marked-deck-glance-edition
Bicycle Klek Entos rouge, marqué|Jean-Charles Briand|24.9|n:bicycle-klek-entos-jean-charles-briand
Bicycle Klek Entos vert, marqué|Jean-Charles Briand|24.9|n:bicycle-klek-entos-vert
Bicycle Maiden Marked Deck|Jean-Charles Briand|19.9|n:maiden-marked-deck|r
Elysian Duets Marked Deck|Phill Smith|24.9|n:elysian-duets-marked-deck-phil-smith|d
Cohorts|Ellusionist|12.9|n:jeu-de-cartes-cohorts-luxury-pressed-e7|r
My Power Deck|Jordan Victoria|14.9|n:my-power-deck-jordan-victoria
Butterfly Worker Marked|Ondrej Psenicka|19.9|n:butterfly-worker-marked-ondrej-psenicka|rd
Butterfly marqué, 3e édition, bleu|Ondrej Psenicka|34.9|n:jeu-de-cartes-butterfly-marque-blue-3rd-edition
Butterfly marqué, 3e édition, rouge|Ondrej Psenicka|34.9|n:jeu-de-cartes-butterfly-marque-red-3rd-edition
Butterfly Seasons marqué|Ondrej Psenicka|24.9|n:jeu-butterfly-seasons-marked
Butterfly Violet Royal Purple|Ondrej Psenicka|24.9|n:butterfly-violet-royal-purple
Pina Marked|Ondrej Psenicka|21.9|n:pina-marked-ondrej-psenicka
DMC Elites, Forest Green|DMC|24.9|n:jeu-de-cartes-marquees-dmc-elites-forest-green-vert|r
DMC Elites Pro Tier Portcullis, rouge|DMC|19.9|n:dmc-elites-pro-tier-portcullis
DMC Alphas Deck, jeu alphabet|DMC|29.9|n:dmc-alphas-deck-jeu-de-cartes-alphabet-marque
DMC Alpha V3 Portcullis, violet|DMC|19.9|n:dmc-alpha-v3-violet-portcullis
Jerry's Nugget Marked Monotone||19.9|n:jerry-s-nugget-marked-monotone
NOC Luxury Collection||24.9|n:jeu-de-cartes-noc-luxury-collection
Fort NOC (Gold)||24.9|n:jeu-de-cartes-fort-noc-gold
Bicycle Mirage, édition limitée|Jean-Charles Briand|24.9|n:bicycle-mirage-deck-gael-brinet-jean-charles-briand
Jumbox Premium Invisible|Magic Dream|54.9|n:jumbox-premium-invisible|r
Jumbox Premium Mirage|Magic Dream|49.9|n:jumbox-premium-mirage
Jeu marqué Jumbox Al Koran|Magic Dream|35|n:jeu-marque-jumbox-al-koran|r
Jeu marqué Jumbox One Way|Magic Dream|25|n:jeu-marque-jumbox-one-way
Boris Wild Marked Deck, Phoenix Edition|Boris Wild|29.9|n:boris-wild-marked-deck-phoenix-edition-boris-wild-cardshark
Bicycle Invoked, jeu marqué||24.9|n:jeu-marque-invoked|r
Phoenix marqué||24.9|n:phoenix-marked
Pure Noir|TCC|9.9|n:pure-tcc|r
Black Roses Edelrot, marqué||15.9|n:black-roses-edelrot-fully-marked
Black Roses Hotel V4||17.9|n:black-roses-hotel-v4-playing-cards
Craps|Mechanic Industries|19.9|n:jeu-craps-mechanics-industries
Snakes and Ladders|Mechanic Industries|16.9|n:jeu-de-cartes-snakes-and-ladders
Roulette, rouge|Mechanic Industries|19.9|n:roulette-rouge-mechanic-industries
Cucumber Mint||19.9|n:cucumber-mint-jeu-de-cartes
Bicycle Special Letters (+10 effets)||24.9|n:jeu-bicycle-special-letters-10-effets
Tally Ho Circle Back Heart||14.9|n:tally-ho-circle-back-heart
Tally Ho Fan Back Arrow||14.9|n:tally-ho-fan-back-arrow
Bicycle Memoria||16.9|n:jeu-de-cartes-bicycle-memoria
The Elder Deck, runes|Phill Smith|29.9|n:the-elder-deck-the-magicians-tool-for-rune-reading-phil-smith
Oyster (Marked)|Think Nguyen|19.9|n:jeu-de-cartes-oyster-marque
False Anchors|Ryan Schlutz|16.9|n:jeu-de-cartes-false-anchors-v3|d
Bicycle Rider Back|USPCC|4.5|n:bicycle-rider-back
Bicycle Supreme Line||5.5|n:bicycle-supreme-line|d
Bicycle Supreme Line||8|b:bicycle-supreme-line
Coffret Bicycle Autocycle|Bicycle|27.9|n:coffret-autocycle-bicycle
Bicycle Nightmare Before Christmas||15.9|n:bicycle-disney-nightmare-before-christmas
Avengers: Infinity Saga|Theory11|19.9|n:avengers-infinity-saga-theory11
Scorpion, Classic Edition|Zack|19.9|n:scorpion-by-zack-classic-edition
Scorpion, Classic Edition|Zack|16.9|x:carte/791-scorpion-playing-cards-by-zack-classic-edition.html|?
Echo Fashion|TCC|14.9|n:jeu-de-cartes-echo-tcc-fashion
Moooi Collector's Edition, 3 jeux|Theory11|89.9|n:moooi-collectors-edition-coffret-3-jeux
Fades, jeu de cardistry|Lisa Zaggia|12.9|n:fades-playing-cards
Flexible Noir, jeu de cardistry|TCC et Lunzi|47.15|n:flexible-noir-jeu-de-cardistry-de-tcc-et-lunzi
Bicycle Cats|Lisa Parker|10|n:bicycle-cats-les-chats-de-lisa-parker
Bicycle Vintage Classic|Bicycle|19.5|n:bicycle-vintage-classic
LiaoZhai Walnut Boxset|Ark Playing Cards|295|n:liaozhai-walnut-boxset-playing-cards-by-ark
World Heritage Terra|52 Musée|24.9|n:world-heritage-terra-playing-cards-by-52-musee
Memento Mori||13|x:carte/942-memento-mori-playing-cards.html|?
The Goldsmith, 2 jeux|Kevin Cantrell|115|x:carte/1316-set-the-goldsmith-2-jeux-par-kevin-cantrell.html|?
Marble||19|x:carte/1308-cartes-marble.html|?
Jeu de cartes spécial fioritures||7.8|x:tours-de-magie-avec-cartes/1753-jeu-de-cartes-special-fioritures.html|?
Bicycle Pastel Jaune||6.5|g:tour-magie_14755_22_100_jeu-bicycle-pastel-jaune.html
Bicycle Snake||7.5|g:tour-magie_15324_22_100_jeu-bicycle-snake.html
Jeu Plexus||4.25|g:tour-magie_11033_22_113_jeu-plexus.html
Bicycle Metallic Ruby||11|x:jeux-de-cartes-bicycle-/1860-bicycle-metallic-deck-ruby.html|n?
Bicycle Metallic Emerald||11.5|x:jeux-de-cartes-bicycle-/1849-bicycle-metallic-emerald.html|n?
Bicycle Ice Dragon||12|x:jeux-de-cartes-bicycle-/1859-bicycle-ice-dragon.html|n?
Bicycle Penguin||8.5|x:nouveaute/1858-bicycle-penguin-playing-cards.html|n?
Bicycle Disney Mickey and Friends Holiday||9.5|x:jeux-de-cartes-bicycle-/1857-bicycle-disney-mickey-and-friends-holiday.html|n?
Bicycle Disney Fantasia||14.5|x:jeux-de-cartes-bicycle-/1856-bicycle-disney-fantasia.html|n?
Bicycle Bluey||10|x:jeux-de-cartes-bicycle-/1853-bicycle-bluey-playing-cards.html|n?
Bicycle Sparkler||9|x:jeux-de-cartes-bicycle-/1850-bicycle-sparkler.html|n?
Bicycle Spy Family||9|x:jeux-de-cartes-bicycle-/1843-bicycle-spy-family.html|n?
Bicycle Avengers Gambit||14|x:jeux-de-cartes-bicycle-/1834-bicycle-avengers-gambit.html|n?
Bicycle Avengers Doomsday||12|x:jeux-de-cartes-bicycle-/1827-bicycle-avengers-doomsday.html|n?
Elvis||16|x:jeux-de-cartes-theory11-/1846-elvis-playing-cards.html|n?
Jaws|Theory11|13.9|x:jeux-de-cartes-theory11-/1833-jaws-playing-cards-by-theory-11.html|n?
Kovadrin|Theory11|17|x:jeux-de-cartes-theory11-/1829-kovadrin-playing-cards-by-theory11.html|nr
The Office|Theory11|14|x:jeux-de-cartes-theory11-/1828-the-office-playing-cards-by-theory11.html|nr
Demon Slayer, Mugen Train||14|x:carte/1851-official-demon-slayer-playing-cards-mugen-train.html|n?
Bicycle Nutcracker biseauté||14.5|g:tour-magie_14993_22_104_jeu-bicycle-nutcracker-biseaute-vert.html|
My Power Deck +|Jordan Victoria|19.5|g:magie-paranormal_48_mentalisme.html#power-deck-plus|
Bicycle KMKZ|Bicycle|23|k:bicycle-kmkz-playing-cards|n
SPAR 52|SW et Lu Chen Studio|21|k:spar-%c2%b7-52-playing-cards-sw-x-lu-chen-studio|n
Urban Legends, Corée||20|k:urban-legends-playing-cards-korea-edition|n
Urban Legends, Thaïlande||20|k:urban-legends-playing-cards-thailand-edition|n?
GBDL Marked Cards|Cardbest|29|k:gbdl-marked-cards-gbdlxcardbest-yuci|n
The Mid-Century Modern||17|k:the-mid-century-modern-playing-cards|n
Aqua Blue Invisible|MPC|29|k:aqua-blue-invisible-playing-cards-mpc|n
Orbit V9||17|k:orbit-v9-playing-cards|n
Orbit V9 Parallel Edition||20|k:orbit-v9-parallel-edition-playing-cards|n
Bicycle MetalLuxe noir, or, argent ou or rose|Bicycle|19|k:bicycle-black-metalluxe-gold-playing-cards-us-playing-card-co|n
Bicycle Ozzy Osbourne|Bicycle|16|k:bicycle-ozzy-osbourne-playing-cards-uspcc|rn
Bicycle Peanuts|Bicycle|13|k:bicycle-peanuts-playing-cards-uspcc|n
Bicycle Unicorn Pink|Bicycle|13|k:bicycle-unicorn-pink-playing-cards-uspcc|n
Bicycle Penguin|Bicycle|10|k:bicycle-penguin-playing-cards-uspcc|n
Bicycle Disney Fantasia|Bicycle|20|k:bicycle-disney-fantasia-playing-cards-uspcc|n?
My Power Deck +|Jordan Victoria|19.5|g:tour-magie_14499_5_115_my-power-deck-bicycle-maiden.html|n
Bicycle Éric Antoine, rouge ou bleu|Bicycle|12.95|g:tour-magie_16308_22_100_jeu-bicycle-eric-antoine-rouge.html|n
Bicycle Ice Dragon|Bicycle|12.5|g:tour-magie_16399_22_100_jeu-bicycle-ice-dragon.html|n
Bicycle Bourbon Black Label|Bicycle|9.5|g:tour-magie_16401_22_100_jeu-bicycle-bourbon-black-label.html|n
Bicycle Disney Fantasia|Bicycle|14.5|g:tour-magie_16398_22_100_jeu-bicycle-disney-fantasia.html|n
Bicycle Neon Yellow Starburst|Bicycle|24.5|g:tour-magie_15876_22_100_jeu-bicycle-neon-yellow-starburst.html|n
Bicycle Cool Blue Neon|Bicycle|24.5|g:tour-magie_16220_22_100_jeu-bicycle-cool-blue-neon.html|n
Bicycle Reverse, orange et noir|Bicycle|9.5|g:tour-magie_15069_22_100_jeu-bicycle-reverse-orange-et-noir.html|n
Bicycle Peanuts 75th|Bicycle|28.5|g:tour-magie_16281_22_100_jeu-bicycle-peanuts-75th.html|n
Voodoo Standard Edition||19.9|t:close-up-et-micromagie/cartes/jeu-de-cartes-voodoo-standard-edition.html|n
Fulton's November||19.9|t:cartes-collection/jeu-de-cartes-fulton-s-november.html|n
Trinity of Night, Demon Hunter||19.9|t:cartes-collection/jeu-de-cartes-trinity-of-night-demon-hunter.html|n
Trinity of Night, Werewolf||19.9|t:close-up-et-micromagie/jeu-de-cartes-trinity-of-night-werewolf.html|n
DMC Acorns V1||19.9|t:mentalisme/jeu-de-cartes-dmc-acorns-v1.html|n
Bicycle White Collar|Johan Stahl|9.9|t:cartes-collection/johan-stahl-jeu-de-cartes-bicycle-white-collar.html|n
Vegas Diffractor, étui métal||119|t:cartes-collection/lance-t-miller-jeu-de-cartes-vegas-diffractor-gold-etui-metal.html|n`,
"Livres et vidéos":`Le Very Best Of des tours de cartes E.S.P.|Nick Trost|55|c:le-very-best-des-tours-de-cartes-e-s-p
My Very Best|Richard Vollmer|65|c:richard-vollmer-my-very-best
The Very Best Of Paul Gordon|Paul Gordon|60|c:the-very-best-of-paul-gordon
The Thirteen Steps to Mentalism (français)|Corinda|89|c:the-thirteen-steps-to-mentalism|r
The Very Best Of Edward Marlo|Ed Marlo|60|c:very-best-of-edward-marlo
The Very Best Of Dai Vernon|Dai Vernon|55|c:the-very-best-of-dai-vernon-nouvelle-edition
Rubinstein Coin Magic (français)|Michael Rubinstein|149|p:michael-rubinstein-coin-magic-en-francais
World Tour 2024 + conférence|Avi Yap|45|p:avi-yap-world-tour-2024
Expert Coin Magic Made Easy|David Roth|49.9|p:david-roth-expert-coin-magic-made-easy-complete-set|r
The Real Secrets of David Stone|David Stone|19.9|p:dvd-the-real-secrets-of-david-stone
La Magie des Pièces, volumes 1 et 2|Clément Di Natale|50|p:la-magie-des-pieces-vol-1-et-vol-2-les-clefs-de-la-magie
La Magie des Pièces, volume 1|Clément Di Natale|30|p:la-magie-des-pieces-vol-1-les-clefs-de-la-magie
La Magie des Pièces, volume 2|Clément Di Natale|30|p:la-magie-des-pieces-vol-2-les-clefs-de-la-magie
La Magie des Pièces, volume 3|Clément Di Natale|30|p:la-magie-des-pieces-vol-3-les-clefs-de-la-magie
Approaching Magic (français)|David Regal|79.9|p:approaching-magic
Chorégraphie des Mains|Matthieu Hamaissi|39.9|p:choregraphie-des-mains-de-matthieu-hamaissi
Loops (DVD)|Yigal Mesika et Finn Jon|20|x:dvd-livres/914-yigal-mesika-finn-jon-loops-dvd.html|?
Profession Pickpocket|Ricki Dunn|49.9|n:livre-de-magie-pickpocket-ricki-dunn-version-francaise
Before We Begin (français)|Asi Wind|75|n:livre-before-we-begin-fr
L'Art du Fil Invisible|Jon LeClair|35|n:l-art-du-fil-invisible
Strong Magic, 3e édition|Darwin Ortiz|75|n:strong-magic-2e-edition
Concevoir des Miracles|Darwin Ortiz|59.9|n:concevoir-des-miracles
Fondations|Eberhard Riese|65|n:fondations
Pop Up Magic|Eric Leblon|65|n:pop-up-magic|r
Mentalisme Clés en Main|Luca Volpe|50|n:mentalisme-cles-en-main-luca-volpe
La Magie des Cordes, volume 1|Les Clefs de la Magie|30|n:la-magie-des-cordes-volume-1
Mind, Myth & Magic, volume 2|T.A. Waters|85|n:mind-myth-magic-vol-2
WGM Professional Rope Routines|Murphy's Magic|29.9|n:wgm-professional-rope-routines-murphys-magic
C'est à vous dans 5 minutes|Benoît Rosemont|59.9|n:c-est-a-vous-dans-5-minutes
L'Expert aux Cartes|S. W. Erdnase|29.9|n:l-expert-aux-cartes|r
Cullmination (français)||40|n:cullmination-fr-robin-pandikian-jeremy-sulzer
Cours de Cartomagie Moderne, tome 1|Roberto Giobbi|44.9|n:livre-cours-cartomagie-moderne-tome-1livre-cours-cartomagie-moderne-tome-1
Principia (livre + cartes)|Harapan Ong|75|n:principia-harapan-ong
La Magie du Jeu Marqué, volumes 1 et 2|Les Clefs de la Magie|50|n:la-magie-du-jeu-marque-vol-1-et-2
La Magie des Cartes, volumes 1 et 2|Les Clefs de la Magie|50|n:la-magie-des-cartes-vol-1-et-2-les-clefs-de-la-magie
The Very Best Of Nick Trost, édition augmentée|Nick Trost|65|n:livre-very-best-off-nick-trost
Les Bases de la Magie des Cartes|Yves Carbonnier|39.9|n:livre-les-bases-de-la-magie-des-cartes-yves-carbonnier
Le Very Best des Tours Automatiques|Richard Vollmer|60|n:le-very-best-des-tours-automatiques
Smart Bastards, volume 1|Le Cabinet d'Illusions|85|n:smart-bastards-1-le-cabinet-d-illusions
Conférence sur le Billet Work|Julien Losa|39.9|n:conference-billet-work
Sizzle|John Bannon|31.9|n:dvd-de-magie-sizzle-magicicien-john-bannon
Fractalicious|John Bannon|34.9|n:dvd-de-magie-fractalicious-magicien-john-bannon
The Secrets of Packet Tricks, volume 1 (vidéo)||18|n:dvwgpacketricks_vol1
The Secrets of Packet Tricks, volume 2 (vidéo)||18|n:dvwgpacketricks_vol2
The Secrets of Packet Tricks, volume 3 (vidéo)||18|n:dvwgpacketricks_vol3
Fast 'N' Genious (DVD)|Yoan Tanuji|14.9|n:magie-dvd-fast-n-genious-magicien-tanuji
La Grande Magie des Tout-Petits|Peter Din|34.9|n:la-grande-magie-des-tout-petits-ultime-conference-peter-din
Spectacles pour enfants : le guide complet|Danny Orleans|59.9|n:livre-spectacle-pour-enfants-guide-complet-danny-orleans
54 expériences de maths et magie|Damien Vappereau|16.9|n:54-experiences-de-maths-et-magie-damien-vappereau
Magic As I See It|Joshua Jay|49.9|n:magic-as-i-see-it-by-joshua-jay
Cardboard Contortionist|Jay Sankey|9.9|n:cardboard-contortionist-jay-sankey
Unlock|Mark Elsdon|159.9|n:unlock-mark-elsdon|r
Performing the Q&A|Gerry McCambridge|109.9|n:performing-the-q-a-gerry-mccambridge|r
Secret Agenda|Roberto Giobbi|64.9|n:secret-agenda-roberto-giobbi|r
Unexpected Agenda|Roberto Giobbi|79.9|n:unexpected-agenda-roberto-giobbi
Standup Card Magic|Roberto Giobbi|64.9|n:standup-card-magic-roberto-giobbi
Card College, volume 1|Roberto Giobbi|44.9|n:card-college-volume-1-roberto-giobbi
Card College, volume 2|Roberto Giobbi|44.9|n:card-college-volume-2-roberto-giobbi
Card College, volume 3|Roberto Giobbi|44.9|n:card-college-volume-3-roberto-giobbi
Card College, volume 4|Roberto Giobbi|44.9|n:card-college-volume-4-roberto-giobbi
Card College, volume 5|Roberto Giobbi|44.9|n:card-college-volume-5-roberto-giobbi
The Dance (édition augmentée)|Brad Henderson|64.9|n:the-dance-new-and-expanded-edition-brad-henderson|r
The Top Change|Magic Christian|44.9|n:the-top-change-monarch-of-card-sleights-magic-christian
The Indescribable Phenomenon, Anna Eva Fay|Barry Wiley|69.9|n:the-indescribable-phenomenon-anna-eva-fay-la-biographie-barry-wiley
The Olram File|Ed Marlo|109.9|n:the-olram-file-ed-marlo
Studies in Deception|Aurelio Paviato|74.9|n:studies-in-deception-aurelio-paviato
Relaxed Impossibilities|Ken Krenzel|44.9|n:ken-krenzel-s-relaxed-impossibilities-ken-krenzel
Paths to Enchantment|Malcolm Yaffe|44.9|n:paths-to-enchantment-malcolm-yaffe
More Power to You|David Acer|44.9|n:more-power-to-you-the-very-best-of-david-acer-david-acer
Mind, Myth & Magick|T.A. Waters|109.9|n:mind-myth-magick-t-a-waters
Mentalism Incorporated|Chuck Hickok|74.9|n:mentalism-incorporated-chuck-hickok
Mayhew (What Women Want)|Steve Mayhew|44.9|n:mayhew-what-women-want-steve-mayhew
Encyclopedia of Egg Magic|Donato Colucci|64.9|n:encyclopedia-of-egg-magic-donato-colucci
Close-Up & Personal|David Regal|59.9|n:close-up-personal-david-regal
Books of Wonder, volumes 1 et 2|Tommy Wonder|99.9|n:books-of-wonder-volumes-1-2-2-livres-tommy-wonder
52 Farewells|Geoff Latta|89.9|n:52-farewells-geoff-latta
The Unlucky Dice Cheat|Christian Scherer|39.9|n:the-unlucky-dice-cheat-by-christian-scherer
Basic Cups & Balls Technique Book|Ron Bauer|19.9|n:basic-cups-balls-technique-book-ron-bauer
Mechanical Deck|Ron Bauer|19.9|n:ron-bauer-series-11-ron-bauers-mechanical-deck
Fair and Sloppy|Ron Bauer|19.9|n:ron-bauer-series-9-fair-and-sloppy
Gadabout Coins Revisited|Ron Bauer|19.9|n:ron-bauer-series-1-gadabout-coins-revisited
Performance of Close-Up Magic|Eugene Burger|59.9|n:performance-of-close-up-magic-by-eugene-burger-book
Intricate Web of Distraction|Pop Haydn|49.9|n:intricate-web-of-distraction-by-pop-haydn
The Mongolian Pop-Knot|Pop Haydn|49.9|n:mongolian-pop-knot-by-pop-haydn
Expert's Portfolio, volume 1|Jack Carpenter|44.9|n:experts-portfolio-vol-1-by-jack-carpenter
Magic|Gosh|39.9|n:magic-by-gosh-book
Practical Mental Magic|Theodore Annemann|24.9|n:practical-mental-magic-by-theodore-annemann
Pool Hustler's Handbook|Chef Anton|24.9|n:pool-hustlers-handbook-chef-anton
Stairway (version française)||89|x:dvd-livres/542-stairway-version-francaise.html|?
Modern Manual of Magic|Saymon|21.9|n:modern-manual-of-magic-by-saymon
Short Change 160 (vidéo)|Juan Pablo Ibañez|24.9|n:short-change-160-by-juan-pablo
Untapped Potential (vidéo)|Corvin|19.9|n:untapped-potential-by-corvin
The Power Is Yours (vidéo)|Corvin|19.9|n:the-power-is-yours-by-corvin
Window Coins (vidéo)|Tybbe Master|9.9|n:window-coins-by-tybbe-master-video-download
The Real Work on the Hydrostatic Glass (vidéo)|Michael Ross|49.9|n:the-real-work-on-the-hydrostatic-glass-by-michael-ross-download
Anywhere (vidéo)|Peter Turner|30.9|n:anywhere-by-peter-turner-video-download
La Magie des Élastiques, volumes 1 et 2|Cyril Thomas|50|n:la-magie-des-elastiques-vol-1-vol2
La Magie des Élastiques, volume 1|Cyril Thomas|30|n:la-magie-des-elastiques-volume-1
La Magie des Élastiques, volume 2|Cyril Thomas|30|n:la-magie-des-elastiques-volume-2
OneFly (vidéo)|Pieter Hofstra|41.94|n:onefly-by-pieter-hofstra-video-download
French Air in Card Magic, volume 1|Air One|39.9|n:french-air-in-card-magic-vol-one-version-francaise
Conférence en duo avec Féodor|Féodor et Philippe Molina|39.9|n:conference-en-duo-avec-feodor-philippe-molina
Conférence en duo avec Robin Deville|Robin Deville et Philippe Molina|39.9|n:conference-en-duo-avec-robin-deville-philippe-molina
Conférence en duo avec Markobi|Markobi et Philippe Molina|39.9|n:conference-en-duo-avec-markobi-philippe-molina
25 ans d'huile et d'eau|Philippe Molina|29.9|n:25-ans-dhuile-et-d-eau-philippe-molina
Contrast (français)|Markobi|39.9|n:contrast-version-francaise-markobi-quentin-metenier
The Hook (vidéo)|Matthew Wright|39.9|n:the-hook-by-matthew-wright
New Spellbound (vidéo)|Giacomo Bertini|12|n:new-spellbound-by-giacomo-bertini-video-download
La Magie des Coquilles de Noix, volumes 1 et 2|Les Clefs de la Magie|50|n:la-magie-des-coquilles-de-noix-vol-1-et-2-les-clefs-de-la-magie
La Magie du Sleeving|Les Clefs de la Magie|30|n:la-magie-du-sleeving-les-clefs-de-la-magie
La Magie des Balles Mousse, volume 1|Les Clefs de la Magie|30|n:la-magie-des-balles-mousse-vol-1
La Magie des Balles Mousse, volume 2|Les Clefs de la Magie|30|n:la-magie-des-balles-mousse-volume-2
La Magie des Cartes, volume 1|Les Clefs de la Magie|30|n:la-magie-des-cartes-vol-1-les-clefs-de-la-magie
La Magie des Cartes, volume 2|Les Clefs de la Magie|30|n:la-magie-des-cartes-vol-2-les-clefs-de-la-magie
Evolushin of Card Magic|Shin Lim|49.9|n:evolushin-of-card-magic-shin-lim
The Very Best Of Simon Aronson|Simon Aronson|65|n:the-very-best-of-simon-aronson
The Berglas Effects (français)|David Berglas|149.9|n:the-berglas-effects
Les Tours Automatiques, volume 1|Damien Vappereau|29.9|n:les-tours-automatiques-vol-1
Stairway (version française)|Markobi|120|n:livre-stairway-markobi-version-francaise-3monkeys
Cours de Cartomagie Moderne, tome 2|Roberto Giobbi|44.9|n:livre-cours-cartomagie-moderne-tome-2
L'ABC de la Magie des Cartes|Philippe Molina|24.9|n:telechargement-abc-de-la-magie-des-cartes-philippe-molina
La Magie de Mickael Stutzinger, tome 2|Mickael Stutzinger|50|n:la-magie-de-mickael-stutzinger-tome-2-livre
Le Professionnel|Luc Apers|59.9|n:livre-de-magie-le-professionnel-magicien-luc-apers
L'Envers du Décor (livre + DVD)|Luc Apers|74.9|n:l-envers-du-decor-livre-dvd-luc-apers
Les Merveilles de la Prestidigitation|George G. Kaplan|39.9|n:les-merveilles-de-la-prestidigitation-fantaisium
Le Florin file ou passe|Hector Chadwick|50|n:le-florin-file-ou-passe-hector-chadwick
Just a Few Ideas (français)|Clément Di Natale|29.9|n:livre-fr-just-a-few-ideas-clement-di-natale
La Magie par les Pièces, volume 2 (DVD)|Bernard Bilis|34.9|n:dvd-la-magie-par-les-pieces-vol-2
Ma Magie des Cordes|Aldo Colombini|19.9|n:ma-magie-des-cordes
35 ans de création|Alain Choquette|65|n:35-ans-de-creation-alain-choquette
Répertoire, édition standard|Asi Wind|100|n:repertoire-edition-standard
Coffret 13 Steps to Mentalism, édition spéciale|Corinda|119.9|n:13-steps-to-mentalism-special-edition-set-corinda
Ansology|Max Maven|75|n:ansology-max-maven
Singularium, livre n°1|Julien Losa|85|n:singularium-julien-losa
Ombre et Lumière|Alexandre Laroche|65|n:ombre-et-lumiere-alexandre-laroche-cabinet-d-illusions
Ombre et Lumière|Alexandre Laroche|65|a:ombre-et-lumiere-alexandre-laroche
Les Cahiers du Mentalisme, numéro 13||27.9|n:les-cahiers-du-mentalisme-numero-13
Stone Cold Mental 4|Jeff Stone|49.9|n:stone-cold-mental-4-jeff-stone-book
Théâtre Spirite|Eugene Burger|89|n:theatre-spirite
Surnateum Arkhivum|Christian Chelman|129.9|n:surnateum-arkhivum-christian-chelman
LorD, le livre|Peter Kamp|44.9|n:livre-lord-peter-kamp
La Voie du Zodiaque|Pascal Regrain|29.9|n:la-voie-du-zodiaque-pascal-regrain-antoine-salembier|r
Eye Candy, le livre|Benjamin Earl|34.9|a:eye-candy-benjamin-earl
Six|Dani DaOrtiz|125|a:six-dani-daortiz
Cinq, édition limitée|Dani DaOrtiz|125|a:cinq-dani-daortiz-edition-limitee-numerotee
Tours Semi-Automatiques, volume 1|Dani DaOrtiz|45|a:tours-semi-automatiques-volume-1-dani-daortiz
Tours Semi-Automatiques, volume 2|Dani DaOrtiz|45|a:tours-semi-automatiques-vol-2-dani-daortiz
Outnumbered (français)|John Bannon|40|a:outnumbered-john-bannon-livre-en-francais
Espiègleries|Pit Hartling|39.9|a:espiegleries-pit-hartling
Des ordres étonnants|Pit Hartling|75|a:des-ordres-etonnants-pit-hartling
J'apprends la magie des cartes, volume 4||39|a:japprends-la-magie-des-cartes-vol-4-techniques-avancees
J'apprends la magie des cartes, volume 3||29.9|x:dvd-livres/472-j-apprends-la-magie-des-cartes-vol3.html|?
Cullmination (français)|Jérémy Sulzer et Robin Pandikian|40|a:cullmination-jeremy-sulzer-robin-pandikian
Manipulation de cartes géantes|Cyril Harvey|10|a:manipulation-de-cartes-geantes-cyril-harvey
41 tours de cartes bluffants||18|a:41-tours-de-cartes-bluffants
43 tours de cartes bluffants||20|a:43-tours-de-cartes-bluffants
Estimations|Gérard Bakner|35|a:estimations-gerard-bakner
Qui est Iñaki Zabaletta ?|Iñaki Zabaletta|65|a:qui-est-inaki-zabaletta-livre-cc-editions
Subtils Secrets 1|Thibault Ternon|35|a:subtils-secrets-1-thibault-ternon
My Very Best|Richard Vollmer|65|a:my-very-best-the-very-best-of-richard-vollmer
The Very Best Of Paul Gordon|Paul Gordon|60|a:the-very-best-of-paul-gordon-fr
Strong Magic|Darwin Ortiz|75|a:strong-magic-darwin-ortiz-second-edition
Expert Impromptu Magic Made Easy, volume 1 (DVD)||17.5|g:tour-magie_2453_13_74_dvd-expert-impromptu-magic-made-easy-vol1.html
Transmission de pensée|Dan Taylor et Elisabeth|36|k:transmission-de-pensee-livre-dan-taylor-elisabeth-une-autre-facon-de-parler|r
My Lecture Notes, notes et accessoires|Julio Montoro|99.9|n:my-lecture-notes-julio-montoro-1|
Horizon|Albert Chou et Ben Daggers|58|k:horizon-albert-chou-and-ben-daggers|n?
The Unlucky Dice Cheat|Christian Scherer|35|k:the-unlucky-dice-cheat-christian-scherer|n
The Artful Mentalism of Bob Cassidy, vol. 1|Bob Cassidy|87|k:the-artful-mentalism-of-bob-cassidy-v1|n
The Artful Mentalism of Bob Cassidy, vol. 2|Bob Cassidy|87|k:the-artful-mentalism-of-bob-cassidy-v2|n
Psychologie de la magie|A. Pailhès et G. Kuhn|80|k:psychologie-de-la-magie-a-pailhes-g-kuhn|n
Magic as I See It|Joshua Jay|46|k:magic-as-i-see-it-joshua-jay|n
Du Sang Bleu et des Étoiles|Quentin Metenier|65|g:tour-magie_16175_14_83_du-sang-bleu-et-des-etoiles.html|n
Life or Death, LorD|Peter Kamp|45|g:tour-magie_15726_14_83_life-or-death-lord.html|n
Le Florin : pile ou face|Hector Chadwick|50|g:tour-magie_16208_14_82_le-florin-file-ou-passe.html|n
Psychologie de la magie|A. Pailhès et G. Kuhn|80|g:tour-magie_16317_14_82_psychologie-de-la-magie.html|n
Outnumbered|John Bannon|40|g:tour-magie_16316_14_75_outnumbered.html|n`
};
