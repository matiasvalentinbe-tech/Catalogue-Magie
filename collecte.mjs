// Robot du catalogue : lit les catalogues publics des boutiques et écrit auto.js.
// Il ne garde que des faits (nom, marque, prix, stock, lien). Il ne copie ni textes, ni photos.
import fs from 'node:fs';
const test=process.env.BASE_TEST||'';                       // sert seulement aux essais
const PAUSE=+(process.env.PAUSE_MS||2000),MAX=+(process.env.MAX_PAGES||200);
const AGENT='CatalogueMagiePersonnel/1.0 (mise a jour hebdomadaire)';
const BOUTIQUES=[
 {nom:'Magic Dream',type:'shopify',p:'n',base:'https://magicdream.fr',rayons:['tours-de-magie','cartes','mentalisme','pieces','billets','street-magic','digital','halloween']},
 {nom:'Climax',type:'woo',p:'k',base:'https://magie-climax.com'},
 {nom:'Abracadabreizh',type:'woo',p:'a',base:'https://abracadabreizh.com'},
];
const dors=ms=>new Promise(r=>setTimeout(r,ms));
const lis=(f,v)=>{try{return new Function(fs.readFileSync(f,'utf8')+`;return typeof ${v}==='undefined'?{}:${v}`)()}catch{return {}}};
const TOURS=lis('tours.js','TOURS'),MAJ=lis('semaine.js','MAJ'),AV=lis('auto.js','AUTO');
const jour=new Date().toISOString().slice(0,10);
const cle=u=>/^[cmpn]:/.test(u)?'n:'+u.slice(2):u;
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const texte=s=>String(s??'').replace(/<[^>]*>/g,'').replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi,(_,n)=>String.fromCodePoint(parseInt(n,16))).replace(/&(amp|quot|lt|gt|nbsp|apos);/g,(_,n)=>({amp:'&',quot:'"',lt:'<',gt:'>',nbsp:' ',apos:"'"}[n])).replace(/[\r\n|`\\]|\$\{/g,' ').replace(/\s+/g,' ').trim();
// catégorie d'après les mots du nom et les rayons de la boutique ; la première règle gagne
const REGLES=[
 [null,/puzzle|jigsaw|congres|full pass|t ?shirt|\bmug\b|gift ?card|carte cadeau|bon d achat|poster|stage de magie|casse tete|\bdoves?\b|colombe|rabbit box|farces?\b|\bgag\b|\bprank|shock(ing)? (pen|lighter|slot)|whoopee|fart|coffret|starter|magic set\b|beginner|debutant|mallette de \d|\d+ tours\b/],
 ['Jeux marqués et de collection',/playing cards|jeux? de cartes de collection|cartes collection|marked deck|jeu marque|cardistry|tally ho|limited edition.*(deck|cards)/],
 ['Livres et vidéos',/\blivres?\b|\bbooks?\b(?! ?test)|\bdvds?\b|ebook|video download|download|telechargement|lecture|conference|volume \d|vol \d/],
 ['Accessoires',/recharge|refill|thumb tip|faux pouce|\bfp\b|close up pad|tapis|squeaker|couineur|fanning|invisible thread|elastic thread|card guard|carry|wax\b|cire|aimant|magnet(s|ic ring)|shell\b|coquille|consommable|ballooning|balloons? (pack|bag)|qualatex|sempertex|rope \(|silk \d|foulard \d|sponge balls? /],
 ['Évasion',/escape(?! room)|menott|handcuff|straitjacket|camisole|chaines? houdini/],
 ['Grandes illusions',/grandes? illusions?|illusion plans|guillotine|sword (box|thru)|asrah/],
 ['Halloween et frissons',/halloween|zombie|ghost|voodoo|vaudou|haunted|spirit|skull|horror/],
 ['Numérique',/\bapp\b|application|iphone|\bios\b|android|numerique|digital|peeksmith|bluetooth/],
 ['Mentalisme',/mental|predict|predi|\besp\b|book ?test|mind|telepath|psychic|peek|\btarot|clairvoy|billet knife|nail writer|swami/],
 ['Télékinésie',/bend(ing|er)?\b|telekin|\bpk\b|spoon|cuillere/],
 ['Lévitation et fil invisible',/levit|floating|flottant|volant|\bitr\b|loops|gravity/],
 ['Feu et fumée',/\bfire\b|\bfeu\b|flash (?!card|drive)|smoke|fumee|flame|flamme|burn/],
 ['Liquides et verres',/bottle|bouteille|liquid|liquide|\bwine\b|\bvin\b|glass\b|\bverre|\bmilk|\bdrink|\bwater\b/],
 ['Cordes et foulards',/\brope|corde|silk|foulard|hank/],
 ['Bagues',/\brings? (flight|to|on|thru)|\bbague|finger ring|ring trick/],
 ['Billets',/\bbills?\b|billet|money|cash|banknote/],
 ['Pièces',/\bcoins?\b|\bpieces?\b|dollar|okito|tango|copper|centavo|\bpenny/],
 ['Enfants',/enfant|\bkids?\b|children|coloring|clown|teddy|santa|noel|christmas|bunny|comedy prop/],
 ['Cartes',/\bcards?\b|\bcartes?\b|deck|bicycle|\baces?\b|monte|poker|gaff|kings?\b|queens?\b|triumph|acaan|joker/],
 ['Scène et salon',/stage|scene|salon|parlor|parlour|production|appearing|cane\b|canne|wand|baguette|die box|jumbo|flower|fleur/],
 ['Close-up',/./]];
const classe=(nom,rayons)=>{const a=' '+norm(nom).replace(/[^a-z0-9]+/g,' ')+' ',b=' '+norm(rayons).replace(/[^a-z0-9]+/g,' ')+' ';
 const x=REGLES.find(([c,r])=>c!=='Close-up'&&r.test(a))||REGLES.find(([,r])=>r.test(b));return x[0]};
// effet probable : phrase écrite pour ce catalogue, choisie d'après les mots de la fiche (deux mentions, ou une dans le nom)
const CARTE=/^(Cartes|Mentalisme)$/,EFFETS=[
 [/^Cartes$/,/triumph/,'Des cartes mélangées à l\'endroit et à l\'envers se remettent en ordre, sauf la carte choisie.'],
 [/^Cartes$/,/monte|bonneteau/,'Le spectateur suit une carte et ne la retrouve jamais.'],
 [/^Cartes$/,/sandwich/,'La carte choisie se retrouve prise entre deux autres.'],
 [/^Cartes$/,/torn|restor|dechir|reconstitu/,'Une carte déchirée redevient entière.'],
 [/^Cartes$/,/rising|carte montante|haunted/,'La carte choisie sort toute seule du jeu.'],
 [/^Cartes$/,/\bhole\b|\btrous?\b/,'Un trou bouge ou disparaît sur une carte.'],
 [/^Cartes$/,/wallet|portefeuille|impossible location/,'La carte signée se retrouve dans un endroit impossible.'],
 [CARTE,/acaan|any card at any number/,'La carte nommée se trouve à la place nommée.'],
 [/^Cartes$/,/colou?r chang|change (de couleur|visuel)|transform|morph/,'Une carte se transforme sous les yeux du public.'],
 [/^Cartes$/,/vanish|dispar/,'Une carte ou un jeu disparaît, puis revient.'],
 [/^Mentalisme$/,/book ?test/,'Le magicien devine un mot choisi dans un livre.'],
 [/^Mentalisme$/,/drawing|dessin/,'Le magicien reproduit un dessin fait en secret.'],
 [/^Mentalisme$/,/\bpin\b|code/,'Le magicien devine un code gardé en tête.'],
 [/^Mentalisme$/,/peek|impression|ecrit en secret/,'Le magicien connaît ce que le spectateur a écrit en secret.'],
 [CARTE,/predict|predi/,'Le choix du spectateur était prévu dès le début.'],
 [/^Mentalisme$/,/telepath|mind ?read|lecture de pensee|pensee/,'Le magicien devine la pensée d\'un spectateur.'],
 [/^Pièces$/,/matrix|across|assembl|rassembl/,'Des pièces voyagent et se rejoignent au même endroit.'],
 [/^Pièces$/,/bottle|bouteille|through|\bthru\b|travers/,'Une pièce traverse un objet solide.'],
 [/^Pièces$/,/bend|bent|tord|plie/,'Une pièce se tord dans la main du spectateur.'],
 [/^Pièces$/,/transpo|chang|transform|copper/,'Une pièce se change en une autre.'],
 [/^Pièces$/,/vanish|dispar|appear|appar/,'Des pièces apparaissent et disparaissent.'],
 [/^Billets$/,/torn|dechir|restor|tear/,'Un billet déchiré redevient entier.'],
 [/^Billets$/,/through|\bthru\b|travers|penetrat/,'Un objet traverse un billet sans l\'abîmer.'],
 [/^Billets$/,/chang|transform/,'Des billets ou du papier changent de valeur.'],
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
 [/^Scène/,/production|appear|appar/,'Des objets sortent d\'un endroit montré vide.'],
];
const net=s=>' '+norm(texte(s)).replace(/[^a-z0-9]+/g,' ')+' ';
function devine(cat,nom,fiche){const a=net(nom),b=net(fiche),nb=r=>(b.match(new RegExp(r.source,'g'))||[]).length;
 const e=EFFETS.find(([c,r])=>c.test(cat)&&r.test(a))||EFFETS.find(([c,r])=>c.test(cat)&&r.source!=='.'&&nb(r)>1);
 const n=b.match(/ (?:niveau|difficulte|level|difficulty)(?: \w+){0,3}? (debutant|facile|beginner|easy|intermediaire|intermediate|moyen|avance|advanced|expert|confirme) /);
 const niv=!n?'':/deb|fac|beg|easy/.test(n[1])?'Débutant':/int|moy/.test(n[1])?'Intermédiaire':'Avancé';
 const ang=/ (non|pas|not) (\w+ )?(entoure|surrounded) /.test(b)?'f':/ (entoure|surrounded|360 degres|no angles|sans angles?|angle free) /.test(b)?'e':'';
 return [e?'p'+e[2]:'',niv,ang]}
// une seule entrée quand seule la couleur ou la taille change
const famille=x=>net(x.nom).replace(/ (red|blue|black|white|green|yellow|gold|silver|rouge|bleue?|noire?|blanc|blanche|verte?|jaune|or|argent|small|medium|large|petit|grand|moyen|modele|\d+ ?(cm|mm|inch))(?= )/g,'').trim()+'|'+norm(x.crea);
// « Nom by Créateur » ou « Nom – Créateur »
function decoupe(t,vendeur=''){t=texte(t).replace(/\s*\|\s*/g,' ').replace(/\s*\((gimmicks?|dvd|with|avec)[^)]*\)/gi,'').replace(/\s[-–]\s*(trick|dvd|book)\s*$/i,'');
 let m=t.match(/^(.+?)\s+by\s+(.+)$/i)||t.match(/^(.+)\s[–—]\s(.+)$/);
 let nom=m?m[1]:t,crea=m?m[2]:/^(-|magic dream|murphy'?s magic|penguin magic|divers)?$/i.test(vendeur)?'':vendeur;
 return [nom.trim().slice(0,110),crea.replace(/\s[-–]\s.*$/,'').trim().slice(0,60)]}
async function appel(b,chemin){
 const url=(test?`${test}/${b.p}`:b.base)+chemin;
 for(let i=0;i<4;i++){
  const c=new AbortController(),h=setTimeout(()=>c.abort(),45000);
  try{const r=await fetch(url,{headers:{'user-agent':AGENT,accept:'application/json'},signal:c.signal});
   if(r.ok)return {j:await r.json(),t:+r.headers.get('x-wp-totalpages')||0};
   if([401,403,404].includes(r.status))throw Object.assign(new Error('refus '+r.status),{stop:true});
   throw new Error('réponse '+r.status);
  }catch(e){if(e.stop||i===3)throw e;await dors(PAUSE*2**(i+1))}finally{clearTimeout(h)}
 }}
// respecte robots.txt : arrêt si le chemin est interdit à tous les robots
async function permis(b,chemin){
 try{const r=await fetch((test?`${test}/${b.p}`:b.base)+'/robots.txt',{headers:{'user-agent':AGENT}});if(!r.ok)return r.status<500;
  let tous=false,suite=false;const regles=[];for(const l of (await r.text()).split('\n')){const m=l.replace(/#.*/,'').match(/^\s*([a-z-]+)\s*:\s*(.*?)\s*$/i);if(!m)continue;const k=m[1].toLowerCase();
   if(k==='user-agent'){tous=(suite&&tous)||m[2]==='*';suite=true}else{suite=false;if(tous&&(k==='disallow'||k==='allow')&&m[2])regles.push([k,m[2]])}}
  const ok=v=>new RegExp('^'+v.replace(/[.+?^{}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*').replace(/\\?\$$/,'$')).test(chemin);
  const m=regles.filter(x=>ok(x[1])).sort((a,b)=>b[1].length-a[1].length||(a[0]==='allow'?-1:1))[0];return !m||m[0]==='allow';
 }catch{return false}}
async function collecte(b){
 if(b.rayons){const tout=new Map();let ok=0;for(const r of b.rayons)try{for(const x of await collecte({...b,rayons:null,chemin:`/collections/${r}/products.json`}))if(!tout.has(x.lien))tout.set(x.lien,x);ok++}catch(e){console.log(`${b.nom}, rayon ${r} : ${e.message}`);b.partiel=true}
  if(!ok)throw new Error('aucun rayon lisible');return [...tout.values()]}
 const out=[];
 for(let p=1;p<=MAX;p++){
  const chemin=b.type==='shopify'?`${b.chemin}?limit=250&page=${p}`:`/wp-json/wc/store/v1/products?per_page=100&page=${p}&orderby=date&order=desc`;
  if(p===1&&!await permis(b,chemin))throw new Error('robots.txt interdit la lecture, ou ne répond pas');
  const {j,t}=await appel(b,chemin);const l=b.type==='shopify'?j.products:j;if(!Array.isArray(l))throw new Error('format inattendu');
  for(const x of l){
   if(b.type==='shopify'){const prix=x.variants.map(v=>+v.price).filter(v=>v>=0),mi=Math.min(...prix);if(!prix.length)continue;
    const [nom,crea]=decoupe(x.title,x.vendor);out.push({nom,crea,prix:mi,lien:'n:'+x.handle,o:(x.variants.some(v=>v.available)?'':'r')+(Math.max(...prix)>mi?'d':''),rayons:[x.product_type,...(x.tags||[])].join(' '),le:(x.published_at||'').slice(0,10),fiche:x.body_html||''})}
   else{const pr=x.prices||{},prix=+(pr.price_range?.min_amount??pr.price)/10**(pr.currency_minor_unit??2),slug=decodeURIComponent((x.permalink||'').split('?')[0].replace(/\/$/,'').split('/').pop());if(!(prix>0)||!slug||(pr.currency_code&&pr.currency_code!=='EUR'))continue;
    const [nom,crea]=decoupe(x.name);out.push({nom,crea,prix,lien:b.p+':'+slug,o:(x.is_in_stock===false?'r':'')+(pr.price_range?'d':''),rayons:(x.categories||[]).map(c=>texte(c.name)).join(' '),le:'',fiche:(x.short_description||'')+' '+(x.description||'')})}
  }
  console.log(`${b.nom} : page ${p}, ${out.length} articles`);
  if(!l.length||(t?p>=t:l.length<(b.type==='shopify'?250:100)))break;await dors(PAUSE)}
 return out}
const base=new Map();for(const c in TOURS)for(const l of TOURS[c].split('\n')){const f=l.split('|');if(f[3])base.set(cle(f[3]),{lien:f[3],prix:+f[2],o:f[4]||''})}
for(const a of MAJ.ajouts||[])base.set(cle(a.lien),{lien:a.lien,prix:a.prix,o:a.o||''});
const vus=new Map((AV.lignes||[]).map(l=>[l[4],l])),lignes=new Map(),prix={...AV.prix},ep=new Set([...(MAJ.epuises||[]),...(AV.epuises||[])]),di=new Set([...(MAJ.disponibles||[]),...(AV.disponibles||[])]);
const baisses={...AV.baisses},recents=j=>(Date.now()-new Date(j))/864e5<30;for(const k in baisses)if(!recents(baisses[k][1]))delete baisses[k];
const bouge=(lien,a,n)=>{if(n<a-.004)baisses[lien]=[baisses[lien]?.[0]>a?baisses[lien][0]:a,jour];else if(n>a+.004)delete baisses[lien]};
const dates={...AV.dates},rapport=[];let reussites=0;
for(const b of BOUTIQUES){
 const avant=[...vus.values()].filter(l=>l[4][0]===b.p);
 try{const l=await collecte(b);if(l.length<Math.max(1,avant.length*.5))throw new Error(`seulement ${l.length} articles, anciennes données gardées`);
  let neufs=0;reussites++;const fam=new Set();
  for(const x of l){const k=cle(x.lien),d=base.get(k);
   if(d){if(x.le)dates[d.lien]=x.le;if(AV.date)bouge(d.lien,AV.prix?.[d.lien]??d.prix,x.prix);if(Math.abs(x.prix-d.prix)>.004)prix[d.lien]=x.prix;else delete prix[d.lien];const r=x.o.includes('r');ep.delete(d.lien);di.delete(d.lien);if(r&&!d.o.includes('r'))ep.add(d.lien);if(!r&&d.o.includes('r'))di.add(d.lien);continue}
   const cat=classe(x.nom,x.rayons);if(!cat||!TOURS[cat]||!x.nom)continue;const anc=vus.get(x.lien);const fa=famille(x);if(fam.has(fa))continue;fam.add(fa);if(!anc)neufs++;else bouge(x.lien,anc[3],x.prix);
   
   lignes.set(x.lien,[cat,x.nom,x.crea,x.prix,x.lien,x.o,x.le||anc?.[6]||(avant.length?jour:'2020-01-01'),...devine(cat,x.nom,x.fiche)])}
  if(b.partiel)for(const l of avant)if(!lignes.has(l[4]))lignes.set(l[4],l);
  rapport.push(`${b.nom} : ${l.length} articles lus, ${neufs} ajoutés`);
 }catch(e){for(const l of avant)lignes.set(l[4],l);rapport.push(`${b.nom} : échec (${e.message}), anciennes données gardées`)}
}
console.log(rapport.join('\n'));
if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,rapport.map(l=>'- '+l).join('\n')+'\n');
if(!reussites){console.error('Aucune boutique lue : rien n\'est modifié.');process.exit(1)}
const J=JSON.stringify,s=`// Écrit par collecte.mjs. Ne pas modifier à la main.\n// lignes : [catégorie, nom, créateur ou marque, prix, lien, options, date, effet probable, niveau, angle]\nconst AUTO={\n"date":${J(jour)},\n"prix":${J(prix)},\n"epuises":${J([...ep])},\n"disponibles":${J([...di])},\n"baisses":${J(baisses)},\n"dates":${J(dates)},\n"lignes":[\n${[...lignes.values()].map(l=>J(l)).join(',\n')}\n]};\n`;
fs.writeFileSync('auto.js.tmp',s);fs.renameSync('auto.js.tmp','auto.js');console.log(lignes.size+' articles ajoutés au catalogue de base');
