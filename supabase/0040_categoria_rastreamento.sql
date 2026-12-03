-- COA WEB — categoria nova "Rastreamento" (chave 'rastreamento'): veículos ao vivo, histórico e relatórios do Tracker,
-- somente leitura, no módulo rastreamento/ (cartão "Rastreamento" do index.html).
-- Rodar UMA vez no SQL Editor do Supabase, DEPOIS do 0039 (pode rodar de novo sem estragar nada).
-- Depende de: 0001 (usuario_categorias), 0002 (tem_categoria, is_super) e 0025 (a lista de categorias de agora).
--
-- Muda uma coisa só: a lista de categorias aceitas em usuario_categorias ganha 'rastreamento'
-- (Usuários → Categorias → "Rastreamento"). Nenhuma tabela nova: os dados ficam no servidor do Tracker, que pergunta
-- ao Supabase public.tem_categoria('rastreamento') com o login de quem abriu o módulo (o ADMINISTRADOR+ tem todas;
-- os demais, só se a categoria foi liberada para eles em Usuários).
--
-- ANTES de rodar, confira que a lista abaixo é a de agora (o script reescreve a lista inteira):
--   select pg_get_constraintdef(oid) from pg_constraint where conname = 'usuario_categorias_categoria_check';
-- (em 03/12/2026: a lista do 0025, que termina em 'painel'). Se o CHECK novo não couber nas linhas que já existem,
-- o comando falha e NADA é gravado (está tudo num begin/commit).
--
-- Como desfazer:
--   delete from public.usuario_categorias where categoria = 'rastreamento';
--   e recriar o CHECK sem 'rastreamento' (a lista do 0025).

begin;

set local lock_timeout = '5s';

alter table public.usuario_categorias drop constraint if exists usuario_categorias_categoria_check;
alter table public.usuario_categorias add constraint usuario_categorias_categoria_check
  check (categoria in ('algodao', 'mecanizadas', 'mapas', 'acompanhamento', 'sat', 'previsao', 'validacao', 'controle', 'chuva', 'painel', 'rastreamento'));

commit;

-- Conferência depois de rodar (só leitura):
--   select pg_get_constraintdef(oid) from pg_constraint where conname = 'usuario_categorias_categoria_check';
--   (a lista termina em 'painel'::text, 'rastreamento'::text)
--   select categoria, count(*) from public.usuario_categorias group by 1 order by 1;
