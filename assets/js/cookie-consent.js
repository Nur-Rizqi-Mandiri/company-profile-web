// Inject GA4 and/or Meta Pixel only after explicit cookie consent
function loadConsentAnalytics() {
    // Guard against duplicate script injection or missing config
    if (window._analyticsLoaded || typeof CONFIG === 'undefined' || !CONFIG.analytics) return;
    window._analyticsLoaded = true;

    // Load Google Analytics 4 if Measurement ID is configured
    const gaId = CONFIG.analytics.ga4_id;
    if (gaId && gaId.trim() !== '') {
        const gaScript = document.createElement('script');
        gaScript.async = true;
        gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
        document.head.appendChild(gaScript);

        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { window.dataLayer.push(arguments); };
        window.gtag('js', new Date());
        window.gtag('config', gaId);
    }

    // Load Meta Pixel if Pixel ID is configured
    const pixelId = CONFIG.analytics.meta_pixel_id;
    if (pixelId && pixelId.trim() !== '') {
        /* eslint-disable */
        !function (f, b, e, v, n, t, s) {
            if (f.fbq) return; n = f.fbq = function () {
                n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
            };
            if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
            n.queue = []; t = b.createElement(e); t.async = !0;
            t.src = v; s = b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t, s);
        }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
        /* eslint-enable */
        window.fbq('init', pixelId);
        window.fbq('track', 'PageView');
    }
}

window.initCookieConsent = function () {
    const banner = document.getElementById('cookie-banner');
    const acceptBtn = document.getElementById('accept-cookies');
    const cookieName = 'cookieConsent_v1';

    if (!banner || !acceptBtn) {
        return;
    }

    // Load analytics immediately if user already granted consent previously
    if (localStorage.getItem(cookieName) === 'true') {
        loadConsentAnalytics();
    } else {
        // Delay display slightly so initial layout settles cleanly
        setTimeout(() => {
            banner.classList.add('show');
        }, 500);
    }

    // Persist consent, hide banner, and activate gated analytics on click
    acceptBtn.addEventListener('click', () => {
        localStorage.setItem(cookieName, 'true');
        banner.classList.remove('show');
        loadConsentAnalytics();
    });
};
