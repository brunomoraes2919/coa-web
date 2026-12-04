-- 0042 — Tira a categoria 'painel' (Montagens de Painel, retirado em 04/12/2026) das duas regras que ainda a citavam.
-- Rodar DEPOIS do 0041. Em 04/12/2026 não havia nenhuma linha 'painel' em usuario_categorias (conferido antes).
--
-- 1. CHECK de usuario_categorias: a lista aceita deixa de ter 'painel' (ninguém mais pode receber esse acesso).
-- 2. Política mapas_fazendas_categoria (do 0025): a lista de categorias que leem as fazendas deixa de ter 'painel'.
-- As duas são refeitas a partir do que ESTÁ NO BANCO, só sem 'painel' (o resto da lista fica igual).
-- Tudo numa transação: se algo falhar (por exemplo, se ainda houver uma liberação 'painel'), nada muda.
--
-- Como desfazer: recriar o CHECK do 0040 e a política do 0025 (com 'painel').

begin;

set local lock_timeout = '5s';

do $$
declare
  def text;
  q text;
begin
  -- 1. CHECK
  select pg_get_constraintdef(oid) into def from pg_constraint where conname = 'usuario_categorias_categoria_check';
  def := replace(def, ', ''painel''::text', '');
  if def ~ 'painel' then raise exception 'O CHECK ainda cita painel depois da troca: %', def; end if;
  alter table public.usuario_categorias drop constraint usuario_categorias_categoria_check;
  execute 'alter table public.usuario_categorias add constraint usuario_categorias_categoria_check ' || def;

  -- 2. política de leitura das fazendas
  select qual into q from pg_policies where schemaname = 'public' and tablename = 'mapas_fazendas' and policyname = 'mapas_fazendas_categoria';
  if q is null then raise exception 'Política mapas_fazendas_categoria não encontrada.'; end if;
  q := replace(q, ', ''painel''::text', '');
  if q ~ 'painel' then raise exception 'A política ainda cita painel depois da troca: %', q; end if;
  execute 'alter policy mapas_fazendas_categoria on public.mapas_fazendas using (' || q || ')';
end;
$$;

commit;

-- Conferência (só leitura):
--   select pg_get_constraintdef(oid) from pg_constraint where conname = 'usuario_categorias_categoria_check';
--   select qual from pg_policies where policyname = 'mapas_fazendas_categoria';
