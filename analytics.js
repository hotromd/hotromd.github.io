/*
 * Analytics for mdhelper.github.io
 * - GA4 (G-701DBS4FC7) loads directly via gtag.js (do not duplicate GA4 inside GTM).
 * - GTM (GTM-P73QGZML) is kept for Search Console verification and future tags.
 */
(function () {
    var GA_ID = 'G-701DBS4FC7';
    var GTM_ID = 'GTM-P73QGZML';

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;

    // Skip tracking on localhost or direct file:// opens
    if (/^(localhost|127\.0\.0\.1|)$/.test(location.hostname)) return;

    function loadScript(src) {
        var s = document.createElement('script');
        s.async = true;
        s.src = src;
        document.head.appendChild(s);
    }

    // GA4 (auto page_view; outbound clicks handled by Enhanced Measurement)
    loadScript('https://www.googletagmanager.com/gtag/js?id=' + GA_ID);
    gtag('js', new Date());
    gtag('config', GA_ID);

    // GTM
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    loadScript('https://www.googletagmanager.com/gtm.js?id=' + GTM_ID);

    // Track button interactions using only aria-label/title/id (never user document text).
    document.addEventListener('click', function (e) {
        var el = e.target.closest && e.target.closest('button');
        if (!el) return;
        var label = (el.getAttribute('aria-label') || el.title || el.id || '').trim().slice(0, 40);
        if (label) gtag('event', 'button_click', { action_label: label });
    });
})();
