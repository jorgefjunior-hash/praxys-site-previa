/* Rastreamento da Praxys: GA4 + Pixel do Meta + origem do lead (UTM).
 * Carregado no <head> de todas as páginas. Para reaproveitar em outro site,
 * basta trocar os dois IDs abaixo.
 *
 * Padrão de UTM combinado (minúsculas, sem acento, "_" no lugar de espaço):
 *   utm_source   de onde veio        meta | google | instagram
 *   utm_medium   pago ou orgânico    pago | organico
 *   utm_campaign campanha + mês      raiox_2026_10
 *   utm_content  qual anúncio        video_drjorge_v1
 */
(() => {
  const GA4_ID        = 'G-1HRT250N3J';
  const META_PIXEL_ID = '1398521815186286'; // conjunto de dados "Praxys Site" (portfólio Jorge Ferreira)
  const CHAVE         = 'praxys_origem';
  const VALIDADE_DIAS = 30;

  /* ── Aviso de cookies (24/10/2026, card t_2ea52b04, Jurídico 05_AVISO_DE_COOKIES) ──
   * Página que carrega este script com data-consent="1" (hoje: /sistema/) só liga
   * GA4 e Pixel depois de "Aceitar" (localStorage praxys_consent, a mesma chave do
   * site novo, válida por 12 meses). Sem o atributo, o comportamento é o de antes.
   * A origem (UTM) abaixo roda sempre: fica no navegador e só sai na mensagem que
   * a pessoa decide mandar no WhatsApp (regra 7 do aviso).
   * 25/10 (card t_e3d07101, parecer Jurídico fase 2): o contador counterapi saiu
   * (a v1 respondia 410 e mandava o IP aos EUA sem aceite). Página com o atributo e
   * sem aviso próprio (#ck) ganha o aviso daqui; o link "Cookies" vai no fim da
   * página, a não ser que a tag diga data-ck-link="manual" (aí a página põe um
   * elemento com data-ck-abre). */
  const SCRIPT = document.currentScript;
  const PORTAO = !!(SCRIPT && SCRIPT.getAttribute('data-consent') === '1');
  const aceitou = () => {
    try {
      const c = JSON.parse(localStorage.getItem('praxys_consent') || 'null');
      return !!(c && c.v === 1 && c.escolha === 'aceito' && Date.now() - c.quando < 365 * 864e5);
    } catch (_) { return false; }
  };
  let medicao = false;
  const pendentes = [];
  const aoMedir = [];

  const ligaMedicao = () => {
    return; // PRÉVIA: GA4 e Pixel desligados
    if (medicao) return;
    medicao = true;

    /* ── Google Analytics 4 ─────────────────────────────────────────── */
    const ga = document.createElement('script');
    ga.async = true;
    ga.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
    document.head.appendChild(ga);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA4_ID);

    /* ── Pixel do Meta (só liga quando houver ID) ───────────────────── */
    if (META_PIXEL_ID) {
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', META_PIXEL_ID);
      fbq('track', 'PageView');
    }
    // Eventos desta mesma página que aconteceram antes do "Aceitar"
    pendentes.splice(0).forEach(([ev, opcoes]) => enviaMedicao(ev, opcoes));
    aoMedir.splice(0).forEach(fn => { try { fn(); } catch (_) {} });
  };
  // Código da página que só pode rodar com medição ligada (ex.: Purchase do Meta)
  window.praxysAoMedir = (fn) => { if (medicao) { try { fn(); } catch (_) {} } else aoMedir.push(fn); };
  // Chamado pelo botão "Aceitar" do aviso
  window.praxysLigaMedicao = ligaMedicao;

  /* ── Origem do lead ─────────────────────────────────────────────────
   * Vale o último clique que trouxe UTM (ou fbclid/gclid), por 30 dias.
   * Visita sem UTM não apaga a origem anterior: quem clicou no anúncio e
   * voltou depois pelo Google continua creditado ao anúncio. */
  const CAMPOS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'];
  const lerStorage = () => {
    try {
      const o = JSON.parse(localStorage.getItem(CHAVE) || 'null');
      if (o && Date.now() - o.quando < VALIDADE_DIAS * 864e5) return o;
    } catch (_) {}
    return null;
  };
  const params = new URLSearchParams(location.search);
  const daUrl = {};
  CAMPOS.forEach(c => { const v = params.get(c); if (v) daUrl[c] = v.slice(0, 100); });

  let origem = lerStorage();
  if (Object.keys(daUrl).length) {
    if (!daUrl.utm_source) daUrl.utm_source = daUrl.fbclid ? 'meta' : 'google';
    if (!daUrl.utm_medium) daUrl.utm_medium = 'pago';
    origem = { ...daUrl, entrada: location.pathname, quando: Date.now() };
    try { localStorage.setItem(CHAVE, JSON.stringify(origem)); } catch (_) {}
  } else if (!origem) {
    // Sem anúncio: registra só de onde veio (vale para esta visita, não é salvo)
    let ref = '';
    try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (_) {}
    const interno = ref === location.hostname;
    origem = { utm_source: ref && !interno ? ref.replace(/^www\./, '') : 'direto', utm_medium: 'organico', entrada: location.pathname };
  }

  // Campos prontos para mandar junto com o lead
  window.praxysOrigem = () => {
    const o = {};
    CAMPOS.forEach(c => { if (origem[c]) o[c] = origem[c]; });
    if (origem.entrada) o.entrada = origem.entrada;
    return o;
  };
  // Linha legível para e-mail e mensagem: "meta / pago / raiox_2026_10 / video_drjorge_v1"
  window.praxysOrigemTexto = () =>
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].map(c => origem[c]).filter(Boolean).join(' / ');

  /* ── Eventos ────────────────────────────────────────────────────────
   * praxysTrack('nome')                  evento comum
   * praxysTrack('raiox_lead', {lead:1})  conversão: vira "Lead" no Meta */
  function enviaMedicao(ev, opcoes) {
    try { gtag('event', ev); } catch (_) {}
    try {
      if (typeof fbq === 'function') {
        if (opcoes.lead) fbq('track', 'Lead', { content_name: ev });
        else fbq('trackCustom', ev);
      }
    } catch (_) {}
  }
  window.praxysTrack = (ev, opcoes = {}) => {
    if (medicao) enviaMedicao(ev, opcoes);
    else pendentes.push([ev, opcoes]);
  };

  // Cliques: data-track="nome" em qualquer elemento; links de WhatsApp sem
  // data-track contam como wa_click. Delegado no document para pegar também
  // os botões que o React desenha depois.
  document.addEventListener('click', (e) => {
    const el = e.target.closest && e.target.closest('[data-track], a[href*="wa.me"], a[href*="chat.whatsapp.com"]');
    if (!el) return;
    window.praxysTrack(el.dataset.track || 'wa_click');
  }, true);


  /* ── Aviso de cookies (texto do 05_AVISO_DE_COOKIES, igual ao da /sistema/) ── */
  const montaAviso = () => {
    if (!PORTAO || document.getElementById('ck')) return; // /sistema/ tem o próprio
    const css = document.createElement('style');
    css.textContent = '#pxck{position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:520px;margin:0 auto;background:#fff;color:#0D1B3E;border-radius:12px;box-shadow:0 14px 40px rgba(0,0,0,.4);padding:14px 16px;font:400 14px/1.45 Inter,system-ui,-apple-system,sans-serif;text-align:left;box-sizing:border-box}'
      + '#pxck[hidden]{display:none}#pxck p{margin:0 0 10px;color:#0D1B3E}#pxck a{color:#0D1B3E;font-weight:600;text-decoration:underline}'
      + '#pxck .longo{display:none}#pxck .bt{display:flex;gap:8px}'
      + '#pxck button{flex:1;min-height:42px;border-radius:999px;border:1.5px solid #0D1B3E;background:#fff;color:#0D1B3E;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}'
      + '@media (min-width:760px){#pxck .curto{display:none}#pxck .longo{display:inline}}'
      + '.pxck-link{background:none;border:0;padding:0;color:inherit;opacity:.7;font:inherit;font-size:12px;text-decoration:underline;cursor:pointer}'
      + '.pxck-rodape{display:block;text-align:center;padding:18px 0 22px;font-size:12px}';
    document.head.appendChild(css);
    const box = document.createElement('div');
    box.id = 'pxck';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-live', 'polite');
    box.setAttribute('aria-label', 'Aviso de cookies');
    box.hidden = true;
    box.innerHTML = '<p><span class="curto">Usamos cookies necessários e, se você permitir, cookies para medir visitas e mostrar anúncios da Praxys a quem visitou o site (Google e Meta).</span>'
      + '<span class="longo"><b>Cookies.</b> Usamos cookies necessários para o site funcionar. Com a sua permissão, usamos também cookies do Google Analytics e da Meta para medir visitas e mostrar anúncios da Praxys a quem visitou o site. Você escolhe.</span>'
      + ' <a href="/privacidade/">Saiba mais</a></p>'
      + '<div class="bt"><button type="button" data-pxck="aceito">Aceitar</button><button type="button" data-pxck="necessarios">Só os necessários</button></div>';
    document.body.appendChild(box);
    let c = null;
    try { c = JSON.parse(localStorage.getItem('praxys_consent') || 'null'); } catch (_) {}
    if (!(c && c.v === 1 && Date.now() - c.quando < 365 * 864e5)) box.hidden = false;
    box.addEventListener('click', (e) => {
      const b = e.target.closest('[data-pxck]');
      if (!b) return;
      const esc = b.getAttribute('data-pxck');
      try { localStorage.setItem('praxys_consent', JSON.stringify({ v: 1, escolha: esc, quando: Date.now() })); } catch (_) {}
      box.hidden = true;
      if (esc === 'aceito') ligaMedicao();
    });
    // Link "Cookies": qualquer elemento com data-ck-abre reabre o aviso (vale para React)
    document.addEventListener('click', (e) => {
      if (e.target.closest && e.target.closest('[data-ck-abre]')) { e.preventDefault(); box.hidden = false; }
    });
    if (SCRIPT.getAttribute('data-ck-link') !== 'manual' && !document.querySelector('[data-ck-abre]')) {
      const alvo = document.querySelector('.fim') || document.body;
      const link = document.createElement('button');
      link.type = 'button';
      link.className = 'pxck-link';
      link.setAttribute('data-ck-abre', '');
      link.textContent = 'Cookies';
      if (alvo === document.body) {
        const w = document.createElement('div');
        w.className = 'pxck-rodape';
        w.appendChild(link);
        document.body.insertBefore(w, box);
      } else {
        alvo.appendChild(document.createElement('br'));
        alvo.appendChild(link);
      }
    }
  };
  if (PORTAO) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montaAviso);
    else montaAviso();
  }

  if (!PORTAO || aceitou()) ligaMedicao();
})();
