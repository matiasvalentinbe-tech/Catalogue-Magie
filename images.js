// Petites images dessinées : le motif est choisi d'après le nom du tour, la couleur et la carte varient d'un tour à l'autre.
const FONDS=['#b3122b','#1f3f8f','#5a2a82','#0f6b74','#a8480f','#2b2b33'];
const W='#fff',K='#1b1213',O='#ffc94a',R='#e2455c',B='#8fc7ff',S='#d5d9e0';
const r=(x,y,w,h,f,q=0,t='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${t}/>`;
const o=(x,y,q,f,t='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${t}/>`;
const p=(d,f,t='')=>`<path d="${d}" fill="${f}" ${t}/>`;
const l=(d,c,w=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const tx=(x,y,s,f,t)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="800" text-anchor="middle" fill="${f}" font-family="Archivo,system-ui,sans-serif">${t}</text>`;
const rot=(a,s)=>`<g transform="rotate(${a} 28 28)">${s}</g>`;
const SUITS=['M0-7C2-3 7-1 7 3c0 4-4 5-6 2 0 2 1 3 2 4h-6c1-1 2-2 2-4-2 3-6 2-6-2 0-4 5-6 7-10z','M0 8C-9 1-7-6-3.5-6-1-6 0-4 0-3 0-4 1-6 3.5-6 7-6 9 1 0 8z','M0-8L6 0 0 8-6 0z','M-3 9c2-1 2-3 2-5-5 4-9-3-4-5-2-6 8-6 6 0 5 2 1 9-3 5 0 2 0 4 2 5z'];
const carte=(n,x=16,y=9)=>{const s=n%4,v=['A','R','D','V','10','9','8','7','6','5','4','3','2'][(n>>2)%13],c=s==1||s==2?'#c8102e':K;return r(x,y,25,37,W,3)+tx(x+(v=='10'?7.5:6),y+11,9.5,c,v)+p(SUITS[s],c,`transform="translate(${x+13.5} ${y+22}) scale(1.05)"`)};
const M={
colombe:()=>p('M8 30c8 2 12-2 16-8-4-6-3-12 0-16 4 8 10 10 14 14 2-3 6-4 9-1l4 2-5 2c0 14-9 22-21 21-8 0-14-5-17-14z',W)+o(43,21,1.6,K)+p('M47 20l5 2-5 1z',O),
menottes:()=>o(17,34,10,'none',`stroke="${S}" stroke-width="4.5"`)+o(39,34,10,'none',`stroke="${S}" stroke-width="4.5"`)+l('M22 24c2-9 10-9 12 0',W,3)+r(12,20,9,7,W,2)+r(35,20,9,7,W,2),
aimant:()=>rot(20,p('M12 10h10v18a6 6 0 0 0 12 0V10h10v18a16 16 0 0 1-32 0z',R)+r(12,8,10,9,W)+r(34,8,10,9,W))+l('M8 5l-3-3M48 5l3-3',O,2),
tapis:()=>rot(-8,r(7,14,42,29,'#0a4a50',3)+r(7,12,42,29,'#5fbf7a',3)+r(11,16,34,21,'none',2,'stroke="#fff" stroke-width="1.2"'))+rot(12,`<g transform="translate(6 6) scale(.75)">${carte(1,16,9)}</g>`),
citrouille:()=>r(25,8,6,9,'#5fbf7a',2)+`<ellipse cx="17" cy="31" rx="11" ry="15" fill="#e5701a"/><ellipse cx="39" cy="31" rx="11" ry="15" fill="#e5701a"/><ellipse cx="28" cy="31" rx="12" ry="17" fill="#ff8f33"/>`+p('M17 27l4-6 4 6zM31 27l4-6 4 6zM15 34c6 4 20 4 26 0-2 10-24 10-26 0z',K),
fantome:()=>p('M28 6c11 0 16 8 16 18v25l-5-5-5 5-6-5-6 5-5-5-5 5V24C12 14 17 6 28 6z',W)+o(22,23,3,K)+o(34,23,3,K)+`<ellipse cx="28" cy="32" rx="3" ry="4" fill="${K}"/>`,
araignee:()=>l('M28 3v18',W,1.3)+l('M20 26L9 18M20 30L7 30M20 34L10 44M36 26l11-8M36 30h13M36 34l10 10',S,2.6)+o(28,32,10,W)+o(28,22,6,S)+o(25.8,22,1.4,K)+o(30.2,22,1.4,K),
puzzle:()=>p('M10 18h11c-3-9 11-9 8 0h11v10c9-3 9 11 0 8v11H29c3-8-11-8-8 0H10z',O)+p('M10 40h11v7H10z','#0002'),
gravite:()=>`<ellipse cx="28" cy="47" rx="14" ry="3" fill="#0005"/>`+l('M14 40c-3-3 3-5 0-8M42 40c-3-3 3-5 0-8',B,2)+rot(-10,carte(4,16,5)),
gueridon:()=>`<ellipse cx="28" cy="48" rx="13" ry="3" fill="#0005"/>`+`<ellipse cx="28" cy="13" rx="19" ry="5" fill="#e2b04a"/>`+l('M28 16v18M28 33l-9 6M28 33l9 6','#e2b04a',3.5),
scie:()=>r(6,24,20,16,O,2)+r(30,24,20,16,O,2)+o(6,32,5,'#f0b894')+r(49,28,5,8,K,2)+p('M25 6h6v42l-3-3-3 3z',S)+r(23,4,10,6,K,2),
main:()=>p('M17 50V26c0-4 5-4 5 0V12c0-4 5-4 5 0v11-14c0-4 5-4 5 0v15-11c0-4 5-4 5 0v16l4-4c3-3 6 0 4 3l-9 14v8z','#f0b894'),
rire:()=>o(28,28,20,O)+l('M17 22c2-4 6-4 8 0M31 22c2-4 6-4 8 0',K,2.6)+p('M15 30h26c-2 16-24 16-26 0z',K)+p('M20 39c4-4 12-4 16 0-4 4-12 4-16 0z',R),
carte:n=>rot(-14,r(14,10,25,37,S,3))+rot(8,carte(n)),
deux:n=>rot(-16,carte(n,9,10))+rot(12,carte(n*7+3,22,9)),
jeu:n=>r(13,15,25,34,S,3)+r(15,12,25,34,'#eceef2',3)+carte(n,17,8),
dos:()=>rot(8,r(15,8,26,39,W,3)+r(18,11,20,33,R,2)+l('M18 11l20 33M38 11L18 44M28 11v33',W,1.2)+o(28,27.5,5,W)+o(28,27.5,2.5,R)),
petits:n=>[-30,-10,10,30].map((a,i)=>`<g transform="rotate(${a} 28 54)">${i==3?carte(n,18,8):r(18,8,25,37,i%2?W:S,3,'stroke="#9aa" stroke-width=".6"')}</g>`).join(''),
piece:n=>o(23,31,14,'#c98f1b')+o(23,29,14,O)+o(23,29,10.5,'none','stroke="#c98f1b" stroke-width="1.5"')+tx(23,34,13,'#8a5d08',n%2?'2':'1')+o(41,18,8,'#9aa3b0')+o(41,17,8,S),
billet:()=>rot(-10,r(6,19,44,22,'#5f8f6a',2)+r(6,16,44,22,'#bfe3c3',2)+r(9,19,38,16,'none',1,'stroke="#5f8f6a" stroke-width="1.3"')+o(28,27,6,'#5f8f6a')+tx(28,30.5,9,W,'€')),
de:n=>rot(-12,r(11,16,28,28,S,6)+r(11,13,28,28,W,6)+[[18,20],[32,34],[25,27],[32,20],[18,34]].slice(0,2+n%4).map(a=>o(a[0],a[1],2.8,'#c8102e')).join('')),
foulard:()=>p('M10 12C22 6 34 18 47 10c-3 11 3 20-2 32-9-5-13 5-22 3-6-1-9-4-14-2 5-11-2-20 1-31z',R)+p('M23 45c2-12-3-20 6-33 5 1 11 0 18-2-9 12-4 22-13 30-3 1-6 5-11 5z','#ff8a98'),
corde:()=>l('M9 40C16 8 26 48 30 28S20 14 25 24s18 4 22-10','#b9a383',6)+l('M9 40C16 8 26 48 30 28S20 14 25 24s18 4 22-10',W,3.5),
balles:()=>o(19,35,10,'#b81f36')+o(18,33,10,R)+o(39,36,9,'#b81f36')+o(38,34,9,R)+o(29,18,10,'#b81f36')+o(28,17,10,'#ff6b7e'),
gobelets:()=>p('M12 42L17 16h13l5 26z','#d9a02a')+p('M12 42L17 16h6l-2 26z',O)+r(10,40,27,5,O,2)+o(43,40,6,R),
livre:n=>{const c=[O,B,'#ff9aa6','#bfe3c3'][n%4];return r(14,10,30,38,W,2)+r(12,8,30,38,c,2)+r(12,8,5,38,'#0003',2)+r(21,16,16,3,K,1)+r(21,22,11,3,K,1)+p(SUITS[(n>>2)%4],K,'transform="translate(29 36) scale(.8)"')},
video:()=>o(28,28,20,S)+o(28,28,20,'none','stroke="#fff" stroke-width="2"')+p('M28 8a20 20 0 0 1 17 9L31 25z',B)+o(28,28,7,W)+o(28,28,3,K),
telephone:n=>r(17,6,23,44,K,4)+r(19,10,19,34,n%2?B:W,1)+(n%3?p('M28.5 18l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z',R):carte(n,20.5,14).replace('<rect','<rect opacity="0"'))+o(28.5,47,1.3,W),
qr:()=>r(10,10,36,36,W,3)+[[13,13],[33,13],[13,33]].map(a=>r(...a,10,10,K)+r(a[0]+2.5,a[1]+2.5,5,5,W)).join('')+[[26,14],[27,20],[26,27],[14,27],[20,26],[33,27],[39,26],[33,34],[39,38],[27,34],[26,40],[34,41]].map(a=>r(...a,4,4,K)).join(''),
stylo:()=>rot(40,r(23,6,10,34,B,2)+r(23,6,10,9,W,2)+p('M23 40h10l-5 11z',O)+p('M26.5 47h3l-1.5 4z',K)),
crayons:()=>[[14,R],[24,O],[34,B]].map(([x,c])=>r(x,20,8,27,c,1)+p(`M${x} 20h8l-4-10z`,'#f3d9b5')+p(`M${x+2.5} 14h3l-1.5-4z`,c)).join(''),
portefeuille:()=>r(9,16,38,28,'#6b3d1f',4)+r(13,12,28,10,'#bfe3c3',1)+r(9,19,38,25,'#9a5b30',4)+r(35,27,14,9,'#6b3d1f',3)+o(40,31.5,2,O),
feu:()=>p('M28 5c4 9 15 14 13 27-1 10-8 16-14 16-8 0-14-7-13-15 1-6 5-8 6-14 4 2 5 5 5 8 4-5 5-13 3-22z','#ff7a2e')+p('M28 24c3 6 7 8 6 15-1 5-4 7-7 7-4 0-7-3-7-8 0-4 3-5 4-8 2 1 2 3 2 5 2-3 3-7 2-11z',O),
fumee:()=>o(20,34,10,S)+o(33,36,11,W)+o(27,23,10,W)+o(38,22,7,S)+o(18,18,5,S),
lumiere:()=>o(28,26,20,'#ffc94a44')+o(28,26,13,'#ffc94a88')+o(28,26,7,O)+l('M28 3v5M28 44v5M5 26h5M46 26h5M12 10l4 4M44 10l-4 4M12 42l4-4M44 42l-4-4',W,2.5),
anneau:()=>o(28,32,14,'none',`stroke="${O}" stroke-width="5"`)+p('M20 12l4-5h8l4 5-8 9z',B)+p('M24 12h8l-4 9z',W),
anneaux:()=>o(21,28,13,'none',`stroke="${W}" stroke-width="4"`)+o(35,28,13,'none',`stroke="${S}" stroke-width="4"`)+l('M27 17a13 13 0 0 1 7 9',W,4),
boite:()=>p('M8 20l20-8 20 8-20 8z','#f3d9b5')+p('M8 20l20 8v22L8 41z','#c98f4e')+p('M48 20l-20 8v22l20-9z','#a56f35')+p('M28 16l2 4 4 .5-3 3-3 1.5-3-1.5-3-3 4-.5z',R),
bouteille:()=>r(24,5,9,12,W,1)+p('M24 15h9c0 7 6 8 6 15v17a3 3 0 0 1-3 3H21a3 3 0 0 1-3-3V30c0-7 6-8 6-15z','#8fd6b0')+r(18,30,21,12,W)+p(SUITS[1],R,'transform="translate(28.5 36) scale(.6)"'),
verre:()=>p('M14 8h28l-4 40H18z','#ffffff55')+p('M15.5 22h25L38 46H18z',B)+l('M14 8h28l-4 40H18z',W,2),
oeuf:()=>p('M28 7c8 0 14 13 14 23a14 14 0 0 1-28 0C14 20 20 7 28 7z','#fff3dc')+p('M28 7c8 0 14 13 14 23a14 14 0 0 1-9 13c5-12 3-26-5-36z','#e8cfa3'),
baguette:()=>rot(45,r(25,10,6,38,K,2)+r(25,10,6,7,W,2)+r(25,41,6,7,W,2))+l('M40 6v8M36 10h8M48 18v5M45.5 20.5h5',O,2),
ballon:()=>p('M28 6c10 0 15 8 15 16S35 40 28 40 13 30 13 22 18 6 28 6z',R)+p('M25 40h6l-3-4z','#b81f36')+l('M28 41c-4 4 4 5 0 10',W,1.5)+o(22,16,3,'#ffb3bd'),
oeil:()=>p('M4 28C14 12 42 12 52 28 42 44 14 44 4 28z',W)+o(28,28,10,B)+o(28,28,5,K)+o(31,25,2,W),
esp:()=>r(8,8,18,18,W,3)+r(30,8,18,18,W,3)+r(8,30,18,18,W,3)+r(30,30,18,18,W,3)+o(17,17,5,'none','stroke="#c8102e" stroke-width="2.5"')+l('M39 12v10M34 17h10','#1f3f8f',2.5)+p('M17 33l1.8 4.5h4.7l-3.8 3 1.5 4.5-4.2-2.8-4.2 2.8 1.5-4.5-3.8-3h4.7z','#0f6b74')+l('M34 35c3-3 4 3 9-1M34 40c3-3 4 3 9-1M34 45c3-3 4 3 9-1',K,1.8),
enveloppe:()=>r(7,14,42,29,W,3)+p('M7 16l21 16 21-16v-1a3 3 0 0 0-3-1H10a3 3 0 0 0-3 1z',S)+o(28,31,5,'#c8102e'),
carnet:()=>r(12,9,32,40,W,2)+r(12,9,32,7,K,2)+[17,23,28,33,39].map(x=>r(x-1,6,2.5,7,S,1)).join('')+tx(28,41,24,'#c8102e','?'),
ardoise:()=>r(7,11,42,33,'#b07a45',3)+r(11,15,34,25,'#26352f',1)+l('M17 32c4-14 6-2 8-6s4 8 7 2 4-2 7-4',W,2),
cle:()=>o(18,20,10,'none',`stroke="${O}" stroke-width="5"`)+l('M25 27l19 19M38 40l5-5M33 35l4-4',O,5),
cadenas:()=>l('M18 26v-7a10 10 0 0 1 20 0v7',S,5)+r(12,25,32,23,O,4)+o(28,35,4,K)+r(26.5,36,3,8,K,1),
cuillere:()=>rot(35,`<ellipse cx="28" cy="13" rx="7" ry="9" fill="${S}"/>`)+l('M23 21c-6 9 6 10 4 17s-6 6-8 11',S,4),
clou:()=>r(17,9,22,5,S,2)+l('M28 14v14c0 8 8 6 10 14','#aeb5c0',5),
pouce:()=>p('M18 48V24c0-11 4-17 10-17s10 6 10 17v24z','#f0b894')+p('M22 22c0-8 2-12 6-12s6 4 6 12c-3 3-9 3-12 0z','#fbe0d0')+l('M22 34h12M22 39h12','#d3936c',1.5),
fil:()=>l('M4 10C20 14 38 4 52 12M28 10v18',W,1.3)+p('M28 26l3 5h6l-5 4 2 6-6-4-6 4 2-6-5-4h6z',O),
lunettes:()=>r(5,20,20,15,W,6)+r(31,20,20,15,W,6)+r(8,23,14,9,K,4)+r(34,23,14,9,K,4)+l('M25 25c2-2 4-2 6 0',W,3),
cube:()=>[R,O,B,W,'#5fbf7a',R,'#ff9a3e',B,W].map((c,i)=>r(10+i%3*12.5,10+(i/3|0)*12.5,11,11,c,2)).join(''),
peluche:()=>o(16,16,7,'#a56f35')+o(40,16,7,'#a56f35')+o(28,29,18,'#c98f4e')+`<ellipse cx="28" cy="36" rx="8" ry="6" fill="#f3d9b5"/>`+o(21,26,2.5,K)+o(35,26,2.5,K)+o(28,33,2.5,K),
raton:()=>p('M10 8l12 8-10 8zM46 8l-12 8 10 8z','#6e737c')+`<ellipse cx="28" cy="29" rx="19" ry="16" fill="#aeb5c0"/>`+`<ellipse cx="19" cy="27" rx="8" ry="5" fill="${K}"/><ellipse cx="37" cy="27" rx="8" ry="5" fill="${K}"/>`+o(20,26.5,2.3,W)+o(36,26.5,2.3,W)+p('M22 34h12l-6 8z',W)+o(28,35,2.5,K),
singe:()=>o(11,28,6,'#e6b48a')+o(45,28,6,'#e6b48a')+o(28,27,18,'#7a4a28')+`<ellipse cx="28" cy="32" rx="12" ry="11" fill="#e6b48a"/>`+o(23,26,2.3,K)+o(33,26,2.3,K)+l('M22 35c3 4 9 4 12 0',K,2),
lapin:()=>`<ellipse cx="21" cy="15" rx="5" ry="12" fill="${W}"/><ellipse cx="35" cy="15" rx="5" ry="12" fill="${W}"/><ellipse cx="21" cy="16" rx="2" ry="8" fill="#ffb3bd"/><ellipse cx="35" cy="16" rx="2" ry="8" fill="#ffb3bd"/>`+o(28,35,14,W)+o(23,33,2,K)+o(33,33,2,K)+p('M25.5 38h5l-2.5 3z',R),
poussin:()=>o(28,31,17,O)+o(22,27,2.3,K)+o(34,27,2.3,K)+p('M23 32h10l-5 6z','#ff7a2e')+l('M28 14v-6M25 14l-3-5M31 14l3-5',O,2.5),
poisson:()=>p('M6 28c8-14 24-14 33 0-9 14-25 14-33 0z','#ff9a3e')+p('M36 28l14-11v22z','#ff7a2e')+o(15,25,2.5,K)+l('M22 19c4 6 4 12 0 18',W,2),
chapeau:()=>r(15,10,26,30,K,2)+r(15,31,26,6,R)+`<ellipse cx="28" cy="41" rx="22" ry="5" fill="${K}"/>`,
fleur:()=>l('M28 26v24','#5fbf7a',4)+p('M28 42c6-6 11-5 13-5-1 6-7 8-13 7z','#5fbf7a')+[0,72,144,216,288].map(a=>`<ellipse cx="28" cy="11" rx="6" ry="8" fill="${R}" transform="rotate(${a} 28 20)"/>`).join('')+o(28,20,5,O),
sucette:()=>l('M28 30v21',W,3)+o(28,20,15,R)+l('M28 20c4-5 9 1 5 6s-14 3-14-6 10-13 17-8',W,2.8),
banane:()=>p('M12 9c1 20 12 32 34 32 2 4-2 7-8 8C18 50 5 32 8 10z',O)+p('M8 10l1-4h4l-1 4z','#6b3d1f'),
horloge:()=>o(28,28,21,O)+o(28,28,17,W)+l('M28 16v12l8 5',K,3)+[0,90,180,270].map(a=>`<path d="M28 13v3" stroke="${K}" stroke-width="2" transform="rotate(${a} 28 28)"/>`).join(''),
sac:()=>p('M14 18h28l5 30H9z','#ff8a98')+p('M14 18h28l1 7H13z','#c8102e')+l('M20 18c0-13 16-13 16 0',O,3),
poupee:()=>o(28,14,9,'#d9b88a')+p('M18 24h20l8 8-4 4-6-4v16h-6v-8h-4v8h-6V32l-6 4-4-4z','#d9b88a')+l('M24 12l3 3M27 12l-3 3M30 12l3 3M33 12l-3 3',K,1.6)+l('M25 30l14-12',S,1.8)+o(39,18,2.5,R),
etoile:()=>p('M28 5l6.5 15.5 17 1.3-13 11 4 16.7L28 40.5 13.5 49.5l4-16.7-13-11 17-1.3z',O),
domino:()=>rot(14,r(16,6,24,44,W,4)+r(18,27,20,2,S)+[[22,12],[34,22],[28,17],[22,34],[34,34],[22,44],[34,44]].map(a=>o(...a,2.5,K)).join('')),
bonbon:()=>p('M20 28L6 18v20zM36 28l14-10v20z','#ff8a98')+o(28,28,12,R)+l('M22 20l12 16M28 16l8 11',W,2.5),
capsule:()=>[...Array(12)].map((_,i)=>`<circle cx="28" cy="9" r="4.5" fill="${O}" transform="rotate(${i*30} 28 28)"/>`).join('')+o(28,28,18,O)+o(28,28,13,'#c8102e')+p(SUITS[0],W,'transform="translate(28 27)"'),
bandeau:()=>o(28,29,19,'#f0b894')+r(5,20,46,12,K,3)+l('M22 40c3 3 9 3 12 0',K,2),
epee:()=>rot(35,p('M25 5h6v29h-6zM25 5l3-4 3 4z',S)+r(17,33,22,4,O,2)+r(26,36,4,12,'#6b3d1f',1)+o(28,50,3,O)),
table:()=>`<ellipse cx="28" cy="17" rx="21" ry="6" fill="#c8102e"/>`+p('M7 17c0 8 5 5 7 11 2-6 5-4 7-3 2 6 5 8 7 9 2-1 5-3 7-9 2-1 5-3 7 3 2-6 7-3 7-11-6 8-36 8-42 0z',R)+l('M28 32v14M28 45l-11 5M28 45l11 5',S,3),
sapin:()=>p('M28 5l12 15h-6l10 13H12l10-13h-6z','#5fbf7a')+r(25,33,6,10,'#a56f35')+o(28,17,2.5,R)+o(22,28,2.5,O)+o(33,27,2.5,B)+r(17,43,22,5,O,2),
coffret:()=>r(8,20,40,28,'#c8102e',3)+r(8,20,40,8,'#8c0b20',3)+rot(-20,r(20,4,5,24,W,1))+carte(5,27,2).replace(/<text[^]*?<\/text>/,'')+r(8,28,40,20,'#c8102e',3)+p('M28 31l2 5h5l-4 3.5 1.5 5-4.5-3-4.5 3 1.5-5-4-3.5h5z',O),
magie:()=>rot(40,r(25,18,6,34,K,2)+r(25,18,6,6,W,2))+p('M37 5l2 6 6 2-6 2-2 6-2-6-6-2 6-2z',O)+p('M18 8l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z',B)+p('M46 27l1 3 3 1-3 1-1 3-1-3-3-1 3-1z',W)
};
// premier motif dont le mot-clé figure dans le nom
const REGLES=[
['menottes',/menotte|chaine|camisole/],['cuillere',/cuillere|mangle|bionik|kinesthesique(?!.*(clou|ecrou))/],['colombe',/colombe|\bdove|cage/],
['aimant',/^aimant/],['tapis',/^tapis/],['portefeuille',/etui|porte-cartes|card holder|mallette|topit/],
['araignee',/spider(?! pen)|boris|araignee|insecte|cafard/],['gueridon',/table en levitation|gueridon volant|floating table/],['scie',/guillotine a|asrah|tete aux sabres/],['fantome',/ghost(?! light)|spirit|zombie(?! argent| ball)|haunted 2/],['puzzle',/casse-tete|tresor|pyramid puzzle/],['citrouille',/halloween|trick or/],['main',/\bhand\b|attrape|doigt|finger/],
['feu',/torche|flamm|flash(?! me| card| fish)|smoke wand|blaze|lycopode|infernale|bougie/],
['coffret',/coffret|\bpack (magie|mentalisme|starter|apero)|magic show(?!.*coloring)|a ton tour/],['crayons',/coloring|crayon|imprimerie merveilleuse/],
['cube',/\bcube|rubik|insta box|\brd /],['raton',/raccoon/],['singe',/monkey/],['peluche',/teddy|toy|plush|the dog/],['poupee',/voodoo|hoodoo/],['lapin',/bunny|rabbit|lapin/],['poussin',/chick/],
['poisson',/poisson/],['banane',/banan/],['sucette',/sucette|candyman|wonder pop/],['bonbon',/candy|candies|m&ms|tic tac|taste/],['sapin',/sapin|noel/],['domino',/\bdots\b/],['singe',/clown/],
['feu',/\bfeu\b|\bfire|burn|flash cash|papier flash|ignis|match\b|volcano|etna|inferno|phoenix/],['fumee',/smoke|haze|fumee|snow storm|fragrance/],['lumiere',/light|luciole|firefly|lumino/],
['bouteille',/bottle|cocotrick|refilled/],['verre',/glass|verre|water|drink|wine|\beau en vin|apero/],['capsule',/clink|procaps|cantastic/],['oeuf',/\begg|oeuf/],
['fleur',/fleur|flower|\brose/],['chapeau',/chapeau/],['epee',/sword/],['table',/\btable\b|gueridon/],['bandeau',/blind ?fold|bandeau/],['anneaux',/anneaux|spinning rings/],['corde',/corde|rope|knot(?!ted)|nightmares/],
['foulard',/foulard|silk|blendo|handkerchief|hanky/],['balles',/sponge|balles|\bball\b(?! ?&)|mental ball$/],['gobelets',/gobelet|cups? |cup,|vase|\bcup$/],
['lunettes',/lunettes|spex/],['anneau',/\bring\b/],['pouce',/thumb|pouce/],['fil',/\bfil\b|thread|loops|reel|elastique|the web|tongue|spider|tarantula/],
['cadenas',/kontrol|jailbreak|cadenas/],['cle',/\bkeys?\b/],['cuillere',/spoon/],['clou',/clou|nail(?! writer)|ecrous/],['horloge',/clock|\btime$|watch/],['poupee',/puddlewick/],
['stylo',/\bpen\b|stylo|writer|marqueur|write/],['ballon',/balloon|ballon/],['sac',/\bbag\b|queteuse/],['de',/\bdice\b|\bdes?\b (du|de forcage)|points du de|dice/],
['esp',/\besp\b|telepat/],['ardoise',/slate|ardoise/],['portefeuille',/wallet|portefeuille|porte-monnaie|purse|billet box/],['enveloppe',/envelope|postcard|letters|lettre/],
['carnet',/\bpad\b|book|sketch|dictionnaire|dico|notebook|ejo/],['baguette',/wand|baguette|sticks|stixx|canne/],['boite',/\bbox(es)?\b|boite|coil/],
['qr',/^qr/],['telephone',/phone|application|charger/],['piece',/\bcoins?\b|piece|dollar|euros?\b.*50|copper|silver|scotch/],['billet',/money|cash|billet|bill\b/],['etoile',/\bstar\b/],
['deux',/monte|bonneteau|twist|transpo|swap|huile|switch/],['petits',/packet|petit|poker|collection|tours de|jumbo/],['jeu',/deck|\bjeu\b|bicycle|gaff/]];
const PAR={'Cartes':['carte','dos','deux','petits','jeu'],'Mentalisme':['oeil','carnet','enveloppe','oeil'],'Pièces':['piece'],'Billets':['billet'],'Close-up':['magie','boite','etoile'],'Scène et salon':['chapeau','magie'],'Lévitation et fil invisible':['gravite','fil'],'Cordes et foulards':['foulard'],'Feu et fumée':['feu'],'Liquides et verres':['verre','bouteille'],'Grandes illusions':['scie'],'Halloween et frissons':['citrouille','fantome'],'Pour débuter':['magie','coffret'],'Gags et farces':['rire'],'Casse-tête et illusions':['puzzle'],'Jeux marqués et de collection':['jeu','dos'],'Télékinésie':['cuillere','clou'],'Bagues':['anneau'],'Évasion':['menottes'],"Apparitions d'animaux":['colombe','boite'],'Accessoires':['piece'],'Enfants':['magie','etoile'],'Numérique':['telephone'],'Livres et vidéos':['livre']};
const TUILE={'Télékinésie':'cuillere','Bagues':'anneau','Évasion':'menottes',"Apparitions d'animaux":'colombe','Nouveautés':'etoile','Accessoires':'aimant','Cartes':'petits','Pièces':'piece','Billets':'billet','Mentalisme':'oeil','Close-up':'balles','Lévitation et fil invisible':'gravite','Cordes et foulards':'foulard','Feu et fumée':'feu','Liquides et verres':'verre','Scène et salon':'chapeau','Grandes illusions':'scie','Halloween et frissons':'citrouille','Enfants':'lapin','Pour débuter':'coffret','Gags et farces':'rire','Casse-tête et illusions':'puzzle','Numérique':'telephone','Jeux marqués et de collection':'dos','Livres et vidéos':'livre'};
const tuile=(c,i)=>`<svg class="im" viewBox="0 0 56 56" aria-hidden="true">${r(0,0,56,56,FONDS[(i*5+i/6|0)%6],9)}${M[TUILE[c]||'magie'](9)}</svg>`;
function motif(t,h){const n=t.nom.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe');
 if(t.cat==='Livres et vidéos')return /dvd|video|conference|secrets/.test(n)?'video':'livre';
 if((t.cat==='Pièces'||t.cat==='Accessoires'&&/dollar|coquille|copper|flipper|liberty|purse frames/.test(n))&&!/box|pen|verre|foulard|monnaie|purse|bottle/.test(n))return 'piece';
 if(t.cat==='Jeux marqués et de collection'&&!/cats|snake/.test(n))return h%2?'jeu':'dos';
 if(t.cat==='Numérique')return /^qr/.test(n)?'qr':'telephone';
 for(const [m,x] of REGLES)if(x.test(n))return m;
 const a=PAR[t.cat]||['magie'];return a[h%a.length]}
function dessin(t){let h=7;for(const c of t.nom+t.url)h=(h*31+c.charCodeAt())>>>0;h=(h^h>>>13)>>>0;
 return `<svg class="im" viewBox="0 0 56 56" aria-hidden="true">${r(0,0,56,56,FONDS[(h>>>5)%6],9)}${M[motif(t,h)](h%997)}</svg>`}
