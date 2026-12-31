-- =====================================================================
-- Go!Horeca : schéma initial de la base de données (Supabase)
-- À coller une seule fois dans Supabase › SQL Editor › New query › Run.
--
-- Qui peut faire quoi :
--   * Tout le monde (sans compte)  : lire les offres publiées et non expirées,
--                                    envoyer une candidature et son CV.
--   * Un employeur connecté         : gérer ses établissements et ses offres,
--                                    lire les candidatures reçues et les CV.
--   * Le serveur (après paiement Mollie, avec la clé service_role gardée
--     dans les secrets de Supabase) : publier une offre, fixer ses dates.
-- Chaque table a la sécurité par ligne (RLS) activée.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Établissements (le restaurant, l'hôtel, le traiteur…)
-- ---------------------------------------------------------------------
create table public.etablissements (
  id          uuid primary key default gen_random_uuid(),
  owner_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  nom         text not null check (char_length(nom) between 2 and 120),
  ville       text not null check (char_length(ville) between 2 and 80),
  logo_url    text check (logo_url is null or char_length(logo_url) <= 500),
  cree_le     timestamptz not null default now()
);
create index etablissements_owner_id_idx on public.etablissements (owner_id);

alter table public.etablissements enable row level security;

-- Le nom, la ville et le logo s'affichent sur les offres : lecture publique.
create policy "Lecture publique des établissements"
  on public.etablissements for select
  to anon, authenticated
  using (true);

create policy "Un employeur crée ses établissements"
  on public.etablissements for insert
  to authenticated
  with check ((select auth.uid()) = owner_id);

create policy "Un employeur modifie ses établissements"
  on public.etablissements for update
  to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

create policy "Un employeur supprime ses établissements"
  on public.etablissements for delete
  to authenticated
  using ((select auth.uid()) = owner_id);

grant select on public.etablissements to anon, authenticated;
grant insert (nom, ville, logo_url) on public.etablissements to authenticated;
grant update (nom, ville, logo_url) on public.etablissements to authenticated;
grant delete on public.etablissements to authenticated;

-- ---------------------------------------------------------------------
-- 2. Offres d'emploi
-- ---------------------------------------------------------------------
create table public.offres (
  id                uuid primary key default gen_random_uuid(),
  owner_id          uuid not null default auth.uid() references auth.users (id) on delete cascade,
  etablissement_id  uuid not null references public.etablissements (id) on delete cascade,

  titre       text not null check (char_length(titre) between 2 and 120),
  categorie   text not null default 'cuisine'
              check (categorie in ('cuisine', 'salle', 'bar', 'hotel', 'autre')),
  contrat     text not null
              check (contrat in ('CDI', 'CDD', 'Extra', 'Flexi-job', 'Étudiant', 'Indépendant')),
  horaire     text check (char_length(horaire) <= 60),
  ville       text not null check (char_length(ville) between 2 and 80),
  salaire     text check (char_length(salaire) <= 60),
  unite       text check (char_length(unite) <= 30),
  urgence     text check (urgence in ('soir', 'semaine', 'weekend', 'saison', 'depannage', 'asap')),
  debut       text check (char_length(debut) <= 80),
  description text check (char_length(description) <= 2000),
  missions    text[] not null default '{}' check (cardinality(missions) <= 12),
  profil      text[] not null default '{}' check (cardinality(profil) <= 12),
  avantages   text[] not null default '{}' check (cardinality(avantages) <= 12),
  logement    boolean not null default false,
  pourboires  boolean not null default false,

  -- Formule payée : bronze (72 h, WhatsApp), silver (14 j, 20 candidatures), gold (30 j).
  formule     text not null default 'silver' check (formule in ('bronze', 'silver', 'gold')),
  whatsapp    text check (char_length(whatsapp) <= 30),

  -- Géré par le serveur après paiement (l'employeur ne peut pas le modifier).
  statut            text not null default 'brouillon'
                    check (statut in ('brouillon', 'en_attente', 'publiee', 'expiree')),
  publiee_le        timestamptz,
  expire_le         timestamptz,
  en_tete_jusqu_au  timestamptz,

  cree_le     timestamptz not null default now(),
  modifie_le  timestamptz not null default now(),

  -- Seules les annonces Bronze (urgence) affichent un numéro WhatsApp.
  constraint whatsapp_bronze_seulement check (whatsapp is null or formule = 'bronze'),
  -- Une offre publiée a toujours une date de fin.
  constraint publiee_avec_dates check (statut <> 'publiee' or (publiee_le is not null and expire_le is not null))
);
create index offres_owner_id_idx         on public.offres (owner_id);
create index offres_etablissement_id_idx on public.offres (etablissement_id);
-- Liste publique : offres publiées, les plus récentes d'abord.
create index offres_publiees_idx on public.offres (publiee_le desc) where statut = 'publiee';

alter table public.offres enable row level security;

create policy "Lecture publique des offres en ligne"
  on public.offres for select
  to anon, authenticated
  using (statut = 'publiee' and expire_le > now());

create policy "Un employeur voit toutes ses offres"
  on public.offres for select
  to authenticated
  using ((select auth.uid()) = owner_id);

create policy "Un employeur crée une offre pour son établissement"
  on public.offres for insert
  to authenticated
  with check (
    (select auth.uid()) = owner_id
    and statut in ('brouillon', 'en_attente')
    and exists (
      select 1 from public.etablissements e
      where e.id = etablissement_id and e.owner_id = (select auth.uid())
    )
  );

create policy "Un employeur modifie ses offres"
  on public.offres for update
  to authenticated
  using ((select auth.uid()) = owner_id)
  with check (
    (select auth.uid()) = owner_id
    and exists (
      select 1 from public.etablissements e
      where e.id = etablissement_id and e.owner_id = (select auth.uid())
    )
  );

create policy "Un employeur supprime ses brouillons"
  on public.offres for delete
  to authenticated
  using ((select auth.uid()) = owner_id and statut = 'brouillon');

-- Les colonnes de publication (statut, dates, formule) ne figurent pas ici :
-- seul le serveur peut les changer, après le paiement.
grant select on public.offres to anon, authenticated;
grant insert (etablissement_id, titre, categorie, contrat, horaire, ville, salaire, unite,
              urgence, debut, description, missions, profil, avantages, logement, pourboires,
              formule, whatsapp)
  on public.offres to authenticated;
grant update (etablissement_id, titre, categorie, contrat, horaire, ville, salaire, unite,
              urgence, debut, description, missions, profil, avantages, logement, pourboires,
              whatsapp)
  on public.offres to authenticated;
grant delete on public.offres to authenticated;

-- Date de dernière modification tenue à jour automatiquement.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create function private.maj_modifie_le()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.modifie_le := now();
  return new;
end;
$$;

create trigger offres_modifie_le
  before update on public.offres
  for each row execute function private.maj_modifie_le();

-- ---------------------------------------------------------------------
-- 3. Candidatures (envoyées sans compte)
-- ---------------------------------------------------------------------
create table public.candidatures (
  id         uuid primary key default gen_random_uuid(),
  offre_id   uuid not null references public.offres (id) on delete cascade,
  nom        text not null check (char_length(nom) between 2 and 120),
  email      text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 200),
  telephone  text check (char_length(telephone) <= 30),
  message    text check (char_length(message) <= 2000),
  cv_path    text check (cv_path is null or cv_path like 'candidatures/%'),
  cree_le    timestamptz not null default now()
);
create index candidatures_offre_id_idx on public.candidatures (offre_id, cree_le desc);

alter table public.candidatures enable row level security;

create policy "Tout le monde peut postuler à une offre en ligne"
  on public.candidatures for insert
  to anon, authenticated
  with check (
    exists (
      select 1 from public.offres o
      where o.id = offre_id and o.statut = 'publiee' and o.expire_le > now()
    )
  );

create policy "Un employeur lit les candidatures de ses offres"
  on public.candidatures for select
  to authenticated
  using (
    exists (
      select 1 from public.offres o
      where o.id = offre_id and o.owner_id = (select auth.uid())
    )
  );

-- Pas de lecture pour les candidats : le site envoie la candidature sans la relire.
grant insert (offre_id, nom, email, telephone, message, cv_path)
  on public.candidatures to anon, authenticated;
grant select on public.candidatures to authenticated;

-- Formule Silver : 20 candidatures maximum par offre.
-- (Fonction dans un schéma privé, non accessible depuis le site.)
create function private.limite_silver()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  f text;
  n integer;
begin
  select o.formule into f from public.offres o where o.id = new.offre_id;
  if f = 'silver' then
    select count(*) into n from public.candidatures c where c.offre_id = new.offre_id;
    if n >= 20 then
      raise exception 'Cette offre a atteint le nombre maximum de candidatures.';
    end if;
  end if;
  return new;
end;
$$;
revoke all on function private.limite_silver() from public, anon, authenticated;

create trigger candidatures_limite_silver
  before insert on public.candidatures
  for each row execute function private.limite_silver();

-- ---------------------------------------------------------------------
-- 4. Stockage privé des CV (PDF, Word ou photo, 5 Mo maximum)
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('cv', 'cv', false, 5242880, array[
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/jpeg', 'image/png'
]);

create policy "Tout le monde peut déposer un CV"
  on storage.objects for insert
  to anon, authenticated
  with check (bucket_id = 'cv' and (storage.foldername(name))[1] = 'candidatures');

create policy "Un employeur lit les CV reçus pour ses offres"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'cv'
    and exists (
      select 1
      from public.candidatures c
      join public.offres o on o.id = c.offre_id
      where c.cv_path = storage.objects.name
        and o.owner_id = (select auth.uid())
    )
  );
