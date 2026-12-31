-- =====================================================================
-- Go!Horeca : une offre de test, pour vérifier que tout fonctionne.
-- Avant : Supabase › Authentication › Users › Add user › Create new user
--         (ton adresse e-mail, un mot de passe, « Auto Confirm User » coché).
-- Ensuite : remplace TON_EMAIL ci-dessous (2 fois), puis SQL Editor › Run.
-- L'offre reste en ligne 3 jours, puis disparaît toute seule.
-- =====================================================================
with employeur as (
  select id from auth.users where lower(email) = lower('TON_EMAIL')
), etab as (
  insert into public.etablissements (owner_id, nom, ville)
  select id, 'Établissement de test', 'Bruxelles' from employeur
  returning id, owner_id
)
insert into public.offres (owner_id, etablissement_id, titre, categorie, contrat, horaire, ville,
                           salaire, unite, description, missions, profil, avantages,
                           formule, statut, publiee_le, expire_le)
select owner_id, id, 'Offre de test Go!Horeca', 'salle', 'CDI', 'continu', 'Bruxelles',
       '2 400 €', 'brut / mois', 'Offre créée pour tester la base de données Go!Horeca.',
       array['Vérifier que l''offre s''affiche'], array['Aucun'], array['Test'],
       'silver', 'publiee', now(), now() + interval '3 days'
from etab;

-- Vérification : doit afficher 1 ligne. Si 0 ligne, l'adresse TON_EMAIL ne correspond à aucun utilisateur.
select o.titre, e.nom, o.expire_le
from public.offres o join public.etablissements e on e.id = o.etablissement_id
where e.owner_id = (select id from auth.users where lower(email) = lower('TON_EMAIL'));
