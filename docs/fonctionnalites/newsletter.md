# Fonctionnalité : newsletter

**Branche** : `feature/newsletter`

## Objectif
Permettre aux visiteurs de s'inscrire à une newsletter, avec deux listes séparées :
- **Candidats** (« Je cherche un job ») : les nouvelles offres Horeca, une fois par semaine.
- **Employeurs** (« Je recrute ») : conseils de recrutement et nouveautés Go!Horeca, une fois par mois.

Outil : **Brevo** (déjà choisi pour les e-mails). Plan gratuit : 300 e-mails par jour, 100 000 contacts.

## Tâches
- [x] Encadré « Restez au courant » sur la page d'accueil (choix candidat / employeur, e-mail, case de consentement)
- [x] Vérifications : e-mail valide, case de consentement obligatoire
- [x] Mode démo tant que Brevo n'est pas branché
- [ ] Toi : créer un compte Brevo gratuit (brevo.com)
- [ ] Toi : créer deux listes dans Brevo, « Candidats » et « Employeurs »
- [ ] Toi : créer un formulaire par liste, avec double confirmation (double opt-in), et me donner leurs adresses
- [ ] Coller les deux adresses dans `BREVO_FORMS` (`assets/js/app.js`)
- [ ] Ajouter la newsletter à la politique de confidentialité (pages légales, PR #6)

## RGPD
- Case de consentement non pré-cochée.
- Double confirmation par e-mail (réglage Brevo).
- Lien de désinscription dans chaque e-mail (automatique avec Brevo).
