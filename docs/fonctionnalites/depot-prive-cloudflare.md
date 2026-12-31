# Fonctionnalité : dépôt privé et publication avec Cloudflare Pages

**Branche** : `feature/depot-prive-cloudflare` · **Version visée** : v0.5.0

## Objectif
Protéger le dépôt (historique, documentation, futur code serveur) en le passant en **privé**, tout en gardant le site en ligne gratuitement grâce à **Cloudflare Pages**.

Rappel : le code envoyé aux visiteurs (HTML, CSS, JavaScript) reste toujours visible dans leur navigateur. C'est le cas pour tous les sites. Ce qui devient privé, c'est le dépôt GitHub.

## Tâches
- [ ] Toi : créer un compte Cloudflare (gratuit)
- [ ] Toi : dans Cloudflare, Workers & Pages → Créer → Pages → Connecter à Git → choisir le dépôt HoreCrew
- [ ] Claude : régler la publication (aucune étape de build, dossier racine) et vérifier le site sur l'adresse `….pages.dev`
- [ ] Claude : adapter la page de suivi, pour qu'elle reçoive ses données à chaque mise en ligne au lieu de lire GitHub en direct
- [ ] Claude : mettre à jour les liens (README, CLAUDE.md, page 404, app)
- [ ] Toi : passer le dépôt GitHub en privé (Settings → Change visibility)
- [ ] Toi : désactiver GitHub Pages (Settings → Pages)
- [ ] Toi : déposer la marque « Go!Horeca » à l'OBPI/BOIP (facultatif, mais conseillé)

## À savoir
- L'adresse du site change : `julien-fdz.github.io/HoreCrew` laisse la place à `….pages.dev`, puis à **gohoreca.be** (étape suivante).
- Rien ne change dans la méthode : branches, Pull Requests, mise en ligne automatique à chaque fusion.
- Cloudflare Pages gratuit : sites, requêtes et bande passante illimités, jusqu'à 500 mises en ligne par mois.

## Terminé quand
Le site s'affiche sur Cloudflare Pages, le dépôt GitHub est privé et la page de suivi fonctionne toujours.
