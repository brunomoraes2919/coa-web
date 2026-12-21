/* =====================================================================
   COA WEB — celular e tablet (21/12/2026), compartilhado pela casca e pelos módulos
   1) Cabeçalho dos módulos (.barra; .topo no Operacional): no celular ele sobe com a página e só as abas ficam presas no topo.
      Aqui se mede quanto o cabeçalho recua (--barra-recuo); o CSS está em assets/tema-locks.css.
   2) Entrega de arquivo (window.coaEntrega): navegador de celular só aceita download que acontece DENTRO do
      toque. Excel, PDF e imagem ficam prontos segundos depois do toque (buscar dados, desenhar), então no
      celular e no tablet o arquivo espera na folha "Arquivo pronto", com "Compartilhar ou salvar" (folha do
      próprio aparelho, quando existe) e "Baixar no aparelho", cada um dentro do seu toque. No computador o
      download continua direto. É a mesma regra do Mapas (modulos/mapas/src/lib/entrega.ts).
   Não lê nem grava dado nenhum.
   ===================================================================== */
(function () {
  'use strict';
  if (window.coaEntrega) return;

  /* ---------------- 1) recuo do cabeçalho ---------------- */
  var SELETOR_CABECALHO = '.app > .barra, .app > .topo, body > .barra';
  function medirCabecalho() {
    var barra = document.querySelector(SELETOR_CABECALHO);
    if (!barra) return;
    var estreita = window.matchMedia && window.matchMedia('(max-width: 900px)').matches;
    var recuo = 0;
    if (estreita) {
      var abas = barra.querySelector('.abas');
      var alturaAbas = abas && abas.offsetParent !== null ? abas.offsetHeight : 0;
      recuo = Math.max(0, barra.offsetHeight - alturaAbas);
    }
    document.documentElement.style.setProperty('--barra-recuo', recuo + 'px');
  }
  function observarCabecalho() {
    var barra = document.querySelector(SELETOR_CABECALHO);
    if (!barra) return;
    medirCabecalho();
    if (window.ResizeObserver) new ResizeObserver(medirCabecalho).observe(barra);
    window.addEventListener('resize', medirCabecalho);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', observarCabecalho);
  else observarCabecalho();

  /* ---------------- 2) entrega de arquivo ---------------- */
  var TEMPO_PARA_LIBERAR_MS = 60000;
  var MAX_BYTES_PREVIA = 30 * 1024 * 1024;
  var atual = null; // { blob, nome, url, folha, focoAnterior }

  function tipoDeAparelho(nav) {
    nav = nav || (typeof navigator === 'undefined' ? null : navigator);
    if (!nav) return 'computador';
    var ua = nav.userAgent || '';
    // o iPad moderno se apresenta como Mac: a diferença é a tela de toque
    if (/iP(hone|ad|od)/.test(ua) || (nav.platform === 'MacIntel' && (nav.maxTouchPoints || 0) > 1)) return 'ios';
    if ((nav.userAgentData && nav.userAgentData.mobile === true) || /Android|Mobile/i.test(ua)) return 'movel';
    return 'computador';
  }
  function tamanhoLegivel(bytes) {
    if (!(bytes >= 0)) return '';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1).replace('.', ',') + ' MB';
  }
  function baixarDeEndereco(url, nome) {
    var a = document.createElement('a');
    a.href = url; a.download = nome; a.rel = 'noopener'; a.style.display = 'none';
    document.body.appendChild(a); a.click(); a.remove();
  }
  function liberarDepois(url) { setTimeout(function () { URL.revokeObjectURL(url); }, TEMPO_PARA_LIBERAR_MS); }
  function podeCompartilhar(arquivo) {
    try { return !!(navigator.share && navigator.canShare && navigator.canShare({ files: [arquivo] })); }
    catch (e) { return false; }
  }
  function el(tag, classe, texto) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto != null) e.textContent = texto;
    return e;
  }
  function icone(caminhos) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true');
    caminhos.forEach(function (d) {
      var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', d); svg.appendChild(p);
    });
    return svg;
  }

  function fechar() {
    if (!atual) return;
    var a = atual; atual = null;
    document.removeEventListener('keydown', aoTeclar);
    if (a.modal) a.modal.removeEventListener('close', fechar);
    a.folha.remove();
    liberarDepois(a.url);
    if (a.focoAnterior && a.focoAnterior.focus) { try { a.focoAnterior.focus(); } catch (e) { /* o elemento saiu da tela */ } }
  }
  function aoTeclar(ev) { if (ev.key === 'Escape') fechar(); }

  function abrirFolha(blob, nome) {
    if (atual) fechar();
    var url = URL.createObjectURL(blob);
    var ehImagem = /^image\//.test(blob.type || '');
    var mostraPrevia = ehImagem && blob.size <= MAX_BYTES_PREVIA;
    var arquivo = null;
    try { arquivo = new File([blob], nome, { type: blob.type }); } catch (e) { arquivo = null; }
    var compartilha = !!arquivo && podeCompartilhar(arquivo);

    var fundo = el('div', 'coa-folha-fundo');
    var caixa = el('div', 'coa-folha');
    caixa.setAttribute('role', 'dialog'); caixa.setAttribute('aria-modal', 'true'); caixa.setAttribute('aria-labelledby', 'coa-folha-titulo');
    caixa.tabIndex = -1;
    var cab = el('div', 'coa-folha-cab');
    var titulo = el('h2', null, ehImagem ? 'Imagem pronta' : 'Arquivo pronto'); titulo.id = 'coa-folha-titulo';
    var btnFechar = el('button', 'coa-folha-fechar', '×'); btnFechar.type = 'button'; btnFechar.setAttribute('aria-label', 'Fechar');
    cab.appendChild(titulo); cab.appendChild(btnFechar);
    var corpo = el('div', 'coa-folha-corpo');
    if (mostraPrevia) {
      var img = el('img', 'coa-folha-previa'); img.src = url; img.alt = 'Prévia do arquivo gerado'; img.decoding = 'async';
      corpo.appendChild(img);
    }
    var pNome = el('p', 'coa-folha-nome');
    pNome.appendChild(el('strong', null, nome)); pNome.appendChild(el('span', null, tamanhoLegivel(blob.size)));
    corpo.appendChild(pNome);
    var acoes = el('div', 'coa-folha-acoes');
    var aviso = el('p', 'coa-folha-aviso'); aviso.setAttribute('role', 'status'); aviso.hidden = true;
    function avisar(texto, erro) { aviso.textContent = texto; aviso.classList.toggle('erro', !!erro); aviso.hidden = false; }
    if (compartilha) {
      var bComp = el('button', 'coa-folha-botao principal'); bComp.type = 'button';
      bComp.appendChild(icone(['M12 3v12', 'm7 8 5-5 5 5', 'M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6']));
      bComp.appendChild(document.createTextNode('Compartilhar ou salvar'));
      bComp.addEventListener('click', function () {
        navigator.share({ files: [arquivo], title: nome }).then(function () {
          // o download pelo link já é contado pelo assets/uso.js; o compartilhamento não passa por link
          var m = /^(.*)\.([A-Za-z0-9]{1,5})$/.exec(nome);
          if (window.coaUso && window.coaUso.registrar) window.coaUso.registrar('relatorio', m ? m[2].toUpperCase() + ' · ' + m[1] : nome);
        }).catch(function (e) {
          // AbortError = a pessoa fechou a folha de compartilhar: não é erro
          if (!e || e.name !== 'AbortError') avisar('Não foi possível abrir o compartilhamento. Use o botão Baixar.', true);
        });
      });
      acoes.appendChild(bComp);
    }
    var bBaixar = el('button', 'coa-folha-botao' + (compartilha ? '' : ' principal')); bBaixar.type = 'button';
    bBaixar.appendChild(icone(['M12 3v12', 'm7 10 5 5 5-5', 'M5 21h14']));
    bBaixar.appendChild(document.createTextNode('Baixar no aparelho'));
    bBaixar.addEventListener('click', function () {
      baixarDeEndereco(url, nome);
      avisar('Download pedido. Se o navegador perguntar, confirme; o arquivo vai para a pasta de downloads do aparelho.');
    });
    acoes.appendChild(bBaixar);
    corpo.appendChild(acoes); corpo.appendChild(aviso);
    if (mostraPrevia) corpo.appendChild(el('p', 'coa-folha-dica', 'Não salvou? Segure o dedo na imagem acima e escolha salvar ou compartilhar.'));
    caixa.appendChild(cab); caixa.appendChild(corpo); fundo.appendChild(caixa);
    fundo.addEventListener('mousedown', function (ev) { if (ev.target === fundo) fechar(); });
    btnFechar.addEventListener('click', fechar);

    // janela modal aberta (<dialog> com showModal): o resto da página fica inerte, então a folha entra dentro dela
    var modal = null;
    try { modal = document.querySelector('dialog:modal'); } catch (e) { modal = null; }
    atual = { blob: blob, nome: nome, url: url, folha: fundo, focoAnterior: document.activeElement, modal: modal };
    (modal || document.body).appendChild(fundo);
    if (modal) modal.addEventListener('close', fechar);
    document.addEventListener('keydown', aoTeclar);
    caixa.focus();
  }

  /**
   * Entrega um arquivo gerado. No computador baixa direto; no celular e no tablet abre a folha "Arquivo pronto".
   * `tipo` só existe para teste ('computador' | 'movel' | 'ios').
   */
  function entregar(blob, nome, tipo) {
    if (!(blob instanceof Blob)) throw new Error('coaEntrega.entregar espera um Blob.');
    if ((tipo || tipoDeAparelho()) === 'computador') {
      var url = URL.createObjectURL(blob);
      baixarDeEndereco(url, nome);
      liberarDepois(url);
      return 'direto';
    }
    abrirFolha(blob, nome);
    return 'folha';
  }

  window.coaEntrega = { entregar: entregar, fechar: fechar, tipoDeAparelho: tipoDeAparelho, tamanhoLegivel: tamanhoLegivel };
})();
