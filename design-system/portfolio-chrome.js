/* Shared header geometry and optical rail alignment. No scroll-time raster work. */
(() => {
  'use strict';
  if (window.PortfolioChrome) return;
  const root = document.documentElement;
  let frame = null;
  let header = null;
  let headerHeight = 0;
  let resizeObserver = null;
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');

  function contentInset() {
    const current = document.querySelector('[data-portfolio-header]');
    return (current ? current.getBoundingClientRect().height : headerHeight) + 24;
  }

  function inkTop(label) {
    const baseline = label && label.querySelector('.wf-ink-baseline');
    const letter = label && Array.from(label.textContent.trim())[0];
    if (!baseline || !letter || !context) return null;
    const style = window.getComputedStyle(label);
    context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const ascent = context.measureText(letter).actualBoundingBoxAscent;
    return Number.isFinite(ascent) ? baseline.getBoundingClientRect().top - ascent : null;
  }

  function setVariable(element, name, value) {
    if (element.style.getPropertyValue(name) !== value) element.style.setProperty(name, value);
  }

  function measure() {
    frame = null;
    const nextHeader = document.querySelector('[data-portfolio-header]');
    if (header !== nextHeader) {
      if (resizeObserver) resizeObserver.disconnect();
      header = nextHeader;
      if (header && resizeObserver) resizeObserver.observe(header);
    }
    if (header) {
      headerHeight = header.getBoundingClientRect().height;
      setVariable(root, '--portfolio-header-height', `${headerHeight}px`);
    }
    document.querySelectorAll('.cs-concept-copy').forEach(caption => {
      const figure = caption.closest('.cs-concept');
      if (!figure || !caption.getClientRects().length || getComputedStyle(caption).position !== 'absolute') return;
      const copy = caption.getBoundingClientRect();
      const outer = figure.getBoundingClientRect();
      if (copy.top < outer.top || copy.bottom > outer.bottom) figure.setAttribute('data-caption-flow', '');
    });
    const shell = document.getElementById('wf-project-shell');
    if (!shell || shell.getAttribute('data-section-nav') !== 'sidebar' || !shell.getClientRects().length) return;
    const rail = shell.querySelector('aside');
    const sticky = shell.querySelector('.wf-case-rail-sticky');
    const firstLabel = shell.querySelector('.wf-section-link .wf-rail-label');
    const metadata = shell.querySelector('.wf-meta-heading');
    const metaLabel = metadata && metadata.querySelector('.wf-meta-label');
    if (!rail || !sticky || !firstLabel || !metadata || !metaLabel) return;
    const railInk = inkTop(firstLabel);
    const metadataInk = inkTop(metaLabel);
    if (railInk === null || metadataInk === null) return;
    // Compare local offsets, so scrolling/sticky engagement and the rail's own
    // overflow scroll cannot feed back into the normal-flow alignment margin.
    const navOffset = railInk - sticky.getBoundingClientRect().top + sticky.scrollTop;
    const metaOffset = metadataInk - metadata.getBoundingClientRect().top;
    const shift = Math.round((metaOffset - navOffset) * 1000) / 1000;
    setVariable(rail, '--wf-rail-shift', `${shift}px`);
  }

  function refresh() {
    if (frame === null) frame = window.requestAnimationFrame(measure);
  }

  window.PortfolioChrome = { refresh, contentInset };
  function start() {
    if (typeof ResizeObserver !== 'undefined') resizeObserver = new ResizeObserver(refresh);
    // The component runtime inserts its header after the document has loaded.
    // Ignore style/ARIA mutations, including our own custom-property writes.
    const observer = new MutationObserver(refresh);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true,
      attributeFilter: ['data-case-study', 'data-section-nav'] });
    window.addEventListener('resize', refresh, { passive: true });
    window.addEventListener('pageshow', refresh);
    if (document.fonts) {
      document.fonts.ready.then(refresh);
      if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', refresh);
    }
    refresh();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
