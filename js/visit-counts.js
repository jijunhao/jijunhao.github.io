// Busuanzi 2.3 JSONP. Use the same origin and page URL as the existing counter.
(() => {
    'use strict';
    const byId = id => document.getElementById(id);
    const views = byId('busuanzi_value_site_pv');
    const visitors = byId('busuanzi_value_site_uv');
    const pageViews = byId('busuanzi_value_page_pv');
    if (!views && !visitors && !pageViews) return;

    const asOf = byId('visit-asof');
    const label = asOf?.querySelector('time');
    const key = 'busuanzi.site.v1';
    const isCount = n => Number.isSafeInteger(n) && n >= 0;
    const isTotal = data => isCount(data?.site_pv) && isCount(data?.site_uv) && data.site_uv <= data.site_pv;

    function display(data, cachedAt) {
        if (views) views.textContent = data.site_pv;
        if (visitors) visitors.textContent = data.site_uv;
        if (asOf) asOf.hidden = !cachedAt;
        if (label && cachedAt) {
            label.dateTime = new Date(cachedAt).toISOString();
            label.textContent = new Date(cachedAt + 8 * 3600000).toISOString().slice(0, 16).replace('T', ' ');
        }
    }

    // Keep only aggregate readings. Never store a visitor identifier, a page URL, or a browsing history.
    try {
        const previous = JSON.parse(localStorage.getItem(key));
        const baseline = Date.parse(label?.dateTime) || 0;
        if (isTotal(previous) && Number.isSafeInteger(previous.at) &&
            previous.at > baseline && previous.at <= Date.now()) {
            display(previous, previous.at);
        }
    } catch { /* Blocked storage or invalid data: keep the dated HTML snapshot. */ }

    function accept(data) {
        if (pageViews && isCount(data?.page_pv)) {
            pageViews.textContent = data.page_pv;
            byId('busuanzi_container_page_pv').hidden = false;
        }
        if (!isTotal(data)) return;
        display(data);
        try {
            localStorage.setItem(key, JSON.stringify({
                at: Date.now(), site_pv: data.site_pv, site_uv: data.site_uv
            }));
        } catch { /* A successful response is useful even if storage is disabled. */ }
    }

    // A lookup also counts the visit. Only retry failed script loads, never a slow
    // or malformed response, and never refresh the counter on a timer.
    const backoff = [800, 2400];
    function request(attempt) {
        const script = document.createElement('script');
        const callback = 'BusuanziCallback_' + Math.floor(Math.random() * 1099511627776);
        const timeout = setTimeout(cleanup, 10000);
        function cleanup() {
            clearTimeout(timeout);
            script.onload = script.onerror = null;
            delete window[callback];
            script.remove();
        }
        window[callback] = data => {
            cleanup();
            accept(data);
        };
        script.onload = cleanup;
        script.onerror = () => {
            cleanup();
            if (attempt < backoff.length && navigator.onLine !== false) {
                setTimeout(() => request(attempt + 1), backoff[attempt]);
            }
        };
        script.async = true;
        script.referrerPolicy = 'no-referrer-when-downgrade';
        script.src = 'https://busuanzi.ibruce.info/busuanzi?jsonpCallback=' + callback;
        document.head.appendChild(script);
    }
    request(0);
})();
