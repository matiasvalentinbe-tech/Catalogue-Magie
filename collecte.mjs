// Robot du catalogue : lit les catalogues publics des boutiques et écrit auto.js.
// Il ne garde que des faits (nom, marque, prix, stock, lien). Il ne copie ni textes, ni photos.
import fs from 'node:fs';
import {nettoie} from './propre.mjs';
const test=process.env.BASE_TEST||'';                       // sert seulement aux essais
const PAUSE=+(process.env.PAUSE_MS||2000),MAX=+(process.env.MAX_PAGES||200);
const AGENT='CatalogueMagiePersonnel/1.0 (mise a jour hebdomadaire)';
// rayons de Magica Planet : page, numéro, nom ; 25 articles par page
const MPL=`close-up 38 la-selection|paranormal 48 mentalisme|cartomagie 27 autres-tours|cartomagie 26 tours-bicycle|cartomagie 28 tours-petits-paquets|close-up 45 divers|close-up 44 tenyo|pieces-billets 24 billets|pieces-billets 25 divers|pieces-billets 21 tango-euros|pieces-billets 20 tango-dollar|pieces-billets 23 okito|paranormal 46 levitation|paranormal 47 telekinesie|close-up 39 bagues|close-up 40 foulards|close-up 41 tours-de-mousse|close-up 42 gobelets-bonneteau|close-up 43 laiton|salon-scene 60 divers|salon-scene 49 cartes|salon-scene 50 cordes|salon-scene 51 foulards|salon-scene 53 magie-des-liquides|salon-scene 54 dlite|salon-scene 55 fleurs|salon-scene 56 anneaux-chinois|salon-scene 57 livres-magiques|salon-scene 59 evasion|salon-scene 52 mousse|du-feu 62 tours|du-feu 63 effets|cartomagie 97 jeux-a-forcer|cartomagie 29 jeux-speciaux|cartomagie 115 jeux-marques|livres 75 cartomagie|livres 82 paranormal|livres 76 piecemagie|livres 83 divers|livres 80 magie-sur-scene|accessoires 119 fil-invisible|accessoires 9 fp|accessoires 8 aimants|accessoires 19 divers`.split('|');
const BOUTIQUES=[
 {nom:'Magic Dream',type:'shopify',p:'n',base:'https://magicdream.fr',minutes:40,rayons:['tours-de-magie','close-up','accessoires','foulards','cordes','bagues','electronique','hypnose','elastiques','book-test','feu','grandes-illusions','tenyo','salon-scene','scene','cartes','mentalisme','pieces','billets','street-magic','digital','halloween']},
 {nom:'Climax',type:'woo',p:'k',base:'https://magie-climax.com'},
 {nom:'Abracadabreizh',type:'woo',p:'a',base:'https://abracadabreizh.com'},
 {nom:'Magica Planet',type:'html',p:'g',base:'https://www.magicaplanet.com',pause:10000,minutes:45,lien:/(?:https?:\/\/(?:www\.)?magicaplanet\.com)?\/?(tour-magie_\d+_[^"'#?\s]+?\.html)/,
  listes:[{neuf:true,pages:Array.from({length:9},(_,i)=>`/nouveaute-magie_${(i+1)*10}.html`)},...MPL.map(x=>{const [r,n,slug]=x.split(' ');return {pages:Array.from({length:20},(_,i)=>i?`/magie-${r}_${i*25}_${n}.html`:`/magie-${r}_${n}_${slug}.html`)}})]},
 {nom:'Marchand de Trucs',type:'html',p:'t',base:'https://www.marchanddetrucs.com',lien:/(?:https?:\/\/(?:www\.)?marchand?detrucs\.com)?\/magasin-de-magie\/([^"'#?\s]+?\.html)/,
  listes:[{neuf:true,pages:Array.from({length:6},(_,i)=>`/magasin-de-magie/nouveautes/${i?i+1+'/':''}`)},...['mentalisme','magie-scene-et-salon','magie-enfant','cartes-collection','nos-livres','close-up-et-micromagie'].map(r=>({pages:Array.from({length:150},(_,i)=>`/magasin-de-magie/${r}/${i?i+1+'/':''}`)}))]},
 {nom:'Tesmar',type:'html',p:'z',base:'https://tesmarzauberartikel.de',minutes:45,lien:/(?:https?:\/\/(?:www\.)?tesmarzauberartikel\.de)?\/([a-z][^"'#?\s]*?\/\d{2,7}\/[^"'#?\s]+)/,
  listes:[{premieres:20,pages:Array.from({length:430},(_,i)=>`/alle-produkte/zaubertricks/?p=${i+1}`)},{premieres:3,pages:Array.from({length:90},(_,i)=>`/uebersicht/zaubertricks-nach-themen/kartenspiele/?p=${i+1}`)},{premieres:3,pages:Array.from({length:90},(_,i)=>`/alle-produkte/zauberbuecher/?p=${i+1}`)}]},
];
// (préfixe z = Tesmar)
// rayons de Magica Planet, d'après le numéro dans l'adresse
const RAYG={2:'casse tete',3:'accessoire',4:'pieces billet',5:'cartes',6:'close up',7:'close up',8:'mentalisme',9:'scene salon',11:'colombe',14:'livre',15:'gag',18:'coffret',20:'enfant',22:'cartes collection'};
const LIMITE=+(process.env.MINUTES_PAR_BOUTIQUE||9)*60000,tard=b=>Date.now()-(b.debut||Date.now())>(process.env.MINUTES_PAR_BOUTIQUE||!b.minutes?LIMITE:b.minutes*60000); // au-delà, on garde ce qui est lu
const dors=ms=>new Promise(r=>setTimeout(r,ms));
const lis=(f,v)=>{try{return new Function(fs.readFileSync(f,'utf8')+`;return typeof ${v}==='undefined'?{}:${v}`)()}catch{return {}}};
const TOURS=lis('tours.js','TOURS'),MAJ=lis('semaine.js','MAJ'),AV=lis('auto.js','AUTO');
if(AV.v!==2){AV.prix={};AV.baisses={};AV.ancien=true}          // premier passage : prix en dollars, à oublier
const jour=new Date().toISOString().slice(0,10);
const cle=u=>/^[cmpn]:/.test(u)?'n:'+u.slice(2):/^t:/.test(u)?'t:'+u.split('/').pop():/^g:tour-magie_\d+_/.test(u)?u.match(/^g:tour-magie_\d+/)[0]:/^z:/.test(u)?'z:'+u.match(/\/(\d+)\//)?.[1]:u;
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const texte=s=>String(s??'').replace(/<[^>]*>/g,'').replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi,(_,n)=>String.fromCodePoint(parseInt(n,16))).replace(/&(amp|quot|lt|gt|nbsp|apos|rsquo|lsquo|ldquo|rdquo|ndash|mdash|hellip|eacute|egrave|ecirc|agrave|acirc|ccedil|ocirc|ugrave|icirc|euro|reg|trade);/gi,(_,n)=>({amp:'&',quot:'"',lt:'<',gt:'>',nbsp:' ',apos:"'",rsquo:"'",lsquo:"'",ldquo:'"',rdquo:'"',ndash:'–',mdash:'–',hellip:'…',eacute:'é',egrave:'è',ecirc:'ê',agrave:'à',acirc:'â',ccedil:'ç',ocirc:'ô',ugrave:'ù',icirc:'î',euro:'€',reg:'',trade:''}[n.toLowerCase()])).replace(/[\r\n|`\\]|\$\{/g,' ').replace(/\s+/g,' ').trim();
// catégorie d'après les mots du nom et les rayons de la boutique ; la première règle gagne
const REGLES=[
 [null,/puzzle|scherzartikel|taube|zauberkasten|jigsaw|congres|full pass|t ?shirt|\bmug\b|gift ?card|carte cadeau|bon d achat|poster|stage de magie|casse tete|\bdoves?\b|colombe|rabbit box|farces?\b|\bgag\b|\bprank|shock(ing)? (pen|lighter|slot)|whoopee|fart|coffret|starter|magic set\b|beginner|debutant|mallette de \d|\d+ tours\b/],
 ['Jeux marqués et de collection',/playing cards|jeux? de cartes de collection|cartes collection|marked deck|jeu marque|cardistry|spielkarten|tally ho|limited edition.*(deck|cards)/],
 ['Livres et vidéos',/zauberbuch|\blivres?\b|\bbooks?\b(?! ?test)|\bdvds?\b|ebook|video download|download|telechargement|lecture|conference|volume \d|vol \d/],
 ['Accessoires',/recharge|ersatz|nachfull|refill|thumb tip|faux pouce|\bfp\b|close up pad|tapis|squeaker|couineur|fanning|invisible thread|elastic thread|card guard|etuis? (de protection|plastique)|carry|wax\b|cire|aimant|magnet(s|ic ring)|shell\b|coquille|consommable|ballooning|balloons? (pack|bag)|qualatex|sempertex|rope \(|silk \d|foulard \d|sponge balls? /],
 ['Évasion',/entfessel|escape(?! room)|menott|handcuff|straitjacket|camisole|chaines? houdini/],
 ['Grandes illusions',/grandes? illusions?|illusion plans|guillotine|sword (box|thru)|asrah/],
 ['Halloween et frissons',/halloween|zombie|ghost|voodoo|vaudou|haunted|spirit|skull|horror/],
 ['Numérique',/\bapp\b|application|iphone|\bios\b|android|numerique|digital|peeksmith|bluetooth/],
 ['Mentalisme',/mental|vorhersage|gedanken|predict|predi|\besp\b|book ?test|mind|telepath|psychic|peek|\btarot|clairvoy|billet knife|nail writer|swami/],
 ['Télékinésie',/bend(ing|er)?\b|telekin|\bpk\b|spoon|cuillere/],
 ['Lévitation et fil invisible',/schweb|levit|floating|flottant|volant|\bitr\b|loops|gravity/],
 ['Feu et fumée',/feuer|rauch|flamm|\bfire\b|\bfeu\b|flash (?!card|drive)|smoke|fumee|flame|flamme|burn/],
 ['Liquides et verres',/flasche|getrank|bottle|bouteille|liquid|liquide|\bwine\b|\bvin\b|glass\b|\bverre|\bmilk|\bdrink|\bwater\b/],
 ['Cordes et foulards',/seil|seidentuch|\btuch|\brope|corde|silk|foulard|hank/],
 ['Bagues',/\brings? (flight|to|on|thru)|\bbague|finger ring|ring trick/],
 ['Billets',/geldschein|\bbills?\b|billet|money|cash|banknote/],
 ['Pièces',/munz|muenz|\bcoins?\b|\bpieces?\b|dollar|okito|tango|copper|centavo|\bpenny/],
 ['Enfants',/enfant|kinder|\bkids?\b|children|coloring|clown|teddy|santa|noel|christmas|bunny|comedy prop/],
 ['Cartes',/karten?\b|kartentrick|\bcards?\b|\bcartes?\b|deck|bicycle|\baces?\b|monte|poker|gaff|kings?\b|queens?\b|triumph|acaan|joker/],
 ['Scène et salon',/buhne|stage|scene|salon|parlor|parlour|production|appearing|cane\b|canne|wand|baguette|die box|jumbo|flower|fleur/],
 ['Close-up',/./]];
const classe=(nom,rayons,fiche='')=>{const a=' '+norm(nom).replace(/[^a-z0-9]+/g,' ')+' ',b=' '+norm(rayons).replace(/[^a-z0-9]+/g,' ')+' ';
 const x=REGLES.find(([c,r])=>c!=='Close-up'&&r.test(a))||REGLES.find(([,r])=>r.test(b));if(x[0]==='Cartes'&&/ (cartes collection|collection cartes) /.test(b)&&!/ (tour|routine|gimmick) /.test(a))return 'Jeux marqués et de collection';if(x[0]!=='Close-up')return x[0];
 // rien dans le nom ni le rayon : on compte les mots de la fiche
 const f=norm(texte(fiche)).replace(/[^a-z0-9]+/g,' '),n=r=>(f.match(r)||[]).length,v=[['Cartes',n(/\b(cards?|cartes?|decks?)\b/g)],['Pièces',n(/\b(coins?|pieces?|half dollars?)\b/g)],['Mentalisme',n(/\b(mentalis\w+|predict\w*|predictions?|thought|thinking|pensee|mind)\b/g)],['Cordes et foulards',n(/\b(ropes?|cordes?|silks?|foulards?)\b/g)],['Livres et vidéos',n(/\b(dvd|pages|chapters?|chapitres?|minutes)\b/g)]].sort((a,b)=>b[1]-a[1])[0];
 return v[1]>=2?v[0]:'Close-up'};
// effet probable : phrase écrite pour ce catalogue, choisie d'après les mots de la fiche (deux mentions, ou une dans le nom)
const CARTE=/^(Cartes|Mentalisme)$/,EFFETS=[
 [/^Cartes$/,/invisible deck|jeu invisible/,'La carte nommée est la seule retournée dans le jeu.'],
 [/^Cartes$/,/svengali|jeu radio/,'La carte choisie se retrouve partout dans le jeu.'],
 [/^Cartes$/,/acrobatic|oil (and|et|&)? ?water|huile/,'Cartes rouges et noires se séparent toutes seules.'],
 [/^Cartes$/,/\baces?\b|\bas\b/,'Les quatre as se retrouvent ou se rejoignent de façon impossible.'],
 [/^Cartes$/,/levitat|float|flott/,'Une carte flotte ou bouge sans être touchée.'],
 [/^Cartes$/,/triumph/,'Des cartes mélangées à l\'endroit et à l\'envers se remettent en ordre, sauf la carte choisie.'],
 [/^Cartes$/,/monte|bonneteau/,'Le spectateur suit une carte et ne la retrouve jamais.'],
 [/^Cartes$/,/sandwich/,'La carte choisie se retrouve prise entre deux autres.'],
 [/^Cartes$/,/torn|restor|dechir|reconstitu/,'Une carte déchirée redevient entière.'],
 [/^Cartes$/,/rising|carte montante|haunted/,'La carte choisie sort toute seule du jeu.'],
 [/^Cartes$/,/\bhole\b|\btrous?\b/,'Un trou bouge ou disparaît sur une carte.'],
 [/^Cartes$/,/wallet|portefeuille|impossible location/,'La carte signée se retrouve dans un endroit impossible.'],
 [CARTE,/acaan|any card at any number/,'La carte nommée se trouve à la place nommée.'],
 [/^Cartes$/,/colou?r chang|change (de couleur|visuel)|transform|morph|verwandel|verwandl|farbwechsel/,'Une carte se transforme sous les yeux du public.'],
 [/^Cartes$/,/signed|signee/,'La carte signée réapparaît là où personne ne l\'attend.'],
 [/^Cartes$/,/vanish|dispar|verschwind/,'Une carte ou un jeu disparaît, puis revient.'],
 [/^Mentalisme$/,/book ?test/,'Le magicien devine un mot choisi dans un livre.'],
 [/^Mentalisme$/,/drawing|dessin/,'Le magicien reproduit un dessin fait en secret.'],
 [/^Mentalisme$/,/\bpin\b|code/,'Le magicien devine un code gardé en tête.'],
 [/^Mentalisme$/,/peek|impression|ecrit en secret/,'Le magicien connaît ce que le spectateur a écrit en secret.'],
 [CARTE,/predict|predi|vorhersag/,'Le choix du spectateur était prévu dès le début.'],
 [/^Mentalisme$/,/telepath|mind ?read|lecture de pensee|pensee|gedankenles/,'Le magicien devine la pensée d\'un spectateur.'],
 [/^Pièces$/,/matrix|across|assembl|rassembl/,'Des pièces voyagent et se rejoignent au même endroit.'],
 [/^Pièces$/,/bottle|bouteille|durchdring|through|\bthru\b|travers/,'Une pièce traverse un objet solide.'],
 [/^Pièces$/,/bend|bent|tord|plie/,'Une pièce se tord dans la main du spectateur.'],
 [/^Pièces$/,/transpo|chang|transform|copper/,'Une pièce se change en une autre.'],
 [/^Pièces$/,/vanish|verschwind|erschein|dispar|appear|appar/,'Des pièces apparaissent et disparaissent.'],
 [/^Billets$/,/torn|dechir|restor|tear/,'Un billet déchiré redevient entier.'],
 [/^Billets$/,/through|\bthru\b|travers|penetrat/,'Un objet traverse un billet sans l\'abîmer.'],
 [/^Billets$/,/chang|verwandel|transform/,'Des billets ou du papier changent de valeur.'],
 [/^Bagues$/,/\bkeys?\b|\bcles?\b|flight/,'Une bague empruntée disparaît et revient dans un endroit impossible.'],
 [/^Bagues$/,/rope|string|corde|link|lacet/,'Une bague s\'attache ou se détache d\'un lien.'],
 [/^Télékinésie$/,/bend|bent|tord|plie/,'Un objet en métal se tord tout seul.'],
 [/^Télékinésie$/,/mov|boug|deplac/,'Un objet bouge sans être touché.'],
 [/^Lévitation/,/./,'Un objet semble flotter dans les airs.'],
 [/^Cordes/,/rope|corde/,'Une corde est coupée ou nouée, puis redevient intacte.'],
 [/^Cordes/,/silk|foulard/,'Des foulards apparaissent, disparaissent ou changent de couleur.'],
 [/^Feu/,/smoke|fumee/,'De la fumée sort des mains du magicien.'],
 [/^Feu/,/wallet|portefeuille|book|livre/,'L\'objet prend feu quand on l\'ouvre.'],
 [/^Feu/,/./,'Une flamme apparaît dans les mains.'],
 [/^Close-up$/,/rubber ?band|elastique/,'Des élastiques se traversent ou s\'attachent entre eux.'],
 [/^Close-up$/,/sponge|mousse/,'Des objets en mousse voyagent et se multiplient dans la main du spectateur.'],
 [/^Close-up$/,/cups? and balls?|gobelet|chop ?cup/,'Des balles disparaissent et reviennent sous des gobelets.'],
 [/^Close-up$/,/rubik|cube/,'Un cube mélangé se résout d\'un coup.'],
 [/^Scène/,/flower|fleur|bouquet/,'Des fleurs apparaissent d\'un coup.'],
 [/^Scène/,/cane|canne/,'Une canne apparaît ou disparaît dans les mains.'],
 [/^Scène/,/snow|neige/,'De la neige jaillit des mains du magicien.'],
 [/^Scène/,/production|erschein|appear|appar/,'Des objets sortent d\'un endroit montré vide.'],
];
// adresse de la photo chez la boutique : elle est affichée depuis son site, jamais copiée ici
const CDN='https://cdn.shopify.com/s/files/1/0419/0938/7428/',photo=u=>{try{const x=new URL(u);return x.protocol==='https:'&&/(^|\.)(cdn\.shopify\.com|magie-climax\.com|abracadabreizh\.com|magicaplanet\.com|marchanddetrucs\.com|tesmarzauberartikel\.de)$/.test(x.hostname)?x.href.split('?')[0].replace(CDN,'~'):''}catch{return ''}};
const net=s=>' '+norm(texte(s)).replace(/[^a-z0-9]+/g,' ')+' ';
function devine(cat,nom,fiche){const a=net(nom),b=net(fiche),nb=r=>(b.match(new RegExp(r.source,'g'))||[]).length;
 const e=EFFETS.find(([c,r])=>c.test(cat)&&r.test(a))||EFFETS.find(([c,r])=>c.test(cat)&&r.source!=='.'&&nb(r)>1);
 const n=b.match(/ (?:niveau|difficulte|level|difficulty)(?: \w+){0,3}? (debutant|facile|beginner|easy|intermediaire|intermediate|moyen|avance|advanced|expert|confirme) /);
 const niv=!n?'':/deb|fac|beg|easy/.test(n[1])?'Débutant':/int|moy/.test(n[1])?'Intermédiaire':'Avancé';
 const ang=/ (non|pas|not) (\w+ )?(entoure|surrounded) /.test(b)?'f':/ (entoure|surrounded|360 degres|no angles|sans angles?|angle free) /.test(b)?'e':'';
 return [e?'p'+e[2]:'',niv,ang]}
// langue des explications : f vidéo en français, s sous-titres français, d explications en français sans autre précision, a en anglais, o autre langue, '' non précisé
function langue(tags,fiche){const T=norm(tags.join(' | ')),f=norm(texte(String(fiche).replace(/<(br|\/p|\/li|\/div|\/h\d)\b[^>]*>/gi,'. ')));
 if(/\bexp_fr\b/.test(T))return 'f';
 if(/sous[- ]?titr[^.]{0,40}francais/.test(f))return 's';
 if(/\b(pas|non|sans|aucune?)\b[^.]{0,25}(en|in) francais/.test(f))return 'a';
 if(/\b(video|tuto|film)[^.]{0,50}(en|in) francais|(en|in) francais[^.]{0,25}\bvideo/.test(f))return 'f';
 if(/lang_francais/.test(T)||/(explication|instruction|notice|livret|routine)[^.]{0,40}(en|in) francais/.test(f))return 'd';
 if(/lang_(anglais|english)/.test(T)||/(en|in) (anglais|english)\b|english (instructions|explanations?)/.test(f))return 'a';
 if(/lang_\w+/.test(T)||/(en|in) (espagnol|allemand|italien|spanish|german|italian)\b/.test(f))return 'o';
 return ''}
const niveauTag=tags=>{const m=norm(tags.join('|')).match(/lvl_([^|]+)/)?.[1]||'';return !m?'':/facile|debut/.test(m)?'Débutant':/moyen|inter/.test(m)?'Intermédiaire':/diffic|avanc|expert|confirm/.test(m)?'Avancé':''};
// une seule entrée quand seule la couleur ou la taille change
const famille=x=>net(x.nom).replace(/ (red|blue|black|white|green|yellow|gold|silver|rouge|bleue?|noire?|blanc|blanche|verte?|jaune|or|argent|small|medium|large|petit|grand|moyen|modele|\d+ ?(cm|mm|inch))(?= )/g,'').trim()+'|'+norm(x.crea);
// « Nom by Créateur » ou « Nom – Créateur »
function decoupe(t,vendeur=''){t=texte(t).replace(/\s*\|\s*/g,' ').replace(/\s*[-–]?\s*\b(mixed media|video|ebook|instant)?\s*downloads?\b/gi,'').replace(/\s[-–]\s*$/,'').replace(/\s*\((gimmicks?|dvd|with|avec)[^)]*\)/gi,'').replace(/\s[-–]\s*(trick|dvd|book)\s*$/i,'');
 let m=t.match(/^(.+?)\s+by\s+(.+)$/i)||t.match(/^(.+)\s[–—]\s(.+)$/);
 let nom=m?m[1]:t,crea=m?m[2]:/^(-|magic dream|murphy'?s magic|penguin magic|divers)?$/i.test(vendeur)?'':vendeur;
 if((nom.match(/\(/g)||[]).length>(nom.match(/\)/g)||[]).length)nom=nom.trim()+')';
 return [nom.trim().slice(0,110),texte(crea).replace(/\s[-–]\s.*$/,'').trim().slice(0,60)]}
async function appel(b,chemin){
 const url=(test?`${test}/${b.p}`:b.base)+chemin;
 for(let i=0;i<4;i++){
  const c=new AbortController(),h=setTimeout(()=>c.abort(),60000);
  try{const r=await fetch(url,{headers:{'user-agent':AGENT,accept:'application/json','accept-language':'fr-BE,fr;q=0.9',...(b.type==='shopify'?{cookie:'localization=FR; cart_currency=EUR'}:{})},signal:c.signal});
   if(r.ok)return {j:await r.json(),t:+r.headers.get('x-wp-totalpages')||0};
   if([401,403,404].includes(r.status))throw Object.assign(new Error('refus '+r.status),{stop:true});
   throw new Error('réponse '+r.status);
  }catch(e){if(e.stop||i===3)throw e;await dors(PAUSE*2**(i+1))}finally{clearTimeout(h)}
 }}
// respecte robots.txt : arrêt si le chemin est interdit à tous les robots
async function permis(b,chemin,essai=0){
 try{const r=await fetch((test?`${test}/${b.p}`:b.base)+'/robots.txt',{headers:{'user-agent':AGENT}});if(!r.ok)return r.status<500;
  let tous=false,suite=false;const regles=[];for(const l of (await r.text()).split('\n')){const m=l.replace(/#.*/,'').match(/^\s*([a-z-]+)\s*:\s*(.*?)\s*$/i);if(!m)continue;const k=m[1].toLowerCase();
   if(k==='user-agent'){tous=(suite&&tous)||m[2]==='*';suite=true}else{suite=false;if(tous&&(k==='disallow'||k==='allow')&&m[2])regles.push([k,m[2]])}}
  const ok=v=>new RegExp('^'+v.replace(/[.+?^{}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*').replace(/\\?\$$/,'$')).test(chemin);
  const m=regles.filter(x=>ok(x[1])).sort((a,b)=>b[1].length-a[1].length||(a[0]==='allow'?-1:1))[0];return !m||m[0]==='allow';
 }catch{if(essai<3){await dors(test?5:20000*(essai+1));return permis(b,chemin,essai+1)}return false}}
async function pageHtml(b,chemin){
 for(let i=0;i<4;i++){const c=new AbortController(),h=setTimeout(()=>c.abort(),45000);
  try{const r=await fetch((test?`${test}/${b.p}`:b.base)+chemin,{headers:{'user-agent':AGENT,accept:'text/html'},signal:c.signal});
   if(!r.ok)throw Object.assign(new Error('refus '+r.status),{stop:r.status<500&&r.status!==429});
   const o=Buffer.from(await r.arrayBuffer()),cs=(r.headers.get('content-type')||'').match(/charset=([\w-]+)/i)?.[1]||o.toString('latin1').match(/<meta[^>]+charset=["']?([\w-]+)/i)?.[1]||'utf-8';
   return new TextDecoder(cs).decode(o);
  }catch(e){if(e.stop||i===3)throw e;await dors(test?5:15000*(i+1))}finally{clearTimeout(h)}}}
// lit une page de liste : un bloc va du premier lien d'un produit jusqu'au produit suivant
function blocs(b,html){
 html=html.replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>|<!--[\s\S]*?-->/gi,' ');
 const r=new RegExp(`href=["']${b.lien.source}[^"']*["']`,'gi'),pos=[];let m;while(m=r.exec(html)){const d=html.lastIndexOf('<',m.index);if(!pos.length||pos.at(-1)[1]!==m[1])pos.push([d,m[1]])}
 return pos.map(([d,l],i)=>{const h=html.slice(d,Math.min(pos[i+1]?.[0]??html.length,d+6000)),noms=[];
  for(const a of h.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi))if(b.lien.test(a[1])&&a[1].includes(l)){const t=texte(a[2])||(b.p==='z'?texte(a[1].match(/title="([^"]*)"/)?.[1]):'');if(t)noms.push(t)}
  const tt=texte(h.replace(/<[^>]*>/g,' ')).replace(/&euro;|&#8364;/g,'€'),pm=[...tt.matchAll(b.p==='g'?/(?<![\d.,])(\d+(?:[.,]\d{1,2})?)\s*€/g:/(?<![\d.,])(\d{1,3}(?:[ .]\d{3})+(?:,\d{1,2})?|\d+(?:[.,]\d{1,2})?)\s*€/g)],
   px=pm.filter(x=>x.index-pm[0].index<40).map(x=>+x[1].replace(/ |\.(?=\d{3})/g,'').replace(',','.')).filter(x=>x>0); // le prix, et l'ancien prix juste à côté
  const im=[...h.matchAll(/<img\b[^>]*?\b(?:data-srcset|srcset|data-src|src)=["']([^"']+)["']/gi)].map(x=>x[1].split(/[\s,]/)[0]).find(x=>/images\/prod(uits)?\/|media\/image\//.test(x));
  const cr=b.p==='g'?texte(h.match(/<a\b[^>]*href=["'][^"']*\/?m\d+_[^"']*["'][^>]*>([\s\S]*?)<\/a>/i)?.[1]).replace(/^\(|\)$/g,''):'';
  return {l,nom:noms.filter(x=>!/^(voir|details|detail|détail|acheter|ajouter|en savoir)/i.test(x)).sort((x,y)=>x.length-y.length).at(-1)||'',prix:px.length?Math.min(...px):0,img:im?new URL(im,b.base+'/').href:'',cr,r:/rupture|épuisé|indisponible|ausverkauft|nicht verfügbar/i.test(tt),tt}})}
// Tesmar : « Name by Créateur, Beschreibung » ; on garde le nom et le créateur
const propreDE=t=>t.replace(/^.{2,40}? presents? /i,'').replace(/( playing cards)\b.*$/i,'$1').replace(/\s[-–]\s*(zauber|karten|münz|trick)\S*.*$/i,'').replace(/\bvon\b/,'by').replace(/^((?:(?! by ).)+?),? \S*(zaubertrick|kartentrick|kartenspiel|zauberbuch|münztrick)\S*.*$/i,'$1');
async function collecteHtml(b){
 const vus2=new Map();let lues=0;
 for(const g of b.listes){let vide=0;for(const ch of g.pages){
  if(tard(b)){console.log(`${b.nom} : temps écoulé`);break}
  if(!await permisCache(b,ch))throw new Error('robots.txt interdit la lecture, ou ne répond pas');
  let html;try{html=await pageHtml(b,ch)}catch(e){console.log(`${b.nom} ${ch} : ${e.message}`);await dors(b.pause||PAUSE);if(g.neuf&&++vide<3)continue;break}
  lues++;let n=0,sans=0;for(const x of blocs(b,html)){const k=cle(b.p+':'+x.l);if(!x.nom||!x.prix){sans++;continue}if(vus2.has(k))continue;n++;
   const seg=x.l.split('/').pop().replace(/\.html$/,''),sn=norm(x.nom).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');let [nom,crea]=decoupe(b.p==='z'?propreDE(x.nom):x.nom);if(b.p==='z')crea=crea.split(/,| & | and | und /)[0].trim();
   if(x.cr)crea=x.cr;else if(b.p==='t'&&!crea&&seg.endsWith('-'+sn)){const a=seg.slice(0,-sn.length-1);if(!/\d/.test(a)&&a.split('-').length<=4)crea=a.split('-').map(w=>w[0]?.toUpperCase()+w.slice(1)).join(' ')}
   const num=b.p==='g'&&x.l.match(/^tour-magie_\d+_(\d+)_/)?.[1];
   vus2.set(k,{nom,crea,prix:x.prix,lien:b.p+':'+x.l,o:x.r?'r':'',rayons:num?RAYG[num]||'':b.p==='z'?x.nom+(/zauberbuecher/.test(ch)?' livre':''):x.l.replace(/[-/]/g,' '),le:'',nv:!!g.neuf||g.pages.indexOf(ch)<(g.premieres||0),vf:b.p==='z'?'':langue([],x.tt),fiche:x.tt,img:photo(x.img)})}
  console.log(`${b.nom} ${ch} : ${n} nouveaux articles, ${sans} illisibles, ${html.length} caractères`);
  if(!n&&(!g.neuf||++vide>=3))break;await dors(test?PAUSE:Math.max(PAUSE,b.pause||0))}}
 if(!vus2.size)throw new Error('aucun article reconnu');b.partiel=true;return [...vus2.values()]}
const rob=new Map();async function permisCache(b,ch){const k=b.p+ch.replace(/\d+/g,'#');if(!rob.has(k))rob.set(k,await permis(b,ch));return rob.get(k)}
async function collecte(b){
 if(b.type==='html')return collecteHtml(b);
 if(b.rayons){const tout=new Map();let ok=0;for(const r of b.rayons)try{if(tard(b)){b.partiel=true;break}for(const x of await collecte({...b,rayons:null,mere:b,chemin:`/collections/${r}/products.json`}))if(!tout.has(x.lien))tout.set(x.lien,x);ok++}catch(e){console.log(`${b.nom}, rayon ${r} : ${e.message}`);b.partiel=true}
  if(!ok)throw new Error('aucun rayon lisible');return [...tout.values()]}
 const out=[];
 for(let p=1;p<=MAX;p++){
  const chemin=b.type==='shopify'?`${b.chemin}?limit=250&page=${p}`:`/wp-json/wc/store/v1/products?per_page=100&page=${p}&orderby=date&order=desc`;
  if(p===1&&!await permis(b,chemin))throw new Error('robots.txt interdit la lecture, ou ne répond pas');
  const {j,t}=await appel(b,chemin);const l=b.type==='shopify'?j.products:j;if(!Array.isArray(l))throw new Error('format inattendu');
  for(const x of l){
   if(b.type==='shopify'){const prix=x.variants.map(v=>+v.price).filter(v=>v>=0),mi=Math.min(...prix);if(!prix.length)continue;
    const [nom,crea]=decoupe(x.title,x.vendor);out.push({nom,crea,prix:mi,lien:'n:'+x.handle,o:(x.variants.some(v=>v.available)?'':'r')+(Math.max(...prix)>mi?'d':''),rayons:[x.product_type,...(x.tags||[])].join(' '),le:(x.published_at||'').slice(0,10),vf:langue(x.tags||[],x.body_html),nt:niveauTag(x.tags||[]),fiche:x.body_html||'',img:photo(x.images?.[0]?.src)})}
   else{const pr=x.prices||{},prix=+(pr.price_range?.min_amount??pr.price)/10**(pr.currency_minor_unit??2),slug=decodeURIComponent((x.permalink||'').split('?')[0].replace(/\/$/,'').split('/').pop());if(!(prix>0)||!slug||(pr.currency_code&&pr.currency_code!=='EUR'))continue;
    const [nom,crea]=decoupe(x.name);out.push({nom,crea,prix,lien:b.p+':'+slug,o:(x.is_in_stock===false?'r':'')+(pr.price_range?'d':''),rayons:(x.categories||[]).map(c=>texte(c.name)).join(' '),le:'',vf:langue([],(x.short_description||'')+'. '+(x.description||'')),fiche:(x.short_description||'')+' '+(x.description||''),img:photo(x.images?.[0]?.thumbnail||x.images?.[0]?.src)})}
  }
  console.log(`${b.nom} : page ${p}, ${out.length} articles`);
  if(tard(b)){(b.mere||b).partiel=true;console.log(`${b.nom} : temps écoulé, la suite au prochain passage`);break}
  if(!l.length||(t?p>=t:l.length<(b.type==='shopify'?250:100)))break;await dors(PAUSE)}
 return out}
const base=new Map();for(const c in TOURS)for(const l of TOURS[c].split('\n')){const f=l.split('|');if(f[3])base.set(cle(f[3]),{lien:f[3],prix:+f[2],o:f[4]||''})}
for(const a of MAJ.ajouts||[])base.set(cle(a.lien),{lien:a.lien,prix:a.prix,o:a.o||''});
const vus=new Map((AV.lignes||[]).map(l=>[l[4],l])),lignes=new Map(),prix={...AV.prix},ep=new Set([...(MAJ.epuises||[]),...(AV.epuises||[])]),di=new Set([...(MAJ.disponibles||[]),...(AV.disponibles||[])]);
const baisses={...AV.baisses},recents=j=>(Date.now()-new Date(j))/864e5<30;for(const k in baisses)if(!recents(baisses[k][1]))delete baisses[k];
const bouge=(lien,a,n)=>{if(n<a*.97)baisses[lien]=[baisses[lien]?.[0]>a?baisses[lien][0]:a,jour];else if(n>a+.004)delete baisses[lien]};
const dates={...AV.dates},images={...AV.images},vf={...AV.vf},niv={...AV.niv},rapport=[];let reussites=0;
const SEULES=(process.env.BOUTIQUES||'').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean);
const actives=BOUTIQUES.filter(b=>!SEULES.length||SEULES.includes(b.nom.toLowerCase()));
for(const b of actives){b.debut=Date.now();b.lecture=collecte(b);b.lecture.catch(()=>{})} // toutes les boutiques en même temps, une demande à la fois chacune
for(const b of BOUTIQUES){
 const avant=[...vus.values()].filter(l=>l[4][0]===b.p);
 if(SEULES.length&&!SEULES.includes(b.nom.toLowerCase())){for(const l of avant)lignes.set(l[4],l);continue}
 try{const l=await b.lecture;if(b.type!=='html'&&!b.partiel&&l.length<Math.max(1,avant.length*.5))throw new Error(`seulement ${l.length} articles, anciennes données gardées`);
  // contrôle de la monnaie : une boutique peut convertir ses prix selon le pays du robot
  const rap=l.map(x=>{const d=base.get(cle(x.lien));return d&&d.prix>5?x.prix/d.prix:0}).filter(Boolean).sort((x,y)=>x-y),med=rap.length>=30?rap[rap.length>>1]:1;
  if(Math.abs(med-1)>.02){const exact=rap.filter(x=>Math.abs(x/med-1)<.004).length/rap.length;if(exact<.4)throw new Error('prix incohérents, anciennes données gardées');
   console.log(`${b.nom} : prix reçus dans une autre monnaie, ramenés en euros (rapport ${med.toFixed(4)})`);for(const x of l)x.prix=Math.round(x.prix/med*10)/10}
  let neufs=0;reussites++;const fam=new Set();
  for(const x of l){const k=cle(x.lien),d=base.get(k);
   if(x.img)images[k]=x.img;
   if(d){if(x.vf)vf[d.lien]=x.vf;else delete vf[d.lien];if(x.nt)niv[d.lien]=x.nt;if(x.le)dates[d.lien]=x.le;if(AV.date&&!AV.ancien)bouge(d.lien,AV.prix?.[d.lien]??d.prix,x.prix);if(Math.abs(x.prix-d.prix)>.004)prix[d.lien]=x.prix;else delete prix[d.lien];const r=x.o.includes('r');ep.delete(d.lien);di.delete(d.lien);if(r&&!d.o.includes('r'))ep.add(d.lien);if(!r&&d.o.includes('r'))di.add(d.lien);continue}
   const cat=classe(x.nom,x.rayons+' '+(/(dvd|download|book|livre)(-|$)/.test(x.lien)?'dvd':''),x.fiche);if(!cat||!TOURS[cat]||!x.nom)continue;const anc=vus.get(x.lien);if(!anc&&cat==='Livres et vidéos'&&x.le&&x.le<'2024')continue;const fa=famille(x);if(fam.has(fa))continue;fam.add(fa);if(!anc)neufs++;else if(!AV.ancien)bouge(x.lien,anc[3],x.prix);
   
   lignes.set(x.lien,[cat,x.nom,x.crea,x.prix,x.lien,x.o,x.le||anc?.[6]||((b.type==='html'?x.nv:avant.length)?jour:'2020-01-01'),...devine(cat,x.nom,x.fiche).map((v,i)=>i===1?x.nt||v:v),x.vf||''])}
  if(b.partiel)for(const l of avant)if(!lignes.has(l[4]))lignes.set(l[4],l);
  rapport.push(`${b.nom} : ${l.length} articles lus, ${neufs} ajoutés`);
 }catch(e){for(const l of avant)lignes.set(l[4],l);rapport.push(`${b.nom} : échec (${e.message}), anciennes données gardées`)}
}
console.log(rapport.join('\n'));
if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,rapport.map(l=>'- '+l).join('\n')+'\n');
if(!reussites){console.error('Aucune boutique lue : rien n\'est modifié.');process.exit(1)}
nettoie([...lignes.values()],Object.values(TOURS).flatMap(t=>t.split('\n').map(l=>l.split('|')[1])));
const J=JSON.stringify,s=`// Écrit par collecte.mjs. Ne pas modifier à la main.\n// lignes : [catégorie, nom, créateur ou marque, prix, lien, options, date, effet probable, niveau, angle, langue des explications (f, s, d, a)]\nconst AUTO={\n"v":2,\n"date":${J(jour)},\n"prix":${J(prix)},\n"epuises":${J([...ep])},\n"disponibles":${J([...di])},\n"baisses":${J(baisses)},\n"dates":${J(dates)},\n"vf":${J(vf)},\n"niv":${J(niv)},\n"images":${J(images)},\n"lignes":[\n${[...lignes.values()].map(l=>J(l)).join(',\n')}\n]};\n`;
fs.writeFileSync('auto.js.tmp',s);fs.renameSync('auto.js.tmp','auto.js');console.log(lignes.size+' articles ajoutés au catalogue de base');
