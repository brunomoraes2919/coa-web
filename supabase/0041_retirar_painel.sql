-- 0041 — Retira do banco o módulo Montagens de Painel (o site deixou de ter o módulo em 04/12/2026, main 9ec8378).
--
-- O que sai: as tabelas public.painel_montagens e public.painel_tv (com os gatilhos e as políticas delas) e as
-- funções public.painel_tocar() e public.painel_tv_tocar(), todas criadas no 0025_painel.sql.
--
-- Antes de apagar: a função da Aderência (public.aderencia_dados, do 0033) soma as ações gravadas nessas duas tabelas.
-- Ela é recriada a partir da definição QUE ESTÁ NO BANCO, só sem as duas linhas do painel (as permissões continuam,
-- porque é "create or replace"). Se qualquer outra função ainda citar as tabelas, o script para sem apagar nada.
--
-- O que fica: a regra (CHECK) de usuario_categorias continua aceitando 'painel' e as liberações antigas
-- continuam lá, sem uso (o site não mostra mais o módulo). A Aderência deixa de contar as ações antigas do painel.
--
-- Rodar no SQL Editor do Supabase. Tudo numa transação: se algo falhar, nada muda.

begin;

do $$
declare
  d text;
  n int;
begin
  d := pg_get_functiondef('public.aderencia_dados(date, date)'::regprocedure);
  d := regexp_replace(d, '\s*union all select [a-z_]+, [a-z_]+ from public\.painel_(montagens|tv)\M', '', 'g');
  if d ~ 'painel_(montagens|tv)' then
    raise exception 'A função aderencia_dados ainda cita as tabelas do painel depois da troca: conferir à mão.';
  end if;
  execute d;

  select count(*) into n
    from pg_proc p join pg_namespace s on s.oid = p.pronamespace
   where s.nspname = 'public'
     and p.proname not in ('painel_tocar', 'painel_tv_tocar')
     and p.prosrc ~ 'painel_(montagens|tv)';
  if n > 0 then
    raise exception 'Ainda há % função(ões) que citam as tabelas do painel: nada foi apagado.', n;
  end if;
end;
$$;

-- painel_tv aponta para painel_montagens (painel_tv_montagem_id_fkey): sai primeiro
drop table if exists public.painel_tv;
drop table if exists public.painel_montagens;
drop function if exists public.painel_tocar();
drop function if exists public.painel_tv_tocar();

commit;

-- Conferência (deve voltar zero linhas):
-- select table_name from information_schema.tables where table_schema = 'public' and table_name like 'painel%';
