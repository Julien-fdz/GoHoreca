# Modèle économique

Décision du 29 décembre 2026 : l'employeur **paie à l'annonce**, dès le lancement. Pas de période gratuite, pas d'annonce offerte, pas de packs de crédits.

## Formules (prix HTVA, TVA 21 % en sus)

| Formule | Prix | Durée | Contenu |
| --- | --- | --- | --- |
| Annonce Bronze *urgence* | 49 € | 72 h | Shift ce soir ou ce week-end, date et horaire, badge Urgent, contact direct par WhatsApp, expiration automatique |
| Annonce Silver (« le plus choisi ») | 89 € | 14 jours | Jusqu'à 20 candidatures, reçues par e-mail, idéale pour un CDI ou un CDD, garantie Go!Horeca |
| Annonce Gold | 149 € | 30 jours | 7 jours en tête de liste, badge Gold, contour doré, candidatures illimitées, garantie Go!Horeca |

- **Garantie Go!Horeca** (Silver et Gold) : aucune candidature pendant la durée de l'annonce, elle est prolongée gratuitement de 10 jours.
- **WhatsApp** réservé à Bronze (urgence). Silver et Gold : les candidats passent par le formulaire (e-mail), pour ne pas déranger l'employeur pendant 30 jours.
- **Silver** : Limite réglée par `SILVER_MAX` dans `assets/js/app.js`.
- **Site et app mobile** : mêmes règles selon la formule (Gold « À la une », WhatsApp seulement pour Bronze, mêmes durées).
- **Compte employeur obligatoire** et annonces vérifiées avant mise en ligne.
- Candidats : toujours gratuit et sans compte.
- **Option Shortlist** : masquée (`SHORTLIST=false`) tant que l'enregistrement d'agence de recrutement-sélection n'est pas vérifié (Wallonie, Bruxelles).
- Plusieurs établissements : sur demande (« Nous contacter »).

Les paiements passeront par **Mollie** (Bancontact, carte), branché avec Supabase.

## Indicateurs à suivre dès le lancement

- Annonces publiées par semaine, réparties entre Bronze, Silver et Gold.
- Candidatures par annonce, et délai avant la première candidature.
- Part des annonces Silver qui atteignent 20 candidatures (argument pour passer en Gold).
- Garanties déclenchées (annonces sans candidature).
- Établissements qui publient une deuxième annonce (fidélisation).
