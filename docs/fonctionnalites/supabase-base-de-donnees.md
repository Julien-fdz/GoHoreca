# Fonctionnalité : base de données Supabase

**Branche** : `feature/supabase-base-de-donnees` · **Version visée** : v0.7.0

## Objectif
Les offres, les candidatures et les CV sont enregistrés pour de vrai. Le site et l'app lisent les mêmes offres.

## Tâches
- [x] Toi : créer un compte Supabase et un projet, région **Frankfurt (eu-central-1)**
- [x] Toi : me donner l'adresse du projet (Project URL) et la clé publique `publishable` ou `anon` (jamais la clé `service_role` ni le mot de passe)
- [x] Claude : écrire le schéma SQL (tables `offres`, `etablissements`, `candidatures`, stockage privé `cv`) et les règles de sécurité (RLS), testé : `supabase/migrations/20261231000000_schema_initial.sql`
- [x] Toi : coller le script SQL dans l'éditeur SQL de Supabase (mode d'emploi ci-dessous)
- [x] Toi : coller le 2e script `supabase/migrations/20261231010000_candidatures_formulaire.sql` (même méthode)
- [x] Claude : brancher l'app (`app/`) sur Supabase, en plus de `data/offres.json` tant qu'il n'y a pas d'offres réelles
- [x] Claude : brancher le formulaire de candidature du site (avec envoi du CV dans le stockage privé), testé avec une base simulée
- [x] Toi : créer une offre de test (script fourni par Claude)
- [ ] Toi : postuler à « Offre de test Go!Horeca » depuis ton téléphone et vérifier la candidature dans Supabase : une candidature envoyée doit apparaître dans Supabase

## Terminé quand
Une candidature envoyée depuis le site est visible dans Supabase, et l'app affiche les offres de la base.

## Mode d'emploi : coller le script dans Supabase
1. Ouvre le fichier `supabase/migrations/20261231000000_schema_initial.sql` sur GitHub (branche `feature/supabase-base-de-donnees`), clique sur l'icône **Copier** (deux carrés) en haut à droite du fichier.
2. Sur supabase.com, ouvre ton projet, menu de gauche **SQL Editor**, puis **New query**.
3. Colle le script, clique sur **Run** (en bas à droite). Le message attendu est *Success. No rows returned*.
4. Vérifie dans **Table Editor** : trois tables `etablissements`, `offres`, `candidatures`, et dans **Storage** : un espace `cv` marqué *Private*.
5. Menu **Advisors › Security Advisor** : il ne doit y avoir aucune alerte rouge. Envoie une capture s'il y en a.

À ne lancer qu'une fois : relancé, le script s'arrête sur « already exists » sans rien casser.

## Ce que le script protège
- Un visiteur sans compte voit seulement les offres publiées et non expirées, et peut envoyer une candidature avec son CV, sans pouvoir relire celles des autres.
- Un employeur ne voit et ne modifie que ses établissements, ses offres et les candidatures reçues.
- Personne ne peut publier une offre soi-même ni changer sa durée : ce sera fait par le serveur après le paiement Mollie.
- WhatsApp uniquement sur les annonces Bronze ; 20 candidatures maximum sur une annonce Silver.
