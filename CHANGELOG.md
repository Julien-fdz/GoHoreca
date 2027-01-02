# Historique des versions

Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/).

## [0.10.1] - 2027-01-02

### Ajouté
- Numéro d'annonce court et lisible (GH-1001, GH-1002…), affiché sur le site (descriptif, page de l'offre, « Mes annonces », candidats) et dans l'app.
- Recherche par numéro sur le site : « GH-1024 », « gh1024 » ou « 1024 » affiche directement l'annonce.
- Numéro rappelé à l'employeur sur l'écran « Votre annonce est en ligne ».
- Script Supabase `20270102000000_numero_annonce.sql` : numéro donné automatiquement par la base, impossible à modifier.

### Modifié
- Icône de l'app : logo « Go!Horeca » complet sur fond blanc.

## [0.10.0] - à venir

### Modifié
- Nouveaux tarifs : Bronze 29 € (24 h en ligne, shift urgent, les candidats contactent directement par WhatsApp), Silver 59 € (14 jours, idéale pour un saisonnier, un étudiant, un CDD, candidatures par e-mail, offre partagée sur les réseaux), Gold 99 € (idéale pour un CDI, 30 jours dont 7 en tête du site, badge Gold et encadré doré pendant toute la durée, offre partagée sur les réseaux). Noms des formules raccourcis : Bronze, Silver, Gold.

### Ajouté
- Limite de candidatures réglable par l'employeur : Silver 20 maximum (5, 10, 15 ou 20), Gold illimitée par défaut (ou 5, 10, 20, 50). Bronze reste illimitée.
- Une offre qui atteint sa limite affiche « Complet », est floutée et ne peut plus être ouverte ni recevoir de candidature, sur le site et dans l'app.
- Base de données : 3e script `supabase/migrations/20270101000000_limite_candidatures.sql` (limite par offre et compteur de candidatures), testé.

## [0.9.5] - 2027-01-01

### Modifié
- Tarifs : les cartes se soulèvent au survol et les boutons « Choisir » ont le même effet que « Postuler » (ils montent au survol, s'enfoncent au clic). Les trois boutons sont alignés en bas des cartes.

## [0.9.4] - 2027-01-01

### Modifié
- Dépôt GitHub renommé `GoHoreca` : nouvelles adresses du site (julien-fdz.github.io/GoHoreca/), de l'app et de la page de suivi. Dernières mentions de l'ancien nom retirées.
## [0.9.3] - 2027-01-01

### Ajouté
- Page de suivi : chaque étape se déplie avec une flèche et affiche sa fiche (tâches, tableaux, notes), par exemple les codes NACE de l'étape « Statut d'indépendant complémentaire ».
- Étape « Statut d'indépendant complémentaire » avec ses démarches et les codes NACE proposés.

## [0.9.2] - 2026-12-31

### Modifié
- Photos de la serveuse et du serveur (portraits rapprochés) : image descendue pour que la tête ne soit plus coupée en haut.

## [0.9.1] - 2026-12-31

### Modifié
- Photos d'accueil en meilleure qualité (1264 px au lieu de 800, à partir des fichiers fournis).
- La photo couvre toute la largeur, sans bordure blanche sur les côtés.
- Logo plus grand, menu du haut centré et agrandi.
- La photo d'accueil ne défile plus : une photo est tirée au hasard à chaque chargement et ne change qu'en actualisant la page.

## [0.9.0] - 2026-12-31

### Ajouté
- App : écran d'accueil « Bienvenue sur Go!Horeca » à l'ouverture (icône qui apparaît en rebond, logo, slogan, points de chargement), une fois par session, effacé dès que les offres sont prêtes.
- App : effets (cartes qui apparaissent l'une après l'autre, reflet sur « Postuler », badge Gold brillant, badge Urgent qui pulse, onglets et boutons qui réagissent au toucher). Tout est désactivé si le téléphone demande moins d'animations.

## [0.8.1] - 2026-12-31

### Modifié
- Ancien nom remplacé par Go!Horeca partout (site, app, page 404, documentation, licence, scripts Supabase) et adresses de contact en @gohoreca.be. Seule l'adresse du dépôt GitHub et du site garde « HoreCrew » jusqu'au renommage du dépôt.

## [0.8.0] - 2026-12-31

### Modifié
- Nouvelle identité **Go!Horeca** : logo (le « o » coiffé d'une toque), police Outfit, couleurs blanc, gris perle, noir et rouge #E01E26.
- Accueil : carrousel des 6 photos en plein écran, en fondu, avec le menu posé sur le haut de l'image. Titre « Quelle tenue vous va ? ».
- Les 3 mascottes (Cuisine, Salle, Service) servent de filtres par métier. Les filtres de contrat passent sous le titre « La carte du jour ».
- Bandeau employeur rouge, encart de l'app avec la nouvelle icône, pied de page noir avec le logo blanc.

### Ajouté
- Base de données Supabase (UE, Francfort) : tables des établissements, des offres et des candidatures, espace privé pour les CV, règles de sécurité testées (`supabase/migrations/`).
- Le site et l'app affichent aussi les offres réelles de la base, en plus des offres de démonstration. Si la base est injoignable, les offres de démonstration restent affichées.
- Une candidature à une offre réelle est enregistrée dans la base, avec le CV dans l'espace privé.

## [0.5.7] - 2026-12-31

### Modifié
- Nouvelles couleurs, reprises de la maquette : rouge (#D62828), rouge foncé pour le grand bandeau d'accueil, noir et crème. Filigrane blanc sur le bandeau et le pied de page (devenu noir), filigrane rouge léger sur le fond. Mode sombre et app mobile adaptés. Le nom Horecrew et les polices ne changent pas.

## [0.5.6] - 2026-12-31

### Modifié
- Cartes d'offres : grand emplacement pour le logo, badges sous le nom de l'établissement, salaire et ancienneté en haut à droite, grand bouton « Postuler » sur toute la largeur, « Voir le descriptif » centré en dessous. Version mobile adaptée.
- Effets : le logo pulse doucement, reflet lumineux sur « Publier une offre », icônes Horeca qui apparaissent à l'arrivée (toque, verre, tasse, couverts), titre et photo qui entrent en douceur, badge Gold doré et brillant, bouton Postuler qui s'enfonce au clic. Désactivés si l'appareil demande moins d'animations.
- Filigrane Horeca sur tout le fond de la page.

## [0.5.5] - 2026-12-30

### Modifié
- Page d'accueil : une photo différente à chaque visite, tirée au hasard parmi 6 photos Horeca (préparées dans Canva, optimisées en WebP de 800 px, environ 45 Ko chacune).

## [0.5.4] - 2026-12-30

### Ajouté
- Logo de l'établissement : l'employeur peut ajouter son logo en publiant une offre (PNG, JPG ou WebP, 5 Mo maximum, réduit automatiquement). Il remplace les initiales dans la liste des offres, l'aperçu et la page de l'offre.

## [0.5.3] - 2026-12-30

### Ajouté
- Page de suivi : lien vers l'étude de marché (page privée sur Claude, visible seulement par le propriétaire du compte).

## [0.5.2] - 2026-12-29

### Modifié
- Publication d'une offre : la « Description courte » est remplacée par un descriptif structuré, « À propos de l'établissement », « Vos missions » et « Profil recherché », avec un point par ligne (bouton « + Ajouter un point », touche Entrée, bouton × pour retirer, 8 points maximum).
- Liste des offres : chaque offre se déroule sur place avec « Voir le descriptif » (ou un clic sur la carte), comme dans l'app. Le titre et « Voir l'annonce complète » ouvrent la page de l'offre.
- Aperçu en direct du descriptif à côté du formulaire. L'annonce publiée affiche les mêmes rubriques à puces que les offres de démonstration.

## [0.5.1] - 2026-12-29

### Modifié
- Publication d'une offre : le bouton « Fourchette » du salaire est en couleur pour être repéré tout de suite.
- Urgence facultative, avec de nouveaux choix : En soirée, En semaine, Les week-ends, Saisonnier, Dépannage, Dès que possible. Recliquer sur un choix le retire.

### Supprimé
- Le choix « Recherche normale » (il suffit de ne rien sélectionner).

## [0.5.0] - 2026-12-29

### Modifié
- Nouveaux tarifs, payés à l'annonce, sans gratuité au lancement :
  - **Annonce Bronze** *urgence*, 49 € : badge Urgent, expiration automatique après 72 h.
  - **Annonce Silver**, 89 €, la plus choisie : 14 jours, jusqu'à 20 candidatures reçues par e-mail, garantie Horecrew.
  - **Annonce Gold**, 149 € : 30 jours, 7 jours en tête de liste, badge et contour dorés, candidatures illimitées, garantie Horecrew.
- Garantie Horecrew : sans candidature pendant la durée de l'annonce (Silver ou Gold), elle est prolongée gratuitement de 10 jours.
- Badge « ★ Gold » et contour doré pour les annonces Gold.
- Liste des offres : « Postuler en 30 s » devient un vrai bouton, plus visible.
- L'app mobile applique les mêmes règles que le site selon la formule : annonces Gold « À la une » pendant 7 jours, WhatsApp seulement sur les annonces Bronze, durées 72 h / 14 jours / 30 jours (champ `formule` dans `data/offres.json`).

### Supprimé
- Lancement gratuit, code FONDATEUR50, annonce offerte.
- Badge « Extra 72 h · encore X h » dans la liste des offres (le badge Urgent suffit).
- Bouton WhatsApp sur les annonces Silver et Gold : il est réservé à l'Annonce Bronze (urgence).

## [0.4.12] - 2026-12-28

### Modifié
- Publication d'une offre : adresse e-mail obligatoire et vérifiée pour recevoir les candidatures.
- Numéros de téléphone limités à 13 chiffres (format belge), dans la publication et dans le formulaire de candidature.

### Ajouté
- Champ « Autre avantage » (un seul, 40 caractères maximum), affiché en badge sur l'annonce.

## [0.4.11] - 2026-12-28

### Modifié
- Publication d'une offre : urgence « Recherche normale » (au lieu de « Pas urgent »), et deux nouveaux choix, « Cette semaine » et « Dès que possible ».
- La puce de la page d'accueil s'appelle simplement « Urgent » et regroupe toutes les offres urgentes.

## [0.4.10] - 2026-12-28

### Ajouté
- Publication d'une offre : choix « Autre ville… », avec le nom de la ville et sa province. La nouvelle ville apparaît ensuite dans la recherche et dans le filtre par province.

## [0.4.9] - 2026-12-28

### Modifié
- Publication d'une offre : salaire en **montant fixe** ou en **fourchette** (« entre … € et … € »), par heure, par mois ou par prestation, avec vérification des montants.
- Une offre publiée sans salaire affiche « À convenir ».

## [0.4.8] - 2026-12-28

### Ajouté
- Page de suivi : étape « Dépôt privé et Cloudflare Pages », avec ses tâches.

## [0.4.7] - 2026-12-28

### Ajouté
- Page « Suivi du projet » (`suivi/`) : étapes jusqu'au lancement, tâches à faire, dernières mises à jour et versions, lues en direct sur GitHub.

## [0.4.6] - 2026-12-24

### Supprimé
- Puce « Extra 72 h » de la page d'accueil (les offres Extra 72 h restent visibles avec leur badge).

## [0.4.5] - 2026-12-24

### Modifié
- Puces de filtre : CDD, CDI, Extra, Flexi-job, Indépendant, Étudiant (Traiteur et Events retirés).

## [0.4.4] - 2026-12-24

### Modifié
- Puces de filtre de la page d'accueil : CDD, CDI, Extra, Flexi-job, Indépendant, Traiteur, Events.

### Ajouté
- Type de contrat « Indépendant » (publication d'offre et données Google for Jobs).
- Secteurs Traiteur et Events sur les offres, avec une offre de démo « Chef traiteur indépendant·e ».

## [0.4.3] - 2026-12-24

### Supprimé
- Bloc de filtres « Contrat / Horaire » à côté des offres : la liste prend toute la largeur. Les puces au-dessus des offres restent disponibles pour filtrer.

## [0.4.2] - 2026-12-24

### Corrigé
- Les visiteurs reçoivent la nouvelle version du site dès sa mise en ligne (numéro de version sur les fichiers CSS et JS).

## [0.4.1] - 2026-12-24

### Ajouté
- Photo de la page d'accueil (serveuse et chef au passe), créée sur Canva, en WebP léger.

## [0.4.0] - 2026-12-24

### Ajouté
- App : descriptif déroulable de chaque annonce (infos clés, missions, profil, avantages), numéro d'annonce et bouton Partager.
- Site : lancement gratuit jusqu'au 30 juin 2027 (page Tarifs, publication sans paiement, FAQ adaptée). Packs de crédits annoncés pour la suite.
- Site : page d'accueil habillée d'un motif d'icônes Horeca, avec une fenêtre qui présente la dernière offre et le nombre d'offres urgentes.
- Documentation : méthode de travail (branches, commits, versions), contexte projet (`CLAUDE.md`), modèle économique, fiches de fonctionnalités.

### Modifié
- Adresses mises à jour après le changement de nom du compte GitHub (Julien-fdz).
- Option Shortlist retirée pendant le lancement.

### Corrigé
- Certains éléments masqués restaient visibles (moyen de paiement, champs du shift).
- Champs de recherche de la page d'accueil alignés.

## [0.3.1] - 2026-12-24

### Ajouté
- Lien « App mobile » dans le menu du site et carte « Les offres dans votre poche » sous la liste des offres.

## [0.3.0] - 2026-12-22

### Ajouté
- App mobile dans `app/` : fil d'offres de la plus récente à la plus ancienne, sans recherche, en deux onglets (Emplois CDI/CDD · Extras & urgences).
- Installable sur l'écran d'accueil (manifest + icônes), fonctionne hors ligne (service worker).
- Offres de démonstration dans `data/offres.json`, prêtes à être remplacées par la base de données.
- Vérification automatique étendue à l'app (HTML, JavaScript, JSON).

## [0.2.0] - 2026-12-20

### Modifié
- Code réorganisé : styles dans `assets/css/style.css`, logique dans `assets/js/app.js`.
- README refondu : badges, sommaire, structure du dépôt, feuille de route.

### Ajouté
- Documentation dans `docs/` : cahier des charges, plan WordPress, guide de mise à jour.
- Favicon, page 404 personnalisée.
- `robots.txt` et balise `noindex`, pour que les offres fictives n'apparaissent pas sur Google.
- Modèles d'issues et de Pull Request, vérification automatique du HTML et du JavaScript.
- `.gitignore`, `.editorconfig`, `LICENSE` (tous droits réservés).

## [0.1.0] - 2026-12-20

### Ajouté
- Première maquette cliquable de Horecrew, publiée sur GitHub Pages.
