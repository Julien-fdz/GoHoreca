-- =====================================================================
-- Go!Horeca : 3e script, à coller après les deux premiers (SQL Editor › New query › Run).
-- Limite de candidatures réglable par l'employeur :
--   * Bronze : illimitée (l'annonce ne dure que 24 h) ;
--   * Silver : 20 maximum, l'employeur peut choisir moins ;
--   * Gold   : illimitée par défaut, l'employeur peut fixer une limite.
-- Le nombre de candidatures reçues est compté pour afficher « Complet » sur le site,
-- sans jamais montrer qui a postulé.
-- =====================================================================
begin;

alter table public.offres
  add column max_candidatures integer
    check (max_candidatures is null or max_candidatures between 1 and 500),
  add column nb_candidatures integer not null default 0;

alter table public.offres add constraint silver_20_maximum
  check (formule <> 'silver' or max_candidatures is null or max_candidatures <= 20);

-- L'employeur choisit la limite ; le compteur, lui, n'est modifiable que par la base.
grant insert (max_candidatures) on public.offres to authenticated;
grant update (max_candidatures) on public.offres to authenticated;

-- Refuser une candidature quand l'offre est complète.
drop trigger candidatures_limite_silver on public.candidatures;
drop function private.limite_silver();

create function private.limite_candidatures()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  f text;
  m integer;
  n integer;
  lim integer;
begin
  select o.formule, o.max_candidatures, o.nb_candidatures into f, m, n
  from public.offres o where o.id = new.offre_id
  for update;
  lim := case
    when f = 'bronze' then null
    when m is not null then m
    when f = 'silver' then 20
    else null
  end;
  if lim is not null and n >= lim then
    raise exception 'Cette offre a atteint le nombre maximum de candidatures.';
  end if;
  update public.offres set nb_candidatures = nb_candidatures + 1 where id = new.offre_id;
  return new;
end;
$$;
revoke all on function private.limite_candidatures() from public, anon, authenticated;

create trigger candidatures_limite
  before insert on public.candidatures
  for each row execute function private.limite_candidatures();

-- Recompter les candidatures déjà reçues.
update public.offres o set nb_candidatures = (select count(*) from public.candidatures c where c.offre_id = o.id);

commit;
