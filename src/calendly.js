import popupFitCss from './calendly-popup.css?inline';

/** Public 30-minute demo booking page (same event as fumind-website). */
export const CALENDLY_URL = 'https://calendly.com/akshay-paranjape-meet/30min';

/** Site accent for Calendly primary_color (no #). */
export const CALENDLY_PRIMARY = '52c8f2';

export function calendlyEmbedUrl(extra = {}) {
  const params = new URLSearchParams({
    hide_gdpr_banner: '1',
    hide_event_type_details: '1',
    primary_color: CALENDLY_PRIMARY,
    ...extra,
  });
  return `${CALENDLY_URL}?${params.toString()}`;
}

const SCRIPT_SRC = 'https://assets.calendly.com/assets/external/widget.js';
const CSS_HREF = 'https://assets.calendly.com/assets/external/widget.css';

let loadPromise = null;
let opening = false;
let readyWatcher = null;

function ensurePreconnect() {
  const origins = [
    'https://assets.calendly.com',
    'https://calendly.com',
  ];
  origins.forEach((href) => {
    if (document.querySelector(`link[data-calendly-preconnect="${href}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'preconnect';
    link.href = href;
    link.crossOrigin = 'anonymous';
    link.dataset.calendlyPreconnect = href;
    document.head.appendChild(link);
  });
}

function ensurePopupFitStyles() {
  let style = document.querySelector('style[data-calendly-fit]');
  if (!style) {
    style = document.createElement('style');
    style.dataset.calendlyFit = 'true';
    document.head.appendChild(style);
  }
  style.textContent = popupFitCss;
}

function showBrandedLoader() {
  if (document.querySelector('.fumind-calendly-loader')) return;
  const el = document.createElement('div');
  el.className = 'fumind-calendly-loader';
  el.setAttribute('role', 'status');
  el.setAttribute('aria-live', 'polite');
  el.innerHTML =
    '<div class="fumind-calendly-loader-card"><span class="status" aria-hidden="true"></span>Opening scheduler…</div>';
  document.body.appendChild(el);
}

function hideBrandedLoader() {
  const el = document.querySelector('.fumind-calendly-loader');
  if (!el) return;
  el.classList.add('is-leaving');
  window.setTimeout(() => el.remove(), 200);
}

function clearReadyWatcher() {
  if (!readyWatcher) return;
  readyWatcher();
  readyWatcher = null;
}

function watchForCalendlyReady(onReady) {
  clearReadyWatcher();
  let done = false;

  const finish = () => {
    if (done) return;
    done = true;
    clearReadyWatcher();
    onReady();
  };

  const onMessage = (event) => {
    if (event.origin !== 'https://calendly.com') return;
    const name = event.data?.event;
    if (typeof name === 'string' && name.startsWith('calendly.')) {
      finish();
    }
  };

  const onClick = (event) => {
    // User dismissed Calendly before it finished loading
    if (event.target?.classList?.contains('calendly-close-overlay')) {
      finish();
    }
  };

  window.addEventListener('message', onMessage);
  document.addEventListener('click', onClick, true);

  const poll = window.setInterval(() => {
    const iframe = document.querySelector('.calendly-overlay iframe');
    if (!iframe) return;
    if (iframe.dataset.fumindReadyBound === '1') return;
    iframe.dataset.fumindReadyBound = '1';
    iframe.addEventListener('load', finish, { once: true });
    // If iframe is already complete
    try {
      if (iframe.contentDocument?.readyState === 'complete') finish();
    } catch {
      // Cross-origin — rely on postMessage / load
    }
  }, 80);

  const timeout = window.setTimeout(finish, 8000);

  readyWatcher = () => {
    window.clearInterval(poll);
    window.clearTimeout(timeout);
    window.removeEventListener('message', onMessage);
    document.removeEventListener('click', onClick, true);
  };
}

/** Load Calendly widget CSS + JS once; resolves with window.Calendly. */
export function loadCalendly() {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Calendly requires a browser'));
  }

  ensurePreconnect();
  ensurePopupFitStyles();

  if (window.Calendly) {
    return Promise.resolve(window.Calendly);
  }
  if (loadPromise) return loadPromise;

  loadPromise = new Promise((resolve, reject) => {
    if (!document.querySelector('link[data-calendly-widget]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = CSS_HREF;
      link.dataset.calendlyWidget = 'true';
      document.head.appendChild(link);
    }

    const finish = () => {
      ensurePopupFitStyles();
      if (!window.Calendly) {
        loadPromise = null;
        reject(new Error('Calendly failed to initialize'));
        return;
      }
      resolve(window.Calendly);
    };

    const existing = document.querySelector('script[data-calendly-widget]');
    if (existing) {
      if (window.Calendly) {
        finish();
        return;
      }
      existing.addEventListener('load', finish, { once: true });
      existing.addEventListener(
        'error',
        () => {
          loadPromise = null;
          reject(new Error('Failed to load Calendly script'));
        },
        { once: true },
      );
      return;
    }

    const script = document.createElement('script');
    script.src = SCRIPT_SRC;
    script.async = true;
    script.dataset.calendlyWidget = 'true';
    script.onload = finish;
    script.onerror = () => {
      loadPromise = null;
      reject(new Error('Failed to load Calendly script'));
    };
    document.body.appendChild(script);
  });

  return loadPromise;
}

/** Warm Calendly assets after first paint so the first CTA click is faster. */
export function prefetchCalendly() {
  if (typeof window === 'undefined') return;
  const run = () => {
    loadCalendly().catch(() => {});
  };
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(run, { timeout: 2500 });
  } else {
    window.setTimeout(run, 1200);
  }
}

export function removeCalendlyBadge() {
  document.querySelectorAll('.calendly-badge-widget').forEach((el) => el.remove());
}

/** Open the Calendly scheduling modal with a single branded loading state. */
export function openCalendlyPopup(event) {
  if (event?.preventDefault) event.preventDefault();
  if (opening) return;
  opening = true;

  ensurePopupFitStyles();
  showBrandedLoader();

  loadCalendly()
    .then((Calendly) => {
      watchForCalendlyReady(() => {
        hideBrandedLoader();
        opening = false;
      });
      Calendly.initPopupWidget({ url: calendlyEmbedUrl() });
    })
    .catch(() => {
      hideBrandedLoader();
      opening = false;
      window.open(CALENDLY_URL, '_blank', 'noopener,noreferrer');
    });
}

export function mountCalendlyBadge() {
  return loadCalendly().then((Calendly) => {
    removeCalendlyBadge();
    Calendly.initBadgeWidget({
      url: calendlyEmbedUrl(),
      text: 'Book a demo',
      color: '#52c8f2',
      textColor: '#081520',
      branding: false,
    });
  });
}
