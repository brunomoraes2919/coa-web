/* =====================================================================
   COA WEB — movimento compartilhado (revisão de dezembro de 2026)
   Os números dos indicadores (cartões de resumo, pendências, KPIs) "contam" do zero até o valor quando a tela
   abre ou quando se troca de aba. Ao mudar um filtro, o número só troca (contar de novo a cada filtro cansa e
   pisca). Nada muda no texto final: no fim da contagem o nó volta exatamente ao que o módulo escreveu.
   Respeita "reduzir movimento" do sistema. Não lê nem grava dado nenhum.
   ===================================================================== */
(function () {
  'use strict';
  if (window.coaMovimento) return;

  var SELETOR = '.kpi-valor, .resumo-valor, .pend > b, .kpi strong';
  var DURACAO = 650;
  var reduzir = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var agora = function () { return (window.performance && performance.now()) || Date.now(); };
  /** até quando os números novos ainda contam (abertura da tela ou troca de aba) */
  var janelaAte = 0;
  var feitos = typeof WeakSet === 'function' ? new WeakSet() : null;

  function abrirJanela(ms) { janelaAte = Math.max(janelaAte, agora() + (ms || 1200)); }

  /** O primeiro nó de texto que é um número ("49,6", "1.234", "12", "−3") seguido só de unidade ou nada. */
  function noNumerico(el) {
    for (var c = el.firstChild; c; c = c.nextSibling) {
      if (c.nodeType !== 3) continue;
      var m = /^(\s*[-−]?)(\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?)(\s*(?:[A-Za-zÀ-ÿ%][^/]*)?\s*)$/.exec(c.nodeValue);
      if (m) return { no: c, m: m };
      if (/\S/.test(c.nodeValue)) return null;
    }
    return null;
  }

  function contar(el) {
    if (reduzir.matches || (feitos && feitos.has(el)) || !el.isConnected || el.offsetParent === null) return;
    var achado = noNumerico(el);
    if (!achado) return;
    var original = achado.no.nodeValue;
    var bruto = achado.m[2];
    var casas = bruto.indexOf(',') >= 0 ? bruto.split(',')[1].length : 0;
    var alvo = parseFloat(bruto.replace(/\./g, '').replace(',', '.'));
    if (!isFinite(alvo) || alvo === 0) return;
    if (feitos) feitos.add(el);
    var fmt = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas, useGrouping: bruto.indexOf('.') >= 0 });
    var inicio = agora();
    var no = achado.no;
    (function passo() {
      // o módulo redesenhou no meio: para sem mexer no que ele escreveu
      if (!no.isConnected) return;
      var t = Math.min(1, (agora() - inicio) / DURACAO);
      if (t >= 1) { no.nodeValue = original; return; }
      var e = 1 - Math.pow(1 - t, 3);
      no.nodeValue = achado.m[1] + fmt.format(alvo * e) + achado.m[3];
      requestAnimationFrame(passo);
    })();
  }

  function varrer(raiz) {
    if (!raiz || raiz.nodeType !== 1) return;
    if (raiz.matches && raiz.matches(SELETOR)) contar(raiz);
    if (raiz.querySelectorAll) Array.prototype.forEach.call(raiz.querySelectorAll(SELETOR), contar);
  }

  function observar() {
    if (!window.MutationObserver || !document.body) return;
    new MutationObserver(function (lista) {
      for (var i = 0; i < lista.length; i++) {
        var r = lista[i];
        if (r.type === 'attributes') {
          // uma tela (vista) que aparece abre a janela e conta o que já está nela
          var alvo = r.target;
          if (alvo.classList && alvo.classList.contains('vista') && !alvo.hidden) { abrirJanela(); varrer(alvo); }
          continue;
        }
        if (agora() > janelaAte) continue;
        for (var j = 0; j < r.addedNodes.length; j++) varrer(r.addedNodes[j]);
      }
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
  }

  // a primeira carga dos dados pode levar alguns segundos depois de a página abrir
  abrirJanela(6000);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', observar);
  else observar();
  // a casca avisa o iframe quando a pessoa entra de novo no módulo pelo menu
  window.addEventListener('message', function (ev) {
    if (ev.origin !== location.origin) return;
    if (ev.data && ev.data.tipo === 'coa-entrada') abrirJanela();
  });

  window.coaMovimento = { abrirJanela: abrirJanela, contar: contar };
})();
