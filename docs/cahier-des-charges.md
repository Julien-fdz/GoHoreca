# Cahier des charges : Go!Horeca

La maquette en ligne sert de cahier des charges visuel. Ce document en résume les règles.

## Cible

- **Candidats** : professionnels de l'Horeca en Belgique (cuisine, salle, bar, plonge, hôtel, management), y compris étudiants, flexi-jobs et extras.
- **Employeurs** : restaurants, brasseries, bars, hôtels et traiteurs, d'abord à Bruxelles et en Wallonie.

## Parcours candidat

1. **Recherche** : texte libre (métier, établissement), ville ou province, filtres rapides, filtres Contrat et Horaire.
2. **Fiche offre** : contrat, horaire, salaire indicatif, missions, profil recherché, mention de la CP 302.
3. **Candidature en 30 s**, sans compte :
   - obligatoire : prénom, téléphone, statut, commune ou code postal, consentement RGPD ;
   - facultatif : email, expérience, disponibilité, langues, CV (5 Mo maximum).
4. **Alternative** : candidature via WhatsApp, avec un message pré-rempli.

## Parcours employeur

1. **Poste et contrat** : intitulé, catégorie, ville, contrat, horaire, salaire, urgence, description.
2. **Établissement** : nom, contact, téléphone, email, avantages (logement, pourboires).
3. **Formule et paiement** : choix de la formule, option Shortlist, code promo, Bancontact ou carte.
4. **Mes annonces** : statistiques, liste des annonces, candidats avec boutons Appeler et WhatsApp.

## Formules (prix HTVA, TVA 21 % en sus)

| Formule | Prix | Durée | Avantages |
| --- | --- | --- | --- |
| Annonce Bronze *urgence* | 49 € | 72 h | Date et horaire du shift, badge Urgent, expiration automatique |
| Annonce Silver | 89 € | 14 jours | Jusqu'à 20 candidatures reçues par e-mail, garantie Go!Horeca |
| Annonce Gold | 149 € | 30 jours | 7 jours en tête de liste, badge Gold, candidatures illimitées, garantie Go!Horeca |
| Option Shortlist | masquée | par annonce | En attente de la vérification de l'enregistrement d'agence |

- **Garantie** (Silver et Gold) : aucune candidature pendant la durée de l'annonce, et elle est prolongée gratuitement de 10 jours.
- **Lancement** : pas de gratuité ni de code promo (décision du 29/12/2026).

## Règles métier

- Tri des offres : d'abord les annonces Gold en tête de liste, ensuite les plus récentes.
- Badge « Nouveau » pendant moins de 24 h.
- Expiration : 72 h (Bronze), 14 jours (Silver), 30 jours (Gold). Mêmes règles sur le site et dans l'app.
- Données des candidats conservées 6 mois et transmises uniquement à l'employeur concerné.

## Exigences techniques

- Pensé d'abord pour mobile, avec mode sombre automatique.
- Accessibilité : focus visible, zones tactiles de 44 px minimum, messages d'erreur annoncés.
- SEO : `schema.org/JobPosting` sur chaque offre (activé en production seulement).
- Langues : français, puis néerlandais (les traductions sont déjà préparées dans `assets/js/app.js`).
