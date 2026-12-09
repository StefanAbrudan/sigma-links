// Sigma tracking for sigmabali.com and links.sigmabali.com: the same tags as tickets.sigmabali.com.
// Meta pixel (Sigma dataset), TikTok pixel, Google Tag Manager (GTM-MJXLKRMG carries Google Ads and GA4) and
// Microsoft Clarity. Everything loads after the page has finished, so it never slows the page down.
// Clicks to tickets, Megatix, WhatsApp and email are sent as events, so ads can retarget people who clicked.
(() => {
  const ID = { meta: '883659400341618', tiktok: 'DCBRMMJC77UD3GENSTJG', gtm: 'GTM-MJXLKRMG', clarity: 'zpb1lgru24' };
  const load = () => {
    // Meta pixel
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', ID.meta);
    window.fbq('track', 'PageView');
    // TikTok pixel
    !function (w, d, t) { w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || []; ttq.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie', 'holdConsent', 'revokeConsent', 'grantConsent'];
      ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); }; }; for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
      ttq.instance = function (t) { for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]); return e; };
      ttq.load = function (e, n) { var r = 'https://analytics.tiktok.com/i18n/pixel/events.js', o = n && n.partner; ttq._i = ttq._i || {}, ttq._i[e] = [], ttq._i[e]._u = r, ttq._t = ttq._t || {}, ttq._t[e] = +new Date, ttq._o = ttq._o || {}, ttq._o[e] = n || {};
        n = d.createElement('script'); n.type = 'text/javascript', n.async = !0, n.src = r + '?sdkid=' + e + '&lib=' + t; e = d.getElementsByTagName('script')[0]; e.parentNode.insertBefore(n, e); };
    }(window, document, 'ttq');
    window.ttq.load(ID.tiktok);
    window.ttq.page();
    // Google Tag Manager
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const g = document.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtm.js?id=' + ID.gtm;
    document.head.appendChild(g);
    // Microsoft Clarity
    (function (c, l, a, r, i, t, y) { c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); }; t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i; y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y); })(window, document, 'clarity', 'script', ID.clarity);
  };
  const start = () => setTimeout(load, 300);
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start, { once: true });

  // Outbound clicks. Tickets and Megatix links are "TicketClick"; WhatsApp and email are Meta's standard "Contact".
  document.addEventListener('click', (ev) => {
    const a = ev.target.closest && ev.target.closest('a[href]');
    if (!a) return;
    const href = a.href || '';
    let kind = '';
    if (/tickets\.sigmabali\.com/.test(href)) kind = 'tickets';
    else if (/megatix\./.test(href)) kind = 'megatix';
    else if (/wa\.me|whatsapp/.test(href)) kind = 'whatsapp';
    else if (/^mailto:/.test(href)) kind = 'email';
    if (!kind) return;
    const label = (a.querySelector('b') || a).textContent.trim().slice(0, 60);
    try {
      if (window.fbq) {
        if (kind === 'whatsapp' || kind === 'email') window.fbq('track', 'Contact', { content_name: label, content_category: kind });
        else window.fbq('trackCustom', 'TicketClick', { content_name: label, destination: kind });
      }
      if (window.ttq) window.ttq.track(kind === 'whatsapp' || kind === 'email' ? 'Contact' : 'ClickButton', { description: label });
      if (window.dataLayer) window.dataLayer.push({ event: kind === 'whatsapp' || kind === 'email' ? 'contact_click' : 'ticket_click', link_kind: kind, link_text: label, link_url: href.split('?')[0] });
      if (window.clarity) window.clarity('event', kind + '_click');
    } catch (_) {}
  }, true);
})();
