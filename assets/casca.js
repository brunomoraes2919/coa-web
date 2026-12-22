/* COA WEB — script da casca (página principal). Saiu do <script> embutido do index.html em 04/12/2026 para a
   política de segurança (CSP) não precisar mais de 'unsafe-inline': nenhum script embutido roda no site. */
/* =====================================================================
   SUPABASE — conexão com o banco de dados real (produção)
===================================================================== */
const SUPABASE_URL = 'https://pkaxbitsqxjxjlwnhjhd.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBrYXhiaXRzcXhqeGpsd25oamhkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUyNTM2MzQsImV4cCI6MjEwMDgyOTYzNH0.XAxLopSqYef5vfW5sY6Pbv-EOoFdqwSeJpXwnqi9m8Q';
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
// cliente isolado (sessão própria, não compartilhada) — usado só para criar
// o login de um novo usuário sem trocar a sessão do admin que está logado
const sbCriarUsuario = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession:false, autoRefreshToken:false, storageKey:'sb-coa-web-criar-usuario' }
});

/* =====================================================================
   ESTADO — cache local, preenchido a partir do Supabase após o login.
   Fica vazio até a sessão carregar; nada mais é fictício ou fixo.
===================================================================== */
const state = {
  fazendas: [],
  variedades: [],
  safras: [],
  talhoes: [],
  usuarios: [],
  contatosWhatsapp: [],        // só administrador que vê todas as fazendas carrega (tabela whatsapp_contatos)
  whatsappDisponivel: null,    // false = a tabela ainda não existe no banco (script 0003)
  whatsappEstado: null,        // linha de whatsapp_estado: { conectado, desde, batimentoEm, ultimoEnvioEm, ultimoErro }
  whatsappEnvioDisponivel: false // false enquanto o script 0006 (whatsapp_estado e autorização) não foi aplicado
};
let sessao = null;
/* As bibliotecas de planilha/imagem/PDF carregam com defer: quem as usa espera aqui (até 15 s) se ainda não chegaram. */
async function aguardarBiblioteca(nome){
  for(let i=0; i<150 && typeof window[nome] === 'undefined'; i++) await new Promise(r=>setTimeout(r, 100));
  if(typeof window[nome] === 'undefined') throw new Error('A biblioteca "'+nome+'" ainda não carregou. Confira a conexão e tente de novo em instantes.');
}
/* "Carregando" do COA WEB (assets/coa-loader.css): aparece ao abrir o site e em cada espera (entrar, abrir um
   módulo, sair). Fica no mínimo 1.300 ms na tela e some com um esmaecer curto. Quem chama pode pedir outro mínimo
   (o Rastreamento pede menos nas trocas de tela, ver carregandoRastreamento); vale o pedido de quem fez o loader
   aparecer. Além do mínimo, nunca sai com o logo pela metade: espera a montagem (risco, C, O, A) terminar, contada
   pela própria animação (na abertura do site o relógio da página começa antes de o logo aparecer). */
const coaLoader = (()=>{
  const el = document.getElementById('coa-loader'), txt = document.getElementById('coa-loader-texto');
  const MINIMO_MS = 1300; // tempo para o logo se montar e brilhar uma vez
  const MONTADO_MS = 1000; // fim da montagem do logo (assets/coa-loader.css: o "A" termina em 0,96 s)
  let desde = Date.now() - Math.round(performance.now()), timer = null; // o primeiro conta desde a abertura da página
  let minimo = MINIMO_MS;
  function mostrar(texto, claro, minimoMs){
    clearTimeout(timer);
    el.classList.remove('saindo');
    el.classList.toggle('claro', !!claro);
    txt.textContent = texto || 'Carregando';
    if(el.hidden){ el.hidden = false; desde = Date.now(); minimo = Number.isFinite(minimoMs) ? minimoMs : MINIMO_MS; }
  }
  function esconder(){
    if(el.hidden) return;
    clearTimeout(timer);
    let resta = Math.max(0, minimo - (Date.now() - desde));
    const t = tempoDoLogo();
    if(t !== null) resta = Math.max(resta, Math.min(MONTADO_MS, minimo) - t);
    timer = setTimeout(()=>{
      el.classList.add('saindo');
      timer = setTimeout(()=>{ el.hidden = true; el.classList.remove('saindo', 'inicial'); }, 300);
    }, resta);
  }
  // há quanto tempo o logo está se montando (ms), pela animação da última letra; null se não dá para saber
  function tempoDoLogo(){
    const a = el.querySelector('.coa-loader-parte.a');
    const an = a && a.getAnimations ? a.getAnimations()[0] : null;
    if(!an || an.currentTime === null) return null;
    if(an.playState === 'finished') return MONTADO_MS;
    return Number(an.currentTime); // conta desde que o loader apareceu (inclui o atraso do "A")
  }
  // na tela (inclusive no esmaecer de saída: mostrar() de novo o segura)
  function visivel(){ return !el.hidden; }
  return { mostrar, esconder, visivel };
})();
let categoriaAtual = null; // 'algodao' | 'mecanizadas' | 'administracao' | 'mapas' | 'acompanhamento' | 'sat' | 'previsao' | 'chuva' | 'validacao' | 'controle' | 'rastreamento' | 'aderencia'
/* categorias que o administrador libera por usuário (tabela usuario_categorias). Só o ADMINISTRADOR+ vê todas
   sem liberação (ver podeCategoria); o administrador comum vê as que foram liberadas a ele. */
const CATEGORIAS = [
  { chave:'algodao', nome:'Algodão', card:'card-algodao' },
  { chave:'mecanizadas', nome:'Mecanizadas', card:'card-mecanizadas' },
  { chave:'mapas', nome:'Mapas', card:'card-mapas' },
  { chave:'acompanhamento', nome:'Operacional', card:'card-acompanhamento' },
  { chave:'sat', nome:'Locks SAT', card:'card-sat' },
  { chave:'previsao', nome:'Previsão do Tempo', card:'card-previsao' },
  { chave:'chuva', nome:'Chuva por talhão', card:'card-chuva' },
  { chave:'validacao', nome:'Validação PIMS', card:'card-validacao' },
  { chave:'controle', nome:'Controle Técnico', card:'card-controle' },
  { chave:'rastreamento', nome:'Rastreamento', card:'card-rastreamento' },
];
// Lista das categorias liberadas para quem está logado. null só em um caso: a tabela usuario_categorias não
// existe no banco (antes do script 0001), e aí vale como "todas", como o site era antes dela.
// Enquanto a lista não chegou, ou se a consulta falhou (rede, sessão), fica [] = nenhuma: a dúvida fecha, não abre.
let categoriasDoUsuario = [];
// a última consulta falhou e não havia lista anterior: a tela de categorias avisa em vez de dizer "nenhuma liberada"
let categoriasFalhou = false;
function podeCategoria(chave){
  if(!sessao) return false;
  if(sessao.super || categoriasDoUsuario === null) return true;
  return categoriasDoUsuario.includes(chave);
}
/* ADMINISTRADOR+ (perfis.super): vê tudo e gerencia todos, inclusive administradores. Só existe depois de
   rodar supabase/0002_administrador_mais.sql; antes disso (state.adminMaisDisponivel falso) todo
   administrador vale como super na tela e o site se comporta como antes. */
function podeGerenciarUsuario(u){
  if(!sessao) return false;
  if(sessao.super) return true;
  return u.perfil === 'colaborador';
}
/* Escape ÚNICO do site para tudo o que vai para innerHTML (texto ou valor de atributo): nomes, e-mails,
   códigos de talhão, células de planilha e mensagens vêm do banco ou de arquivo e nunca podem virar HTML. */
function escHtml(t){
  return String(t == null ? '' : t).replace(/[&<>"']/g, c=>({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
}
function nomeDoPerfil(perfil, ehSuper){
  if(perfil !== 'admin') return 'Colaborador';
  return state.adminMaisDisponivel && ehSuper ? 'Administrador+' : 'Administrador';
}
/* ---- categoria MAPAS: estado do iframe do módulo (ver a seção MAPAS mais abaixo) ---- */
const MAPAS_ROTA_INICIAL = '/inicio';
let mapasFrame = null;         // iframe #mapas-frame (criado na primeira entrada; removido ao sair)
let mapasCarregado = false;    // o módulo já terminou de carregar no iframe
let mapasRotaAtual = MAPAS_ROTA_INICIAL; // última rota pedida/recebida do módulo
let mapasTitulo = null;        // último título recebido do módulo (mensagem 'mapas-rota')
/* ---- categoria LOCKS SAT: estado do iframe do módulo (ver a seção LOCKS SAT mais abaixo) ---- */
const SAT_ROTA_INICIAL = '/hoje';
let satFrame = null;        // iframe #sat-frame (criado depois do login, escondido; removido ao sair)
let satCarregado = false;   // o módulo já terminou de carregar no iframe
let satRotaAtual = SAT_ROTA_INICIAL; // última rota pedida/recebida do módulo
let satTitulo = null;       // último título recebido do módulo (mensagem 'sat-rota')

/* ---- conversão entre o formato do banco (snake_case) e o do app (camelCase) ---- */
function compararTalhao(a, b){
  return a.talhao.localeCompare(b.talhao, undefined, {numeric:true, sensitivity:'base'});
}
function talhaoDoBanco(r){
  return {
    id: r.id, talhao: r.talhao, fazendaId: r.fazenda_id, variedade: r.variedade, safra: r.safra,
    areaTotal: Number(r.area_total), dataSemeadura: r.data_semeadura,
    areaColhida: Number(r.area_colhida||0), qtdModulos: Number(r.qtd_modulos||0),
    statusBipagem: r.status_bipagem || 'NÃO INICIADO',
    pesoModulo: r.peso_modulo!=null ? Number(r.peso_modulo) : null,
    percentPesado: r.percent_pesado!=null ? Number(r.percent_pesado) : null,
    origemPeso: r.origem_peso || null
  };
}
function talhaoParaBanco(t){
  return {
    talhao: t.talhao, fazenda_id: t.fazendaId, variedade: t.variedade, safra: t.safra,
    area_total: t.areaTotal, data_semeadura: t.dataSemeadura || null,
    area_colhida: t.areaColhida, qtd_modulos: t.qtdModulos,
    status_bipagem: t.statusBipagem, peso_modulo: t.pesoModulo, percent_pesado: t.percentPesado, origem_peso: t.origemPeso
  };
}

/* =====================================================================
   REGRAS DE NEGÓCIO
===================================================================== */
function percentColhido(t){ return t.areaTotal>0 ? (t.areaColhida/t.areaTotal*100) : 0; }
function modulosHa(t){ return t.areaColhida>0 ? (t.qtdModulos/t.areaColhida) : null; }
function produtividade(t){
  if(!t.areaColhida || !t.pesoModulo || !t.qtdModulos) return null;
  return ((t.qtdModulos * t.pesoModulo)/15)/t.areaColhida;
}
// Média simples: usa o peso médio simples (não ponderado) de todos os
// talhões, aplicado à quantidade total de módulos, em vez do peso
// individual de cada talhão — pra comparar com a média ponderada.
function calcularMediaSimples(lista){
  const comPeso = lista.filter(t=>t.pesoModulo!=null);
  if(!comPeso.length) return null;
  const pesoMedio = comPeso.reduce((s,t)=>s+t.pesoModulo,0)/comPeso.length;
  const totalModulos = comPeso.reduce((s,t)=>s+(t.qtdModulos||0),0);
  const totalArea = comPeso.reduce((s,t)=>s+(t.areaColhida||0),0);
  if(!totalArea) return null;
  return (pesoMedio * totalModulos / 15) / totalArea;
}
function situacao(t){ return (t.percentPesado>=100) ? 'Média final' : 'Estimativa'; }

// sugestão automática de peso/módulo — hierarquia: próprio talhão (se >=20%
// pesado) > variedade (se ALGUM talhão da mesma variedade/safra já tiver
// parte pesada) > período (só se NENHUM talhão da safra tiver sido pesado)
function talhaoTemDadoPreenchido(t){
  return (t.areaColhida>0) || (t.qtdModulos>0) || (t.statusBipagem!=='NÃO INICIADO') || (t.percentPesado!=null) || (t.pesoModulo!=null);
}
function existeDadoPesadoNaVariedade(variedade, safra, listaTalhoes){
  return listaTalhoes.some(x => x.variedade===variedade && x.safra===safra && x.percentPesado>0);
}
function categoriaPeso(percentPesado, variedade, safra, listaTalhoes){
  if(percentPesado==null || percentPesado==='' || isNaN(percentPesado)) return null;
  const p = parseFloat(percentPesado);
  if(p>=20) return 'talhao';
  if(existeDadoPesadoNaVariedade(variedade, safra, listaTalhoes||[])) return 'variedade';
  return 'periodo';
}
function fraseCategoriaPeso(percentPesado, variedade, safra, listaTalhoes){
  const cat = categoriaPeso(percentPesado, variedade, safra, listaTalhoes);
  if(cat==='talhao') return 'Use o peso médio do TALHÃO';
  if(cat==='variedade') return 'Use o peso médio da VARIEDADE';
  if(cat==='periodo') return 'Use o peso médio do PERÍODO';
  return 'Informe o % de módulos pesados';
}
function origemPesoPorCategoria(percentPesado, variedade, safra, listaTalhoes){
  const cat = categoriaPeso(percentPesado, variedade, safra, listaTalhoes);
  if(cat==='talhao') return 'Peso médio do talhão';
  if(cat==='variedade') return 'Peso médio da variedade';
  if(cat==='periodo') return 'Peso médio do período';
  return null;
}

function fmt(n, casas){
  if(n===null || n===undefined || isNaN(n)) return '–';
  return Number(n).toLocaleString('pt-BR',{minimumFractionDigits:casas??1, maximumFractionDigits:casas??1});
}
function fmtArea(n){
  // área (ha) preserva as casas decimais reais cadastradas — nunca arredonda
  if(n===null || n===undefined || isNaN(n)) return '–';
  return Number(n).toLocaleString('pt-BR',{minimumFractionDigits:0, maximumFractionDigits:2});
}
function fmtData(iso){
  if(!iso) return '–';
  const [a,m,d] = iso.split('-');
  return `${d}/${m}/${a}`;
}

/* =====================================================================
   NAVEGAÇÃO
===================================================================== */
const titulos = {
  relatorio:['Controle de Colheita e Produtividade Algodão','visão consolidada por talhão'],
  colheita:['View Colheita','Visão geral — área colhida, módulos, bipagem e peso/módulo por talhão'],
  'atualizar-colheita':['Atualizar Colheita','Lançamento diário — área colhida, módulos, bipagem e peso/módulo'],
  talhoes:['Talhões','Cadastro de talhões, área e variedade plantada'],
  variedades:['Variedades','Catálogo de cultivares utilizadas na fazenda'],
  safras:['Safras','Ciclos de cultivo cadastrados'],
  fazendas:['Fazendas','Unidades produtivas do grupo'],
  usuarios:['Usuários','Gestão de acesso — perfis e fazendas permitidas'],
  'importar-mecanizadas':['Importar Boletim','Suba o relatório de atividades mecanizadas extraído do TOTVS PIMS'],
  mapas:['Mapas','Mapa de Chuva'], // o título real vem do módulo (mensagem 'mapas-rota')
  acompanhamento:['Acompanhamento Operacional','Plantio e colheita com os dados do PIMS'],
  sat:['Locks SAT','Monitoramento de cintilação RTK'], // o título real vem do módulo (mensagem 'sat-rota')
  previsao:['Previsão do Tempo','Mapa do Windy com os limites das fazendas'],
  chuva:['Chuva por talhão','Chuva da ZEUS em cada talhão'], // o cabeçalho de verdade é o do módulo
  validacao:['Validação PIMS','Ordens de serviço por coordenador, áreas e depósitos'],
  controle:['Controle Técnico','Suas ordens, apontamentos e estoque do depósito'],
  rastreamento:['Rastreamento','Veículos ao vivo, histórico e relatórios, somente leitura'], // o cabeçalho de verdade é o do módulo
  aderencia:['Aderência de utilização','Quem usa a plataforma, em que unidade e quanto'], // o cabeçalho de verdade é o do módulo
};
document.querySelectorAll('.nav-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    // botões da categoria MAPAS (data-rota) trocam a rota do módulo no iframe
    if(btn.dataset.rota) irParaMapas(btn.dataset.rota);
    else if(btn.dataset.acomp) irParaAcomp(btn.dataset.acomp);
    else if(btn.dataset.sat) irParaSat(btn.dataset.sat);
    else if(btn.dataset.previsao) irParaPrevisao(btn.dataset.previsao);
    else if(btn.dataset.chuva) irParaChuva(btn.dataset.chuva);
    else if(btn.dataset.rastreamento) irParaRastreamento(btn.dataset.rastreamento);
    else if(btn.dataset.page === 'aderencia') irParaAderencia();
    else if(btn.dataset.valid) irParaValidacao(btn.dataset.valid);
    else if(btn.dataset.ctrl) irParaControle(btn.dataset.ctrl);
    else irPara(btn.dataset.page);
  });
});
/* celular e tablet: o menu da categoria rola de lado; quando a tela muda, o botão ativo vem para a parte visível */
(function(){
  const nav = document.querySelector('.sidebar-nav');
  if(!nav || !window.MutationObserver) return;
  let agendado = false;
  new MutationObserver(()=>{
    if(agendado) return;
    agendado = true;
    requestAnimationFrame(()=>{
      agendado = false;
      if(!window.matchMedia('(max-width:900px)').matches) return;
      const ativo = [...nav.querySelectorAll('.nav-btn.active')].find(b=>b.offsetParent);
      if(!ativo) return;
      const r = ativo.getBoundingClientRect(), n = nav.getBoundingClientRect();
      if(r.left < n.left + 8 || r.right > n.right - 36){
        nav.scrollTo({ left: nav.scrollLeft + (r.left + r.width/2) - (n.left + n.width/2), behavior:'smooth' });
      }
    });
  }).observe(nav, { subtree:true, attributes:true, attributeFilter:['class'] });
})();
const PAGINAS_ADMIN = ['fazendas','usuarios'];
function irPara(pagina){
  if(PAGINAS_ADMIN.includes(pagina) && (!sessao || sessao.perfil!=='admin')) pagina = 'relatorio';
  document.querySelectorAll('.nav-btn').forEach(b=>b.classList.toggle('active', b.dataset.page===pagina));
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active', p.dataset.page===pagina));
  document.getElementById('app-shell').classList.toggle('modo-mapas', pagina==='mapas');
  document.getElementById('app-shell').classList.toggle('modo-acomp', pagina==='acompanhamento');
  document.getElementById('app-shell').classList.toggle('modo-sat', pagina==='sat');
  document.getElementById('app-shell').classList.toggle('modo-previsao', pagina==='previsao');
  document.getElementById('app-shell').classList.toggle('modo-chuva', pagina==='chuva');
  document.getElementById('app-shell').classList.toggle('modo-validacao', pagina==='validacao');
  document.getElementById('app-shell').classList.toggle('modo-controle', pagina==='controle');
  document.getElementById('app-shell').classList.toggle('modo-rastreamento', pagina==='rastreamento');
  document.getElementById('app-shell').classList.toggle('modo-aderencia', pagina==='aderencia');
  renderTudo();
}
function atualizarCabecalhoPagina(){
  const paginaAtiva = document.querySelector('.page.active')?.dataset.page;
  if(!paginaAtiva || !titulos[paginaAtiva]) return;
  let titulo = titulos[paginaAtiva][0];
  if(paginaAtiva === 'mapas' && mapasTitulo) titulo = mapasTitulo;
  if(paginaAtiva === 'sat' && satTitulo) titulo = satTitulo;
  document.getElementById('titulo-pagina').textContent = titulo;
  let subtitulo = titulos[paginaAtiva][1];
  if(paginaAtiva === 'mapas' && /^\/(fazendas|safras|variedades\/(cores|nomes))(\/|$)/.test(mapasRotaAtual)) subtitulo = 'Cadastros dos mapas';
  if(paginaAtiva === 'relatorio'){
    const fazendaAtual = state.fazendas.find(f=>f.id===fazendaSelecionadaId());
    if(fazendaAtual) subtitulo = fazendaAtual.nome + ' — ' + subtitulo;
  }
  document.getElementById('subtitulo-pagina').textContent = subtitulo;
}
irPara('relatorio');

const hojeEl = document.getElementById('hoje');
hojeEl.textContent = new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
// login: mostrar/esconder a senha
(function(){
  const olho = document.getElementById('login-olho'), senha = document.getElementById('login-senha');
  if(!olho || !senha) return;
  olho.addEventListener('click', ()=>{
    const mostrar = senha.type === 'password';
    senha.type = mostrar ? 'text' : 'password';
    olho.setAttribute('aria-pressed', mostrar ? 'true' : 'false');
    olho.setAttribute('aria-label', mostrar ? 'Esconder senha' : 'Mostrar senha');
    senha.focus();
  });
})();

/* =====================================================================
   SELECTS auxiliares (fazenda/variedade/safra)
===================================================================== */
function preencherSelect(el, itens, comTodas){
  const atual = el.value;
  el.innerHTML = '';
  if(comTodas){ const o=document.createElement('option'); o.value='todas'; o.textContent='Todas'; el.appendChild(o); }
  itens.forEach(nome=>{
    const o=document.createElement('option'); o.value=nome; o.textContent=nome; el.appendChild(o);
  });
  if([...el.options].some(o=>o.value===atual)) el.value = atual;
}

/* =====================================================================
   RENDER — RELATÓRIO
===================================================================== */
function talhoesFiltrados(){
  const safra = document.getElementById('f-safra').value;
  const situ = document.getElementById('f-situacao').value;
  const pctMin = parseFloat(document.getElementById('f-pct').value);
  const fazendaId = fazendaSelecionadaId();
  return state.talhoes.filter(t=>{
    if(t.fazendaId !== fazendaId) return false;
    if(safra!=='todas' && t.safra!==safra) return false;
    if(pctMin>0 && percentColhido(t) < (pctMin>=100 ? 99.999 : pctMin)) return false;
    if(situ!=='todas' && situacao(t)!==situ) return false;
    return true;
  }).sort(compararTalhao);
}

// O filtro de safra abre na "2ª Safra" (se ela existir). Só uma vez: depois vale o que a pessoa escolher,
// inclusive "Todas".
let relatorioSafraInicial = true;
let colheitaSafraInicial = true, atualizarSafraInicial = true; // idem no View Colheita e no Atualizar Colheita
function renderRelatorio(){
  preencherSelect(document.getElementById('f-safra'), state.safras.map(s=>s.nome), true);
  if(relatorioSafraInicial && state.safras.some(s=>s.nome==='2ª Safra')){
    document.getElementById('f-safra').value='2ª Safra';
    relatorioSafraInicial = false;
  }
  const lista = talhoesFiltrados();
  const tbody = document.getElementById('tbl-relatorio');
  tbody.innerHTML='';
  document.getElementById('relatorio-vazio').style.display = lista.length? 'none':'block';

  let somaModPeso=0, somaMod=0, somaAreaModHa=0, somaArea=0, somaAreaProd=0;
  const produtividades = lista.map(t=>produtividade(t));
  const prodMedia = (()=>{ const vals=produtividades.filter(v=>v!=null); return vals.length? vals.reduce((s,v)=>s+v,0)/vals.length : null; })();

  lista.forEach(t=>{
    const p = t.pesoModulo, mh = modulosHa(t), prod = produtividade(t);
    if(t.qtdModulos && p!=null){ somaModPeso += p*t.qtdModulos; somaMod += t.qtdModulos; }
    if(t.areaColhida){ somaAreaModHa += (mh||0)*t.areaColhida; somaArea += t.areaColhida; if(prod!=null) somaAreaProd += prod*t.areaColhida; }

    const tr = document.createElement('tr');
    const indic = (prod!=null && prodMedia!=null) ? (prod>=prodMedia? 'acima':'abaixo') : '';
    tr.innerHTML = `
      <td><b>${escHtml(t.talhao)}</b></td>
      <td>${escHtml(t.variedade)}</td>
      <td>${escHtml(t.safra)}</td>
      <td><span class="pill ${situacao(t)==='Média final'?'pill-final':'pill-estim'}">${situacao(t)}</span></td>
      <td class="num">${fmt(p,1)}</td>
      <td class="num">${fmt(mh,2)}</td>
      <td class="num">${fmtArea(t.areaColhida)}</td>
      <td class="num indic ${indic}">${fmt(prod,2)}</td>
      <td class="num">${fmt(t.qtdModulos,0)}</td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById('m-peso').textContent = somaMod? fmt(somaModPeso/somaMod,1) : '–';
  document.getElementById('m-modha').textContent = somaArea? fmt(somaAreaModHa/somaArea,2) : '–';
  document.getElementById('m-area').innerHTML = (somaArea? fmtArea(somaArea) : '–') + ' <span class="unidade">ha</span>';
  document.getElementById('m-prod').innerHTML = (somaArea? fmt(somaAreaProd/somaArea,2) : '–') + ' <span class="unidade">@/ha</span>';
  document.getElementById('m-prod-simples').innerHTML = (()=>{ const ms = calcularMediaSimples(lista); return (ms!=null? fmt(ms,2) : '–'); })() + ' <span class="unidade">@/ha</span>';
  document.getElementById('m-mod').textContent = somaMod? fmt(somaMod,0) : '–';
}
document.getElementById('f-safra').addEventListener('change', ()=>{ relatorioSafraInicial = false; });
['f-safra','f-situacao','f-pct'].forEach(id=>{
  document.getElementById(id).addEventListener('change', renderRelatorio);
});

/* =====================================================================
   EXPORTAÇÃO — PNG / PDF do relatório (documento com identidade COA)
===================================================================== */
function montarDocumentoExport(){
  const safra = document.getElementById('f-safra').value;
  const situ = document.getElementById('f-situacao').value;
  const pctSelect = document.getElementById('f-pct');
  const rotulosPct = {
    '0':'Todos os talhões', '1':'Colheita iniciada (> 0%)',
    '25':'Pelo menos 25% colhido', '50':'Pelo menos 50% colhido',
    '75':'Pelo menos 75% colhido', '100':'100% colhido (finalizado)'
  };
  const lista = talhoesFiltrados();

  document.getElementById('doc-gerado-em').textContent =
    'Gerado em ' + new Date().toLocaleDateString('pt-BR') + ' às ' + new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
  document.getElementById('doc-safra').textContent = safra==='todas' ? 'Todas' : safra;
  document.getElementById('doc-situacao').textContent = situ==='todas' ? 'Todas' : situ;
  document.getElementById('doc-filtro').textContent = rotulosPct[pctSelect.value] || 'Todos os talhões';
  document.getElementById('doc-qtd-talhoes').textContent = lista.length;

  // nome da(s) fazenda(s) presentes nos talhões filtrados — em destaque no cabeçalho
  const nomesFazendas = [...new Set(lista.map(t=>{
    const f = state.fazendas.find(fz=>fz.id===t.fazendaId);
    return f ? f.nome : null;
  }).filter(Boolean))];
  document.getElementById('doc-fazenda-header').textContent =
    nomesFazendas.length ? nomesFazendas.join(' + ') : (state.fazendas[0] ? state.fazendas[0].nome : 'Fazenda');

  // métricas (mesmo cálculo do renderRelatorio)
  let somaModPeso=0, somaMod=0, somaAreaModHa=0, somaArea=0, somaAreaProd=0;
  lista.forEach(t=>{
    const p = t.pesoModulo, mh = modulosHa(t), prod = produtividade(t);
    if(t.qtdModulos && p!=null){ somaModPeso += p*t.qtdModulos; somaMod += t.qtdModulos; }
    if(t.areaColhida){ somaAreaModHa += (mh||0)*t.areaColhida; somaArea += t.areaColhida; if(prod!=null) somaAreaProd += prod*t.areaColhida; }
  });
  const metricas = [
    {rotulo:'Peso/módulo médio', valor: somaMod? fmt(somaModPeso/somaMod,1) : '–', unidade:''},
    {rotulo:'Módulos/ha médio', valor: somaArea? fmt(somaAreaModHa/somaArea,2) : '–', unidade:''},
    {rotulo:'Área colhida', valor: somaArea? fmtArea(somaArea) : '–', unidade:'ha'},
    {rotulo:'Média ponderada', valor: somaArea? fmt(somaAreaProd/somaArea,2) : '–', unidade:'@/ha'},
    {rotulo:'Média simples', valor: (()=>{ const ms=calcularMediaSimples(lista); return ms!=null?fmt(ms,2):'–'; })(), unidade:'@/ha'},
    {rotulo:'Total de módulos', valor: somaMod? fmt(somaMod,0) : '–', unidade:''},
  ];
  document.getElementById('doc-metrics').innerHTML = metricas.map(m=>
    `<div class="doc-metric"><div class="rotulo">${m.rotulo}</div><div class="valor">${m.valor}${m.unidade?` <span class="unidade">${m.unidade}</span>`:''}</div></div>`
  ).join('');

  // tabela
  const produtividades = lista.map(t=>produtividade(t));
  const vals = produtividades.filter(v=>v!=null);
  const prodMedia = vals.length? vals.reduce((s,v)=>s+v,0)/vals.length : null;
  document.getElementById('doc-tbody').innerHTML = lista.map(t=>{
    const p = t.pesoModulo, mh = modulosHa(t), prod = produtividade(t);
    return `<tr>
      <td><b>${escHtml(t.talhao)}</b></td>
      <td>${escHtml(t.variedade)}</td>
      <td>${escHtml(t.safra)}</td>
      <td>${situacao(t)}</td>
      <td class="num">${fmt(p,1)}</td>
      <td class="num">${fmt(mh,2)}</td>
      <td class="num">${fmtArea(t.areaColhida)}</td>
      <td class="num doc-col-highlight">${fmt(prod,2)}</td>
      <td class="num">${fmt(t.qtdModulos,0)}</td>
    </tr>`;
  }).join('') || '<tr><td colspan="9" style="text-align:center;color:var(--texto-suave);padding:20px">Nenhum talhão atende aos filtros selecionados.</td></tr>';
}

function nomeArquivoExport(ext){
  const safra = document.getElementById('f-safra').value.replace(/[^a-zA-Z0-9]+/g,'-');
  const data = isoLocalMec(new Date()); // dia do aparelho (toISOString daria o dia em UTC: à noite, o seguinte)
  return `relatorio-colheita-coa_${safra}_${data}.${ext}`;
}

function comBotaoCarregando(btn, textoCarregando, tarefa){
  const original = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = textoCarregando;
  tarefa()
    .catch(erro=>{ console.error(erro); alert('Não foi possível gerar o arquivo: ' + (erro && erro.message ? erro.message : erro)); })
    .finally(()=>{ btn.disabled = false; btn.innerHTML = original; });
}

// Escala do PNG (nítido no celular/WhatsApp), limitada pela área máxima de canvas do aparelho
// (iPhone/iPad: ~16,7 Mpx; acima disso o Safari devolve imagem em branco).
/* Arquivo gerado (PNG, PDF, Excel): no computador baixa direto; no celular e no tablet abre a folha "Arquivo pronto"
   (assets/celular.js), porque o navegador do celular só aceita download que acontece dentro do toque e estes
   arquivos ficam prontos segundos depois. O link de download é contado pelo assets/uso.js (Aderência). */
function entregarArquivo(blob, nome){
  if(window.coaEntrega){ window.coaEntrega.entregar(blob, nome); return; }
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url; link.download = nome;
  document.body.appendChild(link); link.click(); link.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 60000);
}
function escalaPng(el, alvo){
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const area = Math.max(1, el.offsetWidth * el.offsetHeight);
  return Math.max(1, Math.min(alvo, Math.floor(Math.sqrt((ios ? 16e6 : 64e6) / area) * 100) / 100));
}

document.getElementById('btn-export-png').addEventListener('click', (e)=>{
  comBotaoCarregando(e.currentTarget, 'Gerando imagem…', async ()=>{
    await aguardarBiblioteca('html2canvas');
    montarDocumentoExport();
    const el = document.getElementById('export-doc');
    const canvas = await html2canvas(el, {scale:escalaPng(el, 3), backgroundColor:'#ffffff', useCORS:true});
    const imagem = await new Promise(pronto=>canvas.toBlob(pronto, 'image/png'));
    if(!imagem) throw new Error('O navegador não conseguiu montar a imagem. Tente o PDF.');
    entregarArquivo(imagem, nomeArquivoExport('png'));
  });
});

document.getElementById('btn-export-pdf').addEventListener('click', (e)=>{
  comBotaoCarregando(e.currentTarget, 'Gerando PDF…', async ()=>{
    await aguardarBiblioteca('html2canvas'); await aguardarBiblioteca('jspdf');
    montarDocumentoExport();
    const el = document.getElementById('export-doc');
    // mesma trava de tamanho do PNG: no iPhone uma tela maior que 16 milhões de pixels sai em branco
    const canvas = await html2canvas(el, {scale:escalaPng(el, 2), backgroundColor:'#ffffff', useCORS:true});
    const { jsPDF } = window.jspdf;
    const imgData = canvas.toDataURL('image/png');
    const pageWidthMM = 210; // A4 retrato
    const imgWidthMM = pageWidthMM;
    const imgHeightMM = (canvas.height * imgWidthMM) / canvas.width;
    const pdf = new jsPDF('p','mm','a4');
    const pageHeightMM = 297;
    if(imgHeightMM <= pageHeightMM){
      pdf.addImage(imgData,'PNG',0,0,imgWidthMM,imgHeightMM);
    } else {
      // corta em múltiplas páginas mantendo a proporção
      let posY = 0, restante = imgHeightMM;
      const canvasPageHeightPx = (pageHeightMM * canvas.width) / imgWidthMM;
      let renderizado = 0;
      while(restante > 0){
        const fatia = document.createElement('canvas');
        fatia.width = canvas.width;
        fatia.height = Math.min(canvasPageHeightPx, canvas.height - renderizado);
        const ctx = fatia.getContext('2d');
        ctx.drawImage(canvas, 0, renderizado, canvas.width, fatia.height, 0, 0, canvas.width, fatia.height);
        const fatiaData = fatia.toDataURL('image/png');
        const fatiaAlturaMM = (fatia.height * imgWidthMM) / canvas.width;
        if(renderizado>0) pdf.addPage();
        pdf.addImage(fatiaData,'PNG',0,0,imgWidthMM,fatiaAlturaMM);
        renderizado += fatia.height;
        restante -= fatiaAlturaMM;
      }
    }
    entregarArquivo(pdf.output('blob'), nomeArquivoExport('pdf'));
  });
});

/* =====================================================================
   RENDER — COLHEITA
===================================================================== */
function renderColheita(){
  preencherSelect(document.getElementById('c-safra'), state.safras.map(s=>s.nome), true);
  if(colheitaSafraInicial && state.safras.some(s=>s.nome==='2ª Safra')){ document.getElementById('c-safra').value='2ª Safra'; colheitaSafraInicial = false; }
  const safraSel = document.getElementById('c-safra').value;
  const fazendaId = fazendaSelecionadaId();
  const lista = state.talhoes.filter(t=> t.fazendaId===fazendaId && (safraSel==='todas' || t.safra===safraSel)).sort(compararTalhao);
  const tbody = document.getElementById('tbl-colheita');
  tbody.innerHTML='';

  const pillBipagem = {
    'FINALIZADO':'pill-fin', 'EM ANDAMENTO':'pill-and', 'NÃO INICIADO':'pill-nao'
  };

  lista.forEach(t=>{
    const tr = document.createElement('tr');
    const sit = situacao(t);
    tr.innerHTML = `
      <td><b>${escHtml(t.talhao)}</b></td>
      <td>${escHtml(t.variedade)}</td>
      <td class="num">${fmtArea(t.areaTotal)}</td>
      <td class="num">${fmtArea(t.areaColhida)}</td>
      <td class="num">${fmt(percentColhido(t),1)}%</td>
      <td class="num">${fmt(t.qtdModulos,0)}</td>
      <td class="num">${fmt(modulosHa(t),2)}</td>
      <td><span class="pill ${pillBipagem[t.statusBipagem]||'pill-nao'}">${escHtml(t.statusBipagem)}</span></td>
      <td class="num">${fmt(t.pesoModulo,1)}</td>
      <td class="num">${escHtml(t.origemPeso || '–')}</td>
      <td><span class="pill ${sit==='Média final'?'pill-final':'pill-estim'}">${sit}</span></td>
      <td class="num">${fmt(produtividade(t),2)}</td>
    `;
    tbody.appendChild(tr);
  });
}
document.getElementById('c-safra').addEventListener('change', renderColheita);

/* =====================================================================
   ATUALIZAR COLHEITA — lançamento diário editável
===================================================================== */
// A tabela não é redesenhada com um campo dela em edição: o redesenho (que vem a cada mudança em tempo real)
// apagaria o que a pessoa está digitando. O pedido fica guardado e é atendido quando o foco sai da tabela.
let atualizarColheitaPendente = false;
function editandoAtualizarColheita(){
  return document.getElementById('tbl-atualizar-colheita').contains(document.activeElement);
}
function renderAtualizarColheita(){
  if(editandoAtualizarColheita()){ atualizarColheitaPendente = true; return; }
  atualizarColheitaPendente = false;
  preencherSelect(document.getElementById('ac-safra'), state.safras.map(s=>s.nome), true);
  if(atualizarSafraInicial && state.safras.some(s=>s.nome==='2ª Safra')){ document.getElementById('ac-safra').value='2ª Safra'; atualizarSafraInicial = false; }
  const safraSel = document.getElementById('ac-safra').value;
  const fazendaId = fazendaSelecionadaId();
  const lista = state.talhoes.filter(t=> t.fazendaId===fazendaId && (safraSel==='todas' || t.safra===safraSel)).sort(compararTalhao);
  // referência para a hierarquia de peso: todos os talhões da fazenda (todas
  // as safras), pra checar se a variedade/período já tem algum dado pesado.
  // É montada a cada uso: uma releitura do banco troca os objetos de state.talhoes.
  const referenciaPeso = ()=> state.talhoes.filter(t=>t.fazendaId===fazendaId);
  const referenciaInicial = referenciaPeso();
  const tbody = document.getElementById('tbl-atualizar-colheita');
  tbody.innerHTML='';

  lista.forEach(t=>{
    const tr = document.createElement('tr');
    tr.dataset.id = t.id;
    if(talhaoTemDadoPreenchido(t)) tr.classList.add('linha-preenchida');
    tr.innerHTML = `
      <td><b>${escHtml(t.talhao)}</b></td>
      <td>${escHtml(t.variedade)}</td>
      <td class="num">${fmtArea(t.areaTotal)}</td>
      <td class="td-edit"><input type="number" class="in-areaColhida" value="${t.areaColhida}" min="0"></td>
      <td class="td-edit"><input type="number" class="in-qtdModulos" value="${t.qtdModulos}" min="0"></td>
      <td class="td-edit">
        <select class="in-bipagem">
          <option ${t.statusBipagem==='NÃO INICIADO'?'selected':''}>NÃO INICIADO</option>
          <option ${t.statusBipagem==='EM ANDAMENTO'?'selected':''}>EM ANDAMENTO</option>
          <option ${t.statusBipagem==='FINALIZADO'?'selected':''}>FINALIZADO</option>
        </select>
      </td>
      <td class="td-edit"><input type="number" class="in-percentPesado" value="${t.percentPesado??''}" min="0" max="100" step="1" placeholder="%"></td>
      <td class="td-edit">
        <input type="number" class="in-peso" value="${t.pesoModulo??''}" step="0.1" placeholder="kg">
        <div class="dica-peso">${fraseCategoriaPeso(t.percentPesado, t.variedade, t.safra, referenciaInicial)}</div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  // Grava no banco. Se o banco recusar, avisa e volta o valor anterior na memória e na tela.
  // mudancas = [[campo do talhão na memória, valor novo, valor anterior, classe do campo na linha (ou null)]].
  // Só desfaz se o talhão ainda está com o valor recusado (uma alteração mais nova não é apagada). O talhão e a
  // linha são procurados de novo: os dados podem ter sido relidos, e a tabela redesenhada, enquanto o banco respondia.
  async function salvarCampo(id, valores, mudancas){
    let error = null;
    try{ ({ error } = await sb.from('talhoes').update(valores).eq('id', id)); }
    catch(e){ error = e || { message:'falha na gravação' }; }
    if(!error) return;
    const t = state.talhoes.find(x=>x.id==id);
    const tr = [...tbody.rows].find(r=>r.dataset.id==id);
    const desfez = !!t && mudancas.every(([campo, novo])=>t[campo]===novo);
    if(desfez) mudancas.forEach(([campo, , anterior])=>{ t[campo] = anterior; });
    if(t && tr){
      mudancas.forEach(([campo, , , classe])=>{
        const el = classe ? tr.querySelector('.'+classe) : null;
        // sem desfazer (já há valor mais novo), não mexe no campo em que a pessoa está digitando
        if(el && (desfez || el !== document.activeElement)) el.value = t[campo] ?? '';
      });
      if(mudancas.some(m=>m[0]==='percentPesado')){
        tr.querySelector('.dica-peso').textContent = fraseCategoriaPeso(t.percentPesado, t.variedade, t.safra, referenciaPeso());
      }
      tr.classList.toggle('linha-preenchida', talhaoTemDadoPreenchido(t));
    }
    alert('Erro ao salvar: '+(error.message || error)+'\nO valor não foi gravado. O campo voltou ao valor anterior.');
  }

  tbody.querySelectorAll('tr').forEach(tr=>{
    // o talhão é procurado a cada evento, e não uma vez só: com a tabela em edição ela não é redesenhada, e
    // uma releitura do banco nesse meio-tempo troca os objetos de state.talhoes
    const talhaoDaLinha = ()=> state.talhoes.find(x=>x.id==tr.dataset.id);
    function atualizarDestaqueLinha(t){
      tr.classList.toggle('linha-preenchida', talhaoTemDadoPreenchido(t));
    }
    tr.querySelector('.in-areaColhida').addEventListener('change', e=>{
      const t = talhaoDaLinha(); if(!t) return;
      const anterior = t.areaColhida;
      t.areaColhida = parseFloat(e.target.value)||0;
      atualizarDestaqueLinha(t);
      salvarCampo(t.id, { area_colhida: t.areaColhida }, [['areaColhida', t.areaColhida, anterior, 'in-areaColhida']]);
    });
    tr.querySelector('.in-qtdModulos').addEventListener('change', e=>{
      const t = talhaoDaLinha(); if(!t) return;
      const anterior = t.qtdModulos;
      t.qtdModulos = parseFloat(e.target.value)||0;
      atualizarDestaqueLinha(t);
      salvarCampo(t.id, { qtd_modulos: t.qtdModulos }, [['qtdModulos', t.qtdModulos, anterior, 'in-qtdModulos']]);
    });
    tr.querySelector('.in-bipagem').addEventListener('change', e=>{
      const t = talhaoDaLinha(); if(!t) return;
      const anterior = t.statusBipagem;
      t.statusBipagem = e.target.value;
      atualizarDestaqueLinha(t);
      salvarCampo(t.id, { status_bipagem: t.statusBipagem }, [['statusBipagem', t.statusBipagem, anterior, 'in-bipagem']]);
    });
    const campoPercent = tr.querySelector('.in-percentPesado');
    const dicaEl = tr.querySelector('.dica-peso');
    campoPercent.addEventListener('input', e=>{
      const t = talhaoDaLinha(); if(!t) return;
      dicaEl.textContent = fraseCategoriaPeso(e.target.value, t.variedade, t.safra, referenciaPeso());
    });
    campoPercent.addEventListener('change', e=>{
      const t = talhaoDaLinha(); if(!t) return;
      const anterior = t.percentPesado, origemAnterior = t.origemPeso;
      t.percentPesado = e.target.value===''? null : parseFloat(e.target.value);
      t.origemPeso = origemPesoPorCategoria(t.percentPesado, t.variedade, t.safra, referenciaPeso());
      atualizarDestaqueLinha(t);
      salvarCampo(t.id, { percent_pesado: t.percentPesado, origem_peso: t.origemPeso },
        [['percentPesado', t.percentPesado, anterior, 'in-percentPesado'], ['origemPeso', t.origemPeso, origemAnterior, null]]);
    });
    tr.querySelector('.in-peso').addEventListener('change', e=>{
      const t = talhaoDaLinha(); if(!t) return;
      const anterior = t.pesoModulo;
      t.pesoModulo = e.target.value===''? null : parseFloat(e.target.value);
      atualizarDestaqueLinha(t);
      salvarCampo(t.id, { peso_modulo: t.pesoModulo }, [['pesoModulo', t.pesoModulo, anterior, 'in-peso']]);
    });
  });
}
document.getElementById('ac-safra').addEventListener('change', renderAtualizarColheita);
document.getElementById('tbl-atualizar-colheita').addEventListener('focusout', ()=>{
  // espera o foco assentar: se foi para outro campo da tabela (ou só a janela perdeu o foco), continua em edição
  setTimeout(()=>{ if(atualizarColheitaPendente && !editandoAtualizarColheita()) renderAtualizarColheita(); }, 0);
});
// Cada campo já grava sozinho ao sair dele; este botão só relê os dados do banco.
document.getElementById('btn-salvar-colheita').addEventListener('click', async (e)=>{
  const label = document.getElementById('btn-salvar-colheita-label');
  const btn = e.currentTarget;
  btn.disabled = true;
  label.textContent = 'Recarregando…';
  const leu = await recarregarTudoDoSupabase();
  label.textContent = leu ? 'Recarregado ✓' : 'Não recarregou';
  setTimeout(()=>{ label.textContent = 'Recarregar'; btn.disabled = false; }, 1200);
});

/* =====================================================================
   CADASTROS — Talhões / Variedades / Safras / Fazendas
===================================================================== */
function renderCadastrosAuxiliares(){
  preencherSelect(document.getElementById('nt-variedade'), state.variedades.map(v=>v.nome), false);
  preencherSelect(document.getElementById('t-safra'), state.safras.map(s=>s.nome), false);
  if(!document.getElementById('t-safra').value && state.safras[0]) document.getElementById('t-safra').value = state.safras[0].nome;
}

function renderTalhoes(){
  renderCadastrosAuxiliares();
  const safraAtiva = document.getElementById('t-safra').value;
  const fazendaId = fazendaSelecionadaId();
  const tbody = document.getElementById('tbl-talhoes');
  tbody.innerHTML='';
  const lista = state.talhoes.filter(t=>t.safra===safraAtiva && t.fazendaId===fazendaId);
  const nomeFazenda = (state.fazendas.find(f=>f.id===fazendaId)||{}).nome || '';
  document.getElementById('talhoes-total').textContent = lista.length + ' talhões cadastrados na ' + safraAtiva + ' — ' + nomeFazenda;
  lista.slice().sort(compararTalhao).forEach(t=>{
    const fazenda = state.fazendas.find(f=>f.id===t.fazendaId);
    const tr = document.createElement('tr');
    tr.dataset.id = t.id;
    tr.innerHTML = `
      <td class="cel-talhao"><b>${escHtml(t.talhao)}</b></td>
      <td>${escHtml(fazenda? fazenda.nome : '–')}</td>
      <td class="cel-variedade">${escHtml(t.variedade)}</td>
      <td>${escHtml(t.safra)}</td>
      <td class="num cel-area">${fmtArea(t.areaTotal)}</td>
      <td class="cel-semeadura">${escHtml(fmtData(t.dataSemeadura))}</td>
      <td class="acoes-usuario cel-acoes">
        <button class="editar btn-editar-talhao">editar</button>
        <button class="remover btn-remover-talhao">remover</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll('tr').forEach(tr=>{
    const t = state.talhoes.find(x=>x.id==tr.dataset.id);

    tr.querySelector('.btn-remover-talhao').addEventListener('click', async e=>{
      const btn = e.target;
      if(!confirm(`Remover o talhão ${t.talhao} (${t.safra})? Os lançamentos de colheita dele também são apagados.`)) return;
      btn.disabled = true;
      const { error } = await sb.from('talhoes').delete().eq('id', t.id);
      if(error){ alert('Erro ao remover: '+error.message); btn.disabled = false; return; }
      await recarregarTudoDoSupabase();
    });

    tr.querySelector('.btn-editar-talhao').addEventListener('click', ()=>{
      const celTalhao = tr.querySelector('.cel-talhao');
      const celVariedade = tr.querySelector('.cel-variedade');
      const celArea = tr.querySelector('.cel-area');
      const celSemeadura = tr.querySelector('.cel-semeadura');
      const celAcoes = tr.querySelector('.cel-acoes');

      celTalhao.innerHTML = `<input type="text" class="edit-talhao-codigo" value="${escHtml(t.talhao)}">`;
      celVariedade.innerHTML = `<select class="edit-talhao-variedade">${state.variedades.map(v=>`<option ${v.nome===t.variedade?'selected':''}>${escHtml(v.nome)}</option>`).join('')}</select>`;
      celArea.innerHTML = `<input type="number" class="edit-talhao-area" value="${escHtml(t.areaTotal)}">`;
      celSemeadura.innerHTML = `<input type="date" class="edit-talhao-semeadura" value="${escHtml(t.dataSemeadura||'')}">`;
      celAcoes.innerHTML = `
        <button class="editar btn-salvar-talhao">salvar</button>
        <button class="remover btn-cancelar-talhao">cancelar</button>
      `;
      celAcoes.querySelector('.btn-cancelar-talhao').addEventListener('click', renderTalhoes);
      celAcoes.querySelector('.btn-salvar-talhao').addEventListener('click', async ()=>{
        const novoTalhao = tr.querySelector('.edit-talhao-codigo').value.trim();
        const novaVariedade = tr.querySelector('.edit-talhao-variedade').value;
        const novaArea = parseFloat(tr.querySelector('.edit-talhao-area').value);
        const novaSemeadura = tr.querySelector('.edit-talhao-semeadura').value || null;
        if(!novoTalhao){ alert('Informe o código do talhão.'); return; }
        if(!novaArea || novaArea<=0){ alert('Informe uma área total válida.'); return; }
        const btnSalvar = celAcoes.querySelector('.btn-salvar-talhao');
        btnSalvar.disabled = true;
        const { error } = await sb.from('talhoes').update({
          talhao: novoTalhao, variedade: novaVariedade, area_total: novaArea, data_semeadura: novaSemeadura
        }).eq('id', t.id);
        if(error){ alert('Erro ao salvar: '+error.message); btnSalvar.disabled = false; return; }
        await recarregarTudoDoSupabase();
      });
    });
  });
}

document.getElementById('btn-add-talhao').addEventListener('click', async ()=>{
  const talhao = document.getElementById('nt-talhao').value.trim();
  const area = parseFloat(document.getElementById('nt-area').value);
  if(!talhao){ alert('Informe o número/código do talhão.'); return; }
  if(!area || area<=0){ alert('Informe uma área total válida.'); return; }
  const btn = document.getElementById('btn-add-talhao');
  btn.disabled = true;
  const { error } = await sb.from('talhoes').insert({
    talhao, fazenda_id: fazendaSelecionadaId(),
    variedade: document.getElementById('nt-variedade').value,
    safra: document.getElementById('t-safra').value,
    area_total: area, data_semeadura: document.getElementById('nt-data').value || null,
    area_colhida:0, qtd_modulos:0, status_bipagem:'NÃO INICIADO', peso_modulo:null
  });
  btn.disabled = false;
  if(error){ alert('Erro ao salvar: '+error.message); return; }
  document.getElementById('nt-talhao').value='';
  document.getElementById('nt-area').value='';
  document.getElementById('nt-data').value='';
  await recarregarTudoDoSupabase();
});

function criarEditorDeNome(tabela, colunaCascataTalhoes, aoCancelar){
  return (item, div)=>{
    div.innerHTML = `
      <input type="text" class="edit-nome-input" value="${escHtml(item.nome)}">
      <div class="acoes-usuario">
        <button class="editar btn-salvar-nome">salvar</button>
        <button class="remover btn-cancelar-nome">cancelar</button>
      </div>
    `;
    div.querySelector('.btn-cancelar-nome').addEventListener('click', aoCancelar);
    div.querySelector('.btn-salvar-nome').addEventListener('click', async ()=>{
      const input = div.querySelector('.edit-nome-input');
      const novoNome = input.value.trim();
      const nomeAntigo = item.nome;
      if(!novoNome){ alert('Informe um nome.'); return; }
      if(novoNome === nomeAntigo){ aoCancelar(); return; }
      const btnSalvar = div.querySelector('.btn-salvar-nome');
      btnSalvar.disabled = true;
      const { error: erroCatalogo } = await sb.from(tabela).update({nome: novoNome}).eq('id', item.id);
      if(erroCatalogo){ alert('Erro ao salvar: '+erroCatalogo.message); btnSalvar.disabled = false; return; }
      if(colunaCascataTalhoes){
        // reflete o novo nome em todos os talhões que já usavam o registro antigo
        const { error: erroTalhoes } = await sb.from('talhoes').update({[colunaCascataTalhoes]: novoNome}).eq(colunaCascataTalhoes, nomeAntigo);
        if(erroTalhoes){ alert('Nome salvo no catálogo, mas houve erro ao atualizar talhões já vinculados: '+erroTalhoes.message); }
      }
      await recarregarTudoDoSupabase();
    });
    const campoInput = div.querySelector('.edit-nome-input');
    campoInput.focus(); campoInput.select();
  };
}
function mensagemErroExclusao(error, nome){
  if(error && error.code === '23503') return `Não é possível excluir "${nome}" — já existem talhões vinculados a esse registro.`;
  return 'Erro ao remover: '+(error ? error.message : '');
}

function renderListaSimples(containerId, itens, onRemover, onEditar, temVinculo){
  const el = document.getElementById(containerId);
  el.innerHTML='';
  if(!itens.length){ el.innerHTML = '<div class="empty">Nenhum registro cadastrado.</div>'; return; }
  itens.forEach(item=>{
    const div = document.createElement('div');
    div.className='item';
    div.innerHTML = `<b>${escHtml(item.nome)}</b><span></span>`;
    const acoes = document.createElement('div');
    acoes.className = 'acoes-usuario';
    if(onEditar){
      const btnEditar = document.createElement('button');
      btnEditar.className='editar'; btnEditar.textContent='editar';
      btnEditar.addEventListener('click', ()=>onEditar(item, div));
      acoes.appendChild(btnEditar);
    }
    const btnRemover = document.createElement('button');
    btnRemover.className='remover'; btnRemover.textContent='remover';
    btnRemover.addEventListener('click', ()=>{
      if(temVinculo && temVinculo(item)){
        alert(`Não é possível excluir "${item.nome}" — já existe(m) talhão(ões) cadastrado(s) usando esse registro. Edite ou remova esses talhões primeiro.`);
        return;
      }
      onRemover(item, btnRemover);
    });
    acoes.appendChild(btnRemover);
    div.appendChild(acoes);
    el.appendChild(div);
  });
}
function renderVariedades(){
  renderListaSimples('lista-variedades', state.variedades,
    async (item, btn)=>{
      btn.disabled = true;
      const { error } = await sb.from('variedades').delete().eq('id', item.id);
      if(error){ alert(mensagemErroExclusao(error, item.nome)); btn.disabled = false; return; }
      await recarregarTudoDoSupabase();
    },
    criarEditorDeNome('variedades', 'variedade', renderVariedades),
    (item)=> state.talhoes.some(t=>t.variedade===item.nome)
  );
}
function renderSafras(){
  renderListaSimples('lista-safras', state.safras,
    async (item, btn)=>{
      btn.disabled = true;
      const { error } = await sb.from('safras').delete().eq('id', item.id);
      if(error){ alert(mensagemErroExclusao(error, item.nome)); btn.disabled = false; return; }
      await recarregarTudoDoSupabase();
    },
    criarEditorDeNome('safras', 'safra', renderSafras),
    (item)=> state.talhoes.some(t=>t.safra===item.nome)
  );
}
function renderFazendas(){
  renderListaSimples('lista-fazendas', state.fazendas,
    async (item, btn)=>{
      btn.disabled = true;
      const { error } = await sb.from('fazendas').delete().eq('id', item.id);
      if(error){ alert(mensagemErroExclusao(error, item.nome)); btn.disabled = false; return; }
      await recarregarTudoDoSupabase();
    },
    criarEditorDeNome('fazendas', null, renderFazendas),
    (item)=> state.talhoes.some(t=>t.fazendaId===item.id)
  );
}
document.getElementById('btn-add-variedade').addEventListener('click', async ()=>{
  const nome = document.getElementById('nv-nome').value.trim();
  if(!nome) return;
  const { error } = await sb.from('variedades').insert({nome});
  if(error){ alert('Erro ao salvar: '+error.message); return; }
  document.getElementById('nv-nome').value='';
  await recarregarTudoDoSupabase();
});
document.getElementById('btn-add-safra').addEventListener('click', async ()=>{
  const nome = document.getElementById('ns-nome').value.trim();
  if(!nome) return;
  const { error } = await sb.from('safras').insert({nome});
  if(error){ alert('Erro ao salvar: '+error.message); return; }
  document.getElementById('ns-nome').value='';
  await recarregarTudoDoSupabase();
});
document.getElementById('btn-add-fazenda').addEventListener('click', async ()=>{
  const nome = document.getElementById('nf-nome').value.trim();
  if(!nome) return;
  const { error } = await sb.from('fazendas').insert({nome});
  if(error){ alert('Erro ao salvar: '+error.message); return; }
  document.getElementById('nf-nome').value='';
  await recarregarTudoDoSupabase();
});
document.getElementById('t-safra').addEventListener('change', renderTalhoes);

/* =====================================================================
   IMPORTAÇÃO EXCEL
===================================================================== */
document.getElementById('btn-modelo').addEventListener('click', async ()=>{
  try{ await aguardarBiblioteca('ExcelJS'); }catch(e){ alert(e.message); return; }
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet('Modelo');
  ws.columns = [
    {header:'Talhão', key:'talhao', width:10},
    {header:'Fazenda', key:'fazenda', width:20},
    {header:'Variedade', key:'variedade', width:18},
    {header:'Safra', key:'safra', width:12},
    {header:'Área Total (ha)', key:'area', width:16},
    {header:'Data de Semeadura', key:'data', width:18}
  ];
  ws.getRow(1).font = {bold:true};
  const nomeVariedadeExemplo = state.variedades[0] ? state.variedades[0].nome : 'FM 911 GLTP';
  const nomeFazendaExemplo = state.fazendas[0] ? state.fazendas[0].nome : 'Fazenda Dourado';
  ws.addRow({talhao:'040', fazenda:nomeFazendaExemplo, variedade:nomeVariedadeExemplo, safra:'2ª Safra', area:150, data:'2025-02-10'});

  // aba oculta com as variedades já cadastradas no sistema — fonte da lista suspensa,
  // evita conflito de digitação fora do padrão na coluna Variedade
  const wsListas = wb.addWorksheet('Listas');
  wsListas.state = 'hidden';
  state.variedades.forEach((v,i)=>{ wsListas.getCell(i+1, 1).value = v.nome; });
  const totalVariedades = Math.max(state.variedades.length, 1);

  for(let r=2; r<=300; r++){
    ws.getCell(`C${r}`).dataValidation = {
      type:'list', allowBlank:true, showErrorMessage:true,
      errorStyle:'stop', error:'Escolha uma variedade da lista (já cadastrada no sistema).',
      formulae:[`Listas!$A$1:$A$${totalVariedades}`]
    };
  }

  const buffer = await wb.xlsx.writeBuffer();
  const blob = new Blob([buffer], {type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  // (antes o endereço do arquivo era liberado no mesmo instante do clique: no iPhone o modelo não chegava)
  entregarArquivo(blob, 'modelo_talhoes_coa_web.xlsx');
});

const inputArquivo = document.getElementById('input-arquivo');
document.getElementById('btn-escolher').addEventListener('click', ()=> inputArquivo.click());
inputArquivo.addEventListener('change', e=>{ const arq = e.target.files[0]; e.target.value = ''; /* o mesmo arquivo, escolhido de novo, volta a avisar */ if(arq) processarArquivo(arq); });

const dropArea = document.getElementById('drop-area');
['dragenter','dragover'].forEach(ev=> dropArea.addEventListener(ev, e=>{ e.preventDefault(); dropArea.classList.add('arrastando'); }));
['dragleave','drop'].forEach(ev=> dropArea.addEventListener(ev, e=>{ e.preventDefault(); dropArea.classList.remove('arrastando'); }));
dropArea.addEventListener('drop', e=>{ if(e.dataTransfer.files[0]) processarArquivo(e.dataTransfer.files[0]); });

let pendentes = [];
function processarArquivo(file){
  if(typeof XLSX === 'undefined'){ aguardarBiblioteca('XLSX').then(()=>processarArquivo(file)).catch(e=>alert(e.message)); return; }
  const leitor = new FileReader();
  leitor.onload = (e)=>{
    const wb = XLSX.read(e.target.result, {type:'array', cellDates:true});
    const ws = wb.Sheets[wb.SheetNames[0]];
    const linhas = XLSX.utils.sheet_to_json(ws, {defval:''});
    pendentes = linhas.map(l=>({
      talhao: String(l['Talhão']||'').trim(),
      fazenda: String(l['Fazenda']||'').trim() || 'Fazenda Dourado',
      variedade: String(l['Variedade']||'').trim(),
      safra: String(l['Safra']||'').trim(),
      areaTotal: parseFloat(l['Área Total (ha)'])||0,
      dataSemeadura: l['Data de Semeadura'] instanceof Date
        ? l['Data de Semeadura'].toISOString().slice(0,10)
        : String(l['Data de Semeadura']||'')
    })).filter(l=>l.talhao);
    mostrarPreviewImportacao();
  };
  leitor.readAsArrayBuffer(file);
}
function mostrarPreviewImportacao(){
  const el = document.getElementById('import-preview');
  if(!pendentes.length){ el.innerHTML = '<div class="aviso">Nenhuma linha válida encontrada no arquivo.</div>'; return; }
  let linhas = pendentes.map(l=>`<tr><td>${escHtml(l.talhao)}</td><td>${escHtml(l.fazenda)}</td><td>${escHtml(l.variedade)}</td><td>${escHtml(l.safra)}</td><td class="num">${fmtArea(l.areaTotal)}</td><td>${escHtml(l.dataSemeadura||'–')}</td></tr>`).join('');
  el.innerHTML = `
    <div class="aviso">${pendentes.length} talhão(ões) prontos para importar. Confira antes de confirmar.</div>
    <div class="tabela-wrap card" style="margin-top:10px">
      <table><thead><tr><th>Talhão</th><th>Fazenda</th><th>Variedade</th><th>Safra</th><th>Área (ha)</th><th>Semeadura</th></tr></thead>
      <tbody>${linhas}</tbody></table>
    </div>
    <div class="section-actions" style="margin-top:12px">
      <button class="btn ouro" id="btn-confirmar-import">Confirmar importação</button>
      <button class="btn fantasma" id="btn-cancelar-import">Cancelar</button>
    </div>`;
  document.getElementById('btn-confirmar-import').addEventListener('click', confirmarImportacao);
  document.getElementById('btn-cancelar-import').addEventListener('click', ()=>{ pendentes=[]; el.innerHTML=''; inputArquivo.value=''; });
}
async function confirmarImportacao(){
  const btn = document.getElementById('btn-confirmar-import');
  if(btn) btn.disabled = true;
  let novasVariedades=0, novasFazendas=0, novasSafras=0, novosOuAtualizados=0;
  const erros = [];

  for(const l of pendentes){
    let fazenda = state.fazendas.find(f=>f.nome===l.fazenda);
    if(!fazenda){
      const { data, error } = await sb.from('fazendas').insert({nome:l.fazenda}).select().single();
      if(error){ erros.push(`Talhão ${l.talhao}: a fazenda "${l.fazenda}" não existe e não pôde ser cadastrada (${error.message})`); continue; }
      fazenda = data; state.fazendas.push(fazenda); novasFazendas++;
    }
    if(l.variedade && !state.variedades.some(v=>v.nome===l.variedade)){
      const { data, error } = await sb.from('variedades').insert({nome:l.variedade}).select().single();
      if(!error && data){ state.variedades.push(data); novasVariedades++; }
    }
    if(l.safra && !state.safras.some(s=>s.nome===l.safra)){
      const { data, error } = await sb.from('safras').insert({nome:l.safra}).select().single();
      if(!error && data){ state.safras.push(data); novasSafras++; }
    }

    const existente = state.talhoes.find(t=>t.talhao===l.talhao && t.safra===l.safra && t.fazendaId===fazenda.id);
    let erro;
    if(existente){
      ({error: erro} = await sb.from('talhoes').update({
        variedade:l.variedade, area_total:l.areaTotal, data_semeadura:l.dataSemeadura||null
      }).eq('id', existente.id));
    } else {
      ({error: erro} = await sb.from('talhoes').insert({
        talhao:l.talhao, fazenda_id:fazenda.id, variedade:l.variedade, safra:l.safra,
        area_total:l.areaTotal, data_semeadura:l.dataSemeadura||null,
        area_colhida:0, qtd_modulos:0, status_bipagem:'NÃO INICIADO', peso_modulo:null
      }));
    }
    if(erro){ erros.push(`Talhão ${l.talhao} (${l.fazenda}${l.safra ? ', ' + l.safra : ''}): ${erro.message}`); continue; }
    novosOuAtualizados++;
  }

  const msg = `${novosOuAtualizados} talhão(ões) importados/atualizados. Cadastrados automaticamente: ${novasFazendas} fazenda(s), ${novasVariedades} variedade(s), ${novasSafras} safra(s).`;
  if(erros.length){
    // linha recusada não é sucesso: aviso, com o motivo de cada uma (as primeiras; o resto fica no console)
    const MAX_MOTIVOS = 30;
    console.warn('Erros na importação:', erros);
    document.getElementById('import-resultado').innerHTML = `<div class="aviso"><b>${erros.length} linha(s) da planilha não foram salvas.</b> ${escHtml(msg)}
      <ul style="margin:6px 0 0;padding-left:18px">${erros.slice(0, MAX_MOTIVOS).map(m=>`<li>${escHtml(m)}</li>`).join('')}</ul>
      ${erros.length > MAX_MOTIVOS ? `<div style="margin-top:4px">… e mais ${erros.length - MAX_MOTIVOS} linha(s) com erro.</div>` : ''}</div>`;
  } else {
    document.getElementById('import-resultado').innerHTML = `<div class="aviso-ok">${escHtml(msg)}</div>`;
  }
  pendentes=[];
  document.getElementById('import-preview').innerHTML='';
  inputArquivo.value='';
  if(btn) btn.disabled = false;
  await recarregarTudoDoSupabase();
}

/* =====================================================================
   MECANIZADAS — importar (arquivo exportado ou busca direta no PIMS) e
   conferir o boletim de atividades: regras de erro e de atenção, filtros
   e relatório de erros em Excel ou PDF. O resultado fica só na memória.
===================================================================== */
let mecanizadasPorFazenda = {}; // { [fazendaId]: {headers, dados, linhas, nomeArquivo, validacao, validacaoAtencao, preLimpeza} }

function normalizarTextoMec(s){
  return String(s==null?'':s)
    .toUpperCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[°ºª]/g, 'O')
    .replace(/\s+/g, ' ')
    .trim();
}
function removerAnoDoPeriodo(periodoNorm){
  return periodoNorm
    .replace(/\s+(?:\d{4}\/\d{4}|\d{2}\/\d{2}|\d{4})$/, '')
    .trim();
}
function ehPeriodoAdm(periodoNorm){
  return /^ADM(\s|$)/.test(periodoNorm);
}
function ehPeriodoPecuaria(periodoNorm){
  return /(^|\s)PECUARIA(\s|$)/.test(periodoNorm);
}
// períodos que ainda não têm regra definida (o usuário pediu pra não
// arriscar suposição aqui) — a exclusão de ADM continua valendo pra eles,
// só não geramos expectativa de "centro de custo esperado"
const PERIODOS_SEM_REGRA_AINDA = ['COMPLEXO', 'BENEFICIAMENTO'];
const CC_EXCLUSIVO_PECUARIA = 'COLIGADA PECUARIA';
const UNIDADES_PERMITIDAS_PECUARIA = new Set(['GLOBO', 'GUAPIRAMA', 'DOURADO']);
const CENTROS_PERMITIDOS_ADM = new Set([
  'AGRICULTURA DIGITAL',
  'APOIO',
  'AREA TECNICA',
  'ARMAZEM',
  'BIO FERTILIZANTES',
  'COORDENADORES DE CAMPO',
  'DEPOSITO DE ADUBOS',
  'DEPOSITO DE DEFENSIVOS',
  'ESCRITORIO ADM E/OU REGIONAL',
  'ESTRADAS',
  'GERENCIA DE UNIDADE',
  'OBRA CIVIL',
  'OFICINA MECANICA',
  'PULVERIZACAO AEREA',
  'SEGURANCA DO TRABALHO (CIPA)',
  'VIGILANCIA PATRIMONIAL',
  'VILA RESIDENCIAL'
]);
const UNIDADES_PULVERIZACAO_AEREA_ADM = new Set(['GLOBO', 'SIRIEMA']);
const UNIDADES_BIO_FERTILIZANTES_ADM = new Set(['GLOBO', 'DOURADO']);

// Regra 1: em período de cultura (inclui preparo de solo/cobertura), o centro
// de custo tem que ser o respectivo àquele período. Em período ADM, somente
// os centros da lista fixa são aceitos; Pulverização Aérea tem ainda uma
// restrição adicional de unidade (apenas Globo e Siriema).
// O "esperado" de cada período de cultura é aprendido a partir do próprio
// arquivo (o centro de custo mais usado para aquele período) — assim não é
// preciso fixar nomes de cultura no código.
function validarPeriodoCentroCusto(headers, dados){
  const idxPeriodo = headers.findIndex(h => normalizarTextoMec(h) === 'PERIODO DE PRODUCAO');
  const idxCC = headers.findIndex(h => normalizarTextoMec(h) === 'CENTRO DE CUSTO');
  const idxUnidade = headers.findIndex(h => normalizarTextoMec(h) === 'UNIDADE ADMINISTRATIVA');
  if(idxPeriodo === -1 || idxCC === -1){
    return { aplicavel:false, erros: dados.map(()=>null) };
  }
  const idxPeriodoDesc = idxPeriodo + 1;
  const idxCCDesc = idxCC + 1;

  const linhasInfo = dados.map(row=>{
    const periodoDesc = normalizarTextoMec(row[idxPeriodoDesc]);
    const ccDesc = normalizarTextoMec(row[idxCCDesc]);
    const unidadeDesc = idxUnidade >= 0 ? normalizarTextoMec(row[idxUnidade]) : '';
    const ehAdm = ehPeriodoAdm(periodoDesc);
    const ehPecuaria = ehPeriodoPecuaria(periodoDesc);
    const periodoBase = ehAdm ? null : removerAnoDoPeriodo(periodoDesc);
    const semRegraAinda = !ehAdm && PERIODOS_SEM_REGRA_AINDA.includes(periodoBase);
    return { periodoDesc, ccDesc, unidadeDesc, ehAdm, ehPecuaria, periodoBase, semRegraAinda };
  });

  // quantas vezes cada centro de custo aparece em cada período de cultura (sem o ano)
  const contagemPorPeriodoBase = {};
  linhasInfo.forEach(info=>{
    if(info.ehAdm || info.ehPecuaria || !info.ccDesc || info.semRegraAinda) return;
    contagemPorPeriodoBase[info.periodoBase] = contagemPorPeriodoBase[info.periodoBase] || {};
    contagemPorPeriodoBase[info.periodoBase][info.ccDesc] = (contagemPorPeriodoBase[info.periodoBase][info.ccDesc]||0) + 1;
  });

  const esperadoPorPeriodoBase = {};
  Object.keys(contagemPorPeriodoBase).forEach(base=>{
    const contagens = contagemPorPeriodoBase[base];
    let melhor = null, melhorQtd = -1;
    Object.keys(contagens).forEach(cc=>{
      if(contagens[cc] > melhorQtd){ melhor = cc; melhorQtd = contagens[cc]; }
    });
    esperadoPorPeriodoBase[base] = melhor;
  });

  const erros = linhasInfo.map(info=>{
    if(!info.periodoDesc) return null;
    if(info.ehAdm){
      const motivos = [];
      if(!CENTROS_PERMITIDOS_ADM.has(info.ccDesc)){
        motivos.push(`Centro de custo "${info.ccDesc || 'VAZIO'}" não é permitido em período ADM`);
      }
      if(info.ccDesc === 'PULVERIZACAO AEREA'){
        if(idxUnidade === -1){
          motivos.push('Não foi possível validar Pulverização Aérea: coluna "Unidade Administrativa" não encontrada');
        } else if(!UNIDADES_PULVERIZACAO_AEREA_ADM.has(info.unidadeDesc)){
          motivos.push(`Pulverização Aérea em período ADM só é permitida nas unidades Globo e Siriema — veio "${info.unidadeDesc || 'VAZIO'}"`);
        }
      }
      if(info.ccDesc === 'BIO FERTILIZANTES'){
        if(idxUnidade === -1){
          motivos.push('Não foi possível validar Bio Fertilizantes: coluna "Unidade Administrativa" não encontrada');
        } else if(!UNIDADES_BIO_FERTILIZANTES_ADM.has(info.unidadeDesc)){
          motivos.push(`Bio Fertilizantes em período ADM só é permitido nas unidades Globo e Dourado — veio "${info.unidadeDesc || 'VAZIO'}"`);
        }
      }
      return motivos.length ? motivos.join(' | ') : null;
    }
    if(info.ehPecuaria){
      const motivos = [];
      if(info.ccDesc !== CC_EXCLUSIVO_PECUARIA){
        motivos.push(`Período de pecuária deve usar somente o centro de custo "${CC_EXCLUSIVO_PECUARIA}" — veio "${info.ccDesc || 'VAZIO'}"`);
      }
      if(idxUnidade === -1){
        motivos.push('Não foi possível validar a unidade: coluna "Unidade Administrativa" não encontrada');
      } else if(!UNIDADES_PERMITIDAS_PECUARIA.has(info.unidadeDesc)){
        motivos.push(`Apontamento de pecuária só é permitido nas unidades Globo, Guapirama e Dourado — veio "${info.unidadeDesc || 'VAZIO'}"`);
      }
      return motivos.length ? motivos.join(' | ') : null;
    }
    if(info.semRegraAinda) return null;
    const esperado = esperadoPorPeriodoBase[info.periodoBase];
    if(esperado && info.ccDesc && info.ccDesc !== esperado){
      return `Centro de custo esperado para "${info.periodoBase}" era "${esperado}", veio "${info.ccDesc}"`;
    }
    return null;
  });
  return { aplicavel:true, erros };
}

// Regra 2 (erro): a data do lançamento tem que cair dentro da janela do período
// informado. Se o período é uma safra "XX/YY", a janela vai de 01/09/20XX a
// 31/08/20YY. Se o período é um ano civil "YYYY", a janela é o próprio ano civil
// (01/01 a 31/12). Fora disso é erro (antes era só atenção; virou erro a pedido
// do COA em 01/10/2026). Exceção: períodos de ALGODÃO (1ª e 2ª safra) seguem
// como atenção — o ciclo do algodão passa de 31/08 (colheita/beneficiamento).
function extrairJanelaDoPeriodo(periodoNorm){
  let m = periodoNorm.match(/(\d{2})\/(\d{2})$/);
  if(m){
    const ano1 = 2000 + parseInt(m[1],10);
    const ano2 = 2000 + parseInt(m[2],10);
    return { inicio: new Date(ano1, 8, 1), fim: new Date(ano2, 7, 31, 23, 59, 59) };
  }
  m = periodoNorm.match(/(\d{4})$/);
  if(m){
    const ano = parseInt(m[1],10);
    return { inicio: new Date(ano, 0, 1), fim: new Date(ano, 11, 31, 23, 59, 59) };
  }
  return null;
}
function parseDataBR(str){
  const m = String(str==null?'':str).trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if(!m) return null;
  const d = new Date(parseInt(m[3],10), parseInt(m[2],10)-1, parseInt(m[1],10));
  return isNaN(d.getTime()) ? null : d;
}
function fmtDataBR(d){
  return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear();
}
function validarAnoAgricolaData(headers, dados){
  const idxPeriodo = headers.findIndex(h => normalizarTextoMec(h) === 'PERIODO DE PRODUCAO');
  const idxData = headers.findIndex(h => normalizarTextoMec(h) === 'DATA');
  if(idxPeriodo === -1 || idxData === -1){
    return { aplicavel:false, erros: dados.map(()=>null), atencoes: dados.map(()=>null) };
  }
  const idxPeriodoDesc = idxPeriodo + 1;
  const msgs = dados.map(row=>{
    const periodoDesc = normalizarTextoMec(row[idxPeriodoDesc]);
    if(!periodoDesc) return null;
    const janela = extrairJanelaDoPeriodo(periodoDesc);
    if(!janela) return null;
    const data = parseDataBR(row[idxData]);
    if(!data) return null;
    if(data < janela.inicio || data > janela.fim){
      return `Data (${fmtDataBR(data)}) fora da janela esperada para o período "${row[idxPeriodoDesc]}" (${fmtDataBR(janela.inicio)} a ${fmtDataBR(janela.fim)})`;
    }
    return null;
  });
  // algodão: atenção; demais períodos: erro
  const ehAlgodao = row => /^ALGODAO\b/.test(normalizarTextoMec(row[idxPeriodoDesc]));
  const erros = msgs.map((m,i)=> m && !ehAlgodao(dados[i]) ? m : null);
  const atencoes = msgs.map((m,i)=> m && ehAlgodao(dados[i]) ? m : null);
  return { aplicavel:true, erros, atencoes };
}

function encontrarIndiceColuna(headers, nomeNormalizado){
  return headers.findIndex(h => normalizarTextoMec(h) === nomeNormalizado);
}
function mesclarMensagens(...arrays){
  const n = arrays[0].length;
  const resultado = [];
  for(let i=0;i<n;i++){
    const msgs = arrays.map(arr=>arr[i]).filter(Boolean);
    resultado.push(msgs.length ? msgs.join(' | ') : null);
  }
  return resultado;
}

// ---- classificação de operações (por código, cruzado com a lista de
// operações do TOTVS PIMS) ----
const OPS_COLHEITA = new Set([16,114,133]);
const OPS_PLANTIO = new Set([17,89,214,91,159,148,18,183]);
const OPS_NAO_USAR = new Set([83,62,58,154,107,111,59,158,108,101,146,99,57,145,163,31,10,102,8,164,170,34,20,73,144,24,112,87,82,96]);
const OPS_ALGODAO = new Set([117,86,119,124,121]);
const OPS_PECUARIA = new Set([998,136,120,152,80,68,95]);
const OPS_ESTRADA = new Set([65,79,64]);

function periodoTemCultura(periodoNorm){
  return /ALGODAO|SOJA|MILHO|SORGO|MILHETO/.test(periodoNorm);
}
function periodoEhCoberturaSolo(periodoNorm){
  // Padrões registrados na tabela oficial de períodos de produção:
  // COBERTURA, COBERTURA DO SOLO, COBERTURA DE SOLO e COBERTURA SOLO.
  return /^COBERTURA(?:\s+(?:(?:DE|DO)\s+)?SOLO)?(?:\s|$)/.test(periodoNorm);
}
function periodoEhPecuaria(periodoNorm){
  return ehPeriodoPecuaria(periodoNorm);
}

function verificarRegra3(ctx){
  if(ctx.operacaoCod==null) return null;
  const ehColheita = OPS_COLHEITA.has(ctx.operacaoCod);
  const ehPlantio = OPS_PLANTIO.has(ctx.operacaoCod);
  if(!ehColheita && !ehPlantio) return null;
  if(!ctx.periodoDesc) return null;
  // Exceções operacionais: plantio também é válido em COBERTURA DE SOLO
  // (com ou sem "DE" no nome) e em períodos de PECUÁRIA.
  // Colheita continua restrita exclusivamente aos períodos de cultura.
  if(ehPlantio && (periodoEhCoberturaSolo(ctx.periodoDesc) || periodoEhPecuaria(ctx.periodoDesc))) return null;
  if(!periodoTemCultura(ctx.periodoDesc)){
    if(ehColheita){
      return `Colheita só pode ser lançada em período de cultura (algodão, soja, milho, sorgo, milheto) — veio em "${ctx.periodoDescOriginal}"`;
    }
    return `Plantio só pode ser lançado em período de cultura ou de cobertura do solo — veio em "${ctx.periodoDescOriginal}"`;
  }
  return null;
}
function verificarRegra4(ctx){
  if(ctx.operacaoCod==null || !ctx.periodoDesc) return null;
  // operações de algodão (rolos, módulos, beneficiamento…) só em período de algodão
  // (antes só barrava período de pecuária; ex.: rolo de algodão em CORRECAO PREP. SOLO)
  if(OPS_ALGODAO.has(ctx.operacaoCod) && !/^ALGODAO\b/.test(ctx.periodoDesc)){
    return `Operação de algodão "${ctx.operacaoDescOriginal}" só pode ser lançada em período de algodão — veio em "${ctx.periodoDescOriginal}"`;
  }
  if(OPS_PECUARIA.has(ctx.operacaoCod) && !periodoEhPecuaria(ctx.periodoDesc)){
    return `Operação de pecuária só pode ser lançada em período de pecuária — veio em "${ctx.periodoDescOriginal}"`;
  }
  return null;
}
function verificarRegra5(ctx){
  if(ctx.operacaoCod==null) return null;
  if(OPS_NAO_USAR.has(ctx.operacaoCod)){
    return `Operação "${ctx.operacaoDescOriginal}" está marcada como #NÃO USAR`;
  }
  return null;
}
function verificarRegra6(ctx){
  if(!ctx.equipModelo.startsWith('TRATOR')) return null;
  if(!ctx.implementoDesc){
    return `Trator "${ctx.equipModeloOriginal}" apontado sem implemento — verificar se está correto`;
  }
  return null;
}
function verificarRegra7(ctx){
  const ehOperacaoEstrada = ctx.operacaoCod!=null && OPS_ESTRADA.has(ctx.operacaoCod);
  const ccEhEstradas = ctx.ccDesc === 'ESTRADAS';
  const periodoEhAdmLinha = ehPeriodoAdm(ctx.periodoDesc);
  if(ehOperacaoEstrada){
    if(!ccEhEstradas || !periodoEhAdmLinha){
      return { tipo:'erro', msg:`Operação de estrada só pode ser lançada no centro de custo ESTRADAS dentro do período ADM` };
    }
    return null;
  }
  if(ccEhEstradas){
    return { tipo:'atencao', msg:`Centro de custo ESTRADAS usado com uma operação diferente das 3 esperadas — verificar se realmente aconteceu` };
  }
  return null;
}

// Regras 3 a 7: operação x período/centro de custo/equipamento
function validarRegrasOperacionais(headers, dados){
  const idxPeriodo = encontrarIndiceColuna(headers, 'PERIODO DE PRODUCAO');
  const idxCC = encontrarIndiceColuna(headers, 'CENTRO DE CUSTO');
  const idxOperacao = encontrarIndiceColuna(headers, 'OPERACAO');
  const idxModelo = encontrarIndiceColuna(headers, 'MODELO');
  const idxImplemento = encontrarIndiceColuna(headers, 'IMPLEMENTO');

  if(idxOperacao === -1){
    return { aplicavel:false, erros: dados.map(()=>null), atencoes: dados.map(()=>null) };
  }
  const idxPeriodoDesc = idxPeriodo>=0 ? idxPeriodo+1 : -1;
  const idxCCDesc = idxCC>=0 ? idxCC+1 : -1;
  const idxOperacaoDesc = idxOperacao+1;
  const idxImplementoDesc = idxImplemento>=0 ? idxImplemento+1 : -1;

  const erros = [], atencoes = [];
  dados.forEach(row=>{
    const periodoDescOriginal = idxPeriodoDesc>=0 ? String(row[idxPeriodoDesc]||'') : '';
    const ccDescOriginal = idxCCDesc>=0 ? String(row[idxCCDesc]||'') : '';
    const operacaoCodRaw = row[idxOperacao];
    const operacaoCod = (operacaoCodRaw!=null && operacaoCodRaw!=='') ? parseInt(operacaoCodRaw,10) : null;
    const operacaoDescOriginal = String(row[idxOperacaoDesc]||'');
    const equipModeloOriginal = idxModelo>=0 ? String(row[idxModelo]||'') : '';
    const implementoDesc = idxImplementoDesc>=0 ? String(row[idxImplementoDesc]||'').trim() : '';

    const ctx = {
      periodoDesc: normalizarTextoMec(periodoDescOriginal), periodoDescOriginal,
      ccDesc: normalizarTextoMec(ccDescOriginal),
      operacaoCod, operacaoDescOriginal,
      equipModelo: normalizarTextoMec(equipModeloOriginal), equipModeloOriginal,
      implementoDesc
    };

    const msgsErro = [], msgsAtencao = [];
    const r3 = verificarRegra3(ctx); if(r3) msgsErro.push(r3);
    const r4 = verificarRegra4(ctx); if(r4) msgsErro.push(r4);
    const r5 = verificarRegra5(ctx); if(r5) msgsErro.push(r5);
    const r6 = verificarRegra6(ctx); if(r6) msgsAtencao.push(r6);
    const r7 = verificarRegra7(ctx);
    if(r7){ if(r7.tipo==='erro') msgsErro.push(r7.msg); else msgsAtencao.push(r7.msg); }

    erros.push(msgsErro.length ? msgsErro.join(' | ') : null);
    atencoes.push(msgsAtencao.length ? msgsAtencao.join(' | ') : null);
  });
  return { aplicavel:true, erros, atencoes };
}

// Converte o nome cadastrado no COA Web para o padrão usado na coluna
// "Unidade Administrativa" dos relatórios exportados pelo PIMS.
function unidadePimsDaFazenda(nomeFazenda){
  const nome = normalizarTextoMec(nomeFazenda);
  if(nome.includes('NEBRASKA')) return 'NEBRASKA';
  if(nome.includes('GLOBO')) return 'GLOBO';
  if(nome.includes('GUAPIRAMA')) return 'GUAPIRAMA';
  if(nome.includes('SIRIEMA')) return 'SIRIEMA';
  if(nome.includes('DOURADO')) return 'DOURADO';
  if(nome.includes('SM3')) return 'SM3';
  if(nome.includes('TRES FLECHAS') || nome.includes('T. FLECHAS')) return 'T. FLECHAS';
  return null;
}

function filtrarMecanizadasPorFazenda(headers, dados, fazendaId){
  const idxUnidade = headers.findIndex(h=>normalizarTextoMec(h)==='UNIDADE ADMINISTRATIVA');
  const fazenda = state.fazendas.find(f=>f.id===fazendaId);
  const unidadeEsperada = fazenda ? unidadePimsDaFazenda(fazenda.nome) : null;
  const totalOriginal = dados.length;

  // Se o arquivo não trouxer a coluna ou a fazenda ainda não estiver mapeada,
  // não removemos linhas silenciosamente; a interface exibirá um aviso.
  if(idxUnidade===-1 || !unidadeEsperada){
    return {
      dados,
      totalOriginal,
      removidas:0,
      unidadeEsperada,
      filtroAplicado:false,
      motivo:idxUnidade===-1 ? 'coluna-ausente' : 'fazenda-nao-mapeada'
    };
  }

  const unidadeNormalizada = normalizarTextoMec(unidadeEsperada);
  const dadosFiltrados = dados.filter(row=>normalizarTextoMec(row[idxUnidade])===unidadeNormalizada);
  return {
    dados:dadosFiltrados,
    totalOriginal,
    removidas:totalOriginal-dadosFiltrados.length,
    unidadeEsperada,
    filtroAplicado:true,
    motivo:null
  };
}

function processarArquivoMecanizadas(file){
  if(typeof XLSX === 'undefined'){ aguardarBiblioteca('XLSX').then(()=>processarArquivoMecanizadas(file)).catch(e=>alert(e.message)); return; }
  const fazendaId = fazendaSelecionadaId();
  const leitor = new FileReader();
  leitor.onload = (e)=>{
    let headers = [], dados = [], linhas = [];
    try{
      const wb = XLSX.read(e.target.result, {type:'array', cellDates:true});
      const ws = wb.Sheets[wb.SheetNames[0]];
      const linhasBrutas = XLSX.utils.sheet_to_json(ws, {header:1, defval:'', raw:false});
      headers = (linhasBrutas[0]||[]).map(h=>String(h).trim());
      // número de cada linha na planilha, como o Excel mostra (a 1ª linha lida é a do início da área usada);
      // as linhas vazias são descartadas, mas contam na numeração
      const primeiraLinha = (ws['!ref'] ? XLSX.utils.decode_range(ws['!ref']).s.r : 0) + 1;
      linhasBrutas.forEach((row, k)=>{
        if(k === 0 || !row.some(c=>String(c).trim()!=='')) return;
        dados.push(row); linhas.push(primeiraLinha + k);
      });
    } catch(erro){
      alert('Não foi possível ler o arquivo. Confira se é um .xlsx, .xls ou .csv válido.');
      return;
    }
    carregarBoletimMecanizadas(fazendaId, headers, dados, file.name, linhas);
  };
  leitor.readAsArrayBuffer(file);
}

// Valida e mostra um boletim (do arquivo exportado ou buscado direto no PIMS): mesmas colunas, mesmas regras.
// linhasOriginais = número de cada linha de dados no arquivo (na busca direta não há arquivo: vale a posição na
// resposta, contando o cabeçalho como linha 1). É guardado antes da pré-limpeza para o relatório de erros
// apontar a linha da planilha original, e não a posição depois de tirar as outras fazendas.
function carregarBoletimMecanizadas(fazendaId, headers, dados, nomeArquivo, linhasOriginais){
  const linhaDe = new Map(dados.map((row, i)=>[row, linhasOriginais ? linhasOriginais[i] : i + 2]));
  const preLimpeza = filtrarMecanizadasPorFazenda(headers, dados, fazendaId);
  dados = preLimpeza.dados;
  const linhas = dados.map(row=>linhaDe.get(row));
  const v1 = validarPeriodoCentroCusto(headers, dados);
  const v2 = validarAnoAgricolaData(headers, dados);
  const v3 = validarRegrasOperacionais(headers, dados);
  const erros = mesclarMensagens(v1.erros, v2.erros, v3.erros);
  const atencoes = mesclarMensagens(v2.atencoes, v3.atencoes);
  const validacao = { aplicavel: v1.aplicavel || v2.aplicavel || v3.aplicavel, erros };
  const validacaoAtencao = { aplicavel: v2.aplicavel || v3.aplicavel, atencoes };
  mecanizadasPorFazenda[fazendaId] = { headers, dados, linhas, nomeArquivo, validacao, validacaoAtencao, preLimpeza };
  mecFiltroTipo = 'todos';
  mecFiltroErroDetalhe = '';
  mecFiltroAtencaoDetalhe = '';
  mecPaginaAtual = 1;
  renderTabelaMecanizadas();
}

/* ---------------------------------------------------------------------
   "Buscar direto no PIMS": em vez do relatório exportado, o navegador grava um pedido (unidade e período)
   em mec_pims_pedidos; o servidor do COA WEB (o mesmo que atualiza o plantio) busca os boletins no PIMS e
   grava a resposta no próprio pedido, com as mesmas 22 colunas do relatório. O navegador não fala com o PIMS.
--------------------------------------------------------------------- */
const MEC_PIMS_MAX_DIAS = 62;
const MEC_PIMS_INTERVALO_MS = 4000;
const MEC_PIMS_LIMITE_MS = 150000; // o texto da janela ("até 2 minutos e meio") acompanha este limite
let mecPimsBusca = 0; // busca em andamento que ainda vale (fechar a janela descarta a resposta)

function isoLocalMec(d){
  return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
}
function dataBrMec(iso){ return iso.slice(8,10) + '/' + iso.slice(5,7) + '/' + iso.slice(0,4); }

// Mensagem de erro do período (null = pode buscar).
function validarPeriodoPimsMec(de, ate, hoje){
  const ok = v=>/^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v+'T00:00:00'));
  if(!ok(de) || !ok(ate)) return 'Informe as duas datas do período.';
  if(de > ate) return 'A data inicial é depois da final.';
  if(ate > hoje) return 'O período não pode passar de hoje.';
  const dias = Math.round((Date.parse(ate+'T00:00:00Z') - Date.parse(de+'T00:00:00Z')) / 86400000) + 1;
  if(dias > MEC_PIMS_MAX_DIAS) return `Período muito longo (${dias} dias): o máximo é ${MEC_PIMS_MAX_DIAS} dias.`;
  return null;
}
function erroPedidoPimsMec(erro){
  const codigo = (erro && erro.code) || '', msg = (erro && erro.message) || '';
  if(codigo==='42501' || /row-level security|permission denied/i.test(msg)) return 'Sem permissão para buscar no PIMS: é preciso ter a categoria Mecanizadas e esta fazenda liberadas no COA WEB. Fale com o administrador.';
  if(codigo==='PGRST205' || codigo==='42P01') return 'Falta a tabela de pedidos no Supabase (rode modulos/mecanizadas/supabase/0001_pedidos_mecanizadas.sql).';
  if(/abort|timeout|timed out|failed to fetch|network/i.test(msg)) return 'O Supabase não respondeu a tempo. Verifique a internet e tente de novo.';
  return 'Não foi possível falar com o servidor' + (codigo ? ` (código ${codigo})` : '') + '. Tente de novo em instantes.';
}
function mostrarEtapaPimsMec(texto){
  const el = document.getElementById('mec-pims-etapa');
  el.hidden = !texto; el.textContent = texto || '';
  document.getElementById('mec-pims-buscar').disabled = !!texto;
  document.getElementById('mec-pims-buscar').textContent = texto ? 'Buscando…' : 'Buscar boletins';
  document.getElementById('mec-pims-de').disabled = !!texto;
  document.getElementById('mec-pims-ate').disabled = !!texto;
}
function mostrarErroPimsMec(texto){
  const el = document.getElementById('mec-pims-erro');
  el.hidden = !texto; el.textContent = texto || '';
}
function abrirBuscaPimsMec(){
  const fazendaId = fazendaSelecionadaId();
  const fazenda = state.fazendas.find(f=>f.id===fazendaId);
  if(!fazenda){ alert('Escolha a fazenda primeiro.'); return; }
  if(!unidadePimsDaFazenda(fazenda.nome)){ alert('Esta fazenda ainda não está ligada a uma unidade do PIMS.'); return; }
  const hoje = new Date(), hojeIso = isoLocalMec(hoje);
  const de = document.getElementById('mec-pims-de'), ate = document.getElementById('mec-pims-ate');
  // padrão: do dia 1 do mês até hoje (o período que costuma ser exportado)
  if(!de.value) de.value = isoLocalMec(new Date(hoje.getFullYear(), hoje.getMonth(), 1));
  if(!ate.value || ate.value > hojeIso) ate.value = hojeIso;
  de.max = hojeIso; ate.max = hojeIso;
  document.getElementById('mec-pims-fazenda').textContent = fazenda.nome;
  mostrarEtapaPimsMec(''); mostrarErroPimsMec('');
  document.getElementById('dlg-mec-pims').showModal();
}
function fecharBuscaPimsMec(){
  mecPimsBusca += 1;
  mostrarEtapaPimsMec('');
  document.getElementById('dlg-mec-pims').close();
}
async function buscarBoletinsPimsMec(){
  const fazendaId = fazendaSelecionadaId();
  const fazenda = state.fazendas.find(f=>f.id===fazendaId);
  const unidade = fazenda ? unidadePimsDaFazenda(fazenda.nome) : null;
  const de = document.getElementById('mec-pims-de').value, ate = document.getElementById('mec-pims-ate').value;
  const invalido = !unidade ? 'Esta fazenda ainda não está ligada a uma unidade do PIMS.' : validarPeriodoPimsMec(de, ate, isoLocalMec(new Date()));
  mostrarErroPimsMec(invalido || '');
  if(invalido) return;
  const esta = ++mecPimsBusca;
  const vale = ()=> mecPimsBusca === esta;
  mostrarEtapaPimsMec('Pedindo ao servidor…');
  try{
    const pedido = await sb.from('mec_pims_pedidos').insert({ unidade, de, ate }).select('id').single();
    if(pedido.error) throw new Error(erroPedidoPimsMec(pedido.error));
    if(!vale()) return;
    mostrarEtapaPimsMec('Buscando no PIMS… (pode levar até 2 minutos e meio)');
    let resposta = null;
    for(let esperado = 0; esperado < MEC_PIMS_LIMITE_MS && !resposta; esperado += MEC_PIMS_INTERVALO_MS){
      await new Promise(r=>setTimeout(r, MEC_PIMS_INTERVALO_MS));
      if(!vale()) return;
      // falha passageira na leitura (rede): tenta de novo na próxima volta
      const leitura = await sb.from('mec_pims_pedidos').select('atendido_em, resultado, dados').eq('id', pedido.data.id).maybeSingle();
      if(!vale()) return;
      if(!leitura.error && leitura.data && leitura.data.atendido_em) resposta = leitura.data;
    }
    if(!resposta) throw new Error('O servidor não respondeu a tempo. Tente de novo em instantes.');
    if(String(resposta.resultado||'').trim() !== 'ok'){
      throw new Error('O servidor não conseguiu buscar os boletins: ' + (String(resposta.resultado||'').replace(/^\s*erro:\s*/i,'').trim() || 'sem detalhes'));
    }
    const dados = resposta.dados;
    if(!dados || !Array.isArray(dados.cabecalho) || !Array.isArray(dados.linhas)) throw new Error('O servidor devolveu uma resposta que não foi possível ler.');
    if(!dados.linhas.length) throw new Error(`O PIMS não tem boletins de atividades mecanizadas desta fazenda entre ${dataBrMec(de)} e ${dataBrMec(ate)}.`);
    const nome = 'PIMS · ' + (de===ate ? dataBrMec(de) : dataBrMec(de) + ' a ' + dataBrMec(ate));
    carregarBoletimMecanizadas(fazendaId, dados.cabecalho.map(h=>String(h)), dados.linhas.map(l=>l.map(c=>String(c==null?'':c))), nome);
    mostrarEtapaPimsMec('');
    document.getElementById('dlg-mec-pims').close();
  } catch(erro){
    if(!vale()) return;
    mostrarEtapaPimsMec('');
    mostrarErroPimsMec(erro && erro.message ? erro.message : String(erro));
  }
}

const MEC_LINHAS_POR_PAGINA = 200;
let mecFiltroTipo = 'todos'; // todos | erro | atencao | sem-erro
let mecFiltroErroDetalhe = '';
let mecFiltroAtencaoDetalhe = '';
let mecPaginaAtual = 1;

function resumirMotivoMec(mensagem){
  let resumo = String(mensagem||'').trim();
  if(/^Data \(/.test(resumo)){
    resumo = resumo
      .replace(/^Data \([^)]*\)/, 'Data')
      .replace(/\s+\([^)]*\)$/, '');
  }
  return resumo.replace(/\s+— veio(?: em)?\s+"[^"]*"$/, '');
}
function listarMotivosMecanizadas(mensagens){
  const contagem = new Map();
  mensagens.filter(Boolean).forEach(msg=>{
    String(msg).split(' | ').map(item=>item.trim()).filter(Boolean).forEach(item=>{
      const motivo = resumirMotivoMec(item);
      contagem.set(motivo, (contagem.get(motivo)||0) + 1);
    });
  });
  return Array.from(contagem, ([mensagem, quantidade])=>({mensagem, quantidade}));
}
function renderTabelaMecanizadas(){
  const resEl = document.getElementById('mec-resultado');
  const tabelaEl = document.getElementById('mec-tabela-wrap');
  if(!resEl || !tabelaEl) return;
  const fazendaId = fazendaSelecionadaId();
  const atual = mecanizadasPorFazenda[fazendaId];

  if(!atual){
    resEl.innerHTML = '';
    tabelaEl.innerHTML = '';
    return;
  }
  const { headers, dados, nomeArquivo, validacao, validacaoAtencao, preLimpeza } = atual;
  const mostrarColunaErro = !!(validacao && validacao.aplicavel);
  const qtdErros = mostrarColunaErro ? validacao.erros.filter(e=>e).length : 0;
  const mostrarColunaAtencao = !!(validacaoAtencao && validacaoAtencao.aplicavel);
  const qtdAtencoes = mostrarColunaAtencao ? validacaoAtencao.atencoes.filter(a=>a).length : 0;

  let resumoValidacao = '';
  if(mostrarColunaErro){
    resumoValidacao += qtdErros
      ? `<div class="aviso">${qtdErros} linha(s) com erro (período x centro de custo, data fora da janela do período ou regras de operação).</div>`
      : `<div class="aviso-ok">Nenhum erro encontrado (período x centro de custo, data dentro da janela do período e regras de operação).</div>`;
  } else {
    resumoValidacao += `<div class="aviso">Não encontrei as colunas "Período de Produção" e/ou "Centro de Custo" nesse arquivo — validação de erro não aplicada.</div>`;
  }
  if(mostrarColunaAtencao){
    resumoValidacao += qtdAtencoes
      ? `<div class="aviso-atencao">${qtdAtencoes} linha(s) para atenção — regras de operação e datas fora da janela em períodos de algodão.</div>`
      : `<div class="aviso-ok">Nenhuma linha para atenção.</div>`;
  } else {
    resumoValidacao += `<div class="aviso">Não encontrei a coluna "Operação" nesse arquivo — validação de atenção não aplicada.</div>`;
  }
  const qtdSemErro = dados.filter((_,i)=>!validacao.erros[i] && !validacaoAtencao.atencoes[i]).length;
  let preLimpezaHtml = '';
  if(preLimpeza && preLimpeza.filtroAplicado){
    preLimpezaHtml = `<div class="aviso-ok"><b>Pré-limpeza aplicada:</b> mantidas ${dados.length} linha(s) da unidade <b>${escHtml(preLimpeza.unidadeEsperada)}</b> e removidas ${preLimpeza.removidas} linha(s) de outras fazendas.</div>`;
  } else if(preLimpeza && preLimpeza.motivo==='coluna-ausente'){
    preLimpezaHtml = `<div class="aviso"><b>Pré-limpeza não aplicada:</b> a coluna "Unidade Administrativa" não foi encontrada neste arquivo.</div>`;
  } else if(preLimpeza && preLimpeza.motivo==='fazenda-nao-mapeada'){
    preLimpezaHtml = `<div class="aviso"><b>Pré-limpeza não aplicada:</b> a fazenda selecionada ainda não possui correspondência configurada para o padrão do PIMS.</div>`;
  }
  const opcoesFiltro = [
    ['todos','Todos',dados.length],
    ['erro','Com erro',qtdErros],
    ['atencao','Com atenção',qtdAtencoes],
    ['sem-erro','Sem erro',qtdSemErro]
  ];
  const motivosErro = listarMotivosMecanizadas(validacao.erros);
  const motivosAtencao = listarMotivosMecanizadas(validacaoAtencao.atencoes);
  if(mecFiltroErroDetalhe && !motivosErro.some(item=>item.mensagem===mecFiltroErroDetalhe)) mecFiltroErroDetalhe='';
  if(mecFiltroAtencaoDetalhe && !motivosAtencao.some(item=>item.mensagem===mecFiltroAtencaoDetalhe)) mecFiltroAtencaoDetalhe='';
  const filtroHtml = `<div class="mec-filtros-box">
    <div class="mec-filtros-topo">
      <div class="mec-filtros-titulo">Filtrar boletins</div>
      <div class="mec-filtros-ajuda">Selecione uma opção para visualizar</div>
    </div>
    <div class="mec-filtros-conteudo">
      <div class="mec-filtros-opcoes">
        ${opcoesFiltro.map(([valor,rotulo,qtd])=>`<label class="mec-filtro-opcao">
          <input type="radio" name="mec-filtro" value="${valor}" ${mecFiltroTipo===valor?'checked':''}>
          <span>${rotulo} · ${qtd}</span>
        </label>`).join('')}
      </div>
      <div class="mec-filtros-detalhes">
        <select id="mec-filtro-erro-detalhe" class="mec-filtro-detalhe erro ${mecFiltroErroDetalhe?'ativo':''}" aria-label="Filtrar pelo erro apresentado">
          <option value="">Erros apresentados · Todos</option>
          ${motivosErro.map((item,i)=>`<option value="${i}" ${item.mensagem===mecFiltroErroDetalhe?'selected':''}>${escHtml(item.mensagem)} · ${item.quantidade}</option>`).join('')}
        </select>
        <select id="mec-filtro-atencao-detalhe" class="mec-filtro-detalhe atencao ${mecFiltroAtencaoDetalhe?'ativo':''}" aria-label="Filtrar pelo ponto de atenção apresentado">
          <option value="">Pontos de atenção · Todos</option>
          ${motivosAtencao.map((item,i)=>`<option value="${i}" ${item.mensagem===mecFiltroAtencaoDetalhe?'selected':''}>${escHtml(item.mensagem)} · ${item.quantidade}</option>`).join('')}
        </select>
      </div>
    </div>
  </div>`;
  resEl.innerHTML = `
    <div class="mec-painel-resultado">
      <div class="mec-arquivo-info">
        <div class="mec-arquivo-info-main">
          <div class="mec-arquivo-icone"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg></div>
          <div><b>${escHtml(nomeArquivo)}</b><span>${dados.length} boletins processados com sucesso</span></div>
        </div>
        <div class="mec-arquivo-acoes">
          <button class="btn ouro" id="btn-exportar-mec" ${qtdErros || qtdAtencoes ? '' : 'disabled title="Sem erros nem pontos de atenção neste arquivo"'}>Exportar relatório</button>
          <button class="btn fantasma" id="btn-trocar-arquivo-mec">Trocar arquivo</button>
        </div>
      </div>
      <div class="mec-resumo-grid">
        <div class="mec-resumo-card erro"><div><div class="mec-resumo-num">${qtdErros}</div><div class="mec-resumo-label">Boletins com erro</div></div></div>
        <div class="mec-resumo-card atencao"><div><div class="mec-resumo-num">${qtdAtencoes}</div><div class="mec-resumo-label">Boletins que exigem atenção</div></div></div>
        <div class="mec-resumo-card ok"><div><div class="mec-resumo-num">${qtdSemErro}</div><div class="mec-resumo-label">Boletins sem erro ou atenção</div></div></div>
      </div>
      ${preLimpezaHtml}
      ${filtroHtml}
      ${(!mostrarColunaErro || !mostrarColunaAtencao) ? `<div>${resumoValidacao}</div>` : ''}
    </div>
  `;
  document.getElementById('btn-exportar-mec').addEventListener('click', ()=>abrirExportacaoMec(atual, motivosErro, motivosAtencao, qtdSemErro));
  document.getElementById('btn-trocar-arquivo-mec').addEventListener('click', ()=>{
    delete mecanizadasPorFazenda[fazendaId];
    document.getElementById('input-arquivo-mec').value = '';
    mecFiltroTipo = 'todos'; mecFiltroErroDetalhe = ''; mecFiltroAtencaoDetalhe = ''; mecPaginaAtual = 1;
    renderTabelaMecanizadas();
  });
  document.querySelectorAll('input[name="mec-filtro"]').forEach(radio=>radio.addEventListener('change', e=>{
    mecFiltroTipo = e.target.value;
    mecFiltroErroDetalhe = '';
    mecFiltroAtencaoDetalhe = '';
    mecPaginaAtual = 1;
    renderTabelaMecanizadas();
  }));
  document.getElementById('mec-filtro-erro-detalhe').addEventListener('change', e=>{
    const indice = e.target.value==='' ? -1 : Number(e.target.value);
    mecFiltroErroDetalhe = indice>=0 && motivosErro[indice] ? motivosErro[indice].mensagem : '';
    mecFiltroAtencaoDetalhe = '';
    mecFiltroTipo = 'erro';
    mecPaginaAtual = 1;
    renderTabelaMecanizadas();
  });
  document.getElementById('mec-filtro-atencao-detalhe').addEventListener('change', e=>{
    const indice = e.target.value==='' ? -1 : Number(e.target.value);
    mecFiltroAtencaoDetalhe = indice>=0 && motivosAtencao[indice] ? motivosAtencao[indice].mensagem : '';
    mecFiltroErroDetalhe = '';
    mecFiltroTipo = 'atencao';
    mecPaginaAtual = 1;
    renderTabelaMecanizadas();
  });

  if(!dados.length){
    tabelaEl.innerHTML = '<div class="aviso">Nenhuma linha de dados encontrada nesse arquivo.</div>';
    return;
  }

  // Os radios tornam os filtros mutuamente exclusivos: marcar um desmarca
  // automaticamente os demais. O filtro é aplicado antes da paginação.
  const indicesVisiveis = [];
  for(let i=0;i<dados.length;i++){
    const temErro = !!(mostrarColunaErro && validacao.erros[i]);
    const temAtencao = !!(mostrarColunaAtencao && validacaoAtencao.atencoes[i]);
    let incluir = mecFiltroTipo==='todos'
      || (mecFiltroTipo==='erro' && temErro)
      || (mecFiltroTipo==='atencao' && temAtencao)
      || (mecFiltroTipo==='sem-erro' && !temErro && !temAtencao);
    if(incluir && mecFiltroErroDetalhe){
      incluir = String(validacao.erros[i]||'').split(' | ').map(resumirMotivoMec).includes(mecFiltroErroDetalhe);
    }
    if(incluir && mecFiltroAtencaoDetalhe){
      incluir = String(validacaoAtencao.atencoes[i]||'').split(' | ').map(resumirMotivoMec).includes(mecFiltroAtencaoDetalhe);
    }
    if(incluir) indicesVisiveis.push(i);
  }
  const totalPaginas = Math.max(1, Math.ceil(indicesVisiveis.length / MEC_LINHAS_POR_PAGINA));
  if(mecPaginaAtual > totalPaginas) mecPaginaAtual = totalPaginas;
  if(mecPaginaAtual < 1) mecPaginaAtual = 1;
  const inicio = (mecPaginaAtual-1) * MEC_LINHAS_POR_PAGINA;
  const indicesPagina = indicesVisiveis.slice(inicio, inicio + MEC_LINHAS_POR_PAGINA);
  const rotulosFiltro = {'todos':'','erro':' com erro','atencao':' com atenção','sem-erro':' sem erro ou atenção'};
  const sufixoFiltro = rotulosFiltro[mecFiltroTipo] || '';

  const theadHtml = '<tr>' + headers.map(h=>`<th>${escHtml(h || '–')}</th>`).join('')
    + (mostrarColunaErro ? '<th class="th-edit">Verificação</th>' : '')
    + (mostrarColunaAtencao ? '<th class="th-atencao">Atenção</th>' : '')
    + '</tr>';
  const tbodyHtml = indicesPagina.map(i=>{
    const row = dados[i];
    const erro = mostrarColunaErro ? validacao.erros[i] : null;
    const atencao = mostrarColunaAtencao ? validacaoAtencao.atencoes[i] : null;
    const celulas = headers.map((h,j)=>{
      const v = row[j];
      return `<td>${escHtml((v!=null && String(v).trim()!=='') ? v : '–')}</td>`;
    }).join('');
    const celulaErro = mostrarColunaErro ? `<td class="td-edit">${escHtml(erro ? erro : '–')}</td>` : '';
    const celulaAtencao = mostrarColunaAtencao ? `<td class="td-atencao">${escHtml(atencao ? atencao : '–')}</td>` : '';
    const classeLinha = erro ? 'linha-erro-mec' : (atencao ? 'linha-atencao-mec' : '');
    return `<tr class="${classeLinha}">${celulas}${celulaErro}${celulaAtencao}</tr>`;
  }).join('');
  const paginacaoHtml = totalPaginas > 1 ? `
    <div class="section-actions" style="margin-top:10px;align-items:center">
      <button class="btn fantasma" id="btn-mec-pag-anterior" ${mecPaginaAtual<=1?'disabled':''}>← Anterior</button>
      <span style="font-size:12.5px;color:var(--texto-suave)">Página ${mecPaginaAtual} de ${totalPaginas} — mostrando ${indicesPagina.length} de ${indicesVisiveis.length} linha(s)${sufixoFiltro}</span>
      <button class="btn fantasma" id="btn-mec-pag-proxima" ${mecPaginaAtual>=totalPaginas?'disabled':''}>Próxima →</button>
    </div>` : `<div class="section-actions" style="margin-top:10px"><span style="font-size:12.5px;color:var(--texto-suave)">Mostrando ${indicesPagina.length} de ${indicesVisiveis.length} linha(s)${sufixoFiltro}</span></div>`;
  tabelaEl.innerHTML = `<div class="card tabela-wrap"><table>${theadHtml ? `<thead>${theadHtml}</thead>` : ''}<tbody>${tbodyHtml}</tbody></table></div>${paginacaoHtml}`;
  const btnAnterior = document.getElementById('btn-mec-pag-anterior');
  const btnProxima = document.getElementById('btn-mec-pag-proxima');
  if(btnAnterior) btnAnterior.addEventListener('click', ()=>{ mecPaginaAtual--; renderTabelaMecanizadas(); });
  if(btnProxima) btnProxima.addEventListener('click', ()=>{ mecPaginaAtual++; renderTabelaMecanizadas(); });
}

/* ---------- Exportar relatório de erros (Excel ou PDF) ----------
   Os itens marcados vêm do filtro da tela (tipo e erro/atenção escolhidos); o usuário pode mudar. */
let mecExport = null; // { atual, motivosErro, motivosAtencao, qtdSemErro }
function motivosDaLinhaMec(msg){ return String(msg||'').split(' | ').map(x=>x.trim()).filter(Boolean).map(resumirMotivoMec); }
function abrirExportacaoMec(atual, motivosErro, motivosAtencao, qtdSemErro){
  mecExport = { atual, motivosErro, motivosAtencao, qtdSemErro };
  const marcadoErro = m => mecFiltroErroDetalhe ? m===mecFiltroErroDetalhe : (mecFiltroTipo==='todos' || mecFiltroTipo==='erro');
  const marcadoAtencao = m => mecFiltroAtencaoDetalhe ? m===mecFiltroAtencaoDetalhe : (mecFiltroTipo==='todos' || mecFiltroTipo==='atencao');
  const grupo = (id, titulo, itens, marcado, tipo) => {
    const el = document.getElementById(id);
    el.hidden = !itens.length;
    el.innerHTML = `<div class="dlg-mec-grupo-cab"><b>${titulo}</b><span><button type="button" data-todos="${tipo}">Marcar todos</button><button type="button" data-nenhum="${tipo}">Limpar</button></span></div>`
      + itens.map(it=>`<label class="dlg-mec-item"><input type="checkbox" data-tipo="${tipo}" value="${escHtml(it.mensagem)}" ${marcado(it.mensagem)?'checked':''}> ${escHtml(it.mensagem)} <small>${it.quantidade} boletim(ns)</small></label>`).join('');
  };
  grupo('dlg-mec-erros', 'Erros', motivosErro, marcadoErro, 'erro');
  grupo('dlg-mec-atencoes', 'Pontos de atenção', motivosAtencao, marcadoAtencao, 'atencao');
  const sem = document.getElementById('dlg-mec-sem-erro');
  sem.checked = mecFiltroTipo==='sem-erro';
  document.getElementById('dlg-mec-sem-erro-qtd').textContent = qtdSemErro + ' boletim(ns)';
  atualizarTotalExportMec();
  document.getElementById('dlg-mec-export').showModal();
}
function selecaoExportMec(){
  const marcados = tipo => new Set([...document.querySelectorAll(`#dlg-mec-export input[data-tipo="${tipo}"]:checked`)].map(i=>i.value));
  return { erros: marcados('erro'), atencoes: marcados('atencao'), semErro: document.getElementById('dlg-mec-sem-erro').checked };
}
function linhasExportMec(sel){
  const { dados, validacao, validacaoAtencao } = mecExport.atual;
  const ind = [];
  dados.forEach((_,i)=>{
    const e = motivosDaLinhaMec(validacao.erros[i]), a = motivosDaLinhaMec(validacaoAtencao.atencoes[i]);
    if(e.some(m=>sel.erros.has(m)) || a.some(m=>sel.atencoes.has(m)) || (sel.semErro && !e.length && !a.length)) ind.push(i);
  });
  return ind;
}
function atualizarTotalExportMec(){
  const sel = selecaoExportMec(), n = linhasExportMec(sel).length;
  document.getElementById('dlg-mec-total').textContent = n ? `${n} boletim(ns) no relatório` : 'Marque ao menos um item';
  document.getElementById('dlg-mec-gerar').disabled = !n;
}
function nomeArquivoMec(ext){
  const faz = (state.fazendas.find(f=>f.id===fazendaSelecionadaId())||{}).nome || 'fazenda';
  const s = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const d = new Date(), hoje = d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  return `relatorio-erros-mecanizadas-${s(faz)}-${hoje}.${ext}`;
}
function contagemMotivosMec(ind, sel){
  const { validacao, validacaoAtencao } = mecExport.atual, c = new Map();
  ind.forEach(i=>{
    motivosDaLinhaMec(validacao.erros[i]).filter(m=>sel.erros.has(m)).forEach(m=>{ const k='Erro|'+m; c.set(k,(c.get(k)||0)+1); });
    motivosDaLinhaMec(validacaoAtencao.atencoes[i]).filter(m=>sel.atencoes.has(m)).forEach(m=>{ const k='Atenção|'+m; c.set(k,(c.get(k)||0)+1); });
  });
  return [...c.entries()].map(([k,q])=>{ const [tipo,...r] = k.split('|'); return { tipo, motivo:r.join('|'), qtd:q }; })
    .sort((a,b)=>a.tipo.localeCompare(b.tipo) || b.qtd-a.qtd);
}
function cabecalhoRelatorioMec(){
  const faz = (state.fazendas.find(f=>f.id===fazendaSelecionadaId())||{}).nome || '–';
  return { faz, arquivo: mecExport.atual.nomeArquivo, gerado: new Date().toLocaleString('pt-BR') };
}
async function exportarExcelMec(ind, sel){
  await aguardarBiblioteca('XLSX');
  const { headers, dados, linhas: linhaNoArquivo, validacao, validacaoAtencao } = mecExport.atual, cab = cabecalhoRelatorioMec();
  const resumo = [
    ['Relatório de erros — boletins de atividades mecanizadas'], [],
    ['Fazenda', cab.faz], ['Arquivo', cab.arquivo], ['Gerado em', cab.gerado], ['Boletins no relatório', ind.length], [],
    ['Tipo', 'Motivo', 'Boletins'],
    ...contagemMotivosMec(ind, sel).map(x=>[x.tipo, x.motivo, x.qtd])
  ];
  if(sel.semErro) resumo.push(['—', 'Boletins sem erro ou atenção incluídos', ind.filter(i=>!validacao.erros[i] && !validacaoAtencao.atencoes[i]).length]);
  const linhas = [['Linha do arquivo', ...headers, 'Erro', 'Atenção'],
    ...ind.map(i=>[linhaNoArquivo[i], ...headers.map((_,j)=>dados[i][j]), validacao.erros[i]||'', validacaoAtencao.atencoes[i]||''])];
  const wb = XLSX.utils.book_new();
  const ws1 = XLSX.utils.aoa_to_sheet(resumo); ws1['!cols'] = [{wch:22},{wch:80},{wch:12}];
  const ws2 = XLSX.utils.aoa_to_sheet(linhas); ws2['!cols'] = linhas[0].map((h,j)=>({ wch: j===0 ? 10 : (h==='Erro'||h==='Atenção') ? 70 : Math.min(30, Math.max(10, String(h).length + 2)) }));
  ws2['!autofilter'] = { ref: XLSX.utils.encode_range({ s:{r:0,c:0}, e:{r:linhas.length-1,c:linhas[0].length-1} }) };
  XLSX.utils.book_append_sheet(wb, ws1, 'Resumo');
  XLSX.utils.book_append_sheet(wb, ws2, 'Boletins');
  const conteudo = XLSX.write(wb, { bookType:'xlsx', type:'array' });
  return { blob: new Blob([conteudo], { type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), nome: nomeArquivoMec('xlsx') };
}
/** Logo do COA (branco, para o cabeçalho verde do PDF); carregado uma vez. */
let logoCoaPdfMec = null;
function carregarLogoCoaMec(){
  if(logoCoaPdfMec) return logoCoaPdfMec;
  logoCoaPdfMec = new Promise(ok=>{ const img = new Image(); img.onload = ()=>ok(img); img.onerror = ()=>{ logoCoaPdfMec = null; ok(null); }; img.src = 'mapas/logo-coa-branco.png'; });
  return logoCoaPdfMec;
}
async function exportarPdfMec(ind, sel){
  await aguardarBiblioteca('jspdf');
  const logo = await carregarLogoCoaMec();
  const { jsPDF } = window.jspdf;
  const { headers, dados, linhas: linhaNoArquivo, validacao, validacaoAtencao } = mecExport.atual, cab = cabecalhoRelatorioMec();
  // colunas principais do relatório do PIMS (as de código levam a descrição na coluna seguinte)
  const achar = n => headers.findIndex(h=>normalizarTextoMec(h)===n);
  const cols = [];
  const add = (rot, idx, larg) => { if(idx>=0) cols.push({ rot, idx, larg }); };
  add('Data', achar('DATA'), 20);
  const iBol = headers.findIndex(h=>/BOLETIM/.test(normalizarTextoMec(h))); add('Boletim', iBol, 20);
  const iEq = headers.findIndex(h=>/^EQUIPAMENTO/.test(normalizarTextoMec(h))); add('Equipamento', iEq, 24);
  const iPer = achar('PERIODO DE PRODUCAO'); add('Período', iPer>=0 ? iPer+1 : -1, 26);
  const iCC = achar('CENTRO DE CUSTO'); add('Centro de custo', iCC>=0 ? iCC+1 : -1, 34);
  const iOp = achar('OPERACAO'); add('Operação', iOp>=0 ? iOp+1 : -1, 38);
  const usado = cols.reduce((s,c)=>s+c.larg, 12);
  const doc = new jsPDF({ orientation:'landscape', unit:'mm', format:'a4' });
  const W = 297, H = 210, M = 10, larguraMotivo = W - 2*M - usado;
  const verde = [16,54,50], cinza = [91,107,98];
  let y = 0;
  const cabPagina = () => {
    doc.setFillColor(...verde); doc.rect(0, 0, W, 18, 'F');
    doc.setTextColor(255,255,255); doc.setFont('helvetica','bold'); doc.setFontSize(13);
    doc.text('Relatório de erros — boletins de atividades mecanizadas', M, 8);
    doc.setFont('helvetica','normal'); doc.setFontSize(9);
    doc.text(`${cab.faz}  ·  arquivo ${cab.arquivo}  ·  gerado em ${cab.gerado}`, M, 14);
    if(logo){ const lh = 11, lw = logo.width / logo.height * lh; doc.addImage(logo, 'PNG', W - M - lw, (18 - lh) / 2, lw, lh, 'logo-coa', 'FAST'); }
    y = 26;
  };
  cabPagina();
  // resumo
  doc.setTextColor(...verde); doc.setFont('helvetica','bold'); doc.setFontSize(11);
  doc.text(`Resumo — ${ind.length} boletim(ns) no relatório`, M, y); y += 6;
  doc.setFontSize(9);
  contagemMotivosMec(ind, sel).forEach(x=>{
    if(y > H-14){ doc.addPage(); cabPagina(); }
    doc.setTextColor(...(x.tipo==='Erro' ? [179,38,30] : [150,100,0])); doc.setFont('helvetica','bold');
    doc.text(x.tipo, M, y);
    doc.setTextColor(23,37,31); doc.setFont('helvetica','normal');
    const t = doc.splitTextToSize(x.motivo, W - 2*M - 50); doc.text(t, M + 20, y);
    doc.setFont('helvetica','bold'); doc.text(String(x.qtd), W - M, y, { align:'right' });
    y += 4.4 * t.length + 1.2;
  });
  y += 4;
  // tabela
  const linhaCab = () => {
    doc.setFillColor(234,240,236); doc.rect(M, y-4.2, W-2*M, 6.4, 'F');
    doc.setTextColor(...verde); doc.setFont('helvetica','bold'); doc.setFontSize(8);
    let x = M + 1; doc.text('Linha', x, y); x += 12;
    cols.forEach(c=>{ doc.text(c.rot, x, y); x += c.larg; });
    doc.text('Erro / atenção', x, y);
    y += 5;
  };
  if(y > H-30){ doc.addPage(); cabPagina(); }
  linhaCab();
  doc.setFontSize(7.6);
  ind.forEach((i,k)=>{
    const motivos = [validacao.erros[i] ? 'ERRO: ' + validacao.erros[i] : '', validacaoAtencao.atencoes[i] ? 'ATENÇÃO: ' + validacaoAtencao.atencoes[i] : ''].filter(Boolean).join('  ·  ') || 'sem erro ou atenção';
    doc.setFont('helvetica','normal');
    const celulas = cols.map(c=>doc.splitTextToSize(String(dados[i][c.idx] ?? '–'), c.larg - 2));
    const mot = doc.splitTextToSize(motivos, larguraMotivo - 2);
    const alt = Math.max(1, mot.length, ...celulas.map(c=>c.length)) * 3.4 + 1.6;
    if(y + alt > H - 10){ doc.addPage(); cabPagina(); linhaCab(); doc.setFontSize(7.6); }
    if(k % 2 === 0){ doc.setFillColor(248,250,248); doc.rect(M, y-3.2, W-2*M, alt, 'F'); }
    doc.setTextColor(...cinza); let x = M + 1; doc.text(String(linhaNoArquivo[i]), x, y); x += 12;
    doc.setTextColor(23,37,31);
    celulas.forEach((t,j)=>{ doc.text(t, x, y); x += cols[j].larg; });
    doc.setTextColor(...(validacao.erros[i] ? [179,38,30] : [150,100,0])); doc.text(mot, x, y);
    y += alt;
  });
  const n = doc.getNumberOfPages();
  for(let pg=1; pg<=n; pg++){ doc.setPage(pg); doc.setFontSize(8); doc.setTextColor(...cinza); doc.text(`COA WEB · página ${pg} de ${n}`, W - M, H - 5, { align:'right' }); }
  return { blob: doc.output('blob'), nome: nomeArquivoMec('pdf') };
}
document.getElementById('dlg-mec-fechar').addEventListener('click', ()=>document.getElementById('dlg-mec-export').close());
document.getElementById('form-mec-export').addEventListener('change', atualizarTotalExportMec);
document.getElementById('form-mec-export').addEventListener('click', e=>{
  const t = e.target.closest('button[data-todos],button[data-nenhum]'); if(!t) return;
  const tipo = t.dataset.todos || t.dataset.nenhum;
  document.querySelectorAll(`#dlg-mec-export input[data-tipo="${tipo}"]`).forEach(i=>{ i.checked = !!t.dataset.todos; });
  atualizarTotalExportMec();
});
document.getElementById('form-mec-export').addEventListener('submit', async e=>{
  e.preventDefault();
  if(!mecExport) return;
  const sel = selecaoExportMec(), ind = linhasExportMec(sel);
  if(!ind.length) return;
  const fmt = document.querySelector('#dlg-mec-export input[name="mec-fmt"]:checked').value;
  // um toque gera um arquivo: o botão fica travado até terminar (dois toques seguidos geravam dois arquivos)
  const botao = e.submitter || e.currentTarget.querySelector('button[type="submit"]');
  if(botao){ if(botao.disabled) return; botao.disabled = true; }
  try{
    const arquivo = fmt === 'pdf' ? await exportarPdfMec(ind, sel) : await exportarExcelMec(ind, sel);
    // fecha a janela antes de entregar: com ela aberta a folha "Arquivo pronto" do celular ficaria presa atrás
    document.getElementById('dlg-mec-export').close();
    entregarArquivo(arquivo.blob, arquivo.nome);
  }
  catch(erro){ console.error(erro); alert('Não foi possível gerar o relatório: ' + (erro && erro.message ? erro.message : erro)); }
  finally{ if(botao) botao.disabled = false; }
});

function renderImportarMecanizadas(){
  const elFazenda = document.getElementById('mec-fazenda-atual');
  if(!elFazenda) return;
  const fazendaAtual = state.fazendas.find(f=>f.id===fazendaSelecionadaId());
  elFazenda.textContent = fazendaAtual ? fazendaAtual.nome : '–';
  renderTabelaMecanizadas();
}

document.getElementById('btn-mec-pims').addEventListener('click', abrirBuscaPimsMec);
document.getElementById('mec-pims-fechar').addEventListener('click', fecharBuscaPimsMec);
document.getElementById('mec-pims-cancelar').addEventListener('click', fecharBuscaPimsMec);
document.getElementById('dlg-mec-pims').addEventListener('cancel', ()=>{ mecPimsBusca += 1; mostrarEtapaPimsMec(''); });
document.getElementById('form-mec-pims').addEventListener('submit', e=>{ e.preventDefault(); buscarBoletinsPimsMec(); });

const inputArquivoMec = document.getElementById('input-arquivo-mec');
document.getElementById('btn-escolher-mec').addEventListener('click', ()=> inputArquivoMec.click());
inputArquivoMec.addEventListener('change', e=>{ const arq = e.target.files[0]; e.target.value = ''; if(arq) processarArquivoMecanizadas(arq); });

const dropAreaMec = document.getElementById('drop-area-mec');
['dragenter','dragover'].forEach(ev=> dropAreaMec.addEventListener(ev, e=>{ e.preventDefault(); dropAreaMec.classList.add('arrastando'); }));
['dragleave','drop'].forEach(ev=> dropAreaMec.addEventListener(ev, e=>{ e.preventDefault(); dropAreaMec.classList.remove('arrastando'); }));
dropAreaMec.addEventListener('drop', e=>{ if(e.dataTransfer.files[0]) processarArquivoMecanizadas(e.dataTransfer.files[0]); });

/* =====================================================================
   RENDER GERAL
===================================================================== */
function fazendasVisiveis(){
  // a segurança de verdade já é feita pelo Supabase (RLS): o que chega em
  // state.fazendas já é só o que este usuário pode ver.
  return state.fazendas;
}
function atualizarSeletorFazenda(){
  const el = document.getElementById('sb-fazenda');
  const atual = el.value;
  el.innerHTML = '';
  fazendasVisiveis().forEach(f=>{
    const o = document.createElement('option');
    o.value = f.id; o.textContent = f.nome;
    el.appendChild(o);
  });
  if([...el.options].some(o=>o.value===atual)) el.value = atual;
}
function fazendaSelecionadaId(){
  const el = document.getElementById('sb-fazenda');
  const v = el && el.value ? parseInt(el.value) : NaN;
  if(!isNaN(v)) return v;
  const visiveis = fazendasVisiveis();
  return visiveis[0] ? visiveis[0].id : null;
}
document.getElementById('sb-fazenda').addEventListener('change', renderTudo);

/* =====================================================================
   USUÁRIOS — gestão de acesso (admin)
===================================================================== */
function renderUsuarios(){
  const checksWrap = document.getElementById('nu-fazendas-checks');
  // renderTudo() recria as caixas a cada mudança em tempo real: guarda o que já estava marcado e remarca
  const fazJaHavia = !!checksWrap.querySelector('.nu-fazenda-chk');
  const fazMarcadas = new Set([...checksWrap.querySelectorAll('.nu-fazenda-chk:checked')].map(c=>c.value));
  checksWrap.innerHTML = state.fazendas.map(f=>`
    <label><input type="checkbox" class="nu-fazenda-chk" value="${escHtml(f.id)}"> ${escHtml(f.nome)}</label>
  `).join('');
  const uEdit = usuarioEditandoId ? state.usuarios.find(x=>x.id===usuarioEditandoId) : null;
  document.querySelectorAll('.nu-fazenda-chk').forEach(c=>{
    if(fazJaHavia) c.checked = fazMarcadas.has(c.value);
    else if(uEdit) c.checked = uEdit.fazendasPermitidas.includes(parseInt(c.value));
  });

  // categorias permitidas (nomes vêm da constante CATEGORIAS, nunca do banco)
  const catsWrap = document.getElementById('nu-categorias-checks');
  if(state.categoriasDisponiveis === false){
    catsWrap.textContent = 'Rode o script supabase/0001_usuario_categorias.sql no Supabase para liberar categorias por usuário. Até lá todos veem todas.';
  } else {
    // renderTudo() recria as caixas a cada mudança em tempo real: guarda o que já estava marcado e remarca
    const jaHavia = !!catsWrap.querySelector('.nu-categoria-chk');
    const marcadas = new Set([...catsWrap.querySelectorAll('.nu-categoria-chk:checked')].map(c=>c.value));
    // quem não é ADMINISTRADOR+ só pode liberar as categorias que ele mesmo tem
    catsWrap.innerHTML = CATEGORIAS.filter(c=>podeCategoria(c.chave)).map(c=>`
      <label><input type="checkbox" class="nu-categoria-chk" value="${c.chave}"> ${c.nome}</label>
    `).join('');
    document.querySelectorAll('.nu-categoria-chk').forEach(c=>{
      if(jaHavia) c.checked = marcadas.has(c.value);
      else if(uEdit) c.checked = uEdit.categoriasPermitidas === null || uEdit.categoriasPermitidas.includes(c.value);
    });
  }
  ajustarFormUsuario();
  // senha padrão: só o ADMINISTRADOR+ define; com ela definida, a senha do cadastro pode ficar em branco
  const btnPadrao = document.getElementById('btn-senha-padrao');
  btnPadrao.hidden = !(state.senhaPadraoDisponivel && sessao && sessao.super);
  btnPadrao.textContent = state.temSenhaPadrao ? 'Trocar a senha padrão' : 'Definir a senha padrão';
  document.getElementById('nu-senha').placeholder = state.temSenhaPadrao ? 'Em branco = senha padrão' : 'Defina uma senha (mín. 6 caracteres)';

  const tbody = document.getElementById('tbl-usuarios');
  tbody.innerHTML = state.usuarios.map(u=>{
    const fazendasTxt = (u.perfil==='admin' && (u.super || u.todasFazendas))
      ? '<span class="fazendas-permitidas-tag">Todas</span>'
      : (u.fazendasPermitidas.length
          ? u.fazendasPermitidas.map(id=>{
              const f = state.fazendas.find(x=>x.id===id);
              return f ? `<span class="fazendas-permitidas-tag">${escHtml(f.nome)}</span>` : '';
            }).join('')
          : '<span class="fazendas-permitidas-tag">Nenhuma</span>');
    // "Todas": ADMINISTRADOR+, tabela ainda inexistente, quem tem todas as de CATEGORIAS; antes do script 0002 todo admin vê tudo
    const temTodasCat = u.categoriasPermitidas===null || u.super || (!state.adminMaisDisponivel && u.perfil==='admin')
      || CATEGORIAS.every(c=>u.categoriasPermitidas.includes(c.chave));
    const categoriasTxt = temTodasCat
      ? '<span class="fazendas-permitidas-tag">Todas</span>'
      : (CATEGORIAS.filter(c=>u.categoriasPermitidas.includes(c.chave)).map(c=>`<span class="fazendas-permitidas-tag">${c.nome}</span>`).join('')
          || '<span class="fazendas-permitidas-tag">Nenhuma</span>');
    // Coordenador = colaborador com uma Equipe do PIMS vinculada (Controle Técnico)
    const ehCoordenador = u.perfil !== 'admin' && (u.equipes || []).length > 0;
    const equipesTxt = ehCoordenador ? u.equipes.map(e=>`<span class="fazendas-permitidas-tag">${escHtml(e.equipe)} · ${escHtml(e.unidade)}</span>`).join('') : '';
    const podeEditar = podeGerenciarUsuario(u);
    const podeRemover = podeEditar && !(sessao && sessao.id===u.id) && !u.super;
    // a senha do ADMINISTRADOR+ só ele mesmo troca (a função no banco confere de novo)
    const podeSenha = podeEditar && !(u.super && !(sessao && sessao.id===u.id));
    const ehSuperAqui = !!(state.adminMaisDisponivel && u.super);
    return `<tr>
      <td><b>${escHtml(u.nome)}</b>${u.senhaProvisoria ? '<br><span class="senha-provisoria-tag" title="Ainda não criou a senha definitiva: vai criar na próxima entrada">senha provisória</span>' : ''}</td>
      <td>${escHtml(u.email||'–')}</td>
      <td><span class="perfil-pill ${ehCoordenador ? 'coordenador' : escHtml(u.perfil)}${ehSuperAqui?' super':''}">${ehCoordenador ? 'Coordenador' : nomeDoPerfil(u.perfil, u.super)}</span></td>
      <td>${ehCoordenador ? equipesTxt : fazendasTxt}</td>
      <td>${categoriasTxt}</td>
      <td class="acoes-usuario">
        ${podeEditar ? `<button class="editar" data-id="${escHtml(u.id)}">editar</button>` : ''}
        ${podeSenha ? `<button class="redefinir-senha" data-id="${escHtml(u.id)}">${state.senhaPadraoDisponivel ? 'voltar à senha padrão' : 'redefinir senha'}</button>` : ''}
        ${podeRemover ? `<button class="remover" data-id="${escHtml(u.id)}">remover perfil</button>` : ''}
      </td>
    </tr>`;
  }).join('');

  tbody.querySelectorAll('.editar').forEach(b=>b.addEventListener('click', e=>{
    iniciarEdicaoUsuario(e.target.dataset.id);
  }));
  tbody.querySelectorAll('.redefinir-senha').forEach(b=>b.addEventListener('click', e=>abrirRedefinirSenha(e.target.dataset.id)));
  tbody.querySelectorAll('.remover').forEach(b=>b.addEventListener('click', async e=>{
    const id = e.target.dataset.id;
    const alvo = state.usuarios.find(x=>x.id===id);
    if(!alvo || !podeGerenciarUsuario(alvo) || (sessao && sessao.id===id) || alvo.super) return;
    if(!confirm('Isso remove o perfil e as permissões desta pessoa (o login dela continua existindo em Authentication → Users, e pode ser apagado por lá se quiser). Continuar?')) return;
    e.target.disabled = true;
    const { error } = await sb.from('perfis').delete().eq('id', id);
    if(error){ alert('Erro ao remover: '+error.message); e.target.disabled = false; return; }
    if(usuarioEditandoId===id) cancelarEdicaoUsuario();
    await recarregarTudoDoSupabase();
  }));
  renderContatosWhatsapp();
}

/* ---- senhas pelo administrador (funções no banco: supabase/0005_redefinir_senha.sql e 0011_senha_padrao.sql).
   O site não tem a chave de serviço; as funções rodam como dono e conferem quem chama e de quem é a senha.
   Três usos da mesma janela:
   - 'voltar'    : volta a senha do usuário para a SENHA PADRÃO (um clique); ele cria a definitiva ao entrar;
   - 'definir'   : o ADMINISTRADOR+ define a senha padrão da plataforma (o banco guarda só o hash);
   - 'redefinir' : o jeito antigo (digitar uma senha), usado só enquanto o script 0011 não foi rodado. ---- */
let senhaAlvoId = null;
let senhaModo = 'redefinir';
function abrirJanelaSenha(modo, alvo){
  senhaModo = modo;
  senhaAlvoId = alvo ? alvo.id : null;
  const quem = alvo ? alvo.nome + (alvo.email ? ' ('+alvo.email+')' : '') : '';
  const comCampos = modo !== 'voltar';
  document.getElementById('form-senha').reset();
  document.getElementById('senha-campos').hidden = !comCampos;
  document.getElementById('senha-mostrar-wrap').hidden = !comCampos;
  document.getElementById('senha-nova').type = 'password';
  document.getElementById('senha-confirma').type = 'password';
  document.getElementById('senha-nova').placeholder = 'mínimo de 6 caracteres';
  const erro = document.getElementById('senha-erro');
  erro.hidden = true;
  document.getElementById('senha-ok').hidden = true;
  const btn = document.getElementById('senha-salvar');
  btn.disabled = false;
  const titulo = document.getElementById('dlg-senha-titulo'), texto = document.getElementById('senha-texto'), rodape = document.getElementById('senha-rodape');
  if(modo === 'voltar'){
    titulo.textContent = 'Voltar à senha padrão';
    texto.textContent = 'A senha de ' + quem + ' volta a ser a senha padrão. Na próxima entrada, a pessoa terá de criar uma senha definitiva nova.';
    rodape.textContent = 'A senha que a pessoa usava deixa de valer na hora.';
    btn.textContent = 'Voltar à senha padrão';
    if(!state.temSenhaPadrao){
      erro.textContent = 'A senha padrão ainda não foi definida. ' + (sessao && sessao.super ? 'Use o botão "Definir a senha padrão", acima da lista.' : 'Peça ao ADMINISTRADOR+ para definir.');
      erro.hidden = false; btn.disabled = true;
    }
  } else if(modo === 'definir'){
    titulo.textContent = 'Senha padrão da plataforma';
    texto.textContent = 'É a senha do primeiro acesso de todo usuário novo e de quem tiver a senha voltada para a padrão. Quem entra com ela é obrigado a criar a senha definitiva.';
    rodape.textContent = 'O banco guarda só o código da senha (hash), nunca o texto.';
    btn.textContent = 'Definir senha padrão';
  } else {
    titulo.textContent = 'Redefinir senha';
    texto.textContent = 'Nova senha de acesso para ' + quem + '. Ela passa a valer na próxima entrada.';
    rodape.textContent = 'Passe a nova senha para a pessoa por um canal seguro.';
    btn.textContent = 'Redefinir senha';
  }
  btn.dataset.rotulo = btn.textContent;
  const dlg = document.getElementById('dlg-senha');
  if(typeof dlg.showModal === 'function'){ if(!dlg.open) dlg.showModal(); } else dlg.setAttribute('open','');
  if(comCampos) document.getElementById('senha-nova').focus();
}
function abrirRedefinirSenha(id){
  const u = state.usuarios.find(x=>x.id===id);
  if(!u || !podeGerenciarUsuario(u)) return;
  abrirJanelaSenha(state.senhaPadraoDisponivel ? 'voltar' : 'redefinir', u);
}
document.getElementById('btn-senha-padrao').addEventListener('click', ()=>{ if(sessao && sessao.super) abrirJanelaSenha('definir', null); });
function fecharRedefinirSenha(){
  const dlg = document.getElementById('dlg-senha');
  if(dlg.open) dlg.close(); else dlg.removeAttribute('open');
  senhaAlvoId = null;
}
document.getElementById('senha-fechar').addEventListener('click', fecharRedefinirSenha);
document.getElementById('senha-cancelar').addEventListener('click', fecharRedefinirSenha);
document.getElementById('senha-ver').addEventListener('change', e=>{
  const tipo = e.target.checked ? 'text' : 'password';
  document.getElementById('senha-nova').type = tipo;
  document.getElementById('senha-confirma').type = tipo;
});
document.getElementById('form-senha').addEventListener('submit', async e=>{
  e.preventDefault();
  const erro = document.getElementById('senha-erro'), ok = document.getElementById('senha-ok');
  erro.hidden = true; ok.hidden = true;
  const alvo = senhaModo === 'definir' ? null : state.usuarios.find(x=>x.id===senhaAlvoId);
  if(senhaModo !== 'definir' && !alvo){ fecharRedefinirSenha(); return; }
  const nova = document.getElementById('senha-nova').value;
  const confirma = document.getElementById('senha-confirma').value;
  if(senhaModo !== 'voltar'){
    if(nova.length < 6){ erro.textContent = 'A senha precisa ter pelo menos 6 caracteres.'; erro.hidden = false; return; }
    if(nova !== confirma){ erro.textContent = 'As duas senhas não são iguais.'; erro.hidden = false; return; }
  }
  const btn = document.getElementById('senha-salvar');
  btn.disabled = true; btn.textContent = 'Gravando…';
  const chamada = senhaModo === 'voltar' ? sb.rpc('admin_voltar_senha_padrao', { p_usuario: senhaAlvoId })
    : senhaModo === 'definir' ? sb.rpc('admin_definir_senha_padrao', { p_senha: nova })
    : sb.rpc('admin_redefinir_senha', { p_usuario: senhaAlvoId, p_senha: nova });
  const { error } = await chamada;
  if(error){
    erro.textContent = /schema cache|could not find the function/i.test(error.message)
      ? 'Rode os scripts supabase/0005_redefinir_senha.sql e 0011_senha_padrao.sql no SQL Editor do Supabase para ligar esta função.'
      : error.message;
    erro.hidden = false; btn.disabled = false; btn.textContent = btn.dataset.rotulo;
    return;
  }
  ok.textContent = senhaModo === 'voltar' ? 'Senha de ' + alvo.nome + ' voltou para a padrão. Na próxima entrada ele cria a definitiva.'
    : senhaModo === 'definir' ? 'Senha padrão definida. Vale para os próximos cadastros e para quem tiver a senha voltada para a padrão.'
    : 'Senha de ' + alvo.nome + ' redefinida. Já vale na próxima entrada.';
  ok.hidden = false; btn.textContent = 'Pronto';
  if(senhaModo === 'definir') state.temSenhaPadrao = true;
  setTimeout(async ()=>{ fecharRedefinirSenha(); await recarregarTudoDoSupabase(); }, 1600);
});

/* ---- senha definitiva: quem entra com a senha padrão (marca em senha_provisoria) só continua depois de criar a sua.
   A troca é feita pela função definir_minha_senha, que confere as regras de novo no banco. ---- */
const REGRAS_SENHA = {
  tamanho: t=>t.length >= 6 && t.length <= 72,
  maiuscula: t=>/[A-Z]/.test(t),
  minuscula: t=>/[a-z]/.test(t),
  numero: t=>/[0-9]/.test(t)
};
function conferirSenhaDefinitiva(){
  const nova = document.getElementById('trocar-nova').value;
  const confirma = document.getElementById('trocar-confirma').value;
  let tudo = true;
  document.querySelectorAll('#trocar-regras li').forEach(li=>{
    const regra = li.dataset.regra;
    const ok = regra === 'iguais' ? (nova.length > 0 && nova === confirma) : REGRAS_SENHA[regra](nova);
    li.classList.toggle('ok', ok);
    if(!ok) tudo = false;
  });
  document.getElementById('trocar-salvar').disabled = !tudo;
  return tudo;
}
let trocaDeSenhaFechadaPeloSite = false; // fechada pelo próprio site (senha criada ou Sair), e não por Esc ou pelo Voltar
function abrirTrocaDeSenha(){
  trocaDeSenhaFechadaPeloSite = false;
  const dlg = document.getElementById('dlg-trocar-senha');
  document.getElementById('form-trocar-senha').reset();
  document.getElementById('trocar-nova').type = 'password';
  document.getElementById('trocar-confirma').type = 'password';
  document.getElementById('trocar-erro').hidden = true;
  document.getElementById('trocar-salvar').textContent = 'Salvar senha';
  conferirSenhaDefinitiva();
  if(typeof dlg.showModal === 'function'){ if(!dlg.open) dlg.showModal(); } else dlg.setAttribute('open','');
  document.getElementById('trocar-nova').focus();
}
function fecharTrocaDeSenha(){
  trocaDeSenhaFechadaPeloSite = true;
  const dlg = document.getElementById('dlg-trocar-senha');
  if(dlg.open) dlg.close(); else dlg.removeAttribute('open');
}
// a janela não fecha com Esc: só criando a senha ou saindo
document.getElementById('dlg-trocar-senha').addEventListener('cancel', e=>e.preventDefault());
// o navegador só respeita o "não fechar" uma vez por interação (Esc duas vezes, ou o Voltar do Android duas vezes,
// fechava a janela e a pessoa seguia com a senha padrão): se fechou e a senha definitiva ainda falta, abre de novo
document.getElementById('dlg-trocar-senha').addEventListener('close', ()=>{
  if(!trocaDeSenhaFechadaPeloSite && sessao && sessao.trocarSenha) setTimeout(abrirTrocaDeSenha, 0);
});
['trocar-nova','trocar-confirma'].forEach(id=>document.getElementById(id).addEventListener('input', conferirSenhaDefinitiva));
document.getElementById('trocar-ver').addEventListener('change', e=>{
  const tipo = e.target.checked ? 'text' : 'password';
  document.getElementById('trocar-nova').type = tipo;
  document.getElementById('trocar-confirma').type = tipo;
});
document.getElementById('trocar-sair').addEventListener('click', ()=>{ fecharTrocaDeSenha(); sair(); });
document.getElementById('form-trocar-senha').addEventListener('submit', async e=>{
  e.preventDefault();
  if(!conferirSenhaDefinitiva()) return;
  const erro = document.getElementById('trocar-erro');
  const btn = document.getElementById('trocar-salvar');
  erro.hidden = true; btn.disabled = true; btn.textContent = 'Salvando…';
  const { error } = await sb.rpc('definir_minha_senha', { p_nova: document.getElementById('trocar-nova').value });
  if(error){
    erro.textContent = error.message; erro.hidden = false;
    btn.disabled = false; btn.textContent = 'Salvar senha';
    return;
  }
  if(sessao) sessao.trocarSenha = false;
  document.getElementById('form-trocar-senha').reset();
  fecharTrocaDeSenha();
});

/* Equipes do PIMS para o perfil Coordenador: vêm do retrato da Validação PIMS (valid_pims.coordenadores).
   nuEquipe guarda o que está escolhido, porque renderTudo() refaz as listas a cada mudança em tempo real. */
let nuEquipe = { unidade:'', equipe:'' };
function preencherEquipesDoForm(){
  const selU = document.getElementById('nu-equipe-unidade');
  const selE = document.getElementById('nu-equipe');
  const nota = document.getElementById('nu-equipe-nota');
  const unidades = state.equipesPims || [];
  const opcao = (valor, texto, escolhido) => {
    const o = document.createElement('option');
    o.value = valor; o.textContent = texto; o.selected = valor === escolhido;
    return o;
  };
  selU.innerHTML = ''; selE.innerHTML = '';
  selU.appendChild(opcao('', unidades.length ? '— escolha a fazenda —' : '— sem dados do PIMS —', nuEquipe.unidade));
  unidades.forEach(u=>selU.appendChild(opcao(u.unidade, u.unidade, nuEquipe.unidade)));
  // equipe já vinculada que saiu do retrato (sem ordem na safra) continua aparecendo, para não sumir ao editar
  if(nuEquipe.unidade && !unidades.some(u=>u.unidade===nuEquipe.unidade)) selU.appendChild(opcao(nuEquipe.unidade, nuEquipe.unidade, nuEquipe.unidade));
  const daUnidade = (unidades.find(u=>u.unidade===nuEquipe.unidade) || { equipes:[] }).equipes.slice();
  if(nuEquipe.equipe && !daUnidade.includes(nuEquipe.equipe)) daUnidade.push(nuEquipe.equipe);
  selE.appendChild(opcao('', nuEquipe.unidade ? '— escolha a equipe —' : '— escolha a fazenda primeiro —', nuEquipe.equipe));
  daUnidade.sort((a,b)=>a.localeCompare(b,'pt-BR')).forEach(e=>selE.appendChild(opcao(e, e, nuEquipe.equipe)));
  selE.disabled = !nuEquipe.unidade;
  nota.textContent = state.equipesDisponiveis === false
    ? 'O banco ainda não tem o vínculo de equipe (rode o script supabase/0010_controle_por_equipe.sql no Supabase).'
    : (!unidades.length
        ? 'Não consegui ler as equipes do PIMS: é preciso ter a categoria Validação PIMS liberada para ver a lista.'
        : 'O coordenador entra só no Controle Técnico e vê apenas as ordens, os apontamentos e o estoque da equipe escolhida.');
}
document.getElementById('nu-equipe-unidade').addEventListener('change', e=>{ nuEquipe = { unidade:e.target.value, equipe:'' }; preencherEquipesDoForm(); });
document.getElementById('nu-equipe').addEventListener('change', e=>{ nuEquipe = { unidade:nuEquipe.unidade, equipe:e.target.value }; });
/* Grava a equipe do coordenador (ou tira, quando o usuário deixa de ser coordenador). Devolve a mensagem de erro, ou null. */
async function salvarEquipeDoUsuario(usuarioId, equipe){
  if(state.equipesDisponiveis === false) return equipe ? 'o banco ainda não tem o vínculo de equipe (script 0010)' : null;
  const apagar = await sb.from('controle_equipes').delete().eq('usuario_id', usuarioId);
  if(apagar.error) return apagar.error.message;
  if(!equipe) return null;
  const { error } = await sb.from('controle_equipes').insert({ usuario_id: usuarioId, unidade: equipe.unidade, equipe: equipe.equipe });
  return error ? error.message : null;
}

let usuarioEditandoId = null;
function iniciarEdicaoUsuario(id){
  const u = state.usuarios.find(x=>x.id===id);
  if(!u || !podeGerenciarUsuario(u)) return;
  usuarioEditandoId = id;
  document.getElementById('nu-email-wrap').style.display = 'none';
  document.getElementById('nu-senha-wrap').style.display = 'none';
  document.getElementById('nu-nome').value = u.nome;
  const equipeDoUsuario = u.perfil !== 'admin' && (u.equipes || [])[0];
  document.getElementById('nu-perfil').value = equipeDoUsuario ? 'coordenador' : u.perfil;
  nuEquipe = equipeDoUsuario ? { unidade: equipeDoUsuario.unidade, equipe: equipeDoUsuario.equipe } : { unidade:'', equipe:'' };
  document.getElementById('nu-todas-fazendas').checked = u.perfil==='admin' ? (u.super || u.todasFazendas) : true;
  document.querySelectorAll('.nu-fazenda-chk').forEach(c=>{ c.checked = u.fazendasPermitidas.includes(parseInt(c.value)); });
  document.querySelectorAll('.nu-categoria-chk').forEach(c=>{ c.checked = u.categoriasPermitidas === null || u.categoriasPermitidas.includes(c.value); });
  ajustarFormUsuario();
  document.getElementById('nu-titulo').textContent = 'Editar usuário';
  document.getElementById('nu-desc').textContent = `Alterando o acesso de ${u.nome} (${u.email||'sem e-mail'}) — para trocar e-mail ou senha, use o painel do Supabase`;
  document.getElementById('btn-add-usuario').textContent = 'Salvar alterações';
  const campoNome = document.getElementById('nu-nome');
  if(campoNome.scrollIntoView) campoNome.scrollIntoView({behavior:'smooth', block:'center'});
}
function cancelarEdicaoUsuario(){
  usuarioEditandoId = null;
  document.getElementById('nu-email-wrap').style.display = '';
  document.getElementById('nu-senha-wrap').style.display = '';
  document.getElementById('nu-nome').value = '';
  document.getElementById('nu-email').value = '';
  document.getElementById('nu-senha').value = '';
  document.getElementById('nu-perfil').value = 'colaborador';
  nuEquipe = { unidade:'', equipe:'' };
  document.getElementById('nu-todas-fazendas').checked = true;
  document.querySelectorAll('.nu-fazenda-chk').forEach(c=>{ c.checked = false; });
  document.querySelectorAll('.nu-categoria-chk').forEach(c=>{ c.checked = false; });
  ajustarFormUsuario();
  document.getElementById('nu-titulo').textContent = 'Novo usuário';
  document.getElementById('nu-desc').textContent = 'Cria o login e já define o perfil, as fazendas e as categorias permitidas (ou a equipe do PIMS, para o coordenador)';
  document.getElementById('btn-add-usuario').textContent = 'Criar usuário';
}
document.getElementById('btn-cancelar-edicao-usuario').addEventListener('click', cancelarEdicaoUsuario);
/* Monta o formulário conforme quem edita e quem é editado:
   - colaborador: fazendas e categorias (como sempre);
   - administrador (só o ADMINISTRADOR+ chega aqui): "Todas as fazendas" + lista de fazendas + categorias;
   - o próprio ADMINISTRADOR+ (ou outro): só o nome (continua administrador, sem fazendas nem categorias);
   - antes do script 0002 (state.adminMaisDisponivel falso): administrador não tem fazendas nem categorias, como antes. */
function ajustarFormUsuario(){
  const u = usuarioEditandoId ? state.usuarios.find(x=>x.id===usuarioEditandoId) : null;
  const sel = document.getElementById('nu-perfil');
  const souSuper = !!(sessao && sessao.super);
  const optAdmin = sel.querySelector('option[value="admin"]');
  optAdmin.hidden = !souSuper;
  optAdmin.disabled = !souSuper;
  if(!souSuper && sel.value==='admin') sel.value = 'colaborador';
  const somenteNome = !!(state.adminMaisDisponivel && u && sessao && (u.id===sessao.id || u.super));
  sel.disabled = somenteNome;
  const comoAdmin = sel.value==='admin';
  // Coordenador: só a equipe do PIMS (a categoria Controle Técnico entra sozinha; fazendas e categorias somem)
  const comoCoordenador = sel.value==='coordenador' && !somenteNome;
  document.getElementById('nu-equipe-wrap').style.display = comoCoordenador ? '' : 'none';
  if(comoCoordenador) preencherEquipesDoForm();
  const layoutAdmin = !!state.adminMaisDisponivel && comoAdmin && !somenteNome;
  const mostrar = !somenteNome && !comoCoordenador && (!comoAdmin || layoutAdmin);
  document.getElementById('nu-fazendas-wrap').style.display = mostrar ? '' : 'none';
  document.getElementById('nu-categorias-wrap').style.display = mostrar ? '' : 'none';
  document.getElementById('nu-todas-wrap').style.display = layoutAdmin ? '' : 'none';
  const todas = document.getElementById('nu-todas-fazendas').checked;
  document.getElementById('nu-fazendas-checks').style.display = layoutAdmin && todas ? 'none' : '';
}
document.getElementById('nu-todas-fazendas').addEventListener('change', ajustarFormUsuario);
document.getElementById('nu-perfil').addEventListener('change', e=>{
  if(!usuarioEditandoId){
    // usuário novo: administrador começa com todas as fazendas e categorias; voltar a colaborador limpa
    const admin = e.target.value==='admin';
    document.getElementById('nu-todas-fazendas').checked = true;
    document.querySelectorAll('.nu-categoria-chk').forEach(c=>{ c.checked = admin; });
  }
  ajustarFormUsuario();
});

/* o que o formulário manda gravar. u = usuário em edição (null = novo). */
function lerFormUsuario(u){
  let perfil = document.getElementById('nu-perfil').value;
  // Coordenador é um colaborador com uma Equipe do PIMS e só a categoria Controle Técnico
  const coordenador = perfil === 'coordenador';
  if(coordenador) perfil = 'colaborador';
  if(!(sessao && sessao.super)) perfil = 'colaborador'; // administrador comum só cria/edita colaborador
  const somenteNome = !!(state.adminMaisDisponivel && u && (u.id===sessao.id || u.super));
  if(coordenador && !somenteNome){
    const equipe = nuEquipe.unidade && nuEquipe.equipe ? { unidade: nuEquipe.unidade, equipe: nuEquipe.equipe } : null;
    return { perfil, somenteNome, todasFazendas: true, fazendasPermitidas: [], categoriasPermitidas: ['controle'], coordenador: true, equipe };
  }
  const alvoAdmin = !!state.adminMaisDisponivel && perfil==='admin' && !somenteNome;
  const todasFazendas = alvoAdmin ? document.getElementById('nu-todas-fazendas').checked : true;
  const fazendasPermitidas = (perfil==='admin' && !alvoAdmin) || (alvoAdmin && todasFazendas) ? [] :
    [...document.querySelectorAll('.nu-fazenda-chk:checked')].map(c=>parseInt(c.value));
  const categoriasPermitidas = perfil==='admin' && !alvoAdmin ? [] :
    [...document.querySelectorAll('.nu-categoria-chk:checked')].map(c=>c.value);
  return { perfil, somenteNome, todasFazendas, fazendasPermitidas, categoriasPermitidas, coordenador: false, equipe: null };
}

async function salvarEdicaoUsuario(){
  // o usuário do formulário, guardado agora: clicar em "editar" de outra linha enquanto salva trocava o alvo no meio
  // do caminho e gravava as fazendas e as categorias deste formulário no outro usuário
  const idAlvo = usuarioEditandoId;
  const nome = document.getElementById('nu-nome').value.trim();
  if(!nome){ alert('Informe o nome.'); return; }
  const alvo = state.usuarios.find(x=>x.id===idAlvo);
  if(!alvo || !podeGerenciarUsuario(alvo)){ alert('Você não tem permissão para alterar este usuário.'); return; }
  const { perfil, somenteNome, todasFazendas, fazendasPermitidas, categoriasPermitidas, coordenador, equipe } = lerFormUsuario(alvo);
  if(coordenador && !equipe){ alert('Escolha a fazenda e a equipe do PIMS do coordenador.'); return; }

  const btn = document.getElementById('btn-add-usuario');
  btn.disabled = true;
  const dadosPerfil = { nome, perfil };
  // todas_fazendas só o ADMINISTRADOR+ envia (o banco recusa de outro jeito) e só se a coluna existe
  if(state.adminMaisDisponivel && sessao.super && !somenteNome) dadosPerfil.todas_fazendas = todasFazendas;
  const { error: erroPerfil } = await sb.from('perfis').update(dadosPerfil).eq('id', idAlvo);
  if(erroPerfil){ alert('Erro ao salvar: '+erroPerfil.message); btn.disabled = false; return; }

  // o próprio ADMINISTRADOR+ (ou outro) só tem o nome alterado: fazendas e categorias ficam como estão
  if(!somenteNome){
  await sb.from('usuario_fazendas').delete().eq('usuario_id', idAlvo);
  if(fazendasPermitidas.length){
    const linhas = fazendasPermitidas.map(fid=>({ usuario_id: idAlvo, fazenda_id: fid }));
    const { error: erroPerm } = await sb.from('usuario_fazendas').insert(linhas);
    if(erroPerm){ alert('Perfil salvo, mas houve erro nas permissões de fazenda: '+erroPerm.message); }
  }

  // categorias: só se a tabela usuario_categorias existe no banco
  if(state.categoriasDisponiveis !== false){
    const { error: erroApagarCat } = await sb.from('usuario_categorias').delete().eq('usuario_id', idAlvo);
    if(erroApagarCat){ alert('Perfil salvo, mas houve erro nas categorias: '+erroApagarCat.message); }
    else if(categoriasPermitidas.length){
      const linhasCat = categoriasPermitidas.map(ch=>({ usuario_id: idAlvo, categoria: ch }));
      const { error: erroCat } = await sb.from('usuario_categorias').insert(linhasCat);
      if(erroCat){ alert('Perfil salvo, mas houve erro nas categorias: '+erroCat.message); }
    }
  }
  // equipe do coordenador: grava a escolhida; quem deixou de ser coordenador perde o vínculo
  const erroEquipe = await salvarEquipeDoUsuario(idAlvo, coordenador ? equipe : null);
  if(erroEquipe){ alert('Perfil salvo, mas houve erro ao vincular a equipe do PIMS: '+erroEquipe); }
  }
  btn.disabled = false;

  if(sessao && sessao.id===idAlvo) sessao = { ...sessao, nome, perfil };
  if(usuarioEditandoId === idAlvo) cancelarEdicaoUsuario();
  await recarregarTudoDoSupabase();
}

async function criarNovoUsuario(){
  const nome = document.getElementById('nu-nome').value.trim();
  const email = document.getElementById('nu-email').value.trim();
  const senha = document.getElementById('nu-senha').value;
  // com a senha padrão definida, o campo pode ficar em branco: o login nasce com uma senha aleatória (que ninguém vê)
  // e o banco troca pela senha padrão logo em seguida
  const usarSenhaPadrao = !senha && !!state.temSenhaPadrao;
  if(!nome || !email || (!senha && !usarSenhaPadrao)){ alert(state.temSenhaPadrao ? 'Preencha nome e e-mail.' : 'Preencha nome, e-mail e senha.'); return; }
  if(!usarSenhaPadrao && senha.length < 6){ alert('A senha precisa ter pelo menos 6 caracteres.'); return; }
  const senhaDoLogin = usarSenhaPadrao
    ? Array.from(crypto.getRandomValues(new Uint8Array(24)), b=>('0'+b.toString(16)).slice(-2)).join('') + 'Aa!'
    : senha;
  const { perfil, todasFazendas, fazendasPermitidas, categoriasPermitidas, coordenador, equipe } = lerFormUsuario(null);
  if(coordenador && !equipe){ alert('Escolha a fazenda e a equipe do PIMS do coordenador.'); return; }
  if(coordenador && state.equipesDisponiveis === false){ alert('O banco ainda não tem o vínculo de equipe: rode o script supabase/0010_controle_por_equipe.sql no Supabase antes de criar um coordenador.'); return; }

  const btn = document.getElementById('btn-add-usuario');
  btn.disabled = true;
  btn.textContent = 'Criando…';

  // Trava do cadastro público (tabela cadastros_autorizados + gatilho em auth.users): o administrador autoriza o
  // e-mail logo antes de criar o login; o banco só aceita login novo com autorização recente. Enquanto o script
  // da trava não foi rodado (tabela inexistente), segue como antes; qualquer outro erro para aqui.
  const emailAutorizado = email.trim().toLowerCase();
  let erroAutorizacao = null;
  try{
    ({ error: erroAutorizacao } = await sb.from('cadastros_autorizados')
      .upsert({ email: emailAutorizado, autorizado_em: new Date().toISOString() }, { onConflict: 'email' }));
  }catch(e){ erroAutorizacao = e || { message: 'falha na consulta' }; }
  if(erroAutorizacao && !erroTabelaInexistente(erroAutorizacao)){
    btn.disabled = false; btn.textContent = 'Criar usuário';
    alert('Não foi possível autorizar o cadastro deste e-mail: ' + (erroAutorizacao.message || 'erro desconhecido') + '. O login não foi criado.');
    return;
  }

  const { data, error } = await sbCriarUsuario.auth.signUp({ email, password: senhaDoLogin });
  let novoId = data && data.user && data.user.id;
  // o login não nasceu: a autorização não fica sobrando (valeria alguns minutos para quem soubesse o e-mail).
  // Se o banco não deixar apagar, ela vence sozinha.
  if((error || !novoId) && !erroAutorizacao){
    try{ await sb.from('cadastros_autorizados').delete().eq('email', emailAutorizado); }catch(e){ /* vence sozinha */ }
  }
  if(error && /already (been )?registered/i.test(error.message)){
    // O login já existe em Authentication. Se o perfil dele foi removido antes ("remover perfil" apaga só o perfil),
    // o banco deixa reaproveitar: troca a senha pela deste cadastro (ou pela padrão) e devolve o id.
    const r = await sb.rpc('admin_reaproveitar_login', { p_email: email, p_senha: usarSenhaPadrao ? null : senha });
    if(r.error || !r.data){
      btn.disabled = false; btn.textContent = 'Criar usuário';
      alert(r.error && !/schema cache|could not find the function/i.test(r.error.message)
        ? 'Não foi possível criar o login: ' + r.error.message
        : 'Este e-mail já tem um login no Supabase (o perfil dele foi removido antes). Para cadastrar de novo, rode o script supabase/0012_reaproveitar_login.sql no SQL Editor do Supabase.');
      return;
    }
    novoId = r.data;
  } else if(error && /n[aã]o autorizado|database error saving new user/i.test(error.message || '')){
    // o gatilho do banco recusou: sem autorização para este e-mail, ou ela venceu (vale 15 minutos)
    btn.disabled = false; btn.textContent = 'Criar usuário';
    alert('O banco recusou a criação do login. O mais provável é o cadastro deste e-mail não estar autorizado (ou a autorização ter vencido: ela vale 15 minutos). '
      + 'Clique em "Criar usuário" de novo; se continuar, confira no Supabase o script da trava de cadastro (cadastros_autorizados). Detalhe: ' + error.message);
    return;
  } else if(error){
    btn.disabled = false; btn.textContent = 'Criar usuário';
    alert('Não foi possível criar o login: '+error.message);
    return;
  }
  if(!novoId){
    btn.disabled = false; btn.textContent = 'Criar usuário';
    alert('O login pode já existir, ou a confirmação de e-mail ainda está ativada no Supabase (Authentication → Providers → Email → desative "Confirm email").');
    return;
  }

  // Garante que o perfil exista antes de vincular as fazendas. O gatilho do
  // banco normalmente cria esse registro, mas um update simples não fazia
  // nada quando o gatilho falhava e a inserção das permissões quebrava pela FK.
  const dadosPerfil = { id: novoId, nome, email, perfil };
  // todas_fazendas só o ADMINISTRADOR+ envia e só se a coluna existe (administrador comum só cria colaborador)
  if(state.adminMaisDisponivel && sessao.super) dadosPerfil.todas_fazendas = todasFazendas;
  const { error: erroPerfil } = await sb.from('perfis').upsert(dadosPerfil, { onConflict:'id' });
  if(erroPerfil){
    btn.disabled=false; btn.textContent='Criar usuário';
    alert('O login foi criado, mas não foi possível criar o perfil. Não tente cadastrar o mesmo e-mail novamente. Erro: '+erroPerfil.message);
    return;
  }

  // Confirma que o perfil já está visível no banco antes de criar permissões.
  const { data: perfilCriado, error: erroConfirmarPerfil } = await sb
    .from('perfis').select('id').eq('id', novoId).maybeSingle();
  if(erroConfirmarPerfil || !perfilCriado){
    btn.disabled=false; btn.textContent='Criar usuário';
    alert('O login foi criado, mas o perfil ainda não ficou disponível. Atualize a página e verifique a lista de usuários antes de tentar novamente.');
    return;
  }

  if(fazendasPermitidas.length){
    const linhas = fazendasPermitidas.map(fid=>({ usuario_id: novoId, fazenda_id: fid }));
    const { error: erroPerm } = await sb.from('usuario_fazendas').insert(linhas);
    if(erroPerm){ alert('Usuário criado, mas houve erro nas permissões de fazenda: '+erroPerm.message); }
  }

  if(state.categoriasDisponiveis !== false && categoriasPermitidas.length){
    const linhasCat = categoriasPermitidas.map(ch=>({ usuario_id: novoId, categoria: ch }));
    const { error: erroCat } = await sb.from('usuario_categorias').insert(linhasCat);
    if(erroCat){ alert('Usuário criado, mas houve erro nas categorias: '+erroCat.message); }
  }

  if(coordenador){
    const erroEquipe = await salvarEquipeDoUsuario(novoId, equipe);
    if(erroEquipe){ alert('Usuário criado, mas houve erro ao vincular a equipe do PIMS: '+erroEquipe); }
  }

  if(usarSenhaPadrao){
    const { error: erroPadrao } = await sb.rpc('admin_voltar_senha_padrao', { p_usuario: novoId });
    if(erroPadrao){ alert('Usuário criado, mas não foi possível aplicar a senha padrão ('+erroPadrao.message+'). Use "voltar à senha padrão" na lista para ele conseguir entrar.'); }
  }

  btn.disabled = false; btn.textContent = 'Criar usuário';
  cancelarEdicaoUsuario();
  await recarregarTudoDoSupabase();
}

document.getElementById('btn-add-usuario').addEventListener('click', ()=>{
  if(usuarioEditandoId) salvarEdicaoUsuario();
  else criarNovoUsuario();
});

/* =====================================================================
   CONTATOS DO WHATSAPP — quem vai receber os alertas do Locks SAT
   (tabelas whatsapp_contatos e whatsapp_contato_fazendas, script 0003).
   Esta tela só cadastra os contatos e mostra o estado do envio (tabela whatsapp_estado, script 0006):
   quem envia as mensagens é o serviço que roda na VM, não o site.
   Só administrador que vê todas as fazendas (o ADMINISTRADOR+ e o ADMINISTRADOR sem restrição)
   vê: número de telefone é dado pessoal, e o banco recusa os outros (script 0022; antes dele,
   só o ADMINISTRADOR+). Os nomes vão para a tela por textContent.
===================================================================== */
function podeContatosWhatsapp(){
  return !!(sessao && state.adminMaisDisponivel && sessao.perfil === 'admin' && (sessao.super || sessao.todasFazendas));
}
/* Só dígitos, com o 55 na frente. Aceita com ou sem +55 e com zero antes do DDD; devolve null se
   não for um número brasileiro com DDD (celular: 9 + 8 dígitos; fixo: 8 dígitos começando de 2 a 5). */
function normalizarWhatsapp(texto){
  const bruto = String(texto == null ? '' : texto);
  let d = bruto.replace(/\D/g, '');
  if(/^\s*\+/.test(bruto)){ if(!d.startsWith('55')) return null; } // outro país
  else {
    d = d.replace(/^0/, '');
    if(d.length === 10 || d.length === 11) d = '55' + d;
  }
  return /^55[1-9][1-9](9[0-9]{8}|[2-5][0-9]{7})$/.test(d) ? d : null;
}
function formatarWhatsapp(d){
  const m = /^55(\d{2})(\d{4,5})(\d{4})$/.exec(d || '');
  return m ? `+55 (${m[1]}) ${m[2]}-${m[3]}` : (d || '');
}
/* DD/MM HH:MM (ou só DD/MM) no fuso do navegador; vazio se a data for inválida. */
function formatarDiaHoraWpp(valor, comHora){
  const d = new Date(valor);
  if(isNaN(d.getTime())) return '';
  const dois = n=>String(n).padStart(2, '0');
  const dia = dois(d.getDate()) + '/' + dois(d.getMonth() + 1);
  return comHora === false ? dia : dia + ' ' + dois(d.getHours()) + ':' + dois(d.getMinutes());
}
/* Texto e cor do aviso do serviço de envio. Sem batimento nunca houve serviço; batimento velho (mais de
   15 min) vale mais que o "conectado" gravado, porque o serviço pode ter morrido sem avisar. */
function textoEstadoWhatsapp(estado, agoraMs){
  const batimento = estado && estado.batimentoEm ? new Date(estado.batimentoEm).getTime() : NaN;
  if(isNaN(batimento)) return { texto: 'O serviço de envio ainda não foi ligado na VM.', classe: '' };
  if(agoraMs - batimento > 15 * 60 * 1000)
    return { texto: 'Serviço sem sinal desde ' + formatarDiaHoraWpp(batimento) + '.', classe: 'wc-ruim' };
  // o que o serviço gravou como erro ou aviso, cortado para não tomar a tela
  const erro = estado.ultimoErro ? String(estado.ultimoErro).slice(0, 200) : '';
  if(estado.conectado === false)
    return {
      texto: 'WhatsApp desconectado desde ' + formatarDiaHoraWpp(estado.desde || batimento) + '.'
        + (erro ? ' Motivo: ' + erro + '.' : ''),
      classe: 'wc-ruim'
    };
  const envio = estado.ultimoEnvioEm ? ' Último envio: ' + formatarDiaHoraWpp(estado.ultimoEnvioEm) + '.' : ' Nenhum envio ainda.';
  // conectado, mas o serviço avisou de algo (teto do dia, Trimble fora, restrição do WhatsApp): não é "tudo certo"
  if(erro) return { texto: 'WhatsApp conectado. Aviso: ' + erro + '.' + envio, classe: 'wc-ruim' };
  return { texto: 'WhatsApp conectado.' + envio, classe: 'wc-bom' };
}
function mapearEstadoWhatsapp(l){
  return l ? {
    conectado: l.conectado, desde: l.desde, batimentoEm: l.batimento_em,
    ultimoEnvioEm: l.ultimo_envio_em, ultimoErro: l.ultimo_erro
  } : null;
}
function mapearContatoWpp(c, fazendas){
  return {
    id: c.id, nome: c.nome, telefone: c.telefone,
    todasFazendas: !!c.todas_fazendas, alertaJanela: !!c.alerta_janela, ativo: !!c.ativo,
    confirmadoEm: c.confirmado_em, confirmadoPor: c.confirmado_por, // undefined enquanto as colunas não existem
    fazendas
  };
}
function textoAutorizacaoWpp(c){
  if(!c.confirmadoEm) return 'Aguardando ATIVAR';
  if(c.confirmadoPor === 'mensagem') return 'Confirmado em ' + formatarDiaHoraWpp(c.confirmadoEm, false);
  return 'Confirmado à mão';
}
/* manterSeFalhar: na releitura de minuto em minuto, uma consulta que falha (rede fora) não apaga a lista da tela.
   Devolve true se a lista foi atualizada. */
async function carregarContatosWhatsapp(manterSeFalhar){
  if(!podeContatosWhatsapp()){
    state.contatosWhatsapp = []; state.whatsappDisponivel = null;
    state.whatsappEstado = null; state.whatsappEnvioDisponivel = false;
    return false;
  }
  const id = sessao.id;
  const [ct, cf, es] = await Promise.all([
    sb.from('whatsapp_contatos').select('*').order('nome'),
    sb.from('whatsapp_contato_fazendas').select('*'),
    sb.from('whatsapp_estado').select('*').eq('id', 1).maybeSingle()
  ]);
  if(!sessao || sessao.id !== id) return false; // saiu (ou trocou de usuário) durante a consulta
  if(manterSeFalhar && (ct.error || cf.error || es.error)) return false;
  if(ct.error || cf.error){
    state.contatosWhatsapp = []; state.whatsappDisponivel = false;
    state.whatsappEstado = null; state.whatsappEnvioDisponivel = false;
    return false;
  }
  const ligacoes = cf.data || [];
  state.whatsappDisponivel = true;
  // erro em whatsapp_estado = script 0006 ainda não aplicado: a tela segue como antes do envio
  state.whatsappEnvioDisponivel = !es.error;
  state.whatsappEstado = es.error ? null : mapearEstadoWhatsapp(es.data);
  state.contatosWhatsapp = (ct.data || []).map(c=>mapearContatoWpp(c, ligacoes.filter(l=>l.contato_id===c.id).map(l=>l.fazenda_id)));
  return true;
}
/* Só a linha de whatsapp_estado, para o aviso não ficar velho; true se atualizou. */
async function carregarEstadoWhatsapp(){
  if(!podeContatosWhatsapp() || !state.whatsappEnvioDisponivel) return false;
  const id = sessao.id;
  const { data, error } = await sb.from('whatsapp_estado').select('*').eq('id', 1).maybeSingle();
  if(!sessao || sessao.id !== id || error) return false;
  state.whatsappEstado = mapearEstadoWhatsapp(data);
  return true;
}

let contatoWppEditandoId = null;
/* O contato como o banco o tinha quando a edição foi aberta: é com ele que o salvar compara. */
let contatoWppLido = null;
function ajustarFormContatoWpp(){
  const todas = document.getElementById('wc-todas-fazendas').checked;
  document.getElementById('wc-fazendas-checks').style.display = todas ? 'none' : '';
}
function limparFormContatoWpp(){
  contatoWppEditandoId = null;
  contatoWppLido = null;
  document.getElementById('wc-nome').value = '';
  document.getElementById('wc-telefone').value = '';
  document.getElementById('wc-todas-fazendas').checked = false;
  document.getElementById('wc-alerta-janela').checked = true;
  document.getElementById('wc-ativo').checked = true;
  document.getElementById('wc-confirmar-mao').checked = false;
  document.querySelectorAll('.wc-fazenda-chk').forEach(c=>{ c.checked = false; });
  document.getElementById('btn-salvar-contato-wpp').textContent = 'Adicionar contato';
  ajustarFormContatoWpp();
}
/* A lista da tela pode estar velha: a pessoa pode ter mandado SAIR (ou ATIVAR) depois de ela ser carregada.
   Por isso a edição abre com o que o banco tem AGORA para aquele contato; se a leitura falhar, não abre. */
async function editarContatoWpp(id, botao){
  if(!podeContatosWhatsapp()) return;
  const quem = sessao.id;
  if(botao) botao.disabled = true;
  let ct, cf;
  try{
    [ct, cf] = await Promise.all([
      sb.from('whatsapp_contatos').select('*').eq('id', id).maybeSingle(),
      sb.from('whatsapp_contato_fazendas').select('fazenda_id').eq('contato_id', id)
    ]);
  }catch(e){ ct = { error: e }; cf = {}; }
  if(botao) botao.disabled = false;
  if(!sessao || sessao.id !== quem) return; // saiu (ou trocou de usuário) durante a consulta
  if(ct.error || cf.error){ alert('Não foi possível ler o contato agora. Tente de novo.'); return; }
  if(!ct.data){
    alert('Este contato não existe mais.');
    await carregarContatosWhatsapp();
    renderContatosWhatsapp();
    return;
  }
  const c = mapearContatoWpp(ct.data, (cf.data || []).map(l=>l.fazenda_id));
  // a linha da lista passa a mostrar o mesmo que o formulário
  const posicao = state.contatosWhatsapp.findIndex(x=>x.id===id);
  if(posicao >= 0){ state.contatosWhatsapp[posicao] = c; renderContatosWhatsapp(); }
  contatoWppEditandoId = id;
  contatoWppLido = c;
  document.getElementById('wc-nome').value = c.nome;
  document.getElementById('wc-telefone').value = formatarWhatsapp(c.telefone);
  document.getElementById('wc-todas-fazendas').checked = c.todasFazendas;
  document.getElementById('wc-alerta-janela').checked = c.alertaJanela;
  document.getElementById('wc-ativo').checked = c.ativo;
  document.getElementById('wc-confirmar-mao').checked = !!c.confirmadoEm;
  document.querySelectorAll('.wc-fazenda-chk').forEach(k=>{ k.checked = c.fazendas.includes(parseInt(k.value)); });
  document.getElementById('btn-salvar-contato-wpp').textContent = 'Salvar contato';
  ajustarFormContatoWpp();
  const campo = document.getElementById('wc-nome');
  if(campo.scrollIntoView) campo.scrollIntoView({behavior:'smooth', block:'center'});
}
/* O aviso do topo e a instrução: o estado do serviço só aparece com o envio disponível (script 0006). */
function mostrarEstadoWhatsapp(){
  const aviso = document.getElementById('wc-aviso');
  const semTabela = state.whatsappDisponivel === false;
  const envio = !semTabela && state.whatsappEnvioDisponivel === true;
  aviso.classList.remove('wc-bom', 'wc-ruim');
  if(semTabela) aviso.textContent = 'Rode o script supabase/0003_whatsapp_contatos.sql no Supabase para cadastrar os contatos.';
  else if(!envio) aviso.textContent = 'O envio pelo WhatsApp ainda não está ligado: por enquanto esta lista só guarda os contatos.';
  else {
    const e = textoEstadoWhatsapp(state.whatsappEstado, Date.now());
    aviso.textContent = e.texto;
    if(e.classe) aviso.classList.add(e.classe);
  }
  document.getElementById('wc-instrucao').style.display = envio ? '' : 'none';
}
function renderContatosWhatsapp(){
  const secao = document.getElementById('wc-secao');
  if(!podeContatosWhatsapp()){
    secao.style.display = 'none';
    document.getElementById('tbl-contatos-wpp').replaceChildren(); // não deixa números na página de outro usuário
    const aviso = document.getElementById('wc-aviso');
    aviso.textContent = ''; aviso.classList.remove('wc-bom', 'wc-ruim');
    document.getElementById('wc-instrucao').style.display = 'none';
    if(contatoWppEditandoId) limparFormContatoWpp();
    return;
  }
  secao.style.display = '';
  const semTabela = state.whatsappDisponivel === false;
  const envio = !semTabela && state.whatsappEnvioDisponivel === true;
  document.getElementById('wc-conteudo').style.display = semTabela ? 'none' : '';
  mostrarEstadoWhatsapp();
  if(semTabela) return;
  document.getElementById('wc-bloco-autorizacao').style.display = envio ? '' : 'none';
  document.getElementById('wc-th-autorizacao').style.display = envio ? '' : 'none';

  // renderTudo() redesenha a cada mudança em tempo real: guarda as fazendas já marcadas e remarca
  const checks = document.getElementById('wc-fazendas-checks');
  const marcadas = new Set([...checks.querySelectorAll('.wc-fazenda-chk:checked')].map(c=>c.value));
  checks.replaceChildren(...state.fazendas.map(f=>{
    const rotulo = document.createElement('label');
    const caixa = document.createElement('input');
    caixa.type = 'checkbox'; caixa.className = 'wc-fazenda-chk'; caixa.value = f.id;
    caixa.checked = marcadas.has(String(f.id));
    rotulo.append(caixa, ' ' + f.nome);
    return rotulo;
  }));
  ajustarFormContatoWpp();

  const tag = texto=>{ const t = document.createElement('span'); t.className = 'fazendas-permitidas-tag'; t.textContent = texto; return t; };
  const celula = (...filhos)=>{ const td = document.createElement('td'); td.append(...filhos); return td; };
  const corpo = document.getElementById('tbl-contatos-wpp');
  if(!state.contatosWhatsapp.length){
    const vazio = celula('Nenhum contato cadastrado.');
    vazio.colSpan = envio ? 7 : 6; vazio.style.color = 'var(--texto-suave)';
    const linha = document.createElement('tr'); linha.append(vazio);
    corpo.replaceChildren(linha);
    return;
  }
  corpo.replaceChildren(...state.contatosWhatsapp.map(c=>{
    const linha = document.createElement('tr');
    if(!c.ativo) linha.className = 'wc-pausado';
    const nome = document.createElement('b'); nome.textContent = c.nome;
    const nomesFaz = c.fazendas.map(id=>(state.fazendas.find(f=>f.id===id) || {}).nome).filter(Boolean);
    const fazendas = c.todasFazendas ? [tag('Todas')] : (nomesFaz.length ? nomesFaz.map(tag) : [tag('Nenhuma')]);
    const alertas = c.alertaJanela ? [tag('Janela de risco')] : [tag('Nenhum')];
    const editar = document.createElement('button'); editar.className = 'editar'; editar.textContent = 'editar';
    editar.addEventListener('click', ()=>editarContatoWpp(c.id, editar));
    const remover = document.createElement('button'); remover.className = 'remover'; remover.textContent = 'remover';
    remover.addEventListener('click', ()=>removerContatoWpp(c.id, remover));
    const acoes = celula(editar, remover); acoes.className = 'acoes-usuario';
    linha.append(celula(nome), celula(formatarWhatsapp(c.telefone)), celula(...fazendas), celula(...alertas),
      ...(envio ? [celula(textoAutorizacaoWpp(c))] : []),
      celula(c.ativo ? 'Ativo' : 'Pausado'), acoes);
    return linha;
  }));
}
async function removerContatoWpp(id, botao){
  const c = state.contatosWhatsapp.find(x=>x.id===id);
  if(!c || !podeContatosWhatsapp()) return;
  if(!confirm(`Remover ${c.nome} da lista do WhatsApp?`)) return;
  botao.disabled = true;
  const { error } = await sb.from('whatsapp_contatos').delete().eq('id', id);
  if(error){ alert('Erro ao remover: '+error.message); botao.disabled = false; return; }
  if(contatoWppEditandoId===id) limparFormContatoWpp();
  await carregarContatosWhatsapp();
  renderContatosWhatsapp();
}
async function salvarContatoWpp(){
  if(!podeContatosWhatsapp()) return;
  const nome = document.getElementById('wc-nome').value.trim();
  const telefone = normalizarWhatsapp(document.getElementById('wc-telefone').value);
  if(!nome){ alert('Informe o nome do contato.'); return; }
  if(!telefone){ alert('Informe o WhatsApp com DDD, por exemplo (65) 99999-9999.'); return; }
  const todasFazendas = document.getElementById('wc-todas-fazendas').checked;
  const fazendas = todasFazendas ? [] : [...document.querySelectorAll('.wc-fazenda-chk:checked')].map(c=>parseInt(c.value));
  if(!todasFazendas && !fazendas.length){ alert('Marque pelo menos uma fazenda, ou "Todas as fazendas".'); return; }
  const dados = {
    nome, telefone, todas_fazendas: todasFazendas,
    alerta_janela: document.getElementById('wc-alerta-janela').checked,
    atualizado_em: new Date().toISOString()
  };
  // Numa edição, "ativo" só vai se a caixa mudou desde que o contato foi lido: se a pessoa mandou SAIR
  // com o formulário aberto, salvar o nome ou as fazendas não pode pôr ela de volta na lista.
  const ativoMarcado = document.getElementById('wc-ativo').checked;
  if(!contatoWppEditandoId || !contatoWppLido || ativoMarcado !== contatoWppLido.ativo) dados.ativo = ativoMarcado;
  if(state.whatsappEnvioDisponivel){
    const atual = contatoWppEditandoId ? contatoWppLido : null;
    const tinha = !!(atual && atual.confirmadoEm);
    const marcada = document.getElementById('wc-confirmar-mao').checked;
    if(tinha && (atual.telefone !== telefone || !marcada)){
      // número novo não autorizou nada (o banco também zera), ou a caixa foi desmarcada
      dados.confirmado_em = null; dados.confirmado_por = null; dados.jid = null;
    } else if(marcada && !tinha){
      dados.confirmado_em = new Date().toISOString(); dados.confirmado_por = 'manual';
    }
  }
  const btn = document.getElementById('btn-salvar-contato-wpp');
  btn.disabled = true;
  let id = contatoWppEditandoId;
  const resposta = id
    ? await sb.from('whatsapp_contatos').update(dados).eq('id', id).select('id')
    : await sb.from('whatsapp_contatos').insert(dados).select('id');
  btn.disabled = false;
  if(resposta.error){
    // 23505 = número repetido (o banco só aceita cada WhatsApp uma vez)
    alert(resposta.error.code === '23505' ? 'Já existe um contato com este WhatsApp.' : 'Erro ao salvar: '+resposta.error.message);
    return;
  }
  if(!resposta.data || !resposta.data.length){ alert('O contato não foi salvo. Atualize a página e tente de novo.'); return; }
  id = resposta.data[0].id;

  const { error: erroApagar } = await sb.from('whatsapp_contato_fazendas').delete().eq('contato_id', id);
  if(erroApagar) alert('Contato salvo, mas houve erro nas fazendas: '+erroApagar.message);
  else if(fazendas.length){
    const { error: erroFaz } = await sb.from('whatsapp_contato_fazendas').insert(fazendas.map(fid=>({ contato_id: id, fazenda_id: fid })));
    if(erroFaz) alert('Contato salvo, mas houve erro nas fazendas: '+erroFaz.message);
  }
  limparFormContatoWpp();
  await carregarContatosWhatsapp();
  renderContatosWhatsapp();
}
document.getElementById('btn-salvar-contato-wpp').addEventListener('click', salvarContatoWpp);
document.getElementById('btn-cancelar-contato-wpp').addEventListener('click', limparFormContatoWpp);
document.getElementById('wc-todas-fazendas').addEventListener('change', ajustarFormContatoWpp);
/* A cada 60 s, com a página Usuários aberta, o estado do serviço é relido; e a lista também, para a Autorização e a
   Situação mudarem sozinhas depois de um ATIVAR ou SAIR. Com uma edição aberta a lista não é mexida (só o estado). */
let atualizandoEstadoWpp = false;
async function atualizarWhatsappDoMinuto(){
  if(document.hidden || !podeContatosWhatsapp() || atualizandoEstadoWpp) return;
  if(!state.whatsappEnvioDisponivel) return;
  if(!document.querySelector('.page.active[data-page="usuarios"]')) return;
  atualizandoEstadoWpp = true;
  try{
    if(contatoWppEditandoId){ if(await carregarEstadoWhatsapp()) mostrarEstadoWhatsapp(); }
    else if(await carregarContatosWhatsapp(true)){
      // a edição pode ter sido aberta durante a consulta: aí só o aviso é redesenhado
      if(contatoWppEditandoId) mostrarEstadoWhatsapp(); else renderContatosWhatsapp();
    }
  }
  catch(e){ /* rede fora: tenta de novo no próximo minuto */ }
  finally{ atualizandoEstadoWpp = false; }
}
setInterval(atualizarWhatsappDoMinuto, 60000);

/* =====================================================================
   MAPAS — módulo Mapa de Chuva num iframe da mesma origem
   (mapas/index.html?embed=1#<rota>; a sessão do Supabase é a mesma do COA WEB)
   - COA → módulo: { tipo:'coa-fazenda', id:number|null, nome:string|null }
   - módulo → COA: { tipo:'mapas-rota', rota, titulo }
   Sempre com targetOrigin = location.origin; só aceita mensagens da mesma
   origem vindas do próprio iframe.
===================================================================== */
function urlMapas(rota){
  return 'mapas/index.html?embed=1#' + rota;
}
// botão do menu MAPAS que corresponde à rota (o de prefixo mais longo:
// '/mapas/abc' → "Mapas salvos"; '/mapas/novo' → "Novo mapa"; '/fazendas/3' → "Fazendas e shapes")
function botaoMapasDaRota(rota){
  let melhor = null;
  document.querySelectorAll('#nav-mapas .nav-btn[data-rota]').forEach(b=>{
    const base = b.dataset.rota;
    if((rota===base || rota.startsWith(base + '/')) && (!melhor || base.length > melhor.dataset.rota.length)) melhor = b;
  });
  return melhor;
}
// o irPara('mapas') destaca todos os botões com data-page="mapas"; deixa só o da rota atual
function destacarBotaoMapas(){
  const ativo = botaoMapasDaRota(mapasRotaAtual);
  document.querySelectorAll('#nav-mapas .nav-btn').forEach(b=>b.classList.toggle('active', b===ativo));
}
function criarMapasFrame(rota){
  const frame = document.createElement('iframe');
  frame.id = 'mapas-frame';
  frame.title = 'Mapas';
  frame.allow = 'web-share'; // celular: compartilhar ou salvar o mapa pronto pela folha do aparelho
  frame.addEventListener('load', ()=>{
    if(frame !== mapasFrame) return;
    coaLoader.esconder();
    mapasCarregado = true;
    enviarFazendaMapas();
  });
  coaLoader.mostrar('Abrindo Mapas', true);
  frame.src = urlMapas(rota);
  mapasFrame = frame;
  mapasCarregado = false;
  document.querySelector('.page[data-page="mapas"]').appendChild(frame);
}
// o iframe está mostrando o módulo em modo embutido? (mapas/, mapas/index.html, ?embed=1)
function iframeNoModuloMapas(loc){
  const pasta = new URL('mapas/', location.href).pathname.replace(/\/$/, '');
  return loc.pathname.replace(/\/(index\.html)?$/, '') === pasta
    && new URLSearchParams(loc.search).get('embed') === '1';
}
// depois de criado, trocar de botão só muda o hash do iframe (o módulo não recarrega)
function navegarMapas(rota){
  let loc = null;
  try{ loc = mapasFrame.contentWindow.location; if(!iframeNoModuloMapas(loc)) loc = null; }catch(e){ loc = null; }
  if(mapasCarregado && loc){
    loc.hash = rota;
  } else {
    // ainda carregando (ou o iframe saiu do módulo): recarrega já na rota pedida
    mapasCarregado = false;
    mapasFrame.src = urlMapas(rota);
  }
}
function irParaMapas(rota){
  if(rota){
    const botao = botaoMapasDaRota(rota);
    if(botao && botao.classList.contains('admin-only') && (!sessao || sessao.perfil!=='admin')) rota = MAPAS_ROTA_INICIAL;
    if(botao && botao.classList.contains('super-only') && !(sessao && sessao.super)) rota = MAPAS_ROTA_INICIAL;
    mapasRotaAtual = rota;
    // título provisório (o do botão) até o módulo responder com o da rota
    const botaoFinal = botaoMapasDaRota(rota);
    mapasTitulo = botaoFinal ? botaoFinal.textContent.trim() : null;
  }
  irPara('mapas');
  if(!mapasFrame) criarMapasFrame(mapasRotaAtual);
  else if(rota) navegarMapas(rota);
  destacarBotaoMapas();
}
// fazenda do topo do menu (#sb-fazenda: value = id da fazenda) → módulo
function fazendaCoaParaMapas(){
  const el = document.getElementById('sb-fazenda');
  const valor = el ? el.value : '';
  const id = (valor==='' || valor==='todas') ? NaN : Number(valor);
  if(!Number.isFinite(id)) return { id:null, nome:null };
  const opcao = el.options[el.selectedIndex];
  return { id, nome: opcao ? opcao.textContent : null };
}
function enviarFazendaMapas(){
  if(!mapasFrame || !mapasCarregado || !mapasFrame.contentWindow) return;
  const f = fazendaCoaParaMapas();
  try{
    mapasFrame.contentWindow.postMessage({ tipo:'coa-fazenda', id:f.id, nome:f.nome }, location.origin);
  }catch(e){ console.warn('MAPAS: não foi possível avisar a fazenda ao módulo', e); }
}
document.getElementById('sb-fazenda').addEventListener('change', enviarFazendaMapas);
// ao sair: descarrega o módulo e marca para recriar o iframe na próxima entrada
function descarregarMapas(){
  if(mapasFrame){
    mapasFrame.src = 'about:blank';
    mapasFrame.remove();
  }
  mapasFrame = null;
  mapasCarregado = false;
  mapasRotaAtual = MAPAS_ROTA_INICIAL;
  mapasTitulo = null;
}
window.addEventListener('message', ev=>{
  if(ev.origin !== location.origin) return;
  if(!mapasFrame || ev.source !== mapasFrame.contentWindow) return;
  const d = ev.data;
  if(!d || typeof d !== 'object' || d.tipo !== 'mapas-rota' || typeof d.rota !== 'string') return;
  mapasRotaAtual = d.rota;
  mapasTitulo = (typeof d.titulo === 'string' && d.titulo.trim()) ? d.titulo : null;
  destacarBotaoMapas();
  atualizarCabecalhoPagina();
});

/* =====================================================================
   ACOMPANHAMENTO OPERACIONAL — módulo num iframe da mesma origem
   (acompanhamento/index.html?embed=1#<vista>; a sessão do Supabase é a mesma do COA WEB)
   - COA → módulo: { tipo:'coa-fazenda', id, nome } e { tipo:'acomp-vista', vista:'painel'|'metas'|'safras'|'relatorio'|'revista' }
   - módulo → COA: { tipo:'acomp-rota', vista, coaFazenda } (coaFazenda = id da fazenda escolhida nas abas do módulo, ou null)
   Sempre com targetOrigin = location.origin; só aceita mensagens do próprio iframe.
===================================================================== */
let acompFrame = null;      // iframe #acomp-frame (criado na primeira entrada; removido ao sair)
let acompCarregado = false;
let acompVista = 'painel';
function destacarBotaoAcomp(){
  document.querySelectorAll('#nav-acompanhamento .nav-btn').forEach(b=>b.classList.toggle('active', b.dataset.acomp===acompVista));
}
function enviarAoAcomp(msg){
  if(!acompFrame || !acompCarregado || !acompFrame.contentWindow) return;
  try{ acompFrame.contentWindow.postMessage(msg, location.origin); }
  catch(e){ console.warn('ACOMPANHAMENTO: não foi possível avisar o módulo', e); }
}
function enviarFazendaAcomp(){
  const f = fazendaCoaParaMapas();
  enviarAoAcomp({ tipo:'coa-fazenda', id:f.id, nome:f.nome });
}
function irParaAcomp(vista){
  if(vista) acompVista = vista;
  irPara('acompanhamento');
  if(!acompFrame){
    const frame = document.createElement('iframe');
    frame.id = 'acomp-frame';
    frame.allow = 'fullscreen; web-share; screen-wake-lock'; // exportar/compartilhar PNG e modo TV
    frame.title = 'Acompanhamento Operacional';
    frame.addEventListener('load', ()=>{
      if(frame !== acompFrame) return;
      coaLoader.esconder();
      acompCarregado = true;
      enviarFazendaAcomp();
    });
    coaLoader.mostrar('Abrindo o Acompanhamento', true);
    frame.src = 'acompanhamento/index.html?embed=1#' + acompVista;
    acompFrame = frame;
    acompCarregado = false;
    document.querySelector('.page[data-page="acompanhamento"]').appendChild(frame);
  } else if(vista){
    enviarAoAcomp({ tipo:'acomp-vista', vista:acompVista });
  }
  destacarBotaoAcomp();
}
function entrarAcompanhamento(){
  if(!podeCategoria('acompanhamento')){ mostrarCategoriaScreen(); return; }
  categoriaAtual = 'acompanhamento';
  document.getElementById('nav-algodao').style.display = 'none';
  document.getElementById('nav-mecanizadas').style.display = 'none';
  document.getElementById('nav-administracao').style.display = 'none';
  document.getElementById('nav-mapas').style.display = 'none';
  document.getElementById('nav-acompanhamento').style.display = '';
  document.getElementById('nav-sat').style.display = 'none';
  document.getElementById('nav-previsao').style.display = 'none';
  document.getElementById('nav-validacao').style.display = 'none';
  document.getElementById('nav-controle').style.display = 'none';
  document.getElementById('nav-chuva').style.display = 'none';
  document.getElementById('nav-rastreamento').style.display = 'none';
  document.getElementById('categoria-screen').style.display = 'none';
  document.getElementById('app-shell').style.display = '';
  irParaAcomp(null); // 1ª entrada: cria o iframe no painel; depois mantém o módulo onde estava
  enviarFazendaAcomp();
  // nova entrada: o módulo que já estava aberto mostra de novo o lembrete de atualizar (assets/lembrete-atualizar.js)
  enviarAoAcomp({ tipo:'coa-entrada' });
}
function descarregarAcomp(){
  if(acompFrame){
    acompFrame.src = 'about:blank';
    acompFrame.remove();
  }
  acompFrame = null;
  acompCarregado = false;
  acompVista = 'painel';
}
document.getElementById('sb-fazenda').addEventListener('change', enviarFazendaAcomp);
window.addEventListener('message', ev=>{
  if(ev.origin !== location.origin) return;
  if(!acompFrame || ev.source !== acompFrame.contentWindow) return;
  const d = ev.data;
  if(!d || typeof d !== 'object' || d.tipo !== 'acomp-rota') return;
  if(d.vista === 'painel' || d.vista === 'metas' || d.vista === 'safras' || d.vista === 'relatorio' || d.vista === 'revista'){ acompVista = d.vista; destacarBotaoAcomp(); }
  // fazenda escolhida nas abas do módulo → seletor do menu lateral (e o resto do COA WEB, como numa troca manual)
  if(typeof d.coaFazenda === 'number'){
    const el = document.getElementById('sb-fazenda');
    if(el && el.value !== String(d.coaFazenda) && [...el.options].some(o=>o.value===String(d.coaFazenda))){
      el.value = String(d.coaFazenda);
      el.dispatchEvent(new Event('change'));
    }
  }
});

/* =====================================================================
   CHUVA POR TALHÃO — categoria própria; módulo num iframe da mesma origem
   (chuva/index.html?embed=1; a sessão do Supabase é a mesma do COA WEB)
   - COA → módulo: { tipo:'coa-fazenda', id, nome } e { tipo:'chuva-vista', vista: uma das CHUVA_VISTAS }
   - módulo → COA: { tipo:'chuva-rota', vista }
   ===================================================================== */
const CHUVA_VISTAS = ['mapa','diario','pics'];
let chuvaFrame = null;      // iframe #chuva-frame (criado na primeira entrada; removido ao sair)
let chuvaCarregado = false;
let chuvaVista = 'mapa';
function enviarAChuva(msg){
  if(!chuvaFrame || !chuvaCarregado || !chuvaFrame.contentWindow) return;
  try{ chuvaFrame.contentWindow.postMessage(msg, location.origin); }
  catch(e){ console.warn('CHUVA: não foi possível avisar o módulo', e); }
}
function enviarFazendaChuva(){
  const f = state.fazendas.find(x=>x.id===fazendaSelecionadaId()) || { id:null, nome:null };
  enviarAChuva({ tipo:'coa-fazenda', id:f.id, nome:f.nome });
}
// o irPara('chuva') destaca todos os botões com data-page="chuva"; deixa só o da tela atual
function destacarBotaoChuva(){
  document.querySelectorAll('#nav-chuva .nav-btn').forEach(b=>b.classList.toggle('active', b.dataset.chuva===chuvaVista));
}
function irParaChuva(vista){
  if(vista && CHUVA_VISTAS.includes(vista)) chuvaVista = vista;
  irPara('chuva');
  if(!chuvaFrame){
    const frame = document.createElement('iframe');
    frame.id = 'chuva-frame';
    frame.allow = 'web-share'; // celular: a folha "Arquivo pronto" pode abrir o compartilhar do aparelho (assets/celular.js)
    frame.title = 'Chuva por talhão';
    frame.addEventListener('load', ()=>{
      if(frame !== chuvaFrame) return;
      coaLoader.esconder();
      chuvaCarregado = true;
      enviarFazendaChuva();
    });
    coaLoader.mostrar('Abrindo a Chuva por talhão', true);
    frame.src = 'chuva/index.html?embed=1&vista=' + chuvaVista;
    chuvaFrame = frame;
    chuvaCarregado = false;
    document.querySelector('.page[data-page="chuva"]').appendChild(frame);
  } else if(vista){
    enviarAChuva({ tipo:'chuva-vista', vista:chuvaVista });
  }
  destacarBotaoChuva();
}
function entrarChuva(){
  if(!podeCategoria('chuva')){ mostrarCategoriaScreen(); return; }
  categoriaAtual = 'chuva';
  ['nav-algodao','nav-mecanizadas','nav-administracao','nav-mapas','nav-acompanhamento','nav-sat','nav-previsao','nav-validacao','nav-controle','nav-rastreamento']
    .forEach(id=>{ document.getElementById(id).style.display = 'none'; });
  document.getElementById('nav-chuva').style.display = '';
  document.getElementById('categoria-screen').style.display = 'none';
  document.getElementById('app-shell').style.display = '';
  irParaChuva(null); // 1ª entrada: cria o iframe no mapa; depois mantém o módulo onde estava
  enviarFazendaChuva();
  // nova entrada: o módulo que já estava aberto mostra de novo o lembrete de atualizar (assets/lembrete-atualizar.js)
  enviarAChuva({ tipo:'coa-entrada' });
}
function descarregarChuva(){
  if(chuvaFrame){
    chuvaFrame.src = 'about:blank';
    chuvaFrame.remove();
  }
  chuvaFrame = null;
  chuvaCarregado = false;
  chuvaVista = 'mapa';
}
document.getElementById('sb-fazenda').addEventListener('change', enviarFazendaChuva);
window.addEventListener('message', ev=>{
  if(ev.origin !== location.origin) return;
  if(!chuvaFrame || ev.source !== chuvaFrame.contentWindow) return;
  const d = ev.data;
  if(!d || typeof d !== 'object' || d.tipo !== 'chuva-rota' || !CHUVA_VISTAS.includes(d.vista)) return;
  // o módulo trocou de tela pelas abas dele: o menu acompanha
  chuvaVista = d.vista;
  if(document.querySelector('.page.active')?.dataset.page === 'chuva') destacarBotaoChuva();
});

/* =====================================================================
   RASTREAMENTO — veículos ao vivo, histórico e relatórios, SOMENTE LEITURA, num iframe da mesma origem
   (rastreamento/index.html?embed=1; app Vite com HashRouter, compilado direto na pasta rastreamento/). O módulo
   usa a sessão do Supabase do COA WEB para falar com o servidor do Tracker (wss://34-28-129-150.sslip.io/coa), que
   confere de novo a categoria 'rastreamento'. Desde 04/12/2026 recebe a unidade da barra do rodapé, como os outros
   módulos: os veículos e os cadastros são todos da unidade Dourado, e com outra unidade o módulo avisa que ali
   não há rastreamento (e oferece voltar para Dourado). Enquanto a pasta rastreamento/
   não estiver publicada, a tela avisa em vez de abrir uma página de erro dentro do quadro.
   Como no Locks SAT, o menu é o deste lado (o módulo, com ?embed=1, esconde o rail, o topo e a busca dele):
   - COA → módulo: o botão troca só o hash do iframe (#/locks-tracker/<rota>); o módulo não recarrega;
   - módulo → COA: { tipo:'rastreamento-rota', rota, titulo } a cada troca de tela (inclusive pelos links de
     dentro do módulo), para destacar o botão certo. Só aceita mensagens da mesma origem vindas do próprio iframe.
   - módulo → COA: { tipo:'rastreamento-conexao', estado:'open'|'connecting'|'closed', rotulo, detalhe } a cada
     mudança da conexão com o servidor do Tracker: vira o "AO VIVO" à esquerda da barra do rodapé (#barra-status).
   - módulo → COA: { tipo:'rastreamento-carregando', carregando:boolean, texto } enquanto a tela aberta ainda espera
     os dados dela: o loader do COA fica na frente até chegarem (ver carregandoRastreamento).
   - COA → módulo: { tipo:'coa-fazenda', id, nome } ao carregar o quadro e a cada troca da unidade (#sb-fazenda).
   - módulo → COA: { tipo:'rastreamento-unidade', nome } pede a troca da unidade (botão "Ver a unidade Dourado"):
     o mesmo caminho da barra do rodapé, e todos os módulos seguem.
   ===================================================================== */
// 'cercas' é o botão Cadastros (só consulta); as outras abas dele (veículos, motoristas...) também avisam 'cercas'
const RASTREAMENTO_ROTAS = ['dashboard','mapa-ao-vivo','historico','reproducao','relatorios','central-relatorios','alertas','missoes','cercas','ranking'];
const RASTREAMENTO_ROTA_INICIAL = 'dashboard';
let rastreamentoFrame = null;   // iframe #rastreamento-frame (criado na primeira entrada; removido ao sair)
let rastreamentoGeracao = 0;    // muda a cada abertura e descarga: a conferência que chega atrasada não cria o iframe
let rastreamentoRotaAtual = RASTREAMENTO_ROTA_INICIAL;
function urlRastreamento(rota){
  return 'rastreamento/index.html?embed=1#/locks-tracker/' + rota;
}
function destacarBotaoRastreamento(){
  document.querySelectorAll('#nav-rastreamento .nav-btn').forEach(b=>b.classList.toggle('active', b.dataset.rastreamento===rastreamentoRotaAtual));
}
// o iframe já está no módulo (rastreamento/, rastreamento/index.html, ?embed=1)? então basta trocar o hash
function navegarRastreamento(rota){
  let loc = null;
  try{
    loc = rastreamentoFrame.contentWindow.location;
    const pasta = new URL('rastreamento/', location.href).pathname.replace(/\/$/, '');
    if(loc.pathname.replace(/\/(index\.html)?$/, '') !== pasta || new URLSearchParams(loc.search).get('embed') !== '1') loc = null;
  }catch(e){ loc = null; }
  if(loc) loc.hash = '#/locks-tracker/' + rota;
  else rastreamentoFrame.src = urlRastreamento(rota);
}
const RASTREAMENTO_ESTADOS = ['open','connecting','closed'];
// conexão do módulo com o servidor do Tracker, na barra do rodapé (null apaga; a barra-rodape.js decide quando aparece)
function mostrarConexaoRastreamento(c){
  const caixa = document.getElementById('barra-status');
  if(!caixa) return;
  document.getElementById('barra-status-rotulo').textContent = c ? c.rotulo : '';
  document.getElementById('barra-status-detalhe').textContent = c ? c.detalhe : '';
  caixa.title = c ? c.detalhe : '';
  if(c) caixa.dataset.estado = c.estado; else delete caixa.dataset.estado;
}
/* "Carregando" das telas do módulo (pedido do Bruno em 04/12/2026: a Reprodução abria sem nenhum veículo para
   escolher, e eles só apareciam depois). Cada tela avisa enquanto ainda não tem os dados dela, e o loader do COA
   fica na frente até eles chegarem. Só aparece se a espera passar de 150 ms (troca rápida não pisca; mais que
   isso e a tela que trava lendo os dados, como a de Cadastros com as 269 cercas, trava antes de o loader entrar),
   fica no mínimo 700 ms (o 1,3 s da abertura seguraria demais uma troca de tela), sai 250 ms depois do último
   "pronto" (a tela seguinte pode segurar de novo sem piscar) e nunca passa de 15 s: o loader cobre o site
   inteiro, menu incluso. Antes do load do quadro, quem esconde é o load (irParaRastreamento). */
const RASTREAMENTO_LOADER_ATRASO_MS = 150, RASTREAMENTO_LOADER_MINIMO_MS = 700, RASTREAMENTO_LOADER_SOLTA_MS = 250, RASTREAMENTO_LOADER_TETO_MS = 15000;
let rastreamentoCarregando = false;    // o módulo avisou que a tela aberta ainda espera os dados
let rastreamentoQuadroPronto = false;  // o iframe já disparou o load
let rastreamentoLoaderTimers = [];
function limparLoaderRastreamento(){
  rastreamentoLoaderTimers.forEach(clearTimeout);
  rastreamentoLoaderTimers = [];
}
function carregandoRastreamento(sim, texto){
  limparLoaderRastreamento();
  rastreamentoCarregando = sim;
  if(!sim){
    rastreamentoLoaderTimers.push(setTimeout(()=>{
      if(!rastreamentoCarregando && rastreamentoQuadroPronto) coaLoader.esconder();
    }, RASTREAMENTO_LOADER_SOLTA_MS));
    return;
  }
  const mostrar = ()=>{ if(rastreamentoCarregando && categoriaAtual === 'rastreamento') coaLoader.mostrar(texto, true, RASTREAMENTO_LOADER_MINIMO_MS); };
  if(coaLoader.visivel()) mostrar();
  else rastreamentoLoaderTimers.push(setTimeout(mostrar, RASTREAMENTO_LOADER_ATRASO_MS));
  rastreamentoLoaderTimers.push(setTimeout(()=>{ rastreamentoCarregando = false; coaLoader.esconder(); }, RASTREAMENTO_LOADER_TETO_MS));
}
// unidade da barra do rodapé → módulo (o mesmo formato que os Mapas recebem)
function enviarFazendaRastreamento(){
  if(!rastreamentoFrame || !rastreamentoQuadroPronto || !rastreamentoFrame.contentWindow) return;
  const f = fazendaCoaParaMapas();
  try{
    rastreamentoFrame.contentWindow.postMessage({ tipo:'coa-fazenda', id:f.id, nome:f.nome }, location.origin);
  }catch(e){ console.warn('RASTREAMENTO: não foi possível avisar a unidade ao módulo', e); }
}
document.getElementById('sb-fazenda').addEventListener('change', enviarFazendaRastreamento);
// o módulo pede uma unidade pelo nome ("Ver a unidade Dourado"): a mesma troca da barra do rodapé
function escolherUnidadePeloNome(nome){
  const sel = document.getElementById('sb-fazenda');
  const normalizar = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().trim();
  const alvo = normalizar(nome);
  if(!sel || !alvo) return;
  const opcao = [...sel.options].find(o => normalizar(o.textContent).includes(alvo));
  if(!opcao || opcao.value === sel.value) return;
  sel.value = opcao.value;
  sel.dispatchEvent(new Event('change'));
}
window.addEventListener('message', ev=>{
  if(ev.origin !== location.origin) return;
  if(!rastreamentoFrame || ev.source !== rastreamentoFrame.contentWindow) return;
  const d = ev.data;
  if(!d || typeof d !== 'object') return;
  if(d.tipo === 'rastreamento-conexao'){
    if(!RASTREAMENTO_ESTADOS.includes(d.estado) || typeof d.rotulo !== 'string' || typeof d.detalhe !== 'string') return;
    mostrarConexaoRastreamento({ estado: d.estado, rotulo: d.rotulo.slice(0, 40), detalhe: d.detalhe.slice(0, 160) });
    return;
  }
  if(d.tipo === 'rastreamento-carregando'){
    if(typeof d.carregando !== 'boolean') return;
    carregandoRastreamento(d.carregando, typeof d.texto === 'string' && d.texto ? d.texto.slice(0, 60) : 'Carregando');
    return;
  }
  if(d.tipo === 'rastreamento-unidade'){
    if(typeof d.nome === 'string') escolherUnidadePeloNome(d.nome.slice(0, 120));
    return;
  }
  if(d.tipo !== 'rastreamento-rota' || !RASTREAMENTO_ROTAS.includes(d.rota)) return;
  rastreamentoRotaAtual = d.rota;
  destacarBotaoRastreamento();
});
function avisoRastreamento(texto){
  const antigo = document.getElementById('rastreamento-aviso');
  if(antigo) antigo.remove();
  if(!texto) return;
  const aviso = document.createElement('div');
  aviso.id = 'rastreamento-aviso';
  aviso.className = 'empty';
  aviso.setAttribute('role', 'status');
  aviso.textContent = texto;
  document.querySelector('.page[data-page="rastreamento"]').appendChild(aviso);
}
// rota: um botão do menu; sem rota (cartão, troca de módulo), o módulo continua onde estava
async function irParaRastreamento(rota){
  if(!podeCategoria('rastreamento')){ mostrarCategoriaScreen(); return; }
  const trocou = typeof rota === 'string' && RASTREAMENTO_ROTAS.includes(rota);
  if(trocou) rastreamentoRotaAtual = rota;
  irPara('rastreamento');
  destacarBotaoRastreamento();
  if(rastreamentoFrame){ if(trocou) navegarRastreamento(rastreamentoRotaAtual); return; }
  const geracao = ++rastreamentoGeracao;
  coaLoader.mostrar('Abrindo o Rastreamento', true);
  // a pasta do módulo existe? (sem ela, o quadro mostraria a página de "não encontrado" do servidor)
  let publicado = true;
  try{
    const r = await fetch('rastreamento/index.html', { method:'HEAD', cache:'no-store' });
    publicado = r.ok;
  }catch(e){ /* sem rede: o quadro tenta abrir e o navegador mostra o erro */ }
  if(geracao !== rastreamentoGeracao || rastreamentoFrame || !sessao) return; // saiu, ou pediu de novo, enquanto conferia
  if(!publicado){
    coaLoader.esconder();
    avisoRastreamento('O módulo Rastreamento ainda não foi publicado. Tente de novo mais tarde.');
    return;
  }
  avisoRastreamento(null);
  const frame = document.createElement('iframe');
  frame.id = 'rastreamento-frame';
  frame.allow = 'fullscreen'; // tela cheia do mapa
  frame.title = 'Rastreamento';
  frame.addEventListener('load', ()=>{
    if(frame !== rastreamentoFrame) return;
    rastreamentoQuadroPronto = true;
    enviarFazendaRastreamento();
    if(!rastreamentoCarregando) coaLoader.esconder(); // a tela ainda espera os dados: ela avisa quando chegarem
  });
  frame.src = urlRastreamento(rastreamentoRotaAtual);
  rastreamentoFrame = frame;
  rastreamentoQuadroPronto = false;
  rastreamentoCarregando = false;
  limparLoaderRastreamento();
  document.querySelector('.page[data-page="rastreamento"]').appendChild(frame);
}
function entrarRastreamento(){
  if(!podeCategoria('rastreamento')){ mostrarCategoriaScreen(); return; }
  categoriaAtual = 'rastreamento';
  ['nav-algodao','nav-mecanizadas','nav-administracao','nav-mapas','nav-acompanhamento','nav-sat','nav-previsao','nav-chuva','nav-validacao','nav-controle','nav-aderencia']
    .forEach(id=>{ document.getElementById(id).style.display = 'none'; });
  document.getElementById('nav-rastreamento').style.display = '';
  document.getElementById('categoria-screen').style.display = 'none';
  document.getElementById('app-shell').style.display = '';
  irParaRastreamento(); // 1ª entrada: cria o iframe; depois mantém o módulo onde estava
}
function descarregarRastreamento(){
  rastreamentoGeracao++;
  if(rastreamentoFrame){
    rastreamentoFrame.src = 'about:blank'; // fecha a conexão com o servidor do Tracker
    rastreamentoFrame.remove();
  }
  rastreamentoFrame = null;
  rastreamentoRotaAtual = RASTREAMENTO_ROTA_INICIAL;
  rastreamentoQuadroPronto = false;
  rastreamentoCarregando = false;
  limparLoaderRastreamento();
  avisoRastreamento(null);
  mostrarConexaoRastreamento(null);
}

/* =====================================================================
   ADERÊNCIA DE UTILIZAÇÃO — módulo num iframe da mesma origem, só para administradores
   (aderencia/index.html?embed=1; a sessão do Supabase é a mesma do COA WEB; o banco também só entrega a quem é
   administrador, pela função aderencia_dados). O módulo não usa a fazenda do menu: ele tem o filtro dele.
   ===================================================================== */
let aderenciaFrame = null;   // iframe #aderencia-frame (criado na primeira entrada; removido ao sair)
function irParaAderencia(){
  if(!sessao || sessao.perfil !== 'admin'){ mostrarCategoriaScreen(); return; }
  irPara('aderencia');
  if(aderenciaFrame) return;
  const frame = document.createElement('iframe');
  frame.id = 'aderencia-frame';
  frame.allow = 'web-share'; // celular: a folha "Arquivo pronto" pode abrir o compartilhar do aparelho (assets/celular.js)
  frame.title = 'Aderência de utilização da plataforma';
  frame.addEventListener('load', ()=>{ if(frame === aderenciaFrame) coaLoader.esconder(); });
  coaLoader.mostrar('Abrindo a Aderência de utilização', true);
  frame.src = 'aderencia/index.html?embed=1';
  aderenciaFrame = frame;
  document.querySelector('.page[data-page="aderencia"]').appendChild(frame);
}
function entrarAderencia(){
  if(!sessao || sessao.perfil !== 'admin'){ mostrarCategoriaScreen(); return; }
  categoriaAtual = 'aderencia';
  ['nav-algodao','nav-mecanizadas','nav-administracao','nav-mapas','nav-acompanhamento','nav-sat','nav-previsao','nav-chuva','nav-validacao','nav-controle','nav-rastreamento']
    .forEach(id=>{ document.getElementById(id).style.display = 'none'; });
  document.getElementById('nav-aderencia').style.display = '';
  document.getElementById('categoria-screen').style.display = 'none';
  document.getElementById('app-shell').style.display = '';
  irParaAderencia();
}
function descarregarAderencia(){
  if(aderenciaFrame){
    aderenciaFrame.src = 'about:blank';
    aderenciaFrame.remove();
  }
  aderenciaFrame = null;
}

/* =====================================================================
   USO DA PLATAFORMA — o que alimenta a Aderência (assets/uso.js; supabase/0031_aderencia.sql)
   Acesso ao abrir logado, entrada com senha, módulo escolhido na tela inicial, telas do menu, troca de fazenda,
   arquivos baixados (aqui e nos módulos) e o tempo de uso. O banco põe o usuário e a hora. Falhar aqui nunca
   atrapalha a tela.
   ===================================================================== */
const USO_SESSAO = (window.crypto && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + String(Math.random()).slice(2, 12)).slice(0, 36);
let usoIniciado = false;
function dispositivoDoUso(){
  const toque = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  if(!toque) return 'computador';
  return Math.min(screen.width, screen.height) < 600 ? 'celular' : 'tablet';
}
function gravarUso(ev){
  if(!sessao || !ev || !ev.tipo) return;
  const linha = {
    tipo: ev.tipo,
    // o módulo escolhido vem no detalhe; os outros eventos são do módulo aberto agora (null = tela inicial)
    modulo: ev.tipo === 'modulo' ? ev.detalhe : (categoriaAtual || null),
    detalhe: ev.tipo === 'modulo' ? null : (ev.detalhe || null),
    fazenda_id: categoriaAtual ? fazendaSelecionadaId() : null,
    sessao: USO_SESSAO,
    dispositivo: dispositivoDoUso(),
  };
  sb.from('uso_eventos').insert(linha).then(r=>{ if(r.error) console.warn('Aderência: uso não registrado', r.error.message); }, ()=>{});
}
function iniciarUso(){
  if(usoIniciado || !window.coaUso) return;
  usoIniciado = true;
  window.coaUso.definirGravador(gravarUso);
  window.coaUso.registrar('acesso', null);
}
// módulo escolhido na tela inicial (o id do cartão é card-<categoria>)
document.querySelector('.categoria-cards').addEventListener('click', e=>{
  const card = e.target.closest('.categoria-card');
  if(card && card.id && window.coaUso) window.coaUso.registrar('modulo', card.id.replace(/^card-/, ''));
});
// telas do menu lateral que são desta página (as dos módulos em iframe são registradas pelo próprio módulo)
document.querySelectorAll('.nav-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const doModulo = btn.dataset.rota || btn.dataset.acomp || btn.dataset.sat || btn.dataset.previsao || btn.dataset.chuva || btn.dataset.valid || btn.dataset.ctrl
      || ['rastreamento','aderencia','mapas','acompanhamento','sat','previsao','chuva','validacao','controle'].includes(btn.dataset.page);
    if(!doModulo && window.coaUso) window.coaUso.registrar('pagina', btn.textContent);
  });
});
document.getElementById('sb-fazenda').addEventListener('change', e=>{
  const o = e.target.selectedOptions && e.target.selectedOptions[0];
  if(window.coaUso) window.coaUso.registrar('fazenda', o ? o.textContent : null);
});
// eventos dos módulos (iframes desta página): só tela aberta e arquivo baixado
window.addEventListener('message', ev=>{
  if(ev.origin !== location.origin) return;
  const d = ev.data;
  if(!d || typeof d !== 'object' || d.tipo !== 'coa-uso' || !d.evento || typeof d.evento !== 'object') return;
  if(![...document.querySelectorAll('iframe')].some(f=>f.contentWindow === ev.source)) return;
  const tipo = d.evento.tipo;
  if(tipo !== 'relatorio' && tipo !== 'pagina') return;
  gravarUso({ tipo, detalhe: typeof d.evento.detalhe === 'string' ? d.evento.detalhe.slice(0, 160) : null });
});

/* =====================================================================
   PREVISÃO DO TEMPO — módulo num iframe da mesma origem
   (previsao/index.html?embed=1; a sessão do Supabase é a mesma do COA WEB)
   - COA → módulo: { tipo:'coa-fazenda', id, nome }
   - COA → módulo: { tipo:'previsao-vista', vista }   (aba Mapa ou Benchmark pedida pelo menu)
   - módulo → COA: { tipo:'previsao-fazenda', coaFazenda }
   - módulo → COA: { tipo:'previsao-rota', vista }    (aba aberta no módulo; o menu acompanha)
   ===================================================================== */
let previsaoFrame = null;      // iframe #previsao-frame (criado na primeira entrada; removido ao sair)
let previsaoCarregado = false;
const PREVISAO_VISTAS = ['mapa','benchmark'];
let previsaoVista = 'mapa';
function destacarBotaoPrevisao(){
  document.querySelectorAll('#nav-previsao .nav-btn').forEach(b=>b.classList.toggle('active', b.dataset.previsao===previsaoVista));
}
function enviarFazendaPrevisao(){
  if(!previsaoFrame || !previsaoCarregado || !previsaoFrame.contentWindow) return;
  const f = state.fazendas.find(x=>x.id===fazendaSelecionadaId()) || { id:null, nome:null };
  try{ previsaoFrame.contentWindow.postMessage({ tipo:'coa-fazenda', id:f.id, nome:f.nome }, location.origin); }
  catch(e){ console.warn('PREVISÃO: não foi possível avisar o módulo', e); }
}
function irParaPrevisao(vista){
  if(vista && PREVISAO_VISTAS.includes(vista)) previsaoVista = vista;
  irPara('previsao');
  if(previsaoFrame){
    if(vista && previsaoCarregado && previsaoFrame.contentWindow){
      try{ previsaoFrame.contentWindow.postMessage({ tipo:'previsao-vista', vista:previsaoVista }, location.origin); }
      catch(e){ console.warn('PREVISÃO: não foi possível trocar a aba', e); }
    }
    destacarBotaoPrevisao();
    return;
  }
  const frame = document.createElement('iframe');
  frame.id = 'previsao-frame';
  frame.allow = 'fullscreen; screen-wake-lock; web-share'; // Modo TV; relatório em PDF pela folha do aparelho no celular
  frame.title = 'Previsão do Tempo';
  frame.addEventListener('load', ()=>{
    if(frame !== previsaoFrame) return;
    coaLoader.esconder();
    previsaoCarregado = true;
    enviarFazendaPrevisao();
    // um clique no outro botão enquanto o quadro carregava: a aba pedida por último vale
    try{ frame.contentWindow.postMessage({ tipo:'previsao-vista', vista:previsaoVista }, location.origin); }
    catch(e){ console.warn('PREVISÃO: não foi possível trocar a aba', e); }
  });
  coaLoader.mostrar('Abrindo a Previsão do Tempo', true);
  frame.src = 'previsao/index.html?embed=1&vista=' + previsaoVista;
  previsaoFrame = frame;
  previsaoCarregado = false;
  document.querySelector('.page[data-page="previsao"]').appendChild(frame);
  destacarBotaoPrevisao();
}
function entrarPrevisao(){
  if(!podeCategoria('previsao')){ mostrarCategoriaScreen(); return; }
  categoriaAtual = 'previsao';
  document.getElementById('nav-algodao').style.display = 'none';
  document.getElementById('nav-mecanizadas').style.display = 'none';
  document.getElementById('nav-administracao').style.display = 'none';
  document.getElementById('nav-mapas').style.display = 'none';
  document.getElementById('nav-acompanhamento').style.display = 'none';
  document.getElementById('nav-sat').style.display = 'none';
  document.getElementById('nav-previsao').style.display = '';
  document.getElementById('nav-validacao').style.display = 'none';
  document.getElementById('nav-controle').style.display = 'none';
  document.getElementById('nav-chuva').style.display = 'none';
  document.getElementById('nav-rastreamento').style.display = 'none';
  document.getElementById('categoria-screen').style.display = 'none';
  document.getElementById('app-shell').style.display = '';
  irParaPrevisao(); // 1ª entrada: cria o iframe; depois mantém o mapa onde estava
  enviarFazendaPrevisao();
}
function descarregarPrevisao(){
  if(previsaoFrame){
    previsaoFrame.src = 'about:blank';
    previsaoFrame.remove();
  }
  previsaoFrame = null;
  previsaoCarregado = false;
}
document.getElementById('sb-fazenda').addEventListener('change', enviarFazendaPrevisao);
window.addEventListener('message', ev=>{
  if(ev.origin !== location.origin) return;
  if(!previsaoFrame || ev.source !== previsaoFrame.contentWindow) return;
  const d = ev.data;
  if(!d || typeof d !== 'object') return;
  if(d.tipo === 'previsao-rota'){
    if(PREVISAO_VISTAS.includes(d.vista)){ previsaoVista = d.vista; destacarBotaoPrevisao(); }
    return;
  }
  if(d.tipo !== 'previsao-fazenda') return;
  // fazenda escolhida no módulo → seletor do menu lateral (e o resto do COA WEB, como numa troca manual)
  if(typeof d.coaFazenda === 'number'){
    const el = document.getElementById('sb-fazenda');
    if(el && el.value !== String(d.coaFazenda) && [...el.options].some(o=>o.value===String(d.coaFazenda))){
      el.value = String(d.coaFazenda);
      el.dispatchEvent(new Event('change'));
    }
  }
});

/* =====================================================================
   VALIDAÇÃO PIMS — módulo num iframe da mesma origem
   (validacao/index.html?embed=1#<vista>; a sessão do Supabase é a mesma do COA WEB)
   - COA → módulo: { tipo:'coa-fazenda', id, nome } e { tipo:'validacao-vista', vista: uma das VALID_VISTAS }
   - módulo → COA: { tipo:'validacao-rota', vista, coaFazenda }
   Sempre com targetOrigin = location.origin; só aceita mensagens do próprio iframe.
===================================================================== */
const VALID_VISTAS = ['pendencias', 'abertas', 'fechadas', 'apontamentos', 'boletins', 'estoque', 'doses', 'coletor', 'saldos', 'depositos'];
let validFrame = null;      // iframe #validacao-frame (criado na primeira entrada; removido ao sair)
let validCarregado = false;
let validVista = 'pendencias';
function destacarBotaoValid(){
  document.querySelectorAll('#nav-validacao .nav-btn').forEach(b=>b.classList.toggle('active', b.dataset.valid===validVista));
}
function enviarAValidacao(msg){
  if(!validFrame || !validCarregado || !validFrame.contentWindow) return;
  try{ validFrame.contentWindow.postMessage(msg, location.origin); }
  catch(e){ console.warn('VALIDAÇÃO: não foi possível avisar o módulo', e); }
}
function enviarFazendaValidacao(){
  const f = state.fazendas.find(x=>x.id===fazendaSelecionadaId()) || { id:null, nome:null };
  enviarAValidacao({ tipo:'coa-fazenda', id:f.id, nome:f.nome });
}
function irParaValidacao(vista){
  if(VALID_VISTAS.includes(vista)) validVista = vista;
  irPara('validacao');
  if(!validFrame){
    const frame = document.createElement('iframe');
    frame.id = 'validacao-frame';
    frame.allow = 'web-share'; // celular: a folha "Arquivo pronto" pode abrir o compartilhar do aparelho (assets/celular.js)
    frame.title = 'Validação PIMS';
    frame.addEventListener('load', ()=>{
      if(frame !== validFrame) return;
      coaLoader.esconder();
      validCarregado = true;
      enviarFazendaValidacao();
    });
    coaLoader.mostrar('Abrindo a Validação PIMS', true);
    frame.src = 'validacao/index.html?embed=1#' + validVista;
    validFrame = frame;
    validCarregado = false;
    document.querySelector('.page[data-page="validacao"]').appendChild(frame);
  } else if(vista){
    enviarAValidacao({ tipo:'validacao-vista', vista:validVista });
  }
  destacarBotaoValid();
}
function entrarValidacao(){
  if(!podeCategoria('validacao')){ mostrarCategoriaScreen(); return; }
  categoriaAtual = 'validacao';
  ['nav-algodao','nav-mecanizadas','nav-administracao','nav-mapas','nav-acompanhamento','nav-sat','nav-previsao','nav-chuva','nav-controle','nav-rastreamento']
    .forEach(id=>{ document.getElementById(id).style.display = 'none'; });
  document.getElementById('nav-validacao').style.display = '';
  document.getElementById('categoria-screen').style.display = 'none';
  document.getElementById('app-shell').style.display = '';
  irParaValidacao(null); // 1ª entrada: cria o iframe nas pendências; depois mantém o módulo onde estava
  enviarFazendaValidacao();
  // nova entrada: o módulo que já estava aberto mostra de novo o lembrete de atualizar (assets/lembrete-atualizar.js)
  enviarAValidacao({ tipo:'coa-entrada' });
}
function descarregarValidacao(){
  if(validFrame){
    validFrame.src = 'about:blank';
    validFrame.remove();
  }
  validFrame = null;
  validCarregado = false;
  validVista = 'pendencias';
}
document.getElementById('sb-fazenda').addEventListener('change', enviarFazendaValidacao);
window.addEventListener('message', ev=>{
  if(ev.origin !== location.origin) return;
  if(!validFrame || ev.source !== validFrame.contentWindow) return;
  const d = ev.data;
  if(!d || typeof d !== 'object' || d.tipo !== 'validacao-rota') return;
  if(VALID_VISTAS.includes(d.vista)){ validVista = d.vista; destacarBotaoValid(); }
  // unidade escolhida no módulo → seletor do menu lateral (e o resto do COA WEB, como numa troca manual)
  if(typeof d.coaFazenda === 'number'){
    const el = document.getElementById('sb-fazenda');
    if(el && el.value !== String(d.coaFazenda) && [...el.options].some(o=>o.value===String(d.coaFazenda))){
      el.value = String(d.coaFazenda);
      el.dispatchEvent(new Event('change'));
    }
  }
});

/* =====================================================================
   CONTROLE TÉCNICO — a tela da validação com o recorte do coordenador, num iframe da mesma origem
   (validacao/index.html?embed=1&modo=controle#<vista>; a sessão do Supabase é a mesma do COA WEB)
   - COA → módulo: { tipo:'controle-vista', vista: uma das CTRL_VISTAS }
   - módulo → COA: { tipo:'controle-rota', vista }
   Sempre com targetOrigin = location.origin; só aceita mensagens do próprio iframe.
===================================================================== */
const CTRL_VISTAS = ['pendencias', 'abertas', 'fechadas', 'apontamentos', 'boletins', 'estoque', 'doses', 'coletor'];
let ctrlFrame = null;      // iframe #controle-frame (criado na primeira entrada; removido ao sair)
let ctrlCarregado = false;
let ctrlVista = 'pendencias';
function destacarBotaoCtrl(){
  document.querySelectorAll('#nav-controle .nav-btn').forEach(b=>b.classList.toggle('active', b.dataset.ctrl===ctrlVista));
}
function enviarAoControle(msg){
  if(!ctrlFrame || !ctrlCarregado || !ctrlFrame.contentWindow) return;
  try{ ctrlFrame.contentWindow.postMessage(msg, location.origin); }
  catch(e){ console.warn('CONTROLE TÉCNICO: não foi possível avisar o módulo', e); }
}
function enviarFazendaControle(){
  const f = state.fazendas.find(x=>x.id===fazendaSelecionadaId()) || { id:null, nome:null };
  enviarAoControle({ tipo:'coa-fazenda', id:f.id, nome:f.nome });
}
function irParaControle(vista){
  if(CTRL_VISTAS.includes(vista)) ctrlVista = vista;
  irPara('controle');
  if(!ctrlFrame){
    const frame = document.createElement('iframe');
    frame.id = 'controle-frame';
    frame.allow = 'web-share'; // celular: a folha "Arquivo pronto" pode abrir o compartilhar do aparelho (assets/celular.js)
    frame.title = 'Controle Técnico';
    frame.addEventListener('load', ()=>{
      if(frame !== ctrlFrame) return;
      coaLoader.esconder();
      ctrlCarregado = true;
      enviarFazendaControle();
    });
    coaLoader.mostrar('Abrindo o Controle Técnico', true);
    frame.src = 'validacao/index.html?embed=1&modo=controle#' + ctrlVista;
    ctrlFrame = frame;
    ctrlCarregado = false;
    document.querySelector('.page[data-page="controle"]').appendChild(frame);
  } else if(vista){
    enviarAoControle({ tipo:'controle-vista', vista:ctrlVista });
  }
  destacarBotaoCtrl();
}
function entrarControle(){
  if(!podeCategoria('controle')){ mostrarCategoriaScreen(); return; }
  categoriaAtual = 'controle';
  ['nav-algodao','nav-mecanizadas','nav-administracao','nav-mapas','nav-acompanhamento','nav-sat','nav-previsao','nav-chuva','nav-validacao','nav-rastreamento']
    .forEach(id=>{ document.getElementById(id).style.display = 'none'; });
  document.getElementById('nav-controle').style.display = '';
  document.getElementById('categoria-screen').style.display = 'none';
  document.getElementById('app-shell').style.display = '';
  irParaControle(null); // 1ª entrada: cria o iframe no resumo (vista pendencias); depois mantém o módulo onde estava
  enviarFazendaControle();
  // nova entrada: o módulo que já estava aberto mostra de novo o lembrete de atualizar (assets/lembrete-atualizar.js)
  enviarAoControle({ tipo:'coa-entrada' });
}
function descarregarControle(){
  if(ctrlFrame){
    ctrlFrame.src = 'about:blank';
    ctrlFrame.remove();
  }
  ctrlFrame = null;
  ctrlCarregado = false;
  ctrlVista = 'pendencias';
}
document.getElementById('sb-fazenda').addEventListener('change', enviarFazendaControle);
window.addEventListener('message', ev=>{
  if(ev.origin !== location.origin) return;
  if(!ctrlFrame || ev.source !== ctrlFrame.contentWindow) return;
  const d = ev.data;
  if(!d || typeof d !== 'object' || d.tipo !== 'controle-rota') return;
  if(CTRL_VISTAS.includes(d.vista)){ ctrlVista = d.vista; destacarBotaoCtrl(); }
  // unidade escolhida no módulo → seletor do menu lateral (e o resto do COA WEB, como numa troca manual)
  if(typeof d.coaFazenda === 'number'){
    const el = document.getElementById('sb-fazenda');
    if(el && el.value !== String(d.coaFazenda) && [...el.options].some(o=>o.value===String(d.coaFazenda))){
      el.value = String(d.coaFazenda);
      el.dispatchEvent(new Event('change'));
    }
  }
});

/* =====================================================================
   LOCKS SAT — monitoramento de cintilação num iframe da mesma origem
   (sat/index.html?embed=1#<rota>; a sessão do Supabase é a mesma do COA WEB)
   O iframe é criado DEPOIS DO LOGIN, escondido: o vigia do módulo roda o tempo
   todo e os avisos aparecem em qualquer tela. Entrar na categoria só o mostra.
   - módulo → COA: { tipo:'sat-rota', rota, titulo }
                   { tipo:'sat-alerta', id, titulo, texto, severidade:'aviso'|'critico' }
                   { tipo:'sat-resumo', texto }
   Só aceita mensagens da mesma origem vindas do próprio iframe.
===================================================================== */
const SAT_ROTAS = ['/hoje','/mapa','/alertas'];
const SAT_MAX_AVISOS = 3;
const SAT_DURACAO_AVISO_MS = 8000;
function urlSat(rota){
  return 'sat/index.html?embed=1#' + rota;
}
function destacarBotaoSat(){
  document.querySelectorAll('#nav-sat .nav-btn').forEach(b=>b.classList.toggle('active', b.dataset.sat===satRotaAtual));
}
function criarSatFrame(rota){
  const frame = document.createElement('iframe');
  frame.id = 'sat-frame';
  frame.title = 'Locks SAT';
  frame.addEventListener('load', ()=>{
    if(frame !== satFrame) return;
    satCarregado = true;
  });
  frame.src = urlSat(rota);
  satFrame = frame;
  satCarregado = false;
  document.querySelector('.page[data-page="sat"]').appendChild(frame);
}
// o iframe está mostrando o módulo em modo embutido? (sat/, sat/index.html, ?embed=1)
function iframeNoModuloSat(loc){
  const pasta = new URL('sat/', location.href).pathname.replace(/\/$/, '');
  return loc.pathname.replace(/\/(index\.html)?$/, '') === pasta
    && new URLSearchParams(loc.search).get('embed') === '1';
}
// trocar de botão só muda o hash do iframe (o módulo, e o vigia dele, não recarregam)
function navegarSat(rota){
  let loc = null;
  try{ loc = satFrame.contentWindow.location; if(!iframeNoModuloSat(loc)) loc = null; }catch(e){ loc = null; }
  if(satCarregado && loc){
    loc.hash = rota;
  } else {
    satCarregado = false;
    satFrame.src = urlSat(rota);
  }
}
function irParaSat(rota){
  if(rota && SAT_ROTAS.includes(rota)){
    // rota nova: título provisório (o do botão) até o módulo responder. Na mesma rota o módulo não
    // avisa de novo, então o título que ele já mandou fica.
    if(rota !== satRotaAtual || !satTitulo){
      const botao = document.querySelector('#nav-sat .nav-btn[data-sat="' + rota + '"]');
      satTitulo = botao ? botao.textContent.trim() : null;
    }
    satRotaAtual = rota;
  }
  irPara('sat');
  if(!satFrame) criarSatFrame(satRotaAtual);
  else if(rota) navegarSat(satRotaAtual);
  destacarBotaoSat();
}
function entrarSat(rota){
  if(!podeCategoria('sat')){ mostrarCategoriaScreen(); return; }
  categoriaAtual = 'sat';
  document.getElementById('nav-algodao').style.display = 'none';
  document.getElementById('nav-mecanizadas').style.display = 'none';
  document.getElementById('nav-administracao').style.display = 'none';
  document.getElementById('nav-mapas').style.display = 'none';
  document.getElementById('nav-acompanhamento').style.display = 'none';
  document.getElementById('nav-sat').style.display = '';
  document.getElementById('nav-previsao').style.display = 'none';
  document.getElementById('nav-validacao').style.display = 'none';
  document.getElementById('nav-controle').style.display = 'none';
  document.getElementById('nav-chuva').style.display = 'none';
  document.getElementById('nav-rastreamento').style.display = 'none';
  document.getElementById('categoria-screen').style.display = 'none';
  document.getElementById('app-shell').style.display = '';
  irParaSat(typeof rota === 'string' ? rota : null); // sem rota: mantém o módulo onde estava
}
// ao sair: descarrega o módulo (para o vigia) e limpa avisos e estado do card
function descarregarSat(){
  if(satFrame){
    satFrame.src = 'about:blank';
    satFrame.remove();
  }
  satFrame = null;
  satCarregado = false;
  satRotaAtual = SAT_ROTA_INICIAL;
  satTitulo = null;
  document.getElementById('sat-avisos').replaceChildren();
  document.getElementById('sat-resumo').textContent = '';
}
// aoTocar: o que o toque no aviso faz; sem ele, abre os alertas do Locks SAT (o aviso de falha de leitura do
// banco, em avisarFalhaDeCarga, usa esta mesma caixa e passa o dele)
function mostrarAvisoSat(d, aoTocar){
  const caixa = document.getElementById('sat-avisos');
  if([...caixa.children].some(el=>el.dataset.id===d.id)) return;
  const el = document.createElement('div');
  el.className = 'sat-aviso' + (d.severidade==='critico' ? ' critico' : '');
  el.dataset.id = d.id;
  el.setAttribute('role','alert');
  const corpo = document.createElement('button');
  corpo.type = 'button';
  corpo.className = 'sat-aviso-corpo';
  const titulo = document.createElement('strong');
  titulo.textContent = d.titulo;
  const texto = document.createElement('span');
  texto.textContent = d.texto;
  corpo.append(titulo, texto);
  const fechar = document.createElement('button');
  fechar.type = 'button';
  fechar.className = 'sat-aviso-fechar';
  fechar.setAttribute('aria-label','Fechar aviso');
  fechar.textContent = '×';
  const relogio = setTimeout(()=>el.remove(), SAT_DURACAO_AVISO_MS);
  const remover = ()=>{ clearTimeout(relogio); el.remove(); };
  corpo.addEventListener('click', ()=>{ remover(); if(aoTocar) aoTocar(); else entrarSat('/alertas'); });
  fechar.addEventListener('click', remover);
  el.append(corpo, fechar);
  caixa.appendChild(el);
  // passou do limite: sai primeiro o aviso (não crítico) mais antigo; só críticos, o mais antigo.
  // (com 3 críticos na tela, um aviso novo não entra — ele continua em Locks SAT › Alertas)
  while(caixa.children.length > SAT_MAX_AVISOS){
    ([...caixa.children].find(x=>!x.classList.contains('critico')) || caixa.firstElementChild).remove();
  }
}
const textoCurto = (v, max)=> typeof v === 'string' && v.length > 0 && v.length <= max;
window.addEventListener('message', ev=>{
  if(ev.origin !== location.origin) return;
  if(!satFrame || ev.source !== satFrame.contentWindow) return;
  const d = ev.data;
  if(!d || typeof d !== 'object') return;
  if(d.tipo === 'sat-rota' && SAT_ROTAS.includes(d.rota)){
    satRotaAtual = d.rota;
    satTitulo = textoCurto(d.titulo, 80) ? d.titulo : null;
    destacarBotaoSat();
    atualizarCabecalhoPagina();
  } else if(d.tipo === 'sat-alerta' && textoCurto(d.id, 200) && textoCurto(d.titulo, 120) && textoCurto(d.texto, 600)){
    mostrarAvisoSat(d);
  } else if(d.tipo === 'sat-resumo' && typeof d.texto === 'string' && d.texto.length <= 120){
    document.getElementById('sat-resumo').textContent = d.texto;
  }
});

/* =====================================================================
   LOGIN / LOGOUT — Supabase Auth
===================================================================== */
function aplicarPermissoesNav(){
  const isAdmin = !!(sessao && sessao.perfil==='admin');
  document.querySelectorAll('.admin-only').forEach(el=>{ el.style.display = isAdmin ? '' : 'none'; });
  // telas em validação, só para o ADMINISTRADOR+ (hoje: a Revista do Operacional)
  const isSuper = !!(sessao && sessao.super);
  document.querySelectorAll('.super-only').forEach(el=>{ el.style.display = isSuper ? '' : 'none'; });
}
function atualizarUsuarioLogado(){
  if(!sessao) return;
  const el = document.getElementById('usuario-logado');
  const badgeClass = sessao.perfil==='admin' ? '' : 'colab';
  el.innerHTML = `<b>${escHtml(sessao.nome)}</b><span class="perfil-badge ${badgeClass}">${nomeDoPerfil(sessao.perfil, sessao.super)}</span>`;
}

/* Aviso de que a leitura do banco falhou, no mesmo canto dos avisos do Locks SAT. Um só por vez (mesmo id);
   tocar nele tenta ler de novo. */
function avisarFalhaDeCarga(){
  mostrarAvisoSat({
    id: 'coa-carga-falhou', severidade: 'critico',
    titulo: 'Não foi possível atualizar os dados',
    texto: 'O banco não respondeu. A tela segue com o que já estava carregado e pode estar desatualizada. Toque aqui para tentar de novo.'
  }, ()=>{ recarregarTudoDoSupabase(); });
}

/* ---- carrega tudo do Supabase (fazendas/variedades/safras/talhões já
       filtrados pela segurança do banco; perfis só se for admin).
       Consulta que falha (rede, sessão) não troca a lista boa por uma vazia: fica o que já
       estava carregado e a pessoa é avisada. Devolve true se tudo foi lido. ---- */
async function recarregarTudoDoSupabase(){
  let fz, vr, sf, th;
  try{
    [fz, vr, sf, th] = await Promise.all([
      sb.from('fazendas').select('*').order('nome'),
      sb.from('variedades').select('*').order('nome'),
      sb.from('safras').select('*').order('id'),
      sb.from('talhoes').select('*').order('talhao')
    ]);
  }catch(e){ fz = vr = sf = th = { data:null, error: e || { message:'falha na consulta' } }; }
  if(!fz.error) state.fazendas = fz.data || [];
  if(!vr.error) state.variedades = vr.data || [];
  if(!sf.error) state.safras = sf.data || [];
  if(!th.error) state.talhoes = (th.data || []).map(talhaoDoBanco);
  let falhou = !!(fz.error || vr.error || sf.error || th.error);

  if(sessao && sessao.perfil==='admin'){
    const [pf, uf, uc, ce, vp, sp, tp] = await Promise.all([
      sb.from('perfis').select('*'),
      sb.from('usuario_fazendas').select('*'),
      sb.from('usuario_categorias').select('*'),
      sb.from('controle_equipes').select('usuario_id,unidade,equipe'),
      sb.from('valid_pims').select('unidade,coordenadores').order('unidade'),
      sb.from('senha_provisoria').select('usuario_id'),
      sb.rpc('admin_tem_senha_padrao')
    ]);
    // falha passageira (rede, servidor) numa destas tabelas não quer dizer "script ainda não rodado": conta como
    // falha de carga (fica a lista que já estava) em vez de trocar a tela para o modo antigo e pedir o script
    const passageira = r => !!r.error && !erroTabelaInexistente(r.error);
    if(passageira(sp) || passageira(ce) || passageira(uc)) falhou = true;
    // erro = script 0011 ainda não rodado: o site segue com o "redefinir senha" antigo
    if(!passageira(sp)){
      state.senhaPadraoDisponivel = !sp.error && !tp.error;
      state.temSenhaPadrao = !tp.error && tp.data === true;
    }
    const comSenhaProvisoria = new Set(sp.error ? [] : (sp.data || []).map(l=>l.usuario_id));
    // erro = tabela ainda não criada (script 0010): o perfil Coordenador avisa em vez de gravar
    if(!passageira(ce)) state.equipesDisponiveis = !ce.error;
    const equipesDosUsuarios = ce.error ? [] : (ce.data || []);
    state.equipesPims = vp.error ? [] : (vp.data || []).map(l=>({
      unidade: l.unidade,
      equipes: [...new Set((Array.isArray(l.coordenadores) ? l.coordenadores : []).map(c=>c && c.eq).filter(Boolean))]
    })).filter(l=>l.equipes.length);
    const perfis = pf.data || [];
    const permissoes = uf.data || [];
    // erro na consulta (tabela ainda não criada no banco) = sem controle por categoria: todos veem todas
    if(!passageira(uc)) state.categoriasDisponiveis = !uc.error;
    const permCategorias = uc.error ? [] : (uc.data || []);
    // sem os perfis ou sem as fazendas de cada usuário não dá para montar a lista: fica a que já estava
    if(pf.error || uf.error) falhou = true;
    else state.usuarios = perfis.map(p=>({
      id: p.id, nome: p.nome, perfil: p.perfil, email: p.email,
      super: !!p.super, todasFazendas: p.todas_fazendas !== false,
      fazendasPermitidas: permissoes.filter(u=>u.usuario_id===p.id).map(u=>u.fazenda_id),
      categoriasPermitidas: uc.error ? null : permCategorias.filter(u=>u.usuario_id===p.id).map(u=>u.categoria),
      equipes: equipesDosUsuarios.filter(e=>e.usuario_id===p.id).map(e=>({ unidade: e.unidade, equipe: e.equipe })),
      senhaProvisoria: comSenhaProvisoria.has(p.id)
    }));
  } else {
    state.usuarios = [];
  }
  await carregarContatosWhatsapp(falhou); // com a leitura falhando, os contatos que já estavam na tela também ficam
  renderTudo();
  if(falhou && sessao) avisarFalhaDeCarga();
  return !falhou;
}

/* Mudança no banco avisada em tempo real: recarrega uma vez só depois de 400 ms sem novos avisos (uma gravação em lote
   manda um aviso por linha) e nunca enquanto a pessoa digita num campo de uma página da casca, porque a recarga redesenha
   as tabelas e apagava a edição em curso. Espera o campo perder o foco, por até um minuto. */
let recargaAgendada = null;
function recarregarPorMudanca(){
  clearTimeout(recargaAgendada);
  let tentativas = 0;
  const tentar = ()=>{
    const a = document.activeElement;
    const digitando = a && ((a.tagName === 'INPUT' && !/^(checkbox|radio|button|submit|file)$/.test(a.type)) || a.tagName === 'TEXTAREA') && a.closest('.page.active');
    if(digitando && ++tentativas < 40){ recargaAgendada = setTimeout(tentar, 1500); return; }
    recarregarTudoDoSupabase();
    carregarCategoriasDoUsuario().then(aplicarCategoriasDoUsuario);
  };
  recargaAgendada = setTimeout(tentar, 400);
}
/* o banco respondeu que a tabela não existe (script ainda não rodado)? Qualquer outro erro NÃO é isso. */
function erroTabelaInexistente(error){
  return !!error && (error.code === 'PGRST205' || error.code === '42P01'
    || /could not find the table|relation .* does not exist/i.test(error.message || ''));
}
/* categorias liberadas para quem está logado.
   - tabela ainda não criada no banco = null = todas: o site segue como era antes desta tabela;
   - qualquer outro erro (rede, sessão vencida, banco fora): NÃO libera nada. Se já havia uma lista conhecida,
     um erro passageiro não a apaga; sem lista anterior fica "nenhuma" e a tela avisa para recarregar. */
async function carregarCategoriasDoUsuario(){
  if(!sessao){ categoriasDoUsuario = []; categoriasFalhou = false; return; }
  const id = sessao.id;
  let data = null, error = null;
  try{ ({ data, error } = await sb.from('usuario_categorias').select('categoria').eq('usuario_id', id)); }
  catch(e){ error = e || { message: 'falha na consulta' }; }
  if(!sessao || sessao.id !== id) return; // saiu (ou trocou de usuário) durante a consulta
  if(!error){ categoriasDoUsuario = (data || []).map(l=>l.categoria); categoriasFalhou = false; }
  else if(erroTabelaInexistente(error)){ categoriasDoUsuario = null; categoriasFalhou = false; }
  else if(!Array.isArray(categoriasDoUsuario) || !categoriasDoUsuario.length){ categoriasDoUsuario = []; categoriasFalhou = true; }
}
/* depois de recarregar as categorias: fecha o que deixou de ser permitido */
function aplicarCategoriasDoUsuario(){
  if(!sessao) return;
  if(!podeCategoria('sat')){ if(satFrame) descarregarSat(); }
  else if(!satFrame && !location.hostname.endsWith('github.io')) criarSatFrame(SAT_ROTA_INICIAL);
  // categoria Rastreamento retirada: o módulo fecha já (e com ele a conexão com o servidor do Tracker)
  if(!podeCategoria('rastreamento') && rastreamentoFrame) descarregarRastreamento();
  const naTelaDeCategorias = document.getElementById('categoria-screen').style.display !== 'none';
  if(naTelaDeCategorias) atualizarCartoesDaCategoria();
  else if(categoriaAtual && CATEGORIAS.some(c=>c.chave===categoriaAtual) && !podeCategoria(categoriaAtual)) mostrarCategoriaScreen();
  if(sessao.perfil === 'admin') renderUsuarios(); // as caixas de categoria do formulário dependem da lista dele
}

let canalRealtime = null;
function configurarRealtime(){
  if(canalRealtime) return;
  canalRealtime = sb.channel('coa-web-mudancas');
  ['talhoes','fazendas','variedades','safras','perfis','usuario_fazendas','usuario_categorias'].forEach(tabela=>{
    canalRealtime.on('postgres_changes', {event:'*', schema:'public', table:tabela}, recarregarPorMudanca);
  });
  canalRealtime.subscribe();
}

async function carregarSessaoEDados(){
  const { data:{ user } } = await sb.auth.getUser();
  if(!user){ mostrarTelaLogin(); return; }

  const { data: perfil, error: perfilErr } = await sb.from('perfis').select('*').eq('id', user.id).single();
  // PGRST116 = a consulta não achou a linha: aí sim o usuário não tem perfil. Qualquer outro erro (rede, servidor fora do ar)
  // é falha de leitura: avisa e NÃO encerra a sessão (o Sair encerra a pessoa em todos os aparelhos).
  if(perfilErr && perfilErr.code !== 'PGRST116'){
    mostrarTelaLogin();
    document.getElementById('login-erro').textContent = 'Não foi possível ler o seu cadastro agora (falha de conexão ou do servidor). Recarregue a página em instantes.';
    return;
  }
  if(perfilErr || !perfil){
    document.getElementById('login-erro').textContent = 'Seu usuário ainda não tem perfil configurado. Fale com o administrador.';
    coaLoader.esconder();
    await sb.auth.signOut();
    return;
  }
  // as colunas super/todas_fazendas só existem depois do script 0002; sem elas todo administrador vale como super
  const temAdminMais = 'super' in perfil;
  state.adminMaisDisponivel = temAdminMais;
  sessao = {
    id: user.id, email: user.email, nome: perfil.nome, perfil: perfil.perfil,
    super: temAdminMais ? !!perfil.super : perfil.perfil === 'admin',
    todasFazendas: perfil.todas_fazendas !== false,
    novidadesVistas: Array.isArray(user.user_metadata && user.user_metadata.novidades_vistas) ? user.user_metadata.novidades_vistas : []
  };
  // senha provisória (usuário novo, ou senha voltada para a padrão): só continua depois de criar a definitiva.
  // Erro na consulta = script 0011 ainda não rodado: segue como antes.
  const provisoria = await sb.from('senha_provisoria').select('usuario_id').eq('usuario_id', user.id).maybeSingle();
  sessao.trocarSenha = !provisoria.error && !!provisoria.data;

  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('login-senha').value = '';
  iniciarUso();

  categoriasDoUsuario = []; categoriasFalhou = false; // sem lista de uma sessão anterior; nada liberado até a consulta responder
  await carregarCategoriasDoUsuario();
  await recarregarTudoDoSupabase();
  configurarRealtime();
  // Locks SAT em segundo plano: o vigia de cintilação começa já, em qualquer categoria — só para quem
  // tem a categoria, e só onde existe a ponte /api/gnss (na cópia do GitHub Pages não há função)
  if(!satFrame && podeCategoria('sat') && !location.hostname.endsWith('github.io')) criarSatFrame(SAT_ROTA_INICIAL);
  mostrarCategoriaScreen();
  if(sessao.trocarSenha) abrirTrocaDeSenha();
  else mostrarNovidade();
}

/* Aviso de novidade: uma vez por usuário, para quem tem alguma das categorias da novidade. O "já vi" fica na conta
   (user_metadata.novidades_vistas do Supabase Auth: vale em qualquer computador, celular ou navegador, e sobrevive ao
   navegador que apaga os dados ao fechar) e, de reserva, neste navegador. Só marca aviso visto: nenhuma permissão lê isso.
   Para anunciar outra, troque NOVIDADE.chave (quem já viu a anterior vê a nova) e o texto do #dlg-novidade. */
const NOVIDADE = { chave: 'atualizar-no-clique-2026-10', categorias: ['acompanhamento', 'mapas', 'validacao', 'controle', 'chuva'] };
function chaveNovidade(){ return 'coa.novidade.' + NOVIDADE.chave + '.' + (sessao ? sessao.id : ''); }
function novidadeVistaNaConta(){ return !!sessao && sessao.novidadesVistas.includes(NOVIDADE.chave); }
function gravarNovidadeNaConta(){
  if(!sessao || novidadeVistaNaConta()) return;
  const vistas = sessao.novidadesVistas.concat(NOVIDADE.chave).slice(-20); // as últimas 20 bastam
  sessao.novidadesVistas = vistas;
  sb.auth.updateUser({ data: { novidades_vistas: vistas } })
    .then(r=>{ if(r.error) console.warn('Aviso de novidade: não gravou na conta', r.error.message); })
    .catch(()=>{ /* sem rede: este navegador guarda e a próxima entrada tenta de novo */ });
}
function mostrarNovidade(){
  const dlg = document.getElementById('dlg-novidade');
  if(!sessao || !dlg || dlg.open || !NOVIDADE.categorias.some(podeCategoria)) return;
  if(novidadeVistaNaConta()) return;
  let vistaAqui = false;
  try{ vistaAqui = !!localStorage.getItem(chaveNovidade()); }catch(e){ /* sem armazenamento: vale a conta */ }
  if(vistaAqui){ gravarNovidadeNaConta(); return; } // viu antes de a conta guardar: passa para a conta
  dlg.showModal();
}
document.getElementById('dlg-novidade').addEventListener('close', ()=>{
  try{ localStorage.setItem(chaveNovidade(), new Date().toISOString()); }catch(e){ /* sem armazenamento */ }
  gravarNovidadeNaConta();
});

function mostrarTelaLogin(){
  coaLoader.esconder();
  fecharTrocaDeSenha(); // a janela da senha definitiva não fica por cima da tela de entrada
  document.getElementById('app-shell').style.display = 'none';
  document.getElementById('categoria-screen').style.display = 'none';
  document.getElementById('login-screen').style.display = ''; // a grade (painel + formulário) vem do CSS
}

/* Fundo da tela de categorias: a fazenda (curvas de nível e talhões) é fixa; a cena animada é sorteada a cada
   abertura e nunca repete a anterior. Coordenadas inventadas, numa tela de 1440×900 que se ajusta à janela. */
const FUNDO_CENAS = ['aplicacao', 'curvas', 'plantio', 'colheita', 'chuva'];
function montarFundoCategorias(){
  const svg = document.getElementById('categoria-fundo');
  if(!svg) return;
  const f = n=>Math.round(n*10)/10;
  const pt = (a,b,t)=>[a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t];
  // talhões (quadriláteros: noroeste, nordeste, sudeste, sudoeste)
  const T = [
    [[960,620],[1130,585],[1165,700],[995,735]], [[1130,585],[1300,548],[1335,660],[1165,700]],
    [[995,735],[1165,700],[1195,810],[1025,845]], [[1165,700],[1335,660],[1365,770],[1195,810]],
    [[1300,548],[1440,520],[1470,640],[1335,660]], [[1025,845],[1195,810],[1220,900],[1050,930]],
  ];
  let curvas = '';
  for(let k=0;k<10;k++){
    const pts = [];
    for(let x=-80;x<1560;x+=40) pts.push(x+' '+Math.round(230+k*58+70*Math.sin(x/310+k*.55)+28*Math.sin(x/130-k*.9)));
    curvas += '<path d="M'+pts.join('L')+'"/>';
  }
  const poligonos = T.map(q=>'<polygon points="'+q.map(p=>p.join(' ')).join(' ')+'"/>').join('');
  // linhas paralelas de um lado ao outro do talhão (n faixas), em zigue-zague ou soltas
  const faixas = (q,n)=>{ const r=[]; for(let i=0;i<n;i++){ const t=(i+.5)/n; r.push([pt(q[0],q[3],t), pt(q[1],q[2],t)]); } return r; };
  const caixa = q=>{ const xs=q.map(p=>p[0]), ys=q.map(p=>p[1]); return {x:Math.min(...xs), y:Math.min(...ys), w:Math.max(...xs)-Math.min(...xs), h:Math.max(...ys)-Math.min(...ys)}; };

  const anterior = (()=>{ try{ return sessionStorage.getItem('coa.fundoCena'); }catch(e){ return null; } })();
  const opcoes = FUNDO_CENAS.filter(c=>c!==anterior);
  const cena = opcoes[Math.floor(Math.random()*opcoes.length)];
  try{ sessionStorage.setItem('coa.fundoCena', cena); }catch(e){ /* sem armazenamento: só não evita repetir */ }

  let camada = '';
  if(cena === 'aplicacao'){
    const pts = []; faixas(T[1], 10).forEach((l,i)=>{ const [a,b] = i%2 ? [l[1],l[0]] : l; pts.push(f(a[0])+' '+f(a[1]), f(b[0])+' '+f(b[1])); });
    camada = '<path class="cat-trilha" d="M'+pts.join('L')+'"/>';
  } else if(cena === 'curvas'){
    // anéis do talhão 1: a borda amostrada em 28 pontos e encolhida para o centro, com uma ondulação leve
    const q = T[1], c = [(q[0][0]+q[1][0]+q[2][0]+q[3][0])/4, (q[0][1]+q[1][1]+q[2][1]+q[3][1])/4];
    for(let k=0;k<5;k++){
      const esc = .86 - k*.17, pts = [];
      for(let i=0;i<28;i++){
        const u = i/28*4, lado = Math.floor(u), t = u-lado, b = pt(q[lado], q[(lado+1)%4], t);
        const ond = 1 + .07*Math.sin(i/28*Math.PI*2*3 + k*1.3);
        pts.push(f(c[0]+(b[0]-c[0])*esc*ond)+' '+f(c[1]+(b[1]-c[1])*esc*ond));
      }
      camada += '<path class="cat-nivel" style="--i:'+k+'" d="M'+pts.join('L')+'Z"/>';
    }
  } else if(cena === 'plantio'){
    camada = faixas(T[3], 14).map((l,i)=>'<line class="cat-plantio" style="--i:'+i+'" x1="'+f(l[0][0])+'" y1="'+f(l[0][1])+'" x2="'+f(l[1][0])+'" y2="'+f(l[1][1])+'"/>').join('');
  } else if(cena === 'colheita'){
    const q = T[3], b = caixa(q), meio = b.y + b.h/2;
    camada = '<clipPath id="cat-clip"><polygon points="'+q.map(p=>p.join(' ')).join(' ')+'"/></clipPath>'
      + '<g clip-path="url(#cat-clip)"><rect class="cat-colhido" x="'+b.x+'" y="'+b.y+'" width="'+b.w+'" height="'+b.h+'"/>'
      + '<line class="cat-frente" style="--w:'+b.w+'px" x1="'+b.x+'" y1="'+b.y+'" x2="'+b.x+'" y2="'+(b.y+b.h)+'"/></g>'
      + '<circle class="cat-maquina" style="--w:'+b.w+'px" cx="'+b.x+'" cy="'+f(meio)+'" r="4"/>';
  } else {
    for(let i=0;i<46;i++){
      const x = 880 + Math.random()*560, y = 420 + Math.random()*420;
      camada += '<line class="cat-gota" style="--d:'+(1.5+Math.random()*1.2).toFixed(2)+'s;--a:-'+(Math.random()*2.7).toFixed(2)+'s" x1="'+f(x)+'" y1="'+f(y)+'" x2="'+f(x-5)+'" y2="'+f(y+20)+'"/>';
    }
  }
  // estações (pluviômetros/bases) fora dos talhões animados e longe do topo (o desenho cresce com a tela:
  // um ponto perto do canto de cima caía sobre o nome do usuário e o botão Sair)
  const estacoes = [[1095,772,0],[380,705,1.4],[700,640,2.7]].map(e=>
    '<circle class="cat-pulso" cx="'+e[0]+'" cy="'+e[1]+'" r="4" style="animation-delay:'+e[2]+'s"/><circle class="cat-ponto" cx="'+e[0]+'" cy="'+e[1]+'" r="3"/>').join('');
  svg.setAttribute('class', 'categoria-fundo cat-'+cena);
  svg.innerHTML = '<defs><radialGradient id="cat-luz" cx="18%" cy="12%" r="70%"><stop offset="0" stop-color="#1A5A50" stop-opacity=".55"/><stop offset="1" stop-color="#103632" stop-opacity="0"/></radialGradient></defs>'
    + '<rect width="1440" height="900" fill="url(#cat-luz)"/><g class="cat-curvas">'+curvas+'</g><g class="cat-talhoes">'+poligonos+'</g>'
    + camada + '<g class="cat-estacoes">'+estacoes+'</g>';
}
/* ---------- boas-vindas da tela inicial: saudação pela hora do dia e uma curiosidade ---------- */
const SAUDACOES = {
  manha: { cumprimento: 'Bom dia', mensagens: [
    'Que a operação de hoje comece bem.',
    'Um bom começo de turno para você.',
    'Dia novo no campo. Bom trabalho.',
    'Hora de ver como a noite deixou a operação.',
    'Café tomado, máquinas no campo. Bom trabalho.',
    'Que o tempo ajude e o dia renda.'
  ]},
  tarde: { cumprimento: 'Boa tarde', mensagens: [
    'Como está o andamento do dia?',
    'Boa continuação de turno.',
    'Metade do dia feita. Boa reta da tarde.',
    'Hora boa para conferir as metas do dia.',
    'Que a tarde renda no campo.',
    'Seguimos de olho na operação.'
  ]},
  noite: { cumprimento: 'Boa noite', mensagens: [
    'Bom turno da noite.',
    'A operação não para. Obrigado por estar de olho.',
    'Fechando o dia? Confira o andamento antes de sair.',
    'Que a noite seja tranquila no campo.',
    'Turno da noite também faz a safra.',
    'Bom descanso quando o turno acabar.'
  ]}
};
// manhã: das 5h ao meio-dia; tarde: até as 18h; o resto é noite (hora do aparelho de quem está usando)
function periodoDoDia(agora){
  const h = agora.getHours();
  return h >= 5 && h < 12 ? 'manha' : (h >= 12 && h < 18 ? 'tarde' : 'noite');
}
/* Primeiro nome para a saudação. O nome do perfil pode ser "Bruno Moraes", "BRUNO" ou o começo do e-mail
   ("bruno.moraes"): fica só o primeiro pedaço, com a inicial maiúscula. */
function primeiroNome(nome){
  const p = String(nome == null ? '' : nome).trim().split(/[\s._-]+/)[0] || '';
  if(!p) return '';
  const resto = (p === p.toLocaleUpperCase('pt-BR') || p === p.toLocaleLowerCase('pt-BR')) ? p.slice(1).toLocaleLowerCase('pt-BR') : p.slice(1);
  return p.charAt(0).toLocaleUpperCase('pt-BR') + resto;
}
const TEMAS_CURIOSIDADE = {
  precisao: 'Agricultura de precisão', digital: 'Agricultura digital', centros: 'Centros de operações',
  brasil: 'Brasil', campo: 'No campo'
};
/* A próxima curiosidade de uma fila embaralhada, guardada neste navegador: a pessoa vê todas antes de alguma
   repetir. Sem armazenamento (modo privado), ou com a lista trocada por outra de tamanho diferente, sorteia de novo. */
function proximaCuriosidade(){
  const lista = Array.isArray(window.COA_CURIOSIDADES) ? window.COA_CURIOSIDADES : [];
  if(!lista.length) return null;
  const CHAVE = 'coa.curiosidades.fila';
  let fila = [];
  try{ fila = JSON.parse(localStorage.getItem(CHAVE) || '[]'); }catch(e){ fila = []; }
  fila = Array.isArray(fila) ? fila.filter(i=>Number.isInteger(i) && i >= 0 && i < lista.length) : [];
  if(!fila.length){
    fila = lista.map((_, i)=>i);
    for(let i = fila.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [fila[i], fila[j]] = [fila[j], fila[i]];
    }
  }
  const escolhida = lista[fila.shift()];
  try{ localStorage.setItem(CHAVE, JSON.stringify(fila)); }catch(e){ /* sem armazenamento */ }
  return escolhida;
}
function mostrarCuriosidade(){
  const caixa = document.getElementById('categoria-curiosidade');
  const c = proximaCuriosidade();
  if(!c || !c.texto){ caixa.style.display = 'none'; return; }
  document.getElementById('categoria-curiosidade-tema').textContent = TEMAS_CURIOSIDADE[c.tema] || '';
  document.getElementById('categoria-curiosidade-texto').textContent = c.texto;
  caixa.style.display = '';
}
function mostrarBoasVindas(){
  const s = SAUDACOES[periodoDoDia(new Date())];
  const nome = sessao ? primeiroNome(sessao.nome) : '';
  // o nome em destaque (âmbar), como o "Olá, Bruno." do Locks AgTech; texto montado sem innerHTML
  const saudacao = document.getElementById('categoria-saudacao');
  saudacao.textContent = nome ? `${s.cumprimento}, ` : s.cumprimento;
  if(nome){ const em = document.createElement('em'); em.textContent = nome + '.'; saudacao.appendChild(em); }
  document.getElementById('categoria-saudacao-msg').textContent = s.mensagens[Math.floor(Math.random() * s.mensagens.length)];
  mostrarCuriosidade();
}
function mostrarCategoriaScreen(){
  categoriaAtual = null; // na tela inicial não há módulo aberto: o tempo aqui não conta para o último módulo (Aderência)
  coaLoader.esconder();
  document.getElementById('app-shell').style.display = 'none';
  document.getElementById('categoria-screen').style.display = 'flex';
  montarFundoCategorias();
  mostrarBoasVindas();
  atualizarCartoesDaCategoria();
}
/* Só o que depende das permissões: quais cartões aparecem, o aviso de "nenhuma categoria" e o nome de quem entrou.
   É o que se refaz quando o banco avisa uma mudança (a saudação, o "Você sabia?" e o fundo ficam como estão). */
function atualizarCartoesDaCategoria(){
  const cardAdministracao = document.getElementById('card-administracao');
  if(cardAdministracao) cardAdministracao.style.display = sessao && sessao.perfil==='admin' ? '' : 'none';
  const cardAderencia = document.getElementById('card-aderencia');
  if(cardAderencia) cardAderencia.style.display = sessao && sessao.perfil==='admin' ? '' : 'none';
  document.getElementById('nav-aderencia').style.display = 'none';
  // só os cards das categorias liberadas para o usuário
  CATEGORIAS.forEach(c=>{
    const card = document.getElementById(c.card);
    if(card) card.style.display = podeCategoria(c.chave) ? '' : 'none';
  });
  const nenhumaCategoria = !!sessao && !CATEGORIAS.some(c=>podeCategoria(c.chave));
  const semCategoria = nenhumaCategoria && (sessao.perfil !== 'admin' || categoriasFalhou);
  const avisoVazia = document.getElementById('categoria-vazia');
  avisoVazia.textContent = categoriasFalhou
    ? 'Não foi possível conferir as categorias liberadas para o seu usuário. Verifique a conexão e recarregue a página.'
    : 'Nenhuma categoria liberada para o seu usuário. Fale com o administrador.';
  avisoVazia.style.display = semCategoria ? '' : 'none';
  if(sessao){
    document.getElementById('categoria-usuario-logado').textContent = sessao.nome;
  }
}
function entrarAlgodao(){
  if(!podeCategoria('algodao')){ mostrarCategoriaScreen(); return; }
  categoriaAtual = 'algodao';
  document.getElementById('nav-algodao').style.display = '';
  document.getElementById('nav-mecanizadas').style.display = 'none';
  document.getElementById('nav-administracao').style.display = 'none';
  document.getElementById('nav-mapas').style.display = 'none';
  document.getElementById('nav-acompanhamento').style.display = 'none';
  document.getElementById('nav-sat').style.display = 'none';
  document.getElementById('nav-previsao').style.display = 'none';
  document.getElementById('nav-validacao').style.display = 'none';
  document.getElementById('nav-controle').style.display = 'none';
  document.getElementById('nav-chuva').style.display = 'none';
  document.getElementById('nav-rastreamento').style.display = 'none';
  document.getElementById('categoria-screen').style.display = 'none';
  document.getElementById('app-shell').style.display = '';
  irPara('relatorio');
}
function entrarMecanizadas(){
  if(!podeCategoria('mecanizadas')){ mostrarCategoriaScreen(); return; }
  categoriaAtual = 'mecanizadas';
  document.getElementById('nav-algodao').style.display = 'none';
  document.getElementById('nav-mecanizadas').style.display = '';
  document.getElementById('nav-administracao').style.display = 'none';
  document.getElementById('nav-mapas').style.display = 'none';
  document.getElementById('nav-acompanhamento').style.display = 'none';
  document.getElementById('nav-sat').style.display = 'none';
  document.getElementById('nav-previsao').style.display = 'none';
  document.getElementById('nav-validacao').style.display = 'none';
  document.getElementById('nav-controle').style.display = 'none';
  document.getElementById('nav-chuva').style.display = 'none';
  document.getElementById('nav-rastreamento').style.display = 'none';
  document.getElementById('categoria-screen').style.display = 'none';
  document.getElementById('app-shell').style.display = '';
  irPara('importar-mecanizadas');
}
function entrarAdministracao(){
  if(!sessao || sessao.perfil!=='admin') return;
  categoriaAtual = 'administracao';
  document.getElementById('nav-algodao').style.display = 'none';
  document.getElementById('nav-mecanizadas').style.display = 'none';
  document.getElementById('nav-administracao').style.display = '';
  document.getElementById('nav-mapas').style.display = 'none';
  document.getElementById('nav-acompanhamento').style.display = 'none';
  document.getElementById('nav-sat').style.display = 'none';
  document.getElementById('nav-previsao').style.display = 'none';
  document.getElementById('nav-validacao').style.display = 'none';
  document.getElementById('nav-controle').style.display = 'none';
  document.getElementById('nav-chuva').style.display = 'none';
  document.getElementById('nav-rastreamento').style.display = 'none';
  document.getElementById('categoria-screen').style.display = 'none';
  document.getElementById('app-shell').style.display = '';
  irPara('usuarios');
}
function entrarMapas(){
  if(!podeCategoria('mapas')){ mostrarCategoriaScreen(); return; }
  categoriaAtual = 'mapas';
  document.getElementById('nav-algodao').style.display = 'none';
  document.getElementById('nav-mecanizadas').style.display = 'none';
  document.getElementById('nav-administracao').style.display = 'none';
  document.getElementById('nav-mapas').style.display = '';
  document.getElementById('nav-acompanhamento').style.display = 'none';
  document.getElementById('nav-sat').style.display = 'none';
  document.getElementById('nav-previsao').style.display = 'none';
  document.getElementById('nav-validacao').style.display = 'none';
  document.getElementById('nav-controle').style.display = 'none';
  document.getElementById('nav-chuva').style.display = 'none';
  document.getElementById('nav-rastreamento').style.display = 'none';
  document.getElementById('categoria-screen').style.display = 'none';
  document.getElementById('app-shell').style.display = '';
  irParaMapas(null); // 1ª entrada: cria o iframe na rota inicial; depois mantém o módulo onde estava
  enviarFazendaMapas();
}
document.getElementById('card-algodao').addEventListener('click', entrarAlgodao);
document.getElementById('card-mecanizadas').addEventListener('click', entrarMecanizadas);
document.getElementById('card-administracao').addEventListener('click', entrarAdministracao);
document.getElementById('card-mapas').addEventListener('click', entrarMapas);
document.getElementById('card-acompanhamento').addEventListener('click', entrarAcompanhamento);
document.getElementById('card-sat').addEventListener('click', ()=>entrarSat());
document.getElementById('card-previsao').addEventListener('click', entrarPrevisao);
document.getElementById('card-chuva').addEventListener('click', entrarChuva);
document.getElementById('card-validacao').addEventListener('click', entrarValidacao);
document.getElementById('card-controle').addEventListener('click', entrarControle);
document.getElementById('card-rastreamento').addEventListener('click', entrarRastreamento);
document.getElementById('btn-sair-categoria').addEventListener('click', sair);
document.getElementById('card-aderencia').addEventListener('click', entrarAderencia);
document.getElementById('btn-seguranca').addEventListener('click', ()=>document.getElementById('dlg-seguranca').showModal());
document.getElementById('btn-outra-curiosidade').addEventListener('click', mostrarCuriosidade);
['keydown', 'keyup'].forEach((tipo) => document.getElementById('login-senha').addEventListener(tipo, (e) => {
  if(typeof e.getModifierState !== 'function') return;
  document.getElementById('login-caps').hidden = !e.getModifierState('CapsLock');
}));
document.getElementById('login-senha').addEventListener('blur', () => { document.getElementById('login-caps').hidden = true; });

/**
 * A mensagem certa para cada falha do login. Senha errada e e-mail que não existe dão a MESMA resposta (não revela
 * quem tem cadastro); serviço fora do ar, cota estourada ou falta de internet NÃO aparecem como "senha incorreta"
 * (em 23/11/2026 o Supabase bloqueado por cota fez todo mundo achar que tinha errado a senha).
 */
function mensagemDoLogin(error){
  const st = Number(error && error.status) || 0;
  const msg = String((error && error.message) || '');
  const codigo = String((error && (error.code || error.error_code)) || '');
  if(/email not confirmed/i.test(msg) || codigo === 'email_not_confirmed'){
    return 'Este e-mail ainda não foi confirmado. Peça ao administrador do COA WEB para liberar o acesso.';
  }
  if(st === 429 || /rate limit|too many/i.test(msg)){
    return 'Muitas tentativas seguidas. Espere alguns minutos e tente de novo.';
  }
  if(codigo === 'invalid_credentials' || /invalid login credentials/i.test(msg)){
    return 'E-mail ou senha incorretos.';
  }
  if(st === 400 || st === 422){
    return 'Não foi possível entrar com esses dados. Confira o e-mail digitado e tente de novo.';
  }
  if(!navigator.onLine || st === 0 || /fetch|network|failed to/i.test(msg)){
    return 'Sem conexão com o COA WEB. Confira a internet e tente de novo.';
  }
  return 'O COA WEB está fora do ar no momento (o serviço não respondeu). Tente em alguns minutos ou avise o administrador.';
}

let entrando = false;
async function tentarLogin(){
  if(entrando) return; // Enter repetido não manda dois pedidos
  const email = document.getElementById('login-usuario').value.trim().toLowerCase();
  const senha = document.getElementById('login-senha').value;
  const erroEl = document.getElementById('login-erro');
  const btn = document.getElementById('btn-entrar');
  const texto = btn.querySelector('.btn-entrar-texto') || btn;
  if(!email || !senha){
    erroEl.textContent = 'Preencha e-mail e senha.';
    (email ? document.getElementById('login-senha') : document.getElementById('login-usuario')).focus();
    return;
  }
  erroEl.textContent = '';
  entrando = true;
  btn.disabled = true; btn.classList.add('carregando'); btn.setAttribute('aria-busy', 'true'); texto.textContent = 'Entrando…';
  let error = null;
  try { ({ error } = await sb.auth.signInWithPassword({ email, password: senha })); }
  catch(e){ error = { status: 0, message: String(e && e.message || e) }; }
  entrando = false;
  btn.disabled = false; btn.classList.remove('carregando'); btn.removeAttribute('aria-busy'); texto.textContent = 'Entrar na plataforma';
  if(error){
    erroEl.textContent = mensagemDoLogin(error);
    // o cartão balança de leve (como "não"): só com movimento liberado
    const card = document.querySelector('.login-card');
    if(card){ card.classList.remove('login-recusado'); void card.offsetWidth; card.classList.add('login-recusado'); }
    if(error.status === 400) { const campo = document.getElementById('login-senha'); campo.select(); campo.focus(); }
    return;
  }
  coaLoader.mostrar('Entrando');
  await carregarSessaoEDados();
  if(sessao && window.coaUso) window.coaUso.registrar('entrada', null);
}
async function sair(){
  coaLoader.mostrar('Saindo');
  descarregarMapas();
  descarregarAcomp();
  descarregarSat();
  descarregarPrevisao();
  descarregarChuva();
  descarregarValidacao();
  descarregarControle();
  descarregarRastreamento();
  descarregarAderencia();
  if(canalRealtime){ sb.removeChannel(canalRealtime); canalRealtime = null; }
  // o SIGNED_OUT (mais abaixo) já recarrega a página; se o servidor não respondeu (sem rede), a sessão guardada
  // neste navegador é apagada assim mesmo, para o "Sair" valer e a página não voltar logada
  let saiu = false;
  try{ const r = await sb.auth.signOut(); saiu = !r.error; }catch(e){ /* sem rede */ }
  if(!saiu) apagarSessaoLocal();
  sessao = null;
  categoriasDoUsuario = []; categoriasFalhou = false;
  // números de telefone não ficam na página (nem no formulário) esperando o próximo login
  limparFormContatoWpp();
  state.contatosWhatsapp = []; state.whatsappEstado = null;
  renderContatosWhatsapp();
  document.getElementById('login-usuario').value = '';
  document.getElementById('login-senha').value = '';
  document.getElementById('login-erro').textContent = '';
  // página nova: nada do usuário que saiu (usuários, talhões, boletins importados) fica na memória ou no HTML
  recarregarAposSair();
}
/* Recarrega a página uma única vez depois de sair. Não entra em laço: a página nova nasce sem sessão
   (sessao = null) e o SIGNED_OUT só recarrega quando havia alguém logado nesta página. */
let recarregandoAposSair = false;
function recarregarAposSair(){
  if(recarregandoAposSair) return;
  recarregandoAposSair = true;
  location.reload();
}
/* Apaga a sessão do Supabase guardada neste navegador (chave padrão do supabase-js: sb-<projeto>-auth-token). */
function apagarSessaoLocal(){
  try{
    const chave = 'sb-' + new URL(SUPABASE_URL).hostname.split('.')[0] + '-auth-token';
    [chave, chave + '-code-verifier', chave + '-user'].forEach(k=>localStorage.removeItem(k));
  }catch(e){ /* sem armazenamento */ }
}
document.getElementById('btn-entrar').addEventListener('click', tentarLogin);
document.getElementById('login-usuario').addEventListener('keydown', e=>{ if(e.key==='Enter') tentarLogin(); });
document.getElementById('login-senha').addEventListener('keydown', e=>{ if(e.key==='Enter') tentarLogin(); });
document.getElementById('btn-trocar-categoria').addEventListener('click', mostrarCategoriaScreen);
/* a logo do COA WEB também volta para a tela das categorias (o "início" do site) */
(function(){
  const logo = document.querySelector('.sidebar .brand-logo');
  if(!logo) return;
  logo.setAttribute('role','button');
  logo.setAttribute('tabindex','0');
  logo.setAttribute('aria-label','Voltar para as categorias');
  logo.title = 'Voltar para as categorias';
  logo.addEventListener('click', mostrarCategoriaScreen);
  logo.addEventListener('keydown', e=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); mostrarCategoriaScreen(); } });
})();

/* Barra lateral recolhível: só os ícones (o nome de cada item aparece ao parar o mouse). A escolha fica
   guardada neste navegador. */
(function(){
  const app = document.getElementById('app-shell'), btn = document.getElementById('btn-recolher');
  document.querySelectorAll('.sidebar .nav-btn').forEach(b=>{ if(!b.title) b.title = b.textContent.trim(); });
  function aplicar(recolhida){
    app.classList.toggle('recolhida', recolhida);
    btn.setAttribute('aria-expanded', String(!recolhida));
    btn.title = recolhida ? 'Expandir menu' : 'Reduzir menu';
    btn.querySelector('span').textContent = recolhida ? 'EXPANDIR' : 'REDUZIR';
  }
  let guardado = null;
  try{ guardado = localStorage.getItem('coa.menuRecolhido'); }catch(e){ /* sem armazenamento */ }
  aplicar(guardado === '1');
  btn.addEventListener('click', ()=>{
    const recolhida = !app.classList.contains('recolhida');
    aplicar(recolhida);
    try{ localStorage.setItem('coa.menuRecolhido', recolhida ? '1' : '0'); }catch(e){ /* sem armazenamento */ }
    // os módulos em iframe (mapas, acompanhamento, sat) e os gráficos refazem o tamanho
    setTimeout(()=>window.dispatchEvent(new Event('resize')), 230);
  });
})();
document.getElementById('btn-sair').addEventListener('click', sair);

function renderTudo(){
  if(!sessao) return;
  aplicarPermissoesNav();
  atualizarUsuarioLogado();
  atualizarSeletorFazenda();
  renderRelatorio();
  renderColheita();
  renderAtualizarColheita();
  renderTalhoes();
  renderVariedades();
  renderSafras();
  renderFazendas();
  renderUsuarios();
  renderImportarMecanizadas();
  atualizarCabecalhoPagina();
}

/* ---- inicialização: se já existir uma sessão válida (login anterior),
       entra direto; senão mostra a tela de login ---- */
(async function iniciarApp(){
  const { data:{ session } } = await sb.auth.getSession();
  if(session){ await carregarSessaoEDados(); }
  else { mostrarTelaLogin(); }
})();
sb.auth.onAuthStateChange((event)=>{
  // saiu (aqui, em outra aba, ou a sessão foi encerrada no servidor) com alguém logado nesta página: recarrega,
  // para nenhum dado ficar na memória nem no HTML. Sem ninguém logado (tela de entrada) não recarrega.
  if(event === 'SIGNED_OUT' && sessao){ recarregarAposSair(); return; }
  if(event === 'SIGNED_OUT'){ categoriasDoUsuario = []; categoriasFalhou = false; descarregarMapas(); descarregarAcomp(); descarregarSat(); descarregarPrevisao(); descarregarChuva(); descarregarValidacao(); descarregarControle(); descarregarRastreamento(); descarregarAderencia(); mostrarTelaLogin(); }
});

