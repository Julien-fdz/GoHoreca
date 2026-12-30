# Fonctionnalité : logo de l'établissement

**Branche** : `feature/logo-etablissement`

## Objectif
L'employeur ajoute le logo de son établissement en publiant une offre. Le logo remplace les initiales à côté de ses annonces.

## Tâches
- [x] Champ « Logo de l'établissement » (facultatif) à l'étape 2 du formulaire, avec aperçu, « Changer » et « Retirer »
- [x] Contrôles : PNG, JPG ou WebP, 5 Mo maximum ; image réduite à 192 px côté navigateur
- [x] Logo affiché dans la liste des offres, l'aperçu en direct et la page de l'offre
- [ ] Avec Supabase : stocker les logos dans Supabase Storage (un logo par établissement, réutilisé pour toutes ses annonces)
- [ ] Avec Supabase : pouvoir changer le logo depuis « Mes annonces », et que l'administrateur puisse le modifier
- [ ] App mobile : afficher le logo quand les offres viendront de Supabase
