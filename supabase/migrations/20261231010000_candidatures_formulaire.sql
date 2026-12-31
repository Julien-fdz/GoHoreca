-- =====================================================================
-- Go!Horeca : 2e script, à coller après le premier (SQL Editor › New query › Run).
-- Aligne la table des candidatures et les catégories sur les formulaires du site :
--   * le candidat donne son prénom et son téléphone ; l'e-mail est facultatif ;
--   * on garde aussi son statut, sa commune, son expérience, ses disponibilités
--     et ses langues ;
--   * les catégories d'offres sont celles du site (plonge et management en plus).
-- =====================================================================

begin;

-- Catégories d'offres identiques au site.
alter table public.offres drop constraint offres_categorie_check;
alter table public.offres add constraint offres_categorie_check
  check (categorie in ('cuisine', 'salle', 'bar', 'plonge', 'hotel', 'management', 'autre'));

-- Candidatures : le prénom suffit, le téléphone devient obligatoire, l'e-mail facultatif.
alter table public.candidatures rename column nom to prenom;
alter table public.candidatures alter column email drop not null;
alter table public.candidatures drop constraint candidatures_email_check;
alter table public.candidatures add constraint candidatures_email_check
  check (email is null or (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 200));
-- Base encore vide au moment de ce script : rien de réel n'est supprimé.
delete from public.candidatures where telephone is null;
alter table public.candidatures alter column telephone set not null;
alter table public.candidatures add constraint candidatures_telephone_format
  check (telephone ~ '^\+?[0-9 ./-]{9,20}$');

alter table public.candidatures
  add column statut        text check (char_length(statut) <= 40),
  add column commune       text check (char_length(commune) <= 80),
  add column experience    text check (char_length(experience) <= 40),
  add column disponibilite text check (char_length(disponibilite) <= 40),
  add column langues       text[] not null default '{}' check (cardinality(langues) <= 8);

-- Droits d'envoi pour les visiteurs (les colonnes qu'un candidat peut remplir).
revoke insert on public.candidatures from anon, authenticated;
grant insert (offre_id, prenom, email, telephone, message, cv_path,
              statut, commune, experience, disponibilite, langues)
  on public.candidatures to anon, authenticated;

commit;
