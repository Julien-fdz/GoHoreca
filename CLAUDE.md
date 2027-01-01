# Contexte projet pour Claude

Ce fichier donne le contexte du projet à toute nouvelle session de Claude (ou à un développeur). À tenir à jour.

## Le projet

**Go!Horeca** (anciennement Horecrew) : site d'emploi 100 % Horeca pour la Belgique francophone (Bruxelles, Wallonie). Slogan : « Le job Horeca, en 30 secondes. »
- Propriétaire : Julien-fdz (anciennement luffy-AI-21) (débutant sur GitHub : toujours expliquer simplement, en français).
- Statut : prototype en ligne (v0.9.2, identité Go!Horeca, base Supabase branchée), offres fictives, `noindex`.
- Site : https://julien-fdz.github.io/GoHoreca/ · App : https://julien-fdz.github.io/GoHoreca/app/ · Suivi : https://julien-fdz.github.io/GoHoreca/suivi/
- La page de suivi lit les fiches `docs/fonctionnalites/*.md` des branches : garder leurs cases à cocher à jour (les lignes « - [ ] Toi : … » deviennent la liste « À faire de ton côté »).

## Décisions prises

| Date | Décision |
| --- | --- |
| 2026-12-21 | Architecture « option B » : garder notre front, backend **Supabase** (UE), paiements **Mollie**, e-mails **Brevo**. Pas de WordPress. |
| 2026-12-22 | App mobile : variante **A1**, deux onglets (Emplois CDI/CDD · Extras & urgences = Extra, Flexi-job, Étudiant), sans recherche, ordre chronologique. |
| 2026-12-22 | Flexi-jobs et jobs étudiants classés avec les extras. Un CDI urgent reste dans les emplois, avec un badge Urgent. |
| 2026-12-24 | Méthode Git : une branche par fonctionnalité, Pull Request vers `main`, versions taguées (voir `docs/methode-de-travail.md`). |
| 2026-12-24 | Compte GitHub renommé `luffy-AI-21` → `Julien-fdz`. Projet : à terme dans une organisation au nom de la future société ; l'adresse définitive sera ~~horecrew.be~~ gohoreca.be (voir 2026-12-31). |
| 2026-12-24 | ~~Lancement gratuit jusqu'au 30 juin 2027~~ (annulé le 2026-12-29). Compte employeur obligatoire, annonces vérifiées. |
| 2026-12-24 | ~~Packs de crédits~~ (remplacés le 2026-12-29) (ex. 1 crédit = annonce classique, 5 crédits = annonce express). Voir `docs/modele-economique.md`. |
| 2026-12-24 | Ordre des chantiers : Supabase, domaine, pages légales, lancement. Mollie dès le lancement (plus de période gratuite). |
| 2026-12-28 | Protéger le dépôt : passage en **privé** et publication avec **Cloudflare Pages** (gratuit, compatible gohoreca.be), avant ou avec l'étape domaine. Fiche : `docs/fonctionnalites/depot-prive-cloudflare.md` (PR #19). |
| 2026-12-29 | ~~Tarifs 49 / 89 / 149 €~~ (remplacés le 2027-01-01) **Tarifs à l'annonce, sans gratuité** : Bronze *urgence* 49 € (72 h, seule formule avec WhatsApp), Silver 89 € (14 j, 20 candidatures max par e-mail, garantie, « le plus choisi »), Gold 149 € (30 j, 7 j en tête, badge et contour dorés, illimité, garantie). Le site et l'app appliquent les mêmes règles selon la formule (champ `formule` : bronze, silver, gold). Garantie : +10 jours si aucune candidature. Shortlist masquée (`SHORTLIST=false`). Voir `docs/modele-economique.md`. |
| 2026-12-31 | ~~Nouvelles couleurs~~ (remplacées le même jour par la charte Go!Horeca, v0.8.0) (v0.5.7) : rouge #D62828, rouge foncé #A3271B pour le bandeau d'accueil, noir #111111, crème #F4F1EA. Nom **GoHoreca** envisagé (maquette « Noms de marque ») mais pas adopté : domaine et marque à vérifier. Le site garde le nom Horecrew. |
| 2026-12-31 | **Nom du projet : GoHoreca**, logo écrit **« Go!Horeca »** (le « o » coiffé d'une toque, « ! » rouge penché ; icône d'app : « o! » sur carré noir). Remplace le nom Horecrew. À faire avant le lancement : vérifier le domaine (gohoreca.be) et la marque (Benelux, BOIP), puis renommer le site, l'app et le dépôt. Charte : blanc #FFFFFF, gris perle #F3F3F3, noir #111111, rouge #E01E26 ; police **Outfit** (titres extra-gras, textes regular) ; mascottes « l'équipe des O » (toque = cuisine, nœud papillon = salle, cloche = service) ; ton : « Quelle tenue vous va ? ». |
| 2027-01-01 | **Nouveaux tarifs (v0.10.0)** : Bronze 29 € (24 h en ligne, shift urgent, contact direct par WhatsApp), Silver 59 € (14 j, idéale pour un saisonnier, un étudiant, un CDD, candidatures par e-mail, offre partagée sur les réseaux, garantie ; 20 candidatures maximum, limite réglable par l'employeur), Gold 99 € (idéale pour un CDI, 30 j dont 7 j en tête du site, badge Gold et encadré doré, candidatures illimitées (limite réglable), offre partagée sur les réseaux, garantie). Bronze illimitée sans mention. Offre complète : badge « Complet », floutée, descriptif et candidature bloqués. Pas de bannière, pas de sélection de candidats. Formules nommées simplement Bronze, Silver, Gold. |

## Règles de travail

- Ne jamais committer directement sur `main` : passer par `feature/…`, `fix/…` ou `docs/…`, puis une PR.
- Messages de commit en français, à l'infinitif (« Ajouter… », « Corriger… »).
- Mettre à jour `CHANGELOG.md` à chaque version, et ce fichier à chaque décision importante.
- Nom : toujours écrire **Go!Horeca** (textes) ou gohoreca (adresses). Le dépôt GitHub s'appelle `GoHoreca` (renommé le 2027-01-01, anciennement `HoreCrew`).
- Garder `noindex` tant que les offres sont fictives (sinon de fausses offres apparaîtraient sur Google for Jobs).
- Aucun secret dans le dépôt : la clé `service_role` Supabase et la clé Mollie vont dans les secrets de Supabase, jamais dans le front.
- Option Shortlist : ne pas la vendre avant d'avoir vérifié l'enregistrement d'agence de recrutement-sélection (Wallonie, Bruxelles).

## Structure

`index.html` + `assets/` (site) · `app/` (app mobile) · `data/offres.json` (offres de démo) · `docs/` (documentation) · `.github/` (CI, modèles).
