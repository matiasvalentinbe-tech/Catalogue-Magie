// Nettoie les noms de Tesmar : la boutique colle une description en allemand derrière le nom et le créateur
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const DE=/[äöüß]|^(verwandelt|verschwindet|erscheint|sich|mit|für|fuer|und|oder|der|die|das|dem|den|zum|zur|aus|ein|eine|einer|einem|ohne|durch|zwei|drei|vier|kleine?s?r?|große?s?r?|rot|blau|schwarz|gelb|weiss|grau|zauber\S*|trick\w*karten\S*|karten?\S*|karte|spezieller|spezial\S*|münz\S*|leere|unsichtbar\S*|vorhersage\S*|seil\S*|tuch|tücher|flasche\S*|kinder\S*|stück|stücke?|set mit|jetzt|neue?s?r?|englische?s?r?|deutsche?s?r?|poker|spielkarten|schweb\S*|tisch|buch|schachtel|würfel\S*|geldschein\S*|psychologie|magischer)$/i;
export function nettoie(lignes,connus){
 const cr=new Map(),nm=new Map();
 for(const c of connus)if(c&&norm(c).length>3)cr.set(norm(c),c);
 for(const l of lignes)if(l[4][0]!=='z'){if(l[2]&&norm(l[2]).length>3&&!cr.has(norm(l[2])))cr.set(norm(l[2]),l[2]);if(norm(l[1]).split(' ').length>1)nm.set(norm(l[1]),l[1])}
 const prefixe=(m,mots,min)=>{for(let i=mots.length-1;i>=min;i--){const k=norm(mots.slice(0,i).join(' '));if(m.has(k))return m.get(k)}return ''};
 for(const l of lignes){if(l[4][0]!=='z')continue;
  let c=l[2].replace(/^by /i,'').trim(),n=l[1].trim();
  if(c&&!cr.has(norm(c))){const m=c.split(/\s+/),p=prefixe(cr,m,1);
   if(p)c=p;else{let i=m.findIndex((x,j)=>j>0&&DE.test(x.replace(/[(),.]/g,'')));if(i<0)i=m.length;if(i>2)i=/^(di|de|del|van|von|der|la|le|&|j\.?|\w\.)$/i.test(m[1])?3:2;c=m.slice(0,i).join(' ')}}
  if(!nm.has(norm(n))){const m=n.split(/\s+/);let i=m.findIndex((x,j)=>j>1&&DE.test(x.replace(/[(),.]/g,'')));
   if(i>1){const p=prefixe(nm,m.slice(0,i+1),2),t=m.slice(0,i).join(' '),par=t.match(/^.{4,}?\)(?=\s)/)?.[0];n=p||par||t}
   n=n.replace(/[\s,–-]+$/,'')}
  l[1]=n;l[2]=c.replace(/[\s,–-]+$/,'')}
 return lignes}
