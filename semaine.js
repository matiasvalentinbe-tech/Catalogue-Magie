// Mises à jour hebdomadaires. C'est le seul fichier à modifier chaque semaine.
// ajouts : {cat, nom, crea, prix, lien, o, k, desc, le} ; lien = préfixe:chemin comme dans tours.js ; o = options (r épuisé, d à partir de) ; k = e effet, p effet probable, a accessoire, c contenu ; le = date AAAA-MM-JJ
// prix : {"lien": nouveau prix} ; epuises et disponibles : ["lien"] ; fiches : même format que FICHES dans fiches.js
// prochaine_page : prochaine page de magicdream.fr/collections/tours-de-magie/products.json?limit=25 à parcourir pour agrandir le catalogue
// Ne pas ajouter (l'utilisateur a fait retirer ces catégories) : farces et gags, casse-tête, coffrets pour débutants, tours avec colombes, lapins ou autres animaux vivants
// Autre boutique à lire chaque semaine : Marchand de Trucs, https://www.marchanddetrucs.com/magasin-de-magie/nouveautes/2/ (puis /3/, etc.), préfixe t: = https://www.marchanddetrucs.com/magasin-de-magie/ ; le même dernier segment est le même produit
// Magica Planet : https://www.magicaplanet.com/nouveaute-magie_10.html (puis _20 à _90)
// evenements : [{d, f, t, l, u}] = début, fin facultative (AAAA-MM-JJ), titre, lieu, page officielle en https. Ils s'ajoutent à evenements.js dans le panneau défilant ; chercher chaque semaine les congrès, festivals et spectacles de magie à venir en Belgique, en France et à l'étranger, dates vérifiées sur la page de l'organisateur, sans répéter ceux de evenements.js
// auto.js contient déjà des milliers de tours lus par un robot : vérifier aussi dans ce fichier qu'un lien n'est pas déjà connu
const MAJ={
"date":"2026-12-29",
"prochaine_page":35,
"evenements":[],
"ajouts":[],
"prix":{},
"epuises":[],
"disponibles":[],
"fiches":{}
};
