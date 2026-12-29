/* =========================================================================
   CFIS — Motor da Página Dedicada "Saiba Mais"
   Carrega dados/saiba-mais/<mod>.js e renderiza o guia expandido completo.
   100% Offline • Sem dependências externas
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  var ARQUIVOS_DISPONIVEIS = {
    m0: 'dados/saiba-mais/m0.js',
    m1: 'dados/saiba-mais/m1.js',
    m2: 'dados/saiba-mais/m2.js',
    m3: 'dados/saiba-mais/m3.js',
    m4: 'dados/saiba-mais/m4.js',
    m5: 'dados/saiba-mais/m5.js',
    m6: 'dados/saiba-mais/m6.js',
    m7: 'dados/saiba-mais/m7.js',
    m8: 'dados/saiba-mais/m8.js',
    m9: 'dados/saiba-mais/m9.js'
  };

  function escHtml(txt) {
    return String(txt || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getModParam() {
    try {
      var params = new URLSearchParams(window.location.search);
      return (params.get('mod') || 'm3').toLowerCase().trim();
    } catch (e) {
      return 'm3';
    }
  }

  function renderErro(container, mod) {
    container.innerHTML =
      '<section class="sm-hero papel-milimetrado">' +
        '<span class="sm-badge">Módulo não encontrado</span>' +
        '<h1 class="sm-titulo">Saiba Mais indisponível para "' + escHtml(mod.toUpperCase()) + '"</h1>' +
        '<p class="sm-subtitulo">Todos os guias expandidos de <strong>M0 a M9</strong> estão publicados. Escolha um módulo abaixo para continuar estudando.</p>' +
        '<div class="sm-hero-acoes">' +
          '<a class="btn btn-primary" href="saiba-mais.html?mod=m0">Abrir M0 (Metrologia)</a>' +
          '<a class="btn btn-outline" href="index.html">Voltar ao Início</a>' +
        '</div>' +
      '</section>';
  }

  function limparLatex(eqHtml) {
    return String(eqHtml || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/^\$\$|\$\$$/g, '')
      .replace(/^\$|\$$/g, '')
      .trim();
  }

  function renderSimbolos(lista) {
    if (!lista || !lista.length) return '';
    return (
      '<div class="sm-bloco">' +
        '<h3 class="sm-bloco-titulo"><span class="sm-ico" style="background:var(--primary-soft);color:var(--primary);">⇄</span>O que significa cada símbolo (e sua unidade no SI)</h3>' +
        '<div class="sm-simbolos-grid">' +
          lista.map(function (item) {
            return (
              '<div class="sm-simbolo-card">' +
                '<div class="sm-simb-eq">' + item.simbolo + '</div>' +
                '<div style="color:var(--text-main);font-weight:700;">' + escHtml(item.nome) + '</div>' +
                '<div style="color:var(--text-sec);font-size:0.8rem;margin-top:0.12rem;">' + item.detalhe + '</div>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  function renderDeducao(deducao) {
    if (!deducao || !deducao.passos || !deducao.passos.length) return '';
    var aberto = deducao.abertaPorPadrao === false ? '' : ' open';
    return (
      '<div class="sm-bloco">' +
        '<details class="sm-deducao"' + aberto + '>' +
          '<summary>' + escHtml(deducao.titulo || 'Dedução passo a passo (sem pular álgebra)') + '</summary>' +
          '<div class="sm-deducao-corpo">' +
            (deducao.condicao ? '<p class="text-sec" style="font-size:0.88rem;"><strong>Condição de validade:</strong> ' + deducao.condicao + '</p>' : '') +
            deducao.passos.map(function (p, i) {
              return (
                '<div class="sm-passo">' +
                  '<span class="sm-passo-num">' + (i + 1) + '</span>' +
                  '<div>' +
                    '<div class="sm-passo-tit">' + escHtml(p.titulo) + '</div>' +
                    (p.eq ? (
                      '<div class="sm-eq-wrap">' +
                        '<div class="sm-passo-eq">' + p.eq + '</div>' +
                        '<button type="button" class="btn-copiar-latex" data-copy-latex="' + escHtml(limparLatex(p.eq)) + '" title="Copiar equação em LaTeX" aria-label="Copiar equação em LaTeX">LaTeX</button>' +
                      '</div>'
                    ) : '') +
                    '<div class="sm-passo-exp">' + p.explicacao + '</div>' +
                  '</div>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</details>' +
      '</div>'
    );
  }

  function renderTopico(t, idx, modData, revisados) {
    var voltarSlideHref = modData.arquivoModulo + '?slide=' + (idx + 1) + '#conceito';
    var jaRevisado = Array.isArray(revisados) && revisados.indexOf(t.id) >= 0;
    return (
      '<article class="sm-topico" id="' + escHtml(t.id) + '" data-slide-num="' + (idx + 1) + '">' +
        '<header class="sm-topico-topo">' +
          '<div>' +
            '<span class="kicker">' + escHtml(t.kicker || ('Tópico ' + (idx + 1))) + '</span>' +
            '<h2 class="sm-topico-titulo">' + escHtml(t.titulo) + '</h2>' +
          '</div>' +
          '<div class="sm-topico-acoes">' +
            '<button type="button" class="sm-btn-revisado' + (jaRevisado ? ' ativo' : '') + '" data-marcar-revisado="' + escHtml(t.id) + '" title="Marcar este tópico como revisado">' +
              (jaRevisado ? '✓ Revisado' : 'Marcar revisado') +
            '</button>' +
            '<a class="sm-voltar-slide" href="' + escHtml(voltarSlideHref) + '" title="Voltar diretamente ao slide ' + (idx + 1) + ' do módulo ' + escHtml(modData.codigo) + '">← Slide ' + (idx + 1) + '</a>' +
          '</div>' +
        '</header>' +

        // Resumo Expandido
        '<div class="sm-bloco">' +
          '<h3 class="sm-bloco-titulo"><span class="sm-ico" style="background:var(--green-soft);color:var(--green-hover);">★</span>Resumo Expandido</h3>' +
          '<div class="sm-resumo">' + t.resumoExpandido + '</div>' +
        '</div>' +

        // Introdução & Intuição Física
        (t.introducao ? (
          '<div class="sm-bloco">' +
            '<h3 class="sm-bloco-titulo"><span class="sm-ico" style="background:var(--primary-soft);color:var(--primary);">◎</span>Introdução &amp; Intuição Física</h3>' +
            '<div class="sm-intro">' + t.introducao + '</div>' +
          '</div>'
        ) : '') +

        // Ponte Matemática
        (t.ponteMatematica && t.ponteMatematica.length ? (
          '<div class="sm-bloco">' +
            '<h3 class="sm-bloco-titulo"><span class="sm-ico" style="background:var(--primary-soft);color:var(--primary);">√</span>Ponte Matemática — antes de deduzir</h3>' +
            '<div class="sm-ponte"><ul>' +
              t.ponteMatematica.map(function (item) { return '<li>' + item + '</li>'; }).join('') +
            '</ul></div>' +
          '</div>'
        ) : '') +

        // Ilustração completa SVG
        (t.svg ? (
          '<figure class="sm-figura">' +
            t.svg +
            (t.legendaSvg ? '<figcaption class="sm-figura-legenda">' + t.legendaSvg + '</figcaption>' : '') +
          '</figure>'
        ) : '') +

        // Dedução passo a passo
        renderDeducao(t.deducao) +

        // Exemplo Numérico Resolvido (opcional)
        (t.exemploResolvido ? (
          '<div class="sm-bloco">' +
            '<h3 class="sm-bloco-titulo"><span class="sm-ico" style="background:var(--amber-soft);color:var(--amber-hover);">✎</span>Exemplo Numérico Resolvido</h3>' +
            '<div class="sm-exemplo-box">' +
              '<p class="sm-exemplo-enunciado"><strong>Problema:</strong> ' + t.exemploResolvido.enunciado + '</p>' +
              '<div class="sm-exemplo-solucao">' + t.exemploResolvido.solucao + '</div>' +
            '</div>' +
          '</div>'
        ) : '') +

        // Símbolos e unidades SI
        renderSimbolos(t.simbolos) +

        // Aplicações na Engenharia
        (t.aplicacoes && t.aplicacoes.length ? (
          '<div class="sm-bloco">' +
            '<h3 class="sm-bloco-titulo"><span class="sm-ico" style="background:var(--green-soft);color:var(--green-hover);">⚙</span>Aplicações na Engenharia</h3>' +
            '<div class="sm-grid-2">' +
              t.aplicacoes.map(function (app) {
                return (
                  '<div class="sm-app-card">' +
                    '<strong>' + escHtml(app.titulo) + '</strong>' +
                    '<p>' + app.texto + '</p>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</div>'
        ) : '') +

        // Detalhes Históricos
        (t.historia ? (
          '<div class="sm-bloco">' +
            '<h3 class="sm-bloco-titulo"><span class="sm-ico" style="background:var(--amber-soft);color:var(--amber-hover);">⌛</span>Detalhes Históricos</h3>' +
            '<div class="sm-historia">' + t.historia + '</div>' +
          '</div>'
        ) : '') +

        // Onde a maioria trava (Erros comuns)
        (t.errosComuns && t.errosComuns.length ? (
          '<div class="sm-bloco">' +
            '<h3 class="sm-bloco-titulo"><span class="sm-ico" style="background:var(--red-soft);color:var(--red);">!</span>Onde a maioria trava (e como evitar)</h3>' +
            '<div class="sm-erros"><ul>' +
              t.errosComuns.map(function (e) { return '<li>' + e + '</li>'; }).join('') +
            '</ul></div>' +
          '</div>'
        ) : '') +
      '</article>'
    );
  }

  function chaveAlemStorage() {
    var cfg = window.CFIS_CONFIG || {};
    var sig = String(cfg.siglaCurta || cfg.sigla || 'CFIS').toLowerCase().replace(/[^a-z0-9]+/g, '');
    if (sig === 'cfisii') sig = 'cfis2';
    return (sig || 'cfis') + '_alem_explorado_v1';
  }

  function lerAlemExplorado(codLow) {
    try {
      var obj = JSON.parse(localStorage.getItem(chaveAlemStorage()) || '{}') || {};
      return !!obj[codLow];
    } catch (e) {
      return false;
    }
  }

  function salvarAlemExplorado(codLow, val) {
    try {
      var k = chaveAlemStorage();
      var obj = JSON.parse(localStorage.getItem(k) || '{}') || {};
      if (val) obj[codLow] = true;
      else delete obj[codLow];
      localStorage.setItem(k, JSON.stringify(obj));
    } catch (e) {}
  }

  function renderParaIrAlem(alem, codLow, modData) {
    if (!alem) return '';
    var explorado = lerAlemExplorado(codLow);
    var aberta = alem.abertaPorPadrao === true ? ' open' : '';
    var titulo = alem.titulo || 'Para ir Além — Expansão & Engenharia Real';
    var subtitulo = alem.subtitulo || 'Opcional: onde o modelo ideal quebra, como isso se conecta com disciplinas futuras e um desafio aberto.';

    var quebraHtml = '';
    if (alem.ondeQuebra) {
      quebraHtml =
        '<div class="sm-bloco">' +
          '<h3 class="sm-bloco-titulo"><span class="sm-ico" style="background:var(--amber-soft);color:var(--amber-hover);">∆</span>Onde o modelo ideal quebra</h3>' +
          '<div class="sm-alem-quebra">' +
            (alem.ondeQuebra.resumo ? '<div>' + alem.ondeQuebra.resumo + '</div>' : '') +
            (alem.ondeQuebra.eq ? (
              '<div class="sm-eq-wrap">' +
                '<div class="sm-passo-eq">' + alem.ondeQuebra.eq + '</div>' +
                '<button type="button" class="btn-copiar-latex" data-copy-latex="' + escHtml(limparLatex(alem.ondeQuebra.eq)) + '" title="Copiar equação em LaTeX" aria-label="Copiar equação em LaTeX">LaTeX</button>' +
              '</div>'
            ) : '') +
            (alem.ondeQuebra.pontos && alem.ondeQuebra.pontos.length ? (
              '<ul>' + alem.ondeQuebra.pontos.map(function (pt) { return '<li>' + pt + '</li>'; }).join('') + '</ul>'
            ) : '') +
          '</div>' +
        '</div>';
    }

    var conexoesHtml = '';
    if (alem.conexoes && alem.conexoes.length) {
      conexoesHtml =
        '<div class="sm-bloco">' +
          '<h3 class="sm-bloco-titulo"><span class="sm-ico" style="background:var(--primary-soft);color:var(--primary);">↗</span>Onde isso reaparece na Engenharia</h3>' +
          '<div class="sm-alem-conexoes">' +
            alem.conexoes.map(function (c) {
              return '<div class="sm-alem-conexao-card"><strong>' + escHtml(c.disciplina) + '</strong><span>' + c.texto + '</span></div>';
            }).join('') +
          '</div>' +
        '</div>';
    }

    var desafioHtml = '';
    if (alem.desafio) {
      desafioHtml =
        '<div class="sm-bloco">' +
          '<h3 class="sm-bloco-titulo"><span class="sm-ico" style="background:var(--primary-soft);color:var(--primary);">★</span>Desafio aberto de Engenharia</h3>' +
          '<div class="sm-alem-desafio">' +
            (alem.desafio.titulo ? '<h4 class="sm-alem-desafio-tit">' + escHtml(alem.desafio.titulo) + '</h4>' : '') +
            (alem.desafio.enunciado ? '<p>' + alem.desafio.enunciado + '</p>' : '') +
            (alem.desafio.criterios && alem.desafio.criterios.length ? (
              '<details class="sm-alem-criterios">' +
                '<summary>Ver critérios de uma boa abordagem (sem gabarito único)</summary>' +
                '<ul>' + alem.desafio.criterios.map(function (cr) { return '<li>' + cr + '</li>'; }).join('') + '</ul>' +
              '</details>'
            ) : '') +
            (alem.desafio.promptGuru ? (
              '<div class="sm-alem-desafio-acoes">' +
                '<button type="button" class="btn btn-primary btn-sm" id="btn-sm-alem-guru">✨ Debater minha abordagem com o Guru</button>' +
              '</div>'
            ) : '') +
          '</div>' +
        '</div>';
    }

    var extrasHtml = '';
    if (alem.leiturasEProjetos && alem.leiturasEProjetos.length) {
      extrasHtml =
        '<div class="sm-bloco">' +
          '<h3 class="sm-bloco-titulo"><span class="sm-ico" style="background:var(--green-soft);color:var(--green-hover);">◎</span>Leituras comentadas &amp; mini-projetos</h3>' +
          '<div class="sm-alem-extras-grid">' +
            alem.leiturasEProjetos.map(function (item) {
              var safeHref = item.href && !/^\s*javascript:/i.test(item.href) ? item.href : '';
              var extAttr = /^https?:\/\//i.test(safeHref) ? ' target="_blank" rel="noopener noreferrer"' : '';
              return (
                '<div class="sm-alem-extra-card">' +
                  '<span class="sm-alem-extra-tipo">' + escHtml(item.tipo || 'Extra') + '</span>' +
                  '<strong>' + escHtml(item.titulo) + '</strong>' +
                  '<span>' + item.texto + '</span>' +
                  (safeHref ? '<a href="' + escHtml(safeHref) + '"' + extAttr + '>' + escHtml(item.linkLabel || 'Abrir →') + '</a>' : '') +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</div>';
    }

    return (
      '<section class="sm-alem" id="para-ir-alem">' +
        '<details class="sm-alem-details" id="para-ir-alem-det"' + aberta + '>' +
          '<summary>' +
            '<div class="sm-alem-summary-txt">' +
              '<span class="sm-alem-kicker">★ Opcional • Expansão • ' + escHtml(modData.codigo) + '</span>' +
              '<h2 class="sm-alem-titulo">' + escHtml(titulo) + '</h2>' +
              '<p class="sm-alem-sub">' + escHtml(subtitulo) + '</p>' +
            '</div>' +
            '<div class="sm-alem-summary-right">' +
              '<span class="sm-alem-toggle-lbl" aria-hidden="true"></span>' +
            '</div>' +
          '</summary>' +
          '<div class="sm-alem-corpo">' +
            '<div class="sm-alem-topo-acoes">' +
              '<span class="text-sec" style="font-size:0.84rem;">Não cai na prova básica — é para quem quer enxergar mais longe.</span>' +
              '<button type="button" class="sm-btn-revisado' + (explorado ? ' ativo' : '') + '" data-marcar-alem="' + escHtml(codLow) + '" title="Marcar seção Para ir Além como explorada">' +
                (explorado ? '✓ Explorado' : 'Marcar explorado') +
              '</button>' +
            '</div>' +
            quebraHtml +
            conexoesHtml +
            desafioHtml +
            extrasHtml +
          '</div>' +
        '</details>' +
      '</section>'
    );
  }

  function renderGuia(modData) {
    var app = document.getElementById('sm-app');
    if (!app) return;

    document.title = 'Saiba Mais • ' + modData.codigo + ' — ' + modData.titulo + ' • CFIS';

    var codLow = String(modData.codigo || '').toLowerCase();
    var progAtual = (window.CFIS && window.CFIS.progresso) ? window.CFIS.progresso.obter(codLow) : { saiba: [] };
    var revisados = Array.isArray(progAtual.saiba) ? progAtual.saiba : [];

    // Contexto dinâmico para o tutor Guru dentro do Saiba Mais
    window.CFIS_MODULO_CONTEXTO = {
      codigo: modData.codigo,
      titulo: modData.titulo + ' (Saiba Mais)',
      resumo: modData.subtitulo || ('Guia expandido do módulo ' + modData.codigo),
      equacoes: (modData.topicos || []).slice(0, 4).map(function (tp) {
        var firstStep = tp.deducao && tp.deducao.passos && tp.deducao.passos[0];
        return firstStep && firstStep.eq ? limparLatex(firstStep.eq) : '';
      }).filter(Boolean),
      topicos: (modData.topicos || []).map(function (tp) { return tp.tituloCurto || tp.titulo; })
    };

    var trilha = document.getElementById('trilha-topo');
    if (trilha) {
      trilha.innerHTML =
        '<span>' + escHtml(modData.unidade || 'Unidade') + '</span><span>›</span>' +
        '<a href="' + escHtml(modData.arquivoModulo) + '" style="color:var(--primary);text-decoration:none;font-weight:700;">' + escHtml(modData.codigo) + '</a>' +
        '<span>›</span><strong>Saiba Mais</strong>';
    }

    var slideParam = 0;
    try {
      slideParam = parseInt(new URLSearchParams(window.location.search).get('slide'), 10) || 0;
    } catch (e) {}
    var hrefVoltarPadrao = slideParam > 0
      ? (modData.arquivoModulo + '?slide=' + slideParam + '#conceito')
      : modData.arquivoModulo;

    var linkVoltar = document.getElementById('sm-link-voltar-topo');
    if (linkVoltar) linkVoltar.href = hrefVoltarPadrao;

    var tocLinks = modData.topicos.map(function (t, i) {
      var revCls = revisados.indexOf(t.id) >= 0 ? ' revisado' : '';
      return (
        '<li><a class="sm-toc-link' + revCls + '" href="#' + escHtml(t.id) + '" data-toc-target="' + escHtml(t.id) + '">' +
          '<span class="sm-toc-num">' + (revisados.indexOf(t.id) >= 0 ? '✓' : (i + 1)) + '</span>' +
          '<span>' + escHtml(t.tituloCurto || t.titulo) + '</span>' +
        '</a></li>'
      );
    }).join('');

    var temAlem = !!(modData.paraIrAlem);
    var alemExplorado = temAlem && lerAlemExplorado(codLow);
    var alemTocHtml = temAlem
      ? '<li><a class="sm-toc-link sm-toc-alem' + (alemExplorado ? ' revisado' : '') + '" href="#para-ir-alem" data-toc-target="para-ir-alem">' +
          '<span class="sm-toc-num">' + (alemExplorado ? '✓' : '★') + '</span><span>Para ir Além</span>' +
        '</a></li>'
      : '';

    var refsHtml = '';
    if (modData.referencias && modData.referencias.length) {
      refsHtml =
        '<section class="sm-refs" id="referencias">' +
          '<span class="kicker">Leitura complementar recomendada</span>' +
          '<h2 class="sm-topico-titulo">Referências Bibliográficas</h2>' +
          '<p class="text-sec" style="font-size:0.9rem;margin-top:0.25rem;">Todo o texto e as ilustrações desta página são autorais e didáticos, construídos a partir da literatura clássica de Física e Engenharia:</p>' +
          '<ul class="sm-refs-lista">' +
            modData.referencias.map(function (r) {
              return (
                '<li class="sm-refs-item">' +
                  '<strong>' + escHtml(r.autor) + '</strong> — <em>' + escHtml(r.obra) + '</em>' +
                  (r.onde ? '<span class="sm-refs-nota"><strong>Onde aprofundar:</strong> ' + escHtml(r.onde) + '</span>' : '') +
                '</li>'
              );
            }).join('') +
          '</ul>' +
        '</section>';
    }

    app.innerHTML =
      '<section class="sm-hero papel-milimetrado">' +
        '<div class="sm-hero-topo">' +
          '<span class="sm-badge">Saiba Mais • ' + escHtml(modData.codigo) + ' • ' + escHtml(modData.topicos.length) + ' tópicos</span>' +
          '<div class="sm-hero-acoes">' +
            '<a class="btn btn-primary btn-sm" id="btn-sm-hero-voltar" href="' + escHtml(hrefVoltarPadrao) + '">← Voltar ao Módulo</a>' +
            '<button type="button" class="btn btn-outline btn-sm" id="btn-sm-hero-pdf">Imprimir / Salvar PDF</button>' +
          '</div>' +
        '</div>' +
        '<h1 class="sm-titulo">' + escHtml(modData.titulo) + ' — Guia Expandido</h1>' +
        '<p class="sm-subtitulo">' + escHtml(modData.subtitulo) + '</p>' +
        '<div class="sm-dica-leitura">' +
          '<strong>Como estudar esta página:</strong>' +
          '<span class="sm-dica-pill">1. Resumo</span>' +
          '<span class="sm-dica-pill">2. Ponte Matemática</span>' +
          '<span class="sm-dica-pill">3. Dedução passo a passo</span>' +
          '<span class="sm-dica-pill">4. Engenharia &amp; Erros comuns</span>' +
        '</div>' +
      '</section>' +

      '<div class="sm-layout">' +
        '<aside class="sm-toc" aria-label="Sumário dos tópicos">' +
          '<div class="sm-toc-titulo">Neste guia</div>' +
          '<ul class="sm-toc-lista">' +
            tocLinks +
            alemTocHtml +
            '<li><a class="sm-toc-link" href="#referencias" data-toc-target="referencias">' +
              '<span class="sm-toc-num">R</span><span>Referências</span>' +
            '</a></li>' +
          '</ul>' +
          '<div class="sm-toc-sep"></div>' +
          '<div class="sm-toc-acoes">' +
            '<button type="button" class="btn btn-outline btn-sm" id="btn-sm-toggle-all">Recolher deduções</button>' +
          '</div>' +
        '</aside>' +

        '<div class="sm-conteudo">' +
          modData.topicos.map(function (t, i) { return renderTopico(t, i, modData, revisados); }).join('') +
          renderParaIrAlem(modData.paraIrAlem, codLow, modData) +
          refsHtml +
        '</div>' +
      '</div>';

    // Render KaTeX offline + botão Ampliar em todas as figuras
    if (window.CFIS && typeof window.CFIS.renderizarMath === 'function') {
      window.CFIS.renderizarMath(app);
    }
    if (window.CFIS && typeof window.CFIS.iniciarAmpliarFiguras === 'function') {
      window.CFIS.iniciarAmpliarFiguras(app);
    }

    // Botão PDF no hero
    var btnHeroPdf = document.getElementById('btn-sm-hero-pdf');
    if (btnHeroPdf) {
      btnHeroPdf.addEventListener('click', function () { window.print(); });
    }

    // Botão expandir/recolher todas as deduções
    var btnToggleAll = document.getElementById('btn-sm-toggle-all');
    if (btnToggleAll) {
      btnToggleAll.addEventListener('click', function () {
        var dets = Array.from(app.querySelectorAll('details.sm-deducao'));
        var todasAbertas = dets.every(function (d) { return d.open; });
        dets.forEach(function (d) { d.open = !todasAbertas; });
        btnToggleAll.textContent = todasAbertas ? 'Expandir deduções' : 'Recolher deduções';
      });
    }

    // Botão copiar LaTeX nas equações de dedução
    app.addEventListener('click', function (ev) {
      var btnCopy = ev.target && ev.target.closest ? ev.target.closest('[data-copy-latex]') : null;
      if (btnCopy) {
        var latex = btnCopy.getAttribute('data-copy-latex') || '';
        if (window.CFIS && window.CFIS.copiarTexto) {
          window.CFIS.copiarTexto(latex, 'Equação LaTeX copiada!');
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(latex).catch(function () {});
        }
        var oldTxt = btnCopy.textContent;
        btnCopy.textContent = 'Copiado!';
        btnCopy.classList.add('copiado');
        window.setTimeout(function () {
          btnCopy.textContent = oldTxt;
          btnCopy.classList.remove('copiado');
        }, 1400);
        return;
      }

      var btnRev = ev.target && ev.target.closest ? ev.target.closest('[data-marcar-revisado]') : null;
      if (btnRev && window.CFIS && window.CFIS.progresso) {
        var tid = btnRev.getAttribute('data-marcar-revisado');
        var ativoAgora = !btnRev.classList.contains('ativo');
        btnRev.classList.toggle('ativo', ativoAgora);
        btnRev.textContent = ativoAgora ? '✓ Revisado' : 'Marcar revisado';
        window.CFIS.progresso.marcarSaibaMais(codLow, tid, ativoAgora);
        var tocItem = app.querySelector('[data-toc-target="' + tid + '"]');
        if (tocItem) {
          tocItem.classList.toggle('revisado', ativoAgora);
          var numEl = tocItem.querySelector('.sm-toc-num');
          var idxNum = modData.topicos.findIndex(function (tp) { return tp.id === tid; });
          if (numEl) numEl.textContent = ativoAgora ? '✓' : String(idxNum + 1);
        }
        atualizarContadorRevisados();
        return;
      }

      var btnAlem = ev.target && ev.target.closest ? ev.target.closest('[data-marcar-alem]') : null;
      if (btnAlem) {
        var modAlem = btnAlem.getAttribute('data-marcar-alem');
        var ativoAlem = !btnAlem.classList.contains('ativo');
        btnAlem.classList.toggle('ativo', ativoAlem);
        btnAlem.textContent = ativoAlem ? '✓ Explorado' : 'Marcar explorado';
        salvarAlemExplorado(modAlem, ativoAlem);
        var tocAlem = app.querySelector('[data-toc-target="para-ir-alem"]');
        if (tocAlem) {
          tocAlem.classList.toggle('revisado', ativoAlem);
          var nAlem = tocAlem.querySelector('.sm-toc-num');
          if (nAlem) nAlem.textContent = ativoAlem ? '✓' : '★';
        }
        return;
      }

      var btnAlemGuru = ev.target && ev.target.closest ? ev.target.closest('#btn-sm-alem-guru') : null;
      if (btnAlemGuru && modData.paraIrAlem && modData.paraIrAlem.desafio && modData.paraIrAlem.desafio.promptGuru) {
        if (window.CFIS_GURU && typeof window.CFIS_GURU.perguntarSobre === 'function') {
          window.CFIS_GURU.perguntarSobre(modData.paraIrAlem.desafio.promptGuru);
        } else {
          var fabG = document.querySelector('#cfis-guru-fab, .guru-fab');
          if (fabG) fabG.click();
        }
      }
    });

    function atualizarContadorRevisados() {
      var cont = document.getElementById('sm-toc-progresso');
      if (!cont || !window.CFIS || !window.CFIS.progresso) return;
      var st = window.CFIS.progresso.obter(codLow);
      var feitos = Array.isArray(st.saiba) ? st.saiba.length : 0;
      cont.textContent = feitos + ' / ' + modData.topicos.length + ' revisados';
    }

    var tocAcoes = app.querySelector('.sm-toc-acoes');
    if (tocAcoes && !document.getElementById('sm-toc-progresso')) {
      var pill = document.createElement('div');
      pill.id = 'sm-toc-progresso';
      pill.className = 'sm-toc-progresso';
      tocAcoes.insertBefore(pill, tocAcoes.firstChild);
      atualizarContadorRevisados();
    }

    // Scroll spy no sumário lateral + atualiza botão "Voltar ao Módulo"
    var tocEls = Array.from(app.querySelectorAll('[data-toc-target]'));
    function marcarAtivo(id) {
      tocEls.forEach(function (el) {
        el.classList.toggle('ativo', el.getAttribute('data-toc-target') === id);
      });
      var mNum = /^t(\d+)$/.exec(id || '');
      if (mNum) {
        var novaHref = modData.arquivoModulo + '?slide=' + mNum[1] + '#conceito';
        if (linkVoltar) linkVoltar.href = novaHref;
        var heroVoltar = document.getElementById('btn-sm-hero-voltar');
        if (heroVoltar) heroVoltar.href = novaHref;
        var tpObj = modData.topicos[parseInt(mNum[1], 10) - 1];
        if (tpObj && window.CFIS_MODULO_CONTEXTO) {
          window.CFIS_MODULO_CONTEXTO.topicoAtual = tpObj.titulo;
        }
      }
    }

    if (window.IntersectionObserver) {
      var secoes = modData.topicos.map(function (t) { return document.getElementById(t.id); }).filter(Boolean);
      var alemEl = document.getElementById('para-ir-alem');
      if (alemEl) secoes.push(alemEl);
      var refEl = document.getElementById('referencias');
      if (refEl) secoes.push(refEl);

      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            marcarAtivo(entry.target.id);
          }
        });
      }, { rootMargin: '-18% 0px -65% 0px', threshold: 0.01 });

      secoes.forEach(function (s) { obs.observe(s); });
    }

    // Rola para o hash (ex.: #t3) depois que o HTML foi injetado
    var hash = (window.location.hash || '').replace('#', '');
    if (hash) {
      if (hash === 'para-ir-alem') {
        var detAlem = document.getElementById('para-ir-alem-det');
        if (detAlem) detAlem.open = true;
      }
      var alvo = document.getElementById(hash);
      if (alvo) {
        marcarAtivo(hash);
        window.setTimeout(function () {
          alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    } else if (modData.topicos.length) {
      marcarAtivo(modData.topicos[0].id);
    }
  }

  function carregarScript(src, onLoad, onError) {
    var s = document.createElement('script');
    s.src = src;
    s.async = false;
    s.onload = onLoad;
    s.onerror = onError;
    document.body.appendChild(s);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var btnPrint = document.getElementById('btn-sm-imprimir');
    if (btnPrint) {
      btnPrint.addEventListener('click', function () { window.print(); });
    }

    var app = document.getElementById('sm-app');
    var mod = getModParam();
    var src = ARQUIVOS_DISPONIVEIS[mod];

    if (!src) {
      renderErro(app, mod);
      return;
    }

    if (window.CFIS_SAIBA_MAIS[mod]) {
      renderGuia(window.CFIS_SAIBA_MAIS[mod]);
      return;
    }

    carregarScript(src, function () {
      if (window.CFIS_SAIBA_MAIS[mod]) {
        renderGuia(window.CFIS_SAIBA_MAIS[mod]);
      } else {
        renderErro(app, mod);
      }
    }, function () {
      renderErro(app, mod);
    });
  });
})();
