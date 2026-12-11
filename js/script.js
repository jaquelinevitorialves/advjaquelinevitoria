/* =========================================================================
   LANDING PAGE — ADVOGADA | CARTÃO DE VISITA DIGITAL (NFC)
   -------------------------------------------------------------------------
   TUDO O QUE VOCÊ PRECISA EDITAR ESTÁ NO BLOCO "CONFIG" ABAIXO.
   Não é necessário mexer em nenhuma outra parte do arquivo.
   ========================================================================= */

const CONFIG = {

  /* ---------------------------------------------------------------------
     1) NÚMERO DO WHATSAPP
     Formato internacional, somente números:
     55 (Brasil) + DDD + número.  Ex.: 5511987654321
     --------------------------------------------------------------------- */
  numeroWhatsApp: '5549991192594',

  /* ---------------------------------------------------------------------
     2) MENSAGENS DO WHATSAPP  ←←← EDITE AQUI
     Cada botão da página dispara uma mensagem diferente.
     Troque o texto entre aspas à vontade.
     Para quebrar linha dentro da mensagem, use \n
     --------------------------------------------------------------------- */
  mensagens: {
    padrao: 'Olá! Vim pelo seu cartão digital e gostaria de mais informações.',
    topo: 'Olá! Vim pelo seu cartão digital e gostaria de falar com a Dra. Jaqueline Vitória.',
    hero: 'Olá, Dra. Jaqueline Vitória! Vim pelo seu cartão digital e gostaria de tirar uma dúvida jurídica.',
    areas: 'Olá! Minha demanda não está na lista de áreas do site. Posso explicar meu caso?',
    rescisao_indireta: 'Olá, Dra. Jaqueline Vitória! Li sobre a rescisão indireta no seu site e gostaria de avaliar a minha situação trabalhista.',
    faq: 'Olá, Dra. Jaqueline Vitória! Vi as perguntas frequentes no site e tenho uma dúvida sobre o meu caso.',
    lista: 'Olá! Gostaria de falar com a Dra. Jaqueline Vitória sobre um atendimento.',
    agendar: 'Olá! Gostaria de agendar uma conversa para analisar o meu caso.',
    flutuante: 'Olá! Vim pelo seu cartão digital e gostaria de atendimento.'
  },

  /* ---------------------------------------------------------------------
     3) DADOS DE CONTATO EXIBIDOS NA PÁGINA
     São preenchidos automaticamente no HTML.
     --------------------------------------------------------------------- */
  dados: {
    nome: 'Jaqueline Vitória',
    oab: 'SC 77.565 ',
    whatsapp: '(49) 99119-2594',
    telefone: '(00) 0000-0000',
    email: 'jaquelinealvesvitoria@outlook.com',
    endereco: 'Rua lages, nº 316, sala A  —  Centro, Curitibanos/SC',
    horario: 'Segunda a sexta, 09h–18h'
  },

  /* ---------------------------------------------------------------------
     4) LINKS DAS REDES SOCIAIS
     Deixe uma string vazia ('') para esconder o botão.
     --------------------------------------------------------------------- */
  redes: {
    instagram: 'https://www.instagram.com/jaquelinevitoriadvocacia/',
  },

  /* ---------------------------------------------------------------------
     5) CARTÃO DE CONTATO (botão "Salvar contato" / arquivo .vcf)
     --------------------------------------------------------------------- */
  cartaoContato: {
    nome: 'Dra. Jaqueline Vitória',
    cargo: 'Advogada — OAB/SC 77.565',
    escritorio: 'Jaqueline Vitória Advocacia',
    site: 'https://advjaquelinevitoria.com.br/'
  }

};

/* =========================================================================
   A PARTIR DAQUI É O FUNCIONAMENTO DA PÁGINA.
   Você não precisa alterar nada abaixo desta linha.
   ========================================================================= */


/* -------------------------------------------------------------------------
   GOOGLE ANALYTICS — eventos
   ------------------------------------------------------------------------- */

/**
 * Envia um evento ao Google Analytics. Se o Analytics não carregou
 * (bloqueador de anúncios, por exemplo), não faz nada.
 * @param {string} nome
 * @param {Object} [parametros]
 */
function rastrearEvento(nome, parametros) {
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', nome, parametros || {});
}

/**
 * Evento "clique_whatsapp". O parâmetro "botao" diz qual botão foi clicado
 * (topo, hero, areas, rescisao_indireta, faq, lista, agendar, flutuante).
 * @param {string} chave
 */
function rastrearCliqueWhatsApp(chave) {
  rastrearEvento('clique_whatsapp', { botao: chave || 'padrao' });
}


/* -------------------------------------------------------------------------
   WHATSAPP — métodos separados
   ------------------------------------------------------------------------- */

/**
 * Remove tudo o que não for número do telefone.
 * @param {string} numero
 * @returns {string}
 */
function limparNumero(numero) {
  return String(numero || '').replace(/\D/g, '');
}

/**
 * Devolve o texto da mensagem correspondente a uma chave de CONFIG.mensagens.
 * Se a chave não existir, usa a mensagem padrão.
 * @param {string} chave
 * @returns {string}
 */
function montarMensagem(chave) {
  const mensagens = CONFIG.mensagens || {};
  return mensagens[chave] || mensagens.padrao || '';
}

/**
 * Monta a URL do WhatsApp já com a mensagem codificada.
 * @param {string} chave
 * @returns {string}
 */
function gerarLinkWhatsApp(chave) {
  const numero = limparNumero(CONFIG.numeroWhatsApp);
  const texto = encodeURIComponent(montarMensagem(chave));
  return 'https://wa.me/' + numero + (texto ? '?text=' + texto : '');
}

/**
 * Abre o WhatsApp em uma nova aba com a mensagem pronta.
 * @param {string} chave
 */
function enviarWhatsApp(chave) {
  const numero = limparNumero(CONFIG.numeroWhatsApp);

  if (numero.length < 12) {
    console.warn('[WhatsApp] Configure CONFIG.numeroWhatsApp no formato 55DDDNUMERO.');
  }

  rastrearCliqueWhatsApp(chave);
  window.open(gerarLinkWhatsApp(chave), '_blank', 'noopener');
}


/* -------------------------------------------------------------------------
   SALVAR CONTATO (.vcf)
   ------------------------------------------------------------------------- */

/**
 * Monta o conteúdo do cartão de contato no padrão vCard 3.0.
 * @returns {string}
 */
function gerarVCard() {
  const c = CONFIG.cartaoContato;
  const d = CONFIG.dados;

  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'FN:' + c.nome,
    'TITLE:' + c.cargo,
    'ORG:' + c.escritorio,
    'TEL;TYPE=CELL:+' + limparNumero(CONFIG.numeroWhatsApp),
    'TEL;TYPE=WORK:' + d.telefone,
    'EMAIL;TYPE=WORK:' + d.email,
    'ADR;TYPE=WORK:;;' + d.endereco,
    'URL:' + c.site,
    'END:VCARD'
  ].join('\n');
}

/**
 * Gera e baixa o arquivo .vcf com os dados do cartão.
 */
function salvarContato() {
  rastrearEvento('salvar_contato');
  const arquivo = new Blob([gerarVCard()], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(arquivo);
  const link = document.createElement('a');

  link.href = url;
  link.download = 'contato.vcf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
}


/* -------------------------------------------------------------------------
   PREENCHIMENTO DOS DADOS NO HTML
   ------------------------------------------------------------------------- */

/**
 * Escreve os valores de CONFIG.dados nos elementos [data-campo]
 * e monta os links de telefone, e-mail, endereço e redes sociais.
 */
function preencherDados() {
  const d = CONFIG.dados;

  document.querySelectorAll('[data-campo]').forEach(function (el) {
    const chave = el.getAttribute('data-campo');
    if (d[chave]) el.textContent = d[chave];
  });

  const destinos = {
    telefone: 'tel:+' + limparNumero('55' + d.telefone),
    email: 'mailto:' + d.email,
    endereco: 'https://maps.app.goo.gl/pV1VFUEiS9dMK9CDA',
    instagram: CONFIG.redes.instagram,
    linkedin: CONFIG.redes.linkedin
  };

  document.querySelectorAll('[data-link]').forEach(function (el) {
    const chave = el.getAttribute('data-link');
    const destino = destinos[chave];

    if (destino) {
      el.setAttribute('href', destino);
    } else {
      el.remove();
    }
  });
}


/* -------------------------------------------------------------------------
   AVISO DE COOKIES (LGPD) E POLÍTICA DE PRIVACIDADE
   ------------------------------------------------------------------------- */

const CHAVE_COOKIES = 'cookies-jv';

/** Lê a escolha salva do visitante: 'aceito', 'recusado' ou null. */
function lerConsentimento() {
  try { return localStorage.getItem(CHAVE_COOKIES); } catch (e) { return null; }
}

/** Salva a escolha e informa o Google (Modo de Consentimento). */
function salvarConsentimento(valor) {
  try { localStorage.setItem(CHAVE_COOKIES, valor); } catch (e) { }

  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: valor === 'aceito' ? 'granted' : 'denied'
    });
  }
}

/** Texto da política de privacidade (aparece numa janela sobre a página). */
function htmlPoliticaPrivacidade() {
  const d = CONFIG.dados;
  return '' +
    '<button type="button" class="privacidade__fechar" aria-label="Fechar">&times;</button>' +
    '<p class="sobrescrito sobrescrito--ouro">Privacidade</p>' +
    '<h2 class="privacidade__titulo" id="privacidadeTitulo">Política de Privacidade e Cookies</h2>' +
    '<div class="risco"></div>' +

    '<h3>Quem é a responsável</h3>' +
    '<p>Dra. ' + d.nome + ', advogada inscrita na OAB/' + d.oab.trim() + '. ' +
    'Contato: ' + d.email + '.</p>' +

    '<h3>Quais dados são coletados</h3>' +
    '<p>Este site não tem formulários nem cadastro. Se você aceitar os cookies, usamos o Google Analytics ' +
    'para medir o uso do site, como páginas visitadas, tempo de visita, tipo de aparelho, cidade aproximada ' +
    'e como você chegou até aqui. Esses dados são estatísticos e não identificam você pelo nome.</p>' +

    '<h3>Para que usamos</h3>' +
    '<p>Somente para entender quantas pessoas visitam o site e melhorar o conteúdo e o atendimento. ' +
    'Não vendemos nem compartilhamos esses dados para fins de publicidade.</p>' +

    '<h3>Base legal</h3>' +
    '<p>Seu consentimento (art. 7º, I, da Lei nº 13.709/2018 — LGPD). Se você recusar, o site funciona normalmente.</p>' +

    '<h3>Cookies utilizados</h3>' +
    '<ul>' +
    '<li><strong>_ga</strong> e <strong>_ga_*</strong> (Google Analytics): distinguem visitantes e sessões, para estatísticas de acesso.</li>' +
    '<li><strong>cookies-jv</strong> (armazenamento do navegador): guarda a sua escolha sobre cookies neste aparelho.</li>' +
    '</ul>' +

    '<h3>Contato pelo WhatsApp</h3>' +
    '<p>Ao clicar em um botão de WhatsApp, você é levado ao aplicativo, que tem política de privacidade própria. ' +
    'O que você escrever na conversa fica entre você e o escritório.</p>' +

    '<h3>Seus direitos</h3>' +
    '<p>Você pode, a qualquer momento, pedir informações sobre os seus dados, correção ou exclusão, e retirar ' +
    'o consentimento, conforme o art. 18 da LGPD. Escreva para ' + d.email + '.</p>' +

    '<h3>Como mudar sua escolha</h3>' +
    '<p>Use o link “Preferências de cookies” no final da página, ou apague os dados do site no seu navegador.</p>' +

    '<div class="privacidade__rodape"><button type="button" class="btn btn--ouro" data-acao="fechar-politica">Entendi</button></div>';
}

/** Cria o aviso de cookies e a janela da política, e liga os botões. */
function ativarCookies() {
  const aviso = document.createElement('div');
  aviso.className = 'cookies';
  aviso.setAttribute('role', 'dialog');
  aviso.setAttribute('aria-labelledby', 'cookiesTitulo');
  aviso.setAttribute('aria-live', 'polite');
  aviso.innerHTML =
    '<div class="cookies__linha">' +
    '<span class="cookies__icone" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z"/></svg></span>' +
    '<div>' +
    '<p class="sobrescrito sobrescrito--ouro">Privacidade</p>' +
    '<h2 class="cookies__titulo" id="cookiesTitulo">Sua privacidade importa</h2>' +
    '<p class="cookies__texto">Usamos cookies do Google Analytics para entender como o site é utilizado e melhorar o ' +
    'atendimento. Você escolhe se permite. Saiba mais na ' +
    '<button type="button" class="link-texto" data-acao="abrir-politica">Política de Privacidade</button>.</p>' +
    '</div>' +
    '<div class="cookies__acoes">' +
    '<button type="button" class="btn btn--ouro" data-acao="aceitar">Aceitar</button>' +
    '<button type="button" class="btn btn--contorno" data-acao="recusar">Recusar</button>' +
    '</div>' +
    '</div>';

  const janela = document.createElement('div');
  janela.className = 'privacidade';
  janela.setAttribute('role', 'dialog');
  janela.setAttribute('aria-modal', 'true');
  janela.setAttribute('aria-labelledby', 'privacidadeTitulo');
  janela.innerHTML = '<div class="privacidade__caixa">' + htmlPoliticaPrivacidade() + '</div>';

  document.body.appendChild(aviso);
  document.body.appendChild(janela);

  const mostrarAviso = function () { aviso.classList.add('visivel'); };
  const esconderAviso = function () { aviso.classList.remove('visivel'); };
  const abrirPolitica = function () { janela.classList.add('visivel'); };
  const fecharPolitica = function () { janela.classList.remove('visivel'); };

  document.addEventListener('click', function (e) {
    const alvo = e.target.closest('[data-acao]');
    if (alvo) {
      const acao = alvo.getAttribute('data-acao');
      if (acao === 'aceitar') { salvarConsentimento('aceito'); esconderAviso(); }
      if (acao === 'recusar') { salvarConsentimento('recusado'); esconderAviso(); }
      if (acao === 'abrir-politica') abrirPolitica();
      if (acao === 'fechar-politica') fecharPolitica();
      if (acao === 'preferencias') mostrarAviso();
      return;
    }
    if (e.target === janela || e.target.closest('.privacidade__fechar')) fecharPolitica();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') fecharPolitica();
  });

  /* Link "Preferências de cookies" no rodapé */
  const copy = document.querySelector('.rodape__copy');
  if (copy) {
    copy.appendChild(document.createTextNode(' · '));
    const link = document.createElement('button');
    link.type = 'button';
    link.className = 'link-cookies';
    link.setAttribute('data-acao', 'preferencias');
    link.textContent = 'Preferências de cookies';
    copy.appendChild(link);
  }

  if (!lerConsentimento()) mostrarAviso();
}


/* -------------------------------------------------------------------------
   INTERAÇÕES DA PÁGINA
   ------------------------------------------------------------------------- */

/** Liga todos os botões [data-whatsapp] ao método enviarWhatsApp(). */
function ativarBotoesWhatsApp() {
  document.querySelectorAll('[data-whatsapp]').forEach(function (botao) {
    botao.addEventListener('click', function () {
      enviarWhatsApp(botao.getAttribute('data-whatsapp'));
    });
  });

  document.querySelectorAll('[data-link="instagram"]').forEach(function (link) {
    link.addEventListener('click', function () { rastrearEvento('clique_instagram'); });
  });

  const btnContato = document.getElementById('btnSalvarContato');
  if (btnContato) btnContato.addEventListener('click', salvarContato);
}

/** Abre e fecha o menu no mobile. */
function ativarMenu() {
  const botao = document.getElementById('btnMenu');
  const nav = document.getElementById('nav');
  if (!botao || !nav) return;

  botao.addEventListener('click', function () {
    const aberto = nav.classList.toggle('aberto');
    botao.setAttribute('aria-expanded', String(aberto));
    botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  });

  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('aberto');
      botao.setAttribute('aria-expanded', 'false');
    });
  });
}

/** Revela os blocos conforme entram na tela. */
function ativarRevelacao() {
  const alvos = document.querySelectorAll('.revelar');
  if (!alvos.length) return;

  if (!('IntersectionObserver' in window)) {
    alvos.forEach(function (el) { el.classList.add('visivel'); });
    return;
  }

  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visivel');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  alvos.forEach(function (el) { observador.observe(el); });
}

/** Mostra o botão flutuante depois que o usuário rola a página. */
function ativarBotaoFlutuante() {
  const botao = document.getElementById('btnFlutuante');
  if (!botao) return;

  const alternar = function () {
    botao.classList.toggle('visivel', window.scrollY > 420);
  };

  alternar();
  window.addEventListener('scroll', alternar, { passive: true });
}

/** Atualiza o ano do rodapé. */
function ativarAno() {
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = String(new Date().getFullYear());
}

/** Carrossel infinito de fotos do escritório (setas, bolinhas, toque e teclado). */
function ativarGaleria() {
  const trilha = document.getElementById('galeriaTrilha');
  const anterior = document.getElementById('galeriaAnterior');
  const proximo = document.getElementById('galeriaProximo');
  const caixaIndicadores = document.getElementById('galeriaIndicadores');
  if (!trilha || !anterior || !proximo) return;

  const cards = Array.from(trilha.querySelectorAll('.galeria__card'));
  const total = cards.length;
  if (!total) return;

  const reduzirMovimento = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const circular = function (i) { return ((i % total) + total) % total; };

  /* Uma bolinha para cada foto, criada a partir dos títulos dos cards */
  const indicadores = [];
  if (caixaIndicadores) {
    caixaIndicadores.innerHTML = '';
    cards.forEach(function (card, i) {
      const titulo = card.querySelector('h3');
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'galeria__indicador';
      botao.setAttribute('aria-label', 'Foto ' + (i + 1) + ' de ' + total +
        (titulo ? ': ' + titulo.textContent.trim() : ''));
      botao.addEventListener('click', function () { irPara(i); });
      caixaIndicadores.appendChild(botao);
      indicadores.push(botao);
    });
  }

  /* Cópias das fotos antes e depois das originais para o efeito infinito */
  const criarCopias = function () {
    const fragmento = document.createDocumentFragment();
    cards.forEach(function (card) {
      const copia = card.cloneNode(true);
      copia.setAttribute('aria-hidden', 'true');
      copia.classList.add('galeria__card--copia');
      fragmento.appendChild(copia);
    });
    return fragmento;
  };
  trilha.insertBefore(criarCopias(), cards[0]);
  trilha.appendChild(criarCopias());

  const obterPasso = function () {
    const espacamento = parseFloat(getComputedStyle(trilha).columnGap) || 0;
    return cards[0].getBoundingClientRect().width + espacamento;
  };

  /* "posicao" vai de -total a 2*total-1 (inclui as cópias); 0 é a primeira foto original */
  const pixelsDe = function (posicao) { return obterPasso() * (total + posicao); };
  const posicaoAtual = function () { return Math.round(trilha.scrollLeft / obterPasso()) - total; };

  let alvo = 0;

  const marcarIndicador = function (indice) {
    indicadores.forEach(function (botao, i) {
      const atual = i === indice;
      botao.classList.toggle('atual', atual);
      if (atual) botao.setAttribute('aria-current', 'true');
      else botao.removeAttribute('aria-current');
    });
  };

  const saltarSemAnimacao = function (posicao) {
    trilha.style.scrollSnapType = 'none';
    trilha.scrollLeft = pixelsDe(posicao);
    void trilha.offsetWidth; // aplica a posição antes de religar o encaixe
    trilha.style.scrollSnapType = '';
  };

  const rolarPara = function (posicao) {
    alvo = Math.max(-total, Math.min(2 * total - 1, posicao));
    trilha.scrollTo({ left: pixelsDe(alvo), behavior: reduzirMovimento ? 'auto' : 'smooth' });
    marcarIndicador(circular(alvo));
  };

  function irPara(indice) {
    /* Vai pelo caminho mais curto a partir da foto atual */
    const atual = posicaoAtual();
    let diferenca = circular(indice - atual);
    if (diferenca > total / 2) diferenca -= total;
    rolarPara(atual + diferenca);
  }

  /* Quando a rolagem termina, volta discretamente para o trecho das fotos originais */
  const normalizar = function () {
    const indice = circular(posicaoAtual());
    if (Math.abs(trilha.scrollLeft - pixelsDe(indice)) > 2) saltarSemAnimacao(indice);
    alvo = indice;
    marcarIndicador(indice);
  };

  let temporizador;
  trilha.addEventListener('scroll', function () {
    marcarIndicador(circular(posicaoAtual()));
    clearTimeout(temporizador);
    temporizador = setTimeout(normalizar, 180);
  }, { passive: true });
  if ('onscrollend' in window) {
    trilha.addEventListener('scrollend', function () {
      clearTimeout(temporizador);
      normalizar();
    });
  }

  /* Clique rápido várias vezes: soma a partir do destino, não da posição no meio da animação */
  anterior.addEventListener('click', function () { rolarPara(alvo - 1); });
  proximo.addEventListener('click', function () { rolarPara(alvo + 1); });

  trilha.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); rolarPara(alvo - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); rolarPara(alvo + 1); }
  });

  /* Ao girar o celular ou redimensionar, mantém a mesma foto na tela */
  let fotoAntesDoResize = 0;
  let aguardandoResize = false;
  window.addEventListener('resize', function () {
    if (!aguardandoResize) {
      fotoAntesDoResize = circular(alvo);
      aguardandoResize = true;
    }
    requestAnimationFrame(function () {
      saltarSemAnimacao(fotoAntesDoResize);
      alvo = fotoAntesDoResize;
      aguardandoResize = false;
    });
  });

  saltarSemAnimacao(0);
  marcarIndicador(0);
}

/** Perguntas frequentes: abre e fecha as respostas. */
function ativarPerguntasFrequentes() {
  const lista = document.getElementById('faqLista');
  if (!lista) return;

  const itens = Array.from(lista.querySelectorAll('.faq__item'));

  const definirAberto = function (item, aberto) {
    const botao = item.querySelector('.faq__pergunta');
    item.classList.toggle('aberto', aberto);
    if (botao) botao.setAttribute('aria-expanded', String(aberto));
  };

  /* Liga o modo sanfona (sem JavaScript, todas as respostas ficam visíveis) */
  itens.forEach(function (item) { definirAberto(item, false); });
  lista.classList.add('faq--ativo');

  itens.forEach(function (item) {
    const botao = item.querySelector('.faq__pergunta');
    if (!botao) return;

    botao.addEventListener('click', function () {
      const abrir = !item.classList.contains('aberto');
      definirAberto(item, abrir);

      if (abrir) {
        const texto = item.querySelector('.faq__texto');
        rastrearEvento('abrir_pergunta', { pergunta: texto ? texto.textContent.trim() : botao.id });
      }
    });
  });
}


/* -------------------------------------------------------------------------
   INICIALIZAÇÃO
   ------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', function () {
  preencherDados();
  ativarBotoesWhatsApp();
  ativarCookies();
  ativarMenu();
  ativarRevelacao();
  ativarBotaoFlutuante();
  ativarGaleria();
  ativarPerguntasFrequentes();
  ativarAno();
});
