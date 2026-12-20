/* Lucide v1.8.0 — ISC. Five official icon definitions; see lucide-LICENSE. */
(function () {
  const icons = {"image":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2","ry":"2"}],["circle",{"cx":"9","cy":"9","r":"2"}],["path",{"d":"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}]],"bell":[["path",{"d":"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{"d":"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]],"check":[["path",{"d":"M20 6 9 17l-5-5"}]],"triangle-alert":[["path",{"d":"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{"d":"M12 9v4"}],["path",{"d":"M12 17h.01"}]],"arrow-right":[["path",{"d":"M5 12h14"}],["path",{"d":"m12 5 7 7-7 7"}]]};
  // Lucide createElement's recursive SVG construction, scoped to this component.
  function createSVGElement([tag, attrs, children]) {
    const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attrs).forEach(name => element.setAttribute(name, String(attrs[name])));
    if (children?.length) children.forEach(child => element.appendChild(createSVGElement(child)));
    return element;
  }
  window.AccCardIcons = {
    createIcons({root, attrs = {}}) {
      root.querySelectorAll('[data-lucide]').forEach(placeholder => {
        const name = placeholder.getAttribute('data-lucide');
        const nodes = icons[name];
        if (!nodes) throw new Error('Unknown ACC card icon: ' + name);
        const svg = createSVGElement(['svg', {
          xmlns: 'http://www.w3.org/2000/svg', width: 24, height: 24,
          viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
          'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
          ...attrs, class: 'lucide lucide-' + name, 'aria-hidden': 'true'
        }, nodes]);
        placeholder.replaceWith(svg);
      });
    }
  };
})();


/* Approved ACC card component: direct source integration for the DC React runtime. */
(function () {
  const markup = "<div id=\"acc-principle-cards\" role=\"group\" aria-label=\"Four equal-size design direction cards for the ACC course evaluation case study\" data-pt-surface=\"light\">\n  <style>\n    #acc-principle-cards {\n      --pc-bg: #FCFCFE;\n      --pc-surface: #FFFFFF;\n      --pc-surface-2: #F7F7FB;\n      --pc-surface-3: #F1F1F7;\n      --pc-border: #E3E5EE;\n      --pc-text: #11131A;\n      --pc-muted: #626C83;\n      --pc-faint: #C7CCDA;\n      --pc-purple: #8b5cf6;\n      --pc-purple-soft: rgba(139, 92, 246, 0.17);\n      --pc-inner-card-w: 122px;\n      --pc-inner-card-h: 142px;\n      color: var(--pc-text);\n      background: var(--pc-bg);\n      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n      padding: 34px 24px 42px;\n      min-width: 0;\n    }\n\n    #acc-principle-cards * { box-sizing: border-box; }\n\n    #acc-principle-cards .pc-heading {\n      width: min(100%, 1224px);\n      margin: 0 auto 28px;\n    }\n\n    #acc-principle-cards .pc-eyebrow {\n      margin: 0 0 8px;\n      color: var(--pc-muted);\n      font-size: 12px;\n      font-weight: 500;\n      letter-spacing: 0.14em;\n      text-transform: uppercase;\n    }\n\n    #acc-principle-cards h2 {\n      margin: 0;\n      max-width: 680px;\n      color: var(--pc-text);\n      font-size: clamp(25px, 3vw, 38px);\n      line-height: 1.1;\n      font-weight: 500;\n      letter-spacing: -0.025em;\n    }\n\n    #acc-principle-cards .pc-intro {\n      margin: 12px 0 0;\n      max-width: 760px;\n      color: var(--pc-muted);\n      font-size: 14px;\n      line-height: 1.55;\n    }\n\n    #acc-principle-cards .pc-grid {\n      display: grid;\n      grid-template-columns: repeat(4, 288px);\n      gap: 24px;\n      justify-content: center;\n      align-items: stretch;\n    }\n\n    #acc-principle-cards .pc-card {\n      width: 288px;\n      height: 251px;\n      overflow: hidden;\n      background: var(--pc-surface);\n      border: 1px solid var(--pc-border);\n      border-radius: 22px;\n      color: var(--pc-text);\n    }\n\n    #acc-principle-cards .pc-description {\n      padding: 22px 20px 24px;\n    }\n\n    #acc-principle-cards .pc-card-title {\n      margin: 0;\n      text-align: left;\n    }\n\n    #acc-principle-cards .pc-card-sentence {\n      margin: 7px 0 0;\n      max-width: 320px;\n      min-height: 45px;\n      text-align: left;\n    }\n\n    #acc-principle-cards .pc-visual {\n      position: relative;\n      width: 286px;\n      height: 177px;\n      overflow: hidden;\n      border-bottom: 1px solid var(--pc-border);\n      background-color: var(--pc-surface);\n    }\n\n    #acc-principle-cards .pc-footer {\n      height: 72px;\n      padding: 14px 16px 12px;\n      display: flex;\n      flex-direction: column;\n      justify-content: flex-start;\n      gap: 4px;\n      background: var(--pc-surface-2);\n    }\n\n    #acc-principle-cards .pc-title {\n      font-size: 14px;\n      line-height: 1.2;\n      font-weight: 500;\n      color: var(--pc-text);\n    }\n\n    #acc-principle-cards .pc-number {\n      font-size: 11px;\n      line-height: 1.2;\n      color: var(--pc-muted);\n      letter-spacing: 0.08em;\n    }\n\n    /* 01 — Clear entry */\n    #acc-principle-cards .entry-frame {\n      position: absolute;\n      left: 50%;\n      top: 50%;\n      width: var(--pc-inner-card-w);\n      height: var(--pc-inner-card-h);\n      transform: translate(-50%, -50%);\n      padding: 9px;\n      border: 1px solid var(--pc-border);\n      border-radius: 9px;\n      background: var(--pc-surface);\n    }\n\n    #acc-principle-cards .entry-media {\n      height: 66px;\n      display: grid;\n      place-items: center;\n      color: var(--pc-muted);\n      border-radius: 6px;\n      background: var(--pc-surface-2);\n    }\n\n    #acc-principle-cards .entry-media i { width: 23px; height: 23px; }\n\n    #acc-principle-cards .microcopy {\n      display: grid;\n      gap: 5px;\n      margin: 9px 2px 10px;\n    }\n\n    #acc-principle-cards .micro-line {\n      height: 4px;\n      border-radius: 999px;\n      background: var(--pc-faint);\n    }\n\n    #acc-principle-cards .micro-line.short { width: 63%; }\n    #acc-principle-cards .micro-line.medium { width: 82%; }\n\n    #acc-principle-cards .entry-cta {\n      height: 28px;\n      padding: 0 8px 0 10px;\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      color: #ffffff;\n      border: 1px solid var(--pc-purple);\n      border-radius: 7px;\n      background: var(--pc-purple);\n    }\n\n    #acc-principle-cards .entry-cta .cta-line {\n      width: 58px;\n      height: 4px;\n      border-radius: 999px;\n      background: rgba(255, 255, 255, 0.92);\n    }\n\n    #acc-principle-cards .entry-cta i { width: 14px; height: 14px; }\n\n    /* 02 — Timing clarity */\n    #acc-principle-cards .timing-stage {\n      position: absolute;\n      left: 50%;\n      top: 50%;\n      width: 214px;\n      height: 96px;\n      transform: translate(-50%, -47%);\n    }\n\n    #acc-principle-cards .timing-reveal { position: absolute; inset: 0; }\n\n    #acc-principle-cards .timing-label {\n      position: absolute;\n      color: var(--pc-muted);\n      font-size: 11px;\n      line-height: 1;\n      font-weight: 500;\n      letter-spacing: 0.08em;\n      white-space: nowrap;\n    }\n\n    #acc-principle-cards .timing-label.course { left: 0; top: 0; }\n    #acc-principle-cards .timing-label.window { right: 0; bottom: 0; color: #5B3DC2; }\n\n    #acc-principle-cards .course-track {\n      position: absolute;\n      left: 4px;\n      right: 4px;\n      top: 45px;\n      height: 4px;\n      border-radius: 999px;\n    }\n\n    #acc-principle-cards .course-track-fill {\n      position: absolute;\n      inset: 0;\n      border-radius: 999px;\n      background: #C7CCDA;\n      transform-origin: left center;\n      transform: scaleX(1);\n    }\n\n    #acc-principle-cards .course-endpoint {\n      position: absolute;\n      top: 47px;\n      width: 8px;\n      height: 8px;\n      transform: translateY(-50%);\n      border: 1px solid #AEB5C7;\n      border-radius: 50%;\n      background: var(--pc-surface);\n    }\n\n    #acc-principle-cards .course-endpoint.start { left: 0px; }\n    #acc-principle-cards .course-endpoint.end { left: 206px; }\n\n    #acc-principle-cards .fixed-window {\n      position: absolute;\n      left: 116px;\n      top: 30px;\n      width: 76px;\n      height: 34px;\n      border: 1px solid var(--pc-purple);\n      border-radius: 6px;\n      background: var(--pc-purple-soft);\n      box-shadow: inset 0 0 0 1px rgba(139, 92, 246, 0.06);\n    }\n\n    #acc-principle-cards .fixed-window::before,\n    #acc-principle-cards .fixed-window::after {\n      content: \"\";\n      position: absolute;\n      top: 7px;\n      bottom: 7px;\n      width: 1px;\n      background: rgba(186, 164, 255, 0.72);\n    }\n\n    #acc-principle-cards .fixed-window::before { left: 8px; }\n    #acc-principle-cards .fixed-window::after { right: 8px; }\n\n    #acc-principle-cards .fixed-window .window-segment {\n      position: absolute;\n      left: 9px;\n      right: 9px;\n      top: 14px;\n      height: 4px;\n      border-radius: 999px;\n      background: var(--pc-purple);\n    }\n\n    #acc-principle-cards .window-bracket {\n      position: absolute;\n      left: 124px;\n      top: 69px;\n      width: 60px;\n      height: 8px;\n      border-right: 1px solid #B9A8F5;\n      border-bottom: 1px solid #B9A8F5;\n      border-left: 1px solid #B9A8F5;\n    }\n\n    /* 03 — Reminder support */\n    #acc-principle-cards .calendar {\n      position: absolute;\n      left: 50%;\n      top: 50%;\n      width: var(--pc-inner-card-w);\n      height: var(--pc-inner-card-h);\n      transform: translate(-50%, -47%);\n      border: 1px solid var(--pc-border);\n      border-radius: 12px;\n      background: var(--pc-surface);\n      overflow: visible;\n    }\n\n    #acc-principle-cards .calendar-top {\n      height: 30px;\n      padding: 12px 13px 0;\n      border-bottom: 1px solid var(--pc-border);\n    }\n\n    #acc-principle-cards .calendar-heading-line {\n      width: 42px;\n      height: 4px;\n      border-radius: 999px;\n      background: var(--pc-faint);\n    }\n\n    #acc-principle-cards .calendar-ring {\n      position: absolute;\n      top: -9px;\n      width: 7px;\n      height: 18px;\n      border: 1px solid #AEB5C7;\n      border-radius: 999px;\n      background: var(--pc-surface);\n    }\n\n    #acc-principle-cards .calendar-ring.one { left: 24px; }\n    #acc-principle-cards .calendar-ring.two { right: 24px; }\n\n    #acc-principle-cards .date-grid {\n      display: grid;\n      grid-template-columns: repeat(3, 1fr);\n      gap: 6px;\n      padding: 8px 11px;\n    }\n\n    #acc-principle-cards .date-cell {\n      height: 27px;\n      display: grid;\n      place-items: center;\n      color: var(--pc-muted);\n      border: 1px solid #E3E5EC;\n      border-radius: 7px;\n      background: transparent;\n    }\n\n    #acc-principle-cards .date-cell.selected {\n      color: var(--pc-purple);\n      border-color: var(--pc-purple);\n      background: var(--pc-purple-soft);\n    }\n\n    #acc-principle-cards .date-cell i { width: 13px; height: 13px; }\n\n    /* 04 — Testimonials */\n    #acc-principle-cards .pc-visual-testimonial {\n      display: flex;\n      align-items: center;\n      justify-content: center;\n    }\n\n    #acc-principle-cards .testimonial-illustration {\n      display: block;\n      width: min(85%, 516px);\n      height: auto;\n    }\n\n    #acc-principle-cards .ts-illustration-card {\n      fill: var(--pc-surface);\n      stroke: var(--pc-border);\n      stroke-width: 1;\n      vector-effect: non-scaling-stroke;\n    }\n\n    #acc-principle-cards .ts-illustration-portrait-bg { fill: var(--pc-surface-3); }\n    #acc-principle-cards .ts-illustration-silhouette { fill: var(--pc-faint); }\n    #acc-principle-cards .ts-illustration-bar { fill: var(--pc-faint); }\n    #acc-principle-cards .ts-illustration-panel { fill: var(--pc-purple-soft); }\n    #acc-principle-cards .ts-illustration-quote-bar { fill: #CFC6EA; }\n    #acc-principle-cards .ts-illustration-quote-mark {\n      fill: var(--pc-purple);\n      font-family: Georgia, \"Times New Roman\", serif;\n    }\n\n    @media (max-width: 1279px) {\n      #acc-principle-cards .pc-grid { grid-template-columns: repeat(2, 288px); }\n    }\n\n    @media (max-width: 660px) {\n      #acc-principle-cards { padding: 26px 14px 34px; }\n      #acc-principle-cards .pc-heading { margin-bottom: 22px; }\n      #acc-principle-cards .pc-grid { grid-template-columns: 288px; gap: 18px; }\n    }\n    /* Larger shared surface; illustration space grows faster than its objects. */\n    #acc-principle-cards .pc-heading { width: min(100%, 1512px); }\n    #acc-principle-cards .pc-grid {\n      grid-template-columns: repeat(2, minmax(0, 1fr));\n    }\n    #acc-principle-cards .pc-card { width: 100%; height: auto; }\n    #acc-principle-cards .pc-visual {\n      width: 100%; height: 254px; border-bottom: none;\n      --pc-art-scale: 1; --pc-vshift: 0px;\n    }\n    #acc-principle-cards .entry-frame {\n      transform: translate(-50%, calc(-50% + var(--pc-vshift, 0px))) scale(calc(var(--pc-art-scale) * 1.12));\n    }\n    #acc-principle-cards .timing-stage,\n    #acc-principle-cards .calendar {\n      transform: translate(-50%, calc(-47% + var(--pc-vshift, 0px))) scale(calc(var(--pc-art-scale) * 1.12));\n    }\n    #acc-principle-cards .timing-label { font-size: 12.5px; }\n    @media (max-width: 699px) {\n      #acc-principle-cards { padding: 26px 12px 34px; }\n      #acc-principle-cards .pc-grid { grid-template-columns: minmax(0, 1fr); gap: 20px; }\n    }\n    /* Motion remains inside the fixed illustration areas. */\n    #acc-principle-cards .entry-media svg { width: 23px; height: 23px; }\n    #acc-principle-cards .entry-cta svg { width: 14px; height: 14px; }\n    #acc-principle-cards .date-cell svg { width: 13px; height: 13px; }\n    #acc-principle-cards .entry-cta {\n      width: 100%; font: inherit; padding-inline: 10px; justify-content: center;\n    }\n    #acc-principle-cards .calendar-top { padding-top: 7px; }\n    #acc-principle-cards .calendar-month {\n      color: var(--pc-text); font-size: 12px; font-weight: 500; line-height: 1.2;\n    }\n    #acc-principle-cards .date-cell { min-width: 0; padding: 0; font: inherit; }\n    #acc-principle-cards .date-cell.selected { animation: pc-date-emphasis 5s ease-in-out 1; }\n    #acc-principle-cards .date-cell:not(.selected) i,\n    #acc-principle-cards .date-cell:not(.selected) svg { display: none; }\n    #acc-principle-cards .date-cell.selected i,\n    #acc-principle-cards .date-cell.selected svg { display: block; }\n    @media (pointer: coarse) {\n      #acc-principle-cards .calendar { width: 180px; height: 200px; }\n      #acc-principle-cards .date-cell { height: 46px; }\n      #acc-principle-cards .entry-cta { height: 48px; }\n      #acc-principle-cards .entry-frame { height: 162px; }\n    }\n    #acc-principle-cards .date-cell.selected i,\n    #acc-principle-cards .date-cell.selected svg {\n      animation: pc-bell-ring 5s ease-in-out 1; transform-origin: center 20%;\n    }\n    #acc-principle-cards .date-cell.selected.is-ringing i,\n    #acc-principle-cards .date-cell.selected.is-ringing svg {\n      animation: pc-bell-selected .6s ease-out 1;\n    }\n    @keyframes pc-date-emphasis {\n      0%, 18%, 80%, 100% { box-shadow: 0 0 0 0 rgba(139,92,246,0); }\n      29%, 47% { background: rgba(139,92,246,.3); box-shadow: 0 0 10px rgba(139,92,246,.18); }\n    }\n    @keyframes pc-bell-ring {\n      0%, 24%, 47%, 100% { transform: rotate(0); }\n      28%, 36% { transform: rotate(12deg); } 32%, 40% { transform: rotate(-10deg); } 44% { transform: rotate(5deg); }\n    }\n    @keyframes pc-bell-selected {\n      0%, 100% { transform: rotate(0); }\n      15% { transform: rotate(14deg); }\n      32% { transform: rotate(-12deg); }\n      49% { transform: rotate(9deg); }\n      66% { transform: rotate(-6deg); }\n      82% { transform: rotate(3deg); }\n    }\n    #acc-principle-cards .pc-card.is-offscreen *,\n    #acc-principle-cards.is-hidden .pc-card * { animation-play-state: paused !important; }\n    @media (prefers-reduced-motion: reduce) {\n      #acc-principle-cards * { animation: none !important; }\n    }\n\n    #acc-principle-cards { padding: 0; background: transparent; container-type: inline-size; }\n    #acc-principle-cards .pc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }\n    @container (max-width: 623px) {\n      #acc-principle-cards .pc-grid { grid-template-columns: minmax(0, 1fr); gap: 20px; }\n    }\n    #acc-principle-cards .cursor-interaction { cursor: pointer; }\n  </style>\n\n  <section class=\"pc-grid\" aria-label=\"Design direction cards\">\n    <article class=\"pc-card\">\n      <div class=\"pc-description\">\n        <h3 class=\"pc-card-title pt-takeaway\">Show how feedback gets used</h3>\n        <p class=\"pc-card-sentence pt-support\">Student testimonials connect one response to a visible change.</p>\n      </div>\n      <div class=\"pc-visual pc-visual-testimonial\" role=\"img\" aria-label=\"A student portrait beside a testimonial panel with opening and closing quotation marks around abstract quote lines\">\n        <svg class=\"testimonial-illustration\" viewBox=\"0 0 602 278\" aria-hidden=\"true\">\n          <rect class=\"ts-illustration-card\" x=\"26\" y=\"26\" width=\"550\" height=\"226\" rx=\"11\"></rect>\n          <circle class=\"ts-illustration-portrait-bg\" cx=\"106\" cy=\"110\" r=\"56\"></circle>\n          <path class=\"ts-illustration-silhouette\" transform=\"translate(106 110)\" d=\"M0 -24a16 16 0 1 0 0 32 16 16 0 0 0 0-32zM-30 38a30 30 0 0 1 60 0z\"></path>\n          <rect class=\"ts-illustration-bar\" x=\"68\" y=\"188\" width=\"76\" height=\"8\" rx=\"4\"></rect>\n          <rect class=\"ts-illustration-bar\" x=\"79\" y=\"204\" width=\"54\" height=\"8\" rx=\"4\"></rect>\n          <rect class=\"ts-illustration-panel\" x=\"190\" y=\"50\" width=\"362\" height=\"178\" rx=\"20\"></rect>\n          <text class=\"ts-illustration-quote-mark\" x=\"222\" y=\"97\" font-size=\"38\">&#8220;</text>\n          <rect class=\"ts-illustration-quote-bar\" x=\"218\" y=\"112\" width=\"306\" height=\"12\" rx=\"6\"></rect>\n          <rect class=\"ts-illustration-quote-bar\" x=\"218\" y=\"126\" width=\"262\" height=\"12\" rx=\"6\"></rect>\n          <rect class=\"ts-illustration-quote-bar\" x=\"218\" y=\"140\" width=\"194\" height=\"12\" rx=\"6\"></rect>\n          <rect class=\"ts-illustration-quote-bar\" x=\"218\" y=\"154\" width=\"128\" height=\"12\" rx=\"6\"></rect>\n          <text class=\"ts-illustration-quote-mark\" x=\"520\" y=\"208\" font-size=\"38\" text-anchor=\"end\">&#8221;</text>\n        </svg>\n      </div>\n    </article>\n\n    <article class=\"pc-card\">\n      <div class=\"pc-description\">\n        <h3 class=\"pc-card-title pt-takeaway\">Show students where to start</h3>\n        <p class=\"pc-card-sentence pt-support\">One button takes them straight to their evaluation.</p>\n      </div>\n      <div class=\"pc-visual\" role=\"group\" aria-label=\"A low-fidelity content card with one clear primary action\">\n        <div class=\"entry-frame\">\n          <div class=\"entry-media\"><i data-lucide=\"image\" aria-hidden=\"true\"></i></div>\n          <div class=\"microcopy\" aria-hidden=\"true\">\n            <span class=\"micro-line medium\"></span>\n            <span class=\"micro-line short\"></span>\n          </div>\n          <div class=\"entry-cta\" aria-hidden=\"true\">\n            <span class=\"cta-line\"></span>\n            <i data-lucide=\"arrow-right\" aria-hidden=\"true\"></i>\n          </div>\n        </div>\n      </div>\n    </article>\n\n    <article class=\"pc-card\">\n      <div class=\"pc-description\">\n        <h3 class=\"pc-card-title pt-takeaway\">Show when their evaluation opens</h3>\n        <p class=\"pc-card-sentence pt-support\">Students pick their course length to see their window.</p>\n      </div>\n      <div class=\"pc-visual\" role=\"img\" aria-label=\"A fixed evaluation window highlighted within a course timeline\">\n        <div class=\"timing-stage\" aria-hidden=\"true\">\n          <div class=\"timing-label course\">COURSE LENGTH</div>\n          <div class=\"timing-reveal\">\n            <div class=\"course-track\"><span class=\"course-track-fill\"></span></div>\n            <span class=\"course-endpoint start\"></span>\n            <span class=\"course-endpoint end\"></span>\n            <div class=\"fixed-window\"><span class=\"window-segment\"></span></div>\n            <div class=\"window-bracket\"></div>\n            <div class=\"timing-label window\">EVALUATION WINDOW</div>\n          </div>\n        </div>\n      </div>\n    </article>\n\n    <article class=\"pc-card\">\n      <div class=\"pc-description\">\n        <h3 class=\"pc-card-title pt-takeaway\">Put the evaluation on their calendar</h3>\n        <p class=\"pc-card-sentence pt-support\">One button saves their evaluation dates as a reminder.</p>\n      </div>\n      <div class=\"pc-visual\" role=\"group\" aria-label=\"A simplified calendar with one date selected for a reminder\">\n        <div class=\"calendar\">\n          <span class=\"calendar-ring one\"></span>\n          <span class=\"calendar-ring two\"></span>\n          <div class=\"calendar-top\"><span class=\"calendar-month\">March</span></div>\n          <div class=\"date-grid\">\n            <button class=\"date-cell cursor-interaction\" type=\"button\" aria-label=\"Preview reminder on date one\" aria-pressed=\"false\"><i data-lucide=\"bell\" aria-hidden=\"true\"></i></button>\n            <button class=\"date-cell cursor-interaction\" type=\"button\" aria-label=\"Preview reminder on date two\" aria-pressed=\"false\"><i data-lucide=\"bell\" aria-hidden=\"true\"></i></button>\n            <button class=\"date-cell cursor-interaction\" type=\"button\" aria-label=\"Preview reminder on date three\" aria-pressed=\"false\"><i data-lucide=\"bell\" aria-hidden=\"true\"></i></button>\n            <button class=\"date-cell cursor-interaction\" type=\"button\" aria-label=\"Preview reminder on date four\" aria-pressed=\"false\"><i data-lucide=\"bell\" aria-hidden=\"true\"></i></button>\n            <button class=\"date-cell cursor-interaction\" type=\"button\" aria-label=\"Preview reminder on date five\" aria-pressed=\"false\"><i data-lucide=\"bell\" aria-hidden=\"true\"></i></button>\n            <button class=\"date-cell cursor-interaction\" type=\"button\" aria-label=\"Preview reminder on date six\" aria-pressed=\"false\"><i data-lucide=\"bell\" aria-hidden=\"true\"></i></button>\n            <button class=\"date-cell cursor-interaction\" type=\"button\" aria-label=\"Preview reminder on date seven\" aria-pressed=\"false\"><i data-lucide=\"bell\" aria-hidden=\"true\"></i></button>\n            <button class=\"date-cell selected cursor-interaction\" type=\"button\" aria-label=\"Preview reminder on date eight\" aria-pressed=\"true\"><i data-lucide=\"bell\" aria-hidden=\"true\"></i></button>\n            <button class=\"date-cell cursor-interaction\" type=\"button\" aria-label=\"Preview reminder on date nine\" aria-pressed=\"false\"><i data-lucide=\"bell\" aria-hidden=\"true\"></i></button>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n  \n</div>\n";
  window.AccPrincipleCards = function AccPrincipleCards() {
    const React = window.React;
    const ref = React.useRef(null);
    React.useEffect(() => {
      const root = ref.current.querySelector('#acc-principle-cards');
      window.AccCardIcons.createIcons({ root, attrs: { width: 16, height: 16 } });
      // Each card's illustration is measured and placed from its OWN real drawn content
      // (every descendant's rect, not the abstract per-composition reference frame those
      // fixed-px layouts were originally authored against), so gaps come out equal above
      // and below the artwork regardless of how much internal padding each composition
      // happens to carry. The pill+prose now live in a static .pc-description sibling
      // above .pc-visual (not inside the measured stage), so the artwork centers across
      // the full .pc-visual box; SAFE_MARGIN_PX is the minimum breathing room kept on
      // every side no matter how large the enlargement target pushes the scale.
      const SAFE_MARGIN_PX = 20;
      const ENLARGE_TARGET = 1.3;
      // With prose now stacked above .pc-visual, mathematically centering the artwork
      // inside .pc-visual alone reads as slightly low relative to the whole card; this
      // constant biases the already-centered result upward by a small fixed amount so
      // it feels centered against the full card instead.
      const ARTWORK_Y_BIAS_PX = -16;
      // includeRoot: false for stages that are themselves plain, undecorated positioning
      // wrappers (no visible border/background of their own) — .timing-stage is just an
      // anchor its real content is placed inside, sized to an arbitrary fixed reference
      // box, so folding the wrapper's own box into the bounds union would silently
      // reintroduce that abstract box instead of the actual drawn pixels. .entry-frame
      // and .calendar are genuinely visible cards (their own border/background IS part
      // of the artwork), so their own box counts.
      // skipSelf: an intermediate wrapper INSIDE the stage that, like the stage roots
      // above, is an invisible full-box positioning layer (here: .timing-reveal, added
      // solely to scope the reset-safe group fade to the pieces that actually cycle,
      // keeping the always-static "COURSE LENGTH" label outside it) — excluded by
      // itself (not as a subtree) so its own box never counts, while its children still
      // contribute their real geometry to the union.
      // visual: each stage finds its OWN ancestor .pc-visual directly, rather than pairing
      // by array index against a separately-queried NodeList — so this mapping stays
      // correct regardless of which order the three measured cards are placed in the DOM/grid.
      // Testimonials is a single self-contained, viewBox-scaled SVG sized directly
      // via CSS (see .testimonial-illustration) — it does not participate in this
      // measurement/fit system, unlike the other three fixed-px compositions.
      const cards = [
        { stage: root.querySelector('.entry-frame'), exclude: null, skip: null, includeRoot: true },
        { stage: root.querySelector('.timing-stage'), exclude: null, skip: '.timing-reveal', includeRoot: false },
        { stage: root.querySelector('.calendar'), exclude: null, skip: null, includeRoot: true }
      ].map((c) => ({ ...c, visual: c.stage.closest('.pc-visual') }));

      const measureContentBounds = (stage, excludeSelector, includeRoot, skipSelector) => {
        const nodes = [...(includeRoot ? [stage] : []), ...stage.querySelectorAll('*')].filter(
          el => (!excludeSelector || el === stage || !el.closest(excludeSelector))
            && (!skipSelector || !el.matches(skipSelector))
        );
        let top = Infinity, left = Infinity, bottom = -Infinity, right = -Infinity;
        nodes.forEach(el => {
          const r = el.getBoundingClientRect();
          if (!r.width && !r.height) return;
          top = Math.min(top, r.top);
          left = Math.min(left, r.left);
          bottom = Math.max(bottom, r.bottom);
          right = Math.max(right, r.right);
        });
        return { top, left, bottom, right, width: right - left, height: bottom - top };
      };

      // One-time calibration: each composition's own fixed-px layout has a constant
      // content size per unit of --pc-art-scale, independent of the card's container size
      // — measured once (at whatever scale is active on mount) and reused, rather than
      // re-derived every resize, so it can never compound across repeated fit() calls.
      // Calibration can be asked to run before the section has real layout (e.g. the
      // component mounts while its card grid is still off-screen with zero measured
      // width/height); a calibration taken then would permanently lock in degenerate
      // natural sizes. calibrate() validates before caching and reports whether it
      // succeeded, and fit() bails out (touching no styles) until a later resize
      // observation — triggered once the section actually gets real dimensions —
      // gives it a valid pass to calibrate from.
      let naturalSize = null;
      const calibrate = () => {
        const measured = cards.map(c => {
          const s = parseFloat(getComputedStyle(c.visual).getPropertyValue('--pc-art-scale')) || 1;
          const b = measureContentBounds(c.stage, c.exclude, c.includeRoot, c.skip);
          return { w: b.width / s, h: b.height / s };
        });
        const valid = measured.every(m => Number.isFinite(m.w) && Number.isFinite(m.h) && m.w > 0 && m.h > 0);
        if (valid) naturalSize = measured;
        return valid;
      };

      const fit = () => {
        if (!naturalSize && !calibrate()) return;
        cards.forEach((c, i) => {
          const { visual, stage, exclude, includeRoot, skip } = c;
          if (!visual.clientWidth || !visual.clientHeight) return; // not laid out this pass; wait for the next
          const nat = naturalSize[i];
          // Same baseline the illustrations rendered at before this pass (width vs. the
          // space left under the pill, whichever is tighter) — the +30% target is relative
          // to THIS, recomputed fresh from live container geometry every call so it can
          // never ratchet upward on repeated resizes.
          const baselineScale = Math.min(visual.clientWidth / 358, Math.max(0, visual.clientHeight - 62) / 222);
          const targetScale = baselineScale * ENLARGE_TARGET;
          const availW = Math.max(0, visual.clientWidth - 2 * SAFE_MARGIN_PX);
          const availH = Math.max(0, visual.clientHeight - 2 * SAFE_MARGIN_PX);
          const maxScaleW = nat.w > 0 ? availW / nat.w : Infinity;
          const maxScaleH = nat.h > 0 ? availH / nat.h : Infinity;
          const finalScale = Math.min(targetScale, maxScaleW, maxScaleH);
          visual.style.setProperty('--pc-art-scale', finalScale);

          const visualRect = visual.getBoundingClientRect();
          const b = measureContentBounds(stage, exclude, includeRoot, skip);
          const contentTop = b.top - visualRect.top;
          const contentHeight = b.height;
          const gap = Math.max(0, (visual.clientHeight - contentHeight) / 2);
          const desiredContentTop = gap + ARTWORK_Y_BIAS_PX;
          visual.style.setProperty('--pc-vshift', (desiredContentTop - contentTop) + 'px');
        });
      };
      fit();
      const resize = new ResizeObserver(fit);
      resize.observe(root);
      const dates = Array.from(root.querySelectorAll('.date-cell'));
      const listeners = dates.map(date => {
        const onSelect = () => {
          dates.forEach(cell => {
            cell.classList.remove('is-ringing');
            const selected = cell === date;
            cell.classList.toggle('selected', selected);
            cell.setAttribute('aria-pressed', String(selected));
          });
          void date.offsetWidth;
          date.classList.add('is-ringing');
        };
        const onEnd = event => {
          if (event.animationName === 'pc-bell-selected') date.classList.remove('is-ringing');
        };
        date.addEventListener('click', onSelect);
        date.addEventListener('animationend', onEnd);
        return { date, onSelect, onEnd };
      });
      const visibility = new IntersectionObserver(entries => entries.forEach(item => {
        item.target.classList.toggle('is-offscreen', !item.isIntersecting);
      }), { threshold: 0 });
      root.querySelectorAll('.pc-card').forEach(card => visibility.observe(card));
      const onVisibility = () => root.classList.toggle('is-hidden', document.hidden);
      onVisibility();
      document.addEventListener('visibilitychange', onVisibility);
      return () => {
        resize.disconnect();
        visibility.disconnect();
        listeners.forEach(({date, onSelect, onEnd}) => {
          date.removeEventListener('click', onSelect);
          date.removeEventListener('animationend', onEnd);
        });
        document.removeEventListener('visibilitychange', onVisibility);
      };
    }, []);
    return React.createElement('div', {
      ref, style: { width: '100%', minWidth: 0 },
      dangerouslySetInnerHTML: { __html: markup }
    });
  };
})();


/* ACC validation metrics component: Project Alpha's "Validation" section figure.
   Restyled onto Portfolio Information Design System v1 — four separate sibling panels
   in a 2x2 grid, each its own Locked contained-light-figure surface (#F8F8F6/#ECECE8/
   8px), equal visual weight, no "primary" panel. Round 1/Round 2 are rendered as two
   full-width bars sized to their own actual value (not a "longer = better" metaphor —
   error rate/time/clicks improve by DECREASING while task completion improves by
   INCREASING); the exact Round 1/Round 2 values and bars are what communicate the
   comparison — no separate delta annotation. Fully static: the markup below is built
   once with the real Round 1/Round 2 values already in place — no reveal animation, no
   scroll trigger, no hover requirement. VALIDATION_METRICS' values are unchanged from
   the previous version; resultText/deltaDirection are kept in the data for continuity
   (still feeding ariaLabel) even though no delta UI renders. */
(function () {
  const formatTime = (seconds) => {
    const total = Math.round(seconds);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return m + ':' + String(s).padStart(2, '0');
  };

  // Source of truth for the figure. axisMax places each round's mark on its
  // metric's comparison axis. Error rate keeps the reported precision.
  const VALIDATION_METRICS = [
    {
      id: 'task-completion', title: 'Task completion', primary: true,
      axisMinLabel: '0%', axisMaxLabel: '100%', axisMax: 100,
      format: (v) => Math.round(v) + '%', zeroDisplay: '0%',
      round1: 73, round2: 96,
      resultText: '23 percentage-point increase',
      deltaDirection: 'up', deltaValue: '23', deltaUnit: 'percentage points',
      ariaLabel: 'Task completion increased from 73 percent in Round 1 to 96 percent in Round 2. Result: 23 percentage-point increase.'
    },
    {
      id: 'error-rate', title: 'Error rate',
      axisMinLabel: '0%', axisMaxLabel: '100%', axisMax: 100,
      format: (v) => v.toFixed(2) + '%', zeroDisplay: '0%',
      round1: 40.19, round2: 25,
      resultText: '15.19 percentage-point decrease',
      deltaDirection: 'down', deltaValue: '15.19', deltaUnit: 'percentage-point decrease',
      ariaLabel: 'Error rate decreased from 40.19 percent in Round 1 to 25 percent in Round 2. Result: 15.19 percentage-point decrease.'
    },
    {
      id: 'avg-task-time', title: 'Average task time',
      axisMinLabel: '0 seconds', axisMaxLabel: '90 seconds', axisMax: 90,
      format: formatTime, zeroDisplay: '0:00',
      round1: 77, round2: 60,
      resultText: '17 seconds faster',
      deltaDirection: 'down', deltaValue: '17', deltaUnit: 'seconds faster',
      ariaLabel: 'Average task time decreased from 1 minute 17 seconds in Round 1 to 1 minute 0 seconds in Round 2. Result: 17 seconds faster.'
    },
    {
      id: 'total-clicks', title: 'Total clicks',
      axisMinLabel: '0 clicks', axisMaxLabel: '120 clicks', axisMax: 120,
      format: (v) => String(Math.round(v)), zeroDisplay: '0',
      round1: 102, round2: 72,
      resultText: '30 fewer total clicks',
      deltaDirection: 'down', deltaValue: '30', deltaUnit: 'fewer total clicks',
      ariaLabel: 'Total clicks decreased from 102 in Round 1 to 72 in Round 2. Result: 30 fewer total clicks.'
    }
  ];

  // Every panel is identical in structure and gets equal visual weight — no "primary"
  // panel. Each round gets its own full-width row: a label/value line, then its bar on
  // the line below, sized to round/axisMax — an honest proportion of that metric's own
  // value, never a cross-metric or "goal progress" scale. Computed once here; nothing
  // animates at runtime.
  const metricHtml = (m) => {
    const r1Pct = (m.round1 / m.axisMax * 100).toFixed(1);
    const r2Pct = (m.round2 / m.axisMax * 100).toFixed(1);
    return `
      <div class="vom-panel" data-metric="${m.id}" role="group" aria-label="${m.ariaLabel}" data-pt-surface="light">
        <h4 class="vom-metric-name pt-context">${m.title}</h4>
        <div class="vom-hero">
          <span class="vom-hero-value pt-metric">${m.format(m.round2)}</span>
          <span class="vom-hero-caption pt-context">Round 2 result</span>
        </div>
        <div class="vom-rows">
          <div class="vom-row">
            <div class="vom-row-top">
              <span class="vom-row-label">Round 1</span>
              <span class="vom-row-value">${m.format(m.round1)}</span>
            </div>
            <div class="vom-row-track"><span class="vom-row-fill round1" style="width:${r1Pct}%"></span></div>
          </div>
          <div class="vom-row">
            <div class="vom-row-top">
              <span class="vom-row-label">Round 2</span>
              <span class="vom-row-value">${m.format(m.round2)}</span>
            </div>
            <div class="vom-row-track"><span class="vom-row-fill round2" style="width:${r2Pct}%"></span></div>
          </div>
        </div>
      </div>`;
  };

  const panelsHtml = VALIDATION_METRICS.map(metricHtml).join('');

  const markup = `<div id="acc-validation-metrics">
  <style>
    #acc-validation-metrics {
      color: #111111;
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      container-type: inline-size;
      min-width: 0;
    }
    #acc-validation-metrics * { box-sizing: border-box; }

    #acc-validation-metrics .vom-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 20px;
    }
    @container (max-width: 560px) {
      #acc-validation-metrics .vom-grid { grid-template-columns: minmax(0, 1fr); }
    }

    /* Four separate sibling panels, each its own Locked contained-light-figure
       surface — no shared outer container, no cross-divider, no "primary" panel. */
    #acc-validation-metrics .vom-panel {
      min-width: 0;
      background: #f8f8f6;
      border: 1px solid #ecece8;
      border-radius: 8px;
      padding: clamp(22px, 3vw, 30px);
    }

    /* Metric name: the portfolio's normal heading/interface language, not mono —
       distinct from the Round 1/Round 2 labels and delta annotation below, which are
       technical/meta content and do use IBM Plex Mono. */
    #acc-validation-metrics .vom-metric-name {
      margin: 0 0 16px;
    }

    /* Primary value hierarchy: name, then the large Round 2 value, then its caption
       UNDERNEATH (not inline beside it) — large primary values stay in the portfolio's
       normal non-mono typographic language (Inter, inherited from the root above). */
    #acc-validation-metrics .vom-hero {
      display: flex;
      flex-direction: column;
      margin-bottom: 26px;
    }
    #acc-validation-metrics .vom-hero-value {
      font-variant-numeric: tabular-nums;
    }
    #acc-validation-metrics .vom-hero-caption {
      margin-top: 8px;
    }

    /* Round 1 / Round 2 comparison rows: label and value read as two ends of one row
       (justify-content: space-between across the panel's full width — not a compact
       "Round 1 73%" phrase), then that round's own bar sits on its own line below.
       Same structure/classes on every panel, so the label column, value column, bar
       height, and spacing all line up across all four. */
    #acc-validation-metrics .vom-rows { display: grid; gap: 20px; margin-bottom: 16px; }
    #acc-validation-metrics .vom-row-top {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 24px;
      margin-bottom: 9px;
    }
    #acc-validation-metrics .vom-row-label {
      font-family: "IBM Plex Mono", var(--font-mono), monospace;
      font-size: 13px;
      color: var(--pt-muted);
    }
    #acc-validation-metrics .vom-row-value {
      font-family: "IBM Plex Mono", var(--font-mono), monospace;
      font-size: 14px;
      font-weight: 600;
      color: #111111;
      font-variant-numeric: tabular-nums;
    }

    /* Bars: noticeably thicker than a thin axis line, restrained rounded ends, sized to
       this metric's own round/axisMax — an honest proportion of the actual value, not
       normalized into "longer = better" (Round 2 is correctly the SHORTER bar for error
       rate/time/clicks, since those improve by decreasing). The light track rail behind
       each bar just gives the eye a full-width reference to judge proportion against. */
    #acc-validation-metrics .vom-row-track {
      height: 7px;
      border-radius: 4px;
      background: #ecece8;
      overflow: hidden;
    }
    #acc-validation-metrics .vom-row-fill { display: block; height: 100%; border-radius: 4px; }
    #acc-validation-metrics .vom-row-fill.round1 { background: #b9bdc4; }
    #acc-validation-metrics .vom-row-fill.round2 { background: #111111; }

    #acc-validation-metrics .vom-footnote {
      margin: 20px 0 0;
    }
  </style>
  <div class="vom-grid" role="group" aria-label="Validation metrics">${panelsHtml}
  </div>
  <p class="vom-footnote pt-figure-note">Task completion measures usability-test tasks.</p>
</div>`;

  // No runtime behavior: markup already contains the real Round 1/Round 2 values, so
  // the static figure communicates the full result with zero JavaScript execution
  // beyond this one-time mount — no reveal animation, no scroll trigger, no hover
  // requirement, per the Locked static-state-carries-meaning interaction principle.
  window.AccValidationMetrics = function AccValidationMetrics() {
    const React = window.React;
    return React.createElement('div', {
      style: { width: '100%', minWidth: 0 },
      dangerouslySetInnerHTML: { __html: markup }
    });
  };
})();


/* Approved ACC design-evolution component: Project Alpha's "Design evolution" section.
   Purely static — two real device screenshots placed side by side with no state,
   listeners, or lifecycle behavior, so (unlike AccPrincipleCards/AccValidationMetrics)
   this component needs no React.useRef/useEffect at all.

   Screen scale/surface: the two phones sit on one shared #090909 presentation
   surface (same background/8px-radius treatment as the page template's Solution
   card) sized to roughly match a Solution phone's rendered width, not the full
   column width. Desktop achieves this with a two-row CSS Grid — row 1 the two text
   blocks, row 2 the two screen slots plus one decorative .de-surface item spanning
   every column — see the .de-grid/.de-surface comment below for why this keeps each
   stage's copy adjacent to its own screen in DOM order instead of grouping all text
   before all images. */
(function () {
  const STAGES = [
    {
      label: 'Original ACC guide', labelClass: '',
      headline: 'Dense dates buried deadlines.',
      annotation: null,
      image: 'uploads/original.png',
      alt: 'Original guide with dense explanatory copy and date information.',
      ratio: '1194 / 2415'
    },
    {
      label: 'Team redesign (2023)', labelClass: 'is-purple',
      headline: 'Course length clarified deadlines.',
      annotation: 'Tested in usability rounds 1 and 2.',
      image: 'uploads/V1.png',
      alt: 'Team version (2023) showing the course-length selector opened over the redesigned evaluation guide.',
      ratio: '1197 / 2415'
    },
  ];

  // Each stage emits its text block immediately followed by its own screen slot, so
  // the flattened DOM order is text1, slot1, text2, slot2, text3, slot3 — the explicit
  // grid-column/grid-row placement below is what pulls the two slots into a shared
  // visual row at desktop; DOM order (and therefore reading order and the mobile
  // stacked order) never groups all copy before all screens.
  const stagesHtml = STAGES.map((s, i) => `
    <div class="de-stage-text" style="grid-column: ${i + 1}; grid-row: 1;">
      <div class="de-stage-heading">
        <h4 class="de-headline pt-takeaway">${s.headline}</h4>
        <div class="de-label ${s.labelClass} pt-context">${s.label}</div>
      </div>
    </div>
    <div class="de-screen-slot" style="grid-column: ${i + 1}; grid-row: 2;">
      <div class="de-image-wrap" style="aspect-ratio: ${s.ratio};">
        <img class="de-image" src="${s.image}" alt="${s.alt}" loading="lazy">
      </div>
      ${s.annotation ? `<p class="de-annotation pt-figure-note">${s.annotation}</p>` : ''}
    </div>`).join('');

  const markup = `<div id="acc-design-evolution" role="group" aria-label="Two-stage comparison of the ACC evaluation experience: original guide and team version (2023)">
  <style>
    #acc-design-evolution {
      --de-text: #f5f5f3;
      --de-label: #93959c;
      --de-purple: #b9a6f7;
      --de-rule: rgba(255, 255, 255, 0.12);
      /* Single source of truth for the phone's rendered width at desktop (two-column)
         sizes — read by both .de-image-wrap (as its max-width) and .de-stage-heading
         (to compute its matching left inset) below, so the heading's left edge tracks
         the phone's left edge at every desktop width without a per-column pixel
         offset. 383.525px = 333.5px × 1.15 exactly. At 1920/1600px this is the value
         that actually renders; at 1440px the column itself (≈363px, unchanged by this
         component) is narrower than that target, so .de-screen-slot's own edge margin
         below caps it first instead. */
      --de-phone-w: var(--cs-evolution-phone-max-width, 383.525px);
      /* Floor on how close a phone's outer edge may get to the shared surface's edge
         (via .de-screen-slot's own padding) or to the next phone (halving the same
         value on each side). Only binds at 1440px in the required breakpoints, where
         --de-phone-w above would otherwise render the outer two phones flush against
         the surface — everywhere wider, the centering gap from --de-phone-w is already
         larger than this floor and stays in control. */
      --de-edge-margin: var(--cs-evolution-edge-inset, 8px);
      color: var(--de-text);
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      container-type: inline-size;
      min-width: 0;
    }
    #acc-design-evolution * { box-sizing: border-box; }
    /* Two-row grid: row 1 the three text blocks (plain #111111 section background);
       row 2 the two screen slots plus .de-surface, a contentless decorative item
       spanning every column (grid-column: 1 / -1). Because .de-surface carries no
       content, it never influences row 2's auto-computed height — it simply stretches
       (the grid default for an item with no explicit size) to match whatever height
       the two .de-screen-slot items settle on. That means the panel always wraps
       the screens exactly, at every width, with no hardcoded offset to keep in sync —
       satisfying "don't rely on fragile viewport-specific offsets" structurally
       rather than by measurement. */
    #acc-design-evolution .de-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: var(--cs-evolution-grid-gap, 40px);
      row-gap: 32px;
      margin: 0;
      padding: 0;
    }
    #acc-design-evolution .de-surface {
      grid-column: 1 / -1;
      grid-row: 2;
      background: #090909;
      border-radius: 8px;
    }
    #acc-design-evolution .de-stage-text {
      align-self: start;
      padding-top: 16px;
      border-top: 1px solid var(--de-rule);
    }
    /* Only the LEFT edge needs to match the phone — not the whole width. padding-left
       reproduces, as a formula, the same inset .de-image-wrap gets from being centered
       (via flex) inside the same full-width column: half of (column width − phone
       width). Because both read the same --de-phone-w against the same column's own
       100%, the heading's content starts exactly where the phone starts at every
       desktop width, while keeping the rest of the column's width for the headline
       text — capping the box to the phone's own width instead would force the longer
       headlines to wrap. Text inside stays left-aligned; nothing here is centered. */
    #acc-design-evolution .de-stage-heading {
      padding-left: max(var(--de-edge-margin), calc((100% - var(--de-phone-w)) / 2));
    }
    #acc-design-evolution .de-label {
      margin: 0;
    }
    #acc-design-evolution .de-label.is-purple { }
    /* Typography is owned by the shared takeaway role; phone alignment stays component-scoped. */
    #acc-design-evolution .de-headline {
      margin: 0 0 8px;
    }
    #acc-design-evolution .de-annotation {
      margin: 10px 0 0;
      text-align: center;
    }
    /* Vertical padding in cqw (relative to THIS component's own container width — the
       same reference frame Solution's 4% padding resolves against, since percentage
       padding-top/bottom is always computed from the containing block's WIDTH) is what
       gives .de-surface its matching top/bottom breathing room: this padded height
       sets row 2's auto height, and the surface stretches to fill it. Horizontal
       breathing room instead comes from centering a width-capped phone inside its
       own, wider grid column — see .de-image-wrap's max-width. */
    #acc-design-evolution .de-screen-slot {
      align-self: start;
      display: flex;
      flex-direction: column;
      align-items: center;
      /* Vertical: trimmed slightly from 4cqw so the bigger phone doesn't push the
         shared surface taller than it needs to be. Horizontal: --de-edge-margin is
         the floor described above it — it only reduces the rendered width (from
         column-limited width: 100%) at 1440px; at 1600/1920px --de-phone-w's own cap
         already leaves more room than this on each side, so it changes nothing there. */
      padding: 3.5cqw var(--de-edge-margin);
      min-width: 0;
    }
    /* --de-phone-w (383.525px) is exactly 15% larger than the previous 333.5px
       rendered width, and is the deciding cap at 1600/1920px, where the column is
       wider than that. At 1440px the column itself (≈363px) is narrower than the cap,
       so width: 100% takes over — minus .de-screen-slot's --de-edge-margin padding on
       each side, which is what keeps that phone off the surface's edges instead of
       filling the column exactly flush. */
    #acc-design-evolution .de-image-wrap {
      position: relative;
      width: 100%;
      max-width: var(--de-phone-w);
      overflow: hidden;
    }
    #acc-design-evolution .de-image {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
    }
    @container (max-width: 760px) {
      #acc-design-evolution .de-grid { grid-template-columns: minmax(0, 1fr); column-gap: 0; row-gap: 20px; }
      /* Only one explicit column exists here, so the desktop inline grid-column/
         grid-row values would otherwise create implicit extra columns instead of
         stacking (explicit placement isn't limited by grid-template-columns) — reset
         both (a stylesheet !important rule can override an inline style) so every
         item falls back to plain DOM-order auto-placement: text1, slot1, text2, …,
         the same order that already reads correctly for screen readers. */
      #acc-design-evolution .de-stage-text,
      #acc-design-evolution .de-screen-slot { grid-column: 1 !important; grid-row: auto !important; }
      /* Desktop's phone-matching left inset only makes sense next to its own phone in
         a shared column; once stacked, the heading reads across the full single
         column like it always did, so drop the inset instead of indenting it for
         nothing. */
      #acc-design-evolution .de-stage-heading { padding-left: 0; }
      /* One shared surface would span the entire stack (and sit behind every stage's
         copy, not just its screen) once collapsed to a single column, breaking both
         the "screens only" surface and the stage-by-stage reading rhythm — hidden
         here, with each screen instead getting its own local card (explicitly
         acceptable per spec when a single shared surface would break that rhythm). */
      #acc-design-evolution .de-surface { display: none; }
      #acc-design-evolution .de-screen-slot {
        background: #090909;
        border-radius: 8px;
        padding: 24px 20px;
      }
      #acc-design-evolution .de-screen-slot + .de-stage-text { margin-top: 16px; }
      #acc-design-evolution .de-image-wrap { max-width: var(--cs-evolution-mobile-width, 330px); margin-left: auto; margin-right: auto; }
    }
  </style>
  <div class="de-grid">
    <div class="de-surface" aria-hidden="true"></div>${stagesHtml}
  </div>
</div>`;

  window.AccDesignEvolution = function AccDesignEvolution() {
    const React = window.React;
    return React.createElement('div', {
      style: { width: '100%', minWidth: 0 },
      dangerouslySetInnerHTML: { __html: markup }
    });
  };
})();
