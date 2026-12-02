-- COA WEB — Mapas: cadastros das variedades liberados a todo usuário do Mapas (02/12/2026).
--
-- Até aqui só o administrador trocava a cor de uma variedade (mapas_variedade_cores, 0026) e gravava o nome comercial
-- (mapas_variedades, 0027). Agora qualquer usuário com a categoria Mapas faz as duas coisas. A regra restritiva por
-- categoria de cada tabela continua valendo (sem a categoria Mapas, nada), e no nome comercial só a coluna
-- nome_comercial pode ser alterada (grant do 0027). Fazendas e shapes e Safras seguem só do administrador.
--
-- Rodar UMA vez no SQL Editor do Supabase (pode rodar de novo sem estragar nada).

begin;

set local lock_timeout = '5s';

-- cores das variedades: trocar e apagar
drop policy if exists mapas_variedade_cores_update on public.mapas_variedade_cores;
create policy mapas_variedade_cores_update on public.mapas_variedade_cores
  for update to authenticated
  using ((select public.mapas_eh_usuario()) and (select public.tem_categoria('mapas')))
  with check ((select public.mapas_eh_usuario()) and (select public.tem_categoria('mapas')));

drop policy if exists mapas_variedade_cores_delete on public.mapas_variedade_cores;
create policy mapas_variedade_cores_delete on public.mapas_variedade_cores
  for delete to authenticated
  using ((select public.mapas_eh_usuario()) and (select public.tem_categoria('mapas')));

-- nome comercial das variedades
drop policy if exists mapas_variedades_update on public.mapas_variedades;
create policy mapas_variedades_update on public.mapas_variedades
  for update to authenticated
  using ((select public.mapas_eh_usuario()) and (select public.tem_categoria('mapas')))
  with check ((select public.mapas_eh_usuario()) and (select public.tem_categoria('mapas')));

commit;

-- Conferência: as regras de escrita das duas tabelas
select tablename, policyname, cmd
from pg_policies
where schemaname = 'public' and tablename in ('mapas_variedade_cores', 'mapas_variedades')
order by 1, 2;
