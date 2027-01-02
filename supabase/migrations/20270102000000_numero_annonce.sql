-- Go!Horeca : numéro d'annonce court et lisible (GH-1001, GH-1002…).
-- À coller dans Supabase : SQL Editor > New query > Run.
-- Le numéro est donné automatiquement par la base, dans l'ordre de publication.
-- Personne ne peut le choisir ni le modifier (ni l'employeur, ni un visiteur).

begin;

alter table public.offres add column if not exists numero bigint;

-- (Si le script est collé une deuxième fois, cette partie ne fait rien.)
do $$
declare suivant bigint;
begin
  if not exists (select 1 from pg_attribute
                 where attrelid = 'public.offres'::regclass and attname = 'numero' and attidentity <> '') then
    -- Les offres déjà présentes reçoivent un numéro dans l'ordre de leur publication.
    update public.offres o set numero = 1000 + t.rang
    from (select id, row_number() over (order by publiee_le, id) as rang from public.offres) t
    where o.id = t.id and o.numero is null;
    alter table public.offres alter column numero set not null;
    -- Les offres suivantes recevront automatiquement le numéro suivant.
    select coalesce(max(numero), 1000) + 1 into suivant from public.offres;
    execute format('alter table public.offres alter column numero add generated always as identity (start with %s)', suivant);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'offres_numero_unique') then
    alter table public.offres add constraint offres_numero_unique unique (numero);
  end if;
end $$;

commit;
