# Catalogue de tours de magie, version autonome

Ce dossier contient le site et un petit robot. Chaque lundi matin, le robot lit le catalogue de Magic Dream, de Climax et d'Abracadabreizh, puis remet le site à jour. Il tourne chez GitHub, sans Claude et sans abonnement.

## Installation, une seule fois

1. Crée un compte gratuit sur github.com, si tu n'en as pas.
2. Crée un dépôt **public** nommé `catalogue-magie` (bouton « New »). Avec un compte gratuit, le site a besoin d'un dépôt public.
3. Décompresse le fichier zip sur un ordinateur. Sur la page du dépôt, choisis **Add file**, puis **Upload files**, et glisse tout le contenu du dossier. Vérifie que le dossier `.github` est bien envoyé : il peut être caché sur Mac (Cmd + Maj + point pour l'afficher). Clique sur **Commit changes**.
4. Va dans **Settings**, puis **Pages**. Sous « Source », choisis **GitHub Actions**.
5. Va dans l'onglet **Actions**, ouvre « Mise à jour du catalogue », puis clique sur **Run workflow**. La première collecte peut prendre plusieurs minutes.
6. Quand c'est vert, l'adresse du site s'affiche dans **Settings**, puis **Pages**.

Ensuite, tout se fait seul chaque lundi. Pour lancer une mise à jour à la main, refais l'étape 5.

## À savoir

- Le robot lit huit rayons de Magic Dream et tout le catalogue de Climax et d'Abracadabreizh. Il lit aussi les nouveautés de Magica Planet, et les nouveautés, le mentalisme, le close-up et la scène de Marchand de Trucs. Il lit aussi Tesmar Zauberartikel, en Allemagne. Toutes les boutiques sont lues en même temps, 45 minutes au maximum. Quand une boutique le dit, il note si la vidéo explicative est en français. Il signale les baisses de prix pendant 30 jours. Il écarte les farces, les casse-tête, les coffrets pour débutants et les tours avec colombes.
- Le site est visible par toute personne qui a l'adresse.
- Le robot garde seulement les faits : nom, marque, prix, stock et lien. Il ne copie ni les textes ni les photos des boutiques. Les photos affichées sont chargées directement depuis le site de la boutique : elles lui appartiennent, ou appartiennent au créateur du tour. Si une boutique ne le souhaite pas, retire-la de la fonction `photo` dans `collecte.mjs` et vide la ligne « images » de `auto.js`. Pour les tours qu'il ajoute, il choisit une phrase toute faite d'après les mots de la fiche, notée « Effet probable ». Sinon, il indique seulement le genre.
- Il fait une demande toutes les 2 secondes et s'arrête si le fichier robots.txt d'une boutique l'interdit. Si une boutique te demande d'arrêter, retire sa ligne en haut de `collecte.mjs`. Avant de faire connaître le site à d'autres magiciens, demande l'accord des boutiques.
- Merlin Magie et Magie en Ligne n'ont pas de catalogue lisible par ce robot. Leurs prix restent ceux du 29 décembre 2026.
- Si une boutique ne répond pas, ses anciennes données sont gardées.
- Si une boutique change son site, le robot peut échouer pour elle. GitHub t'envoie un e-mail quand toute la mise à jour échoue.
- Le classement automatique se trompe parfois de catégorie. Les règles sont dans `collecte.mjs`, sous `REGLES`.
