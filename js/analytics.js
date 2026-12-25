/* Google Analytics 4: the only place the Measurement ID is set.
   Case-study navigation uses history.pushState; GA4 enhanced measurement
   records those page views, so do not also send page_view by hand. */
(() => {
  const measurementId = 'G-WL4GPKCH40';

  // The ACC prototype is also embedded in the case study; count only real page visits.
  if (window.self !== window.top) return;
  // Never load a second Google tag.
  if (document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  // Set only by /owner.html, in a browser the site owner chose to mark. Everyone else gets the plain config.
  let owner = false;
  try { owner = window.localStorage.getItem('portfolio-traffic') === 'owner'; } catch { /* storage blocked: count as a visitor */ }
  if (owner) window.gtag('config', measurementId, { traffic_type: 'owner' });
  else window.gtag('config', measurementId);

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(tag);
})();
