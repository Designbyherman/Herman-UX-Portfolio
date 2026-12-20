/* Keep application state and static document URLs in sync. */
(() => {
  const origin = 'https://www.designbyherman.com';
  const pages = {
    "home": {
      "path": "/",
      "title": "Herman Green III | Product Designer",
      "description": "Herman Green III is a product designer based in Austin. Explore case studies in digital products, internal tools, and community services.",
      "image": "/social/portfolio.jpg"
    },
    "acc": {
      "path": "/case-study-acc.html",
      "title": "Austin Community College Course Evaluation Guide | Herman Green III",
      "description": "Redesigned ACC’s course evaluation guide to help students find deadlines and start their evaluations.",
      "image": "/social/acc.jpg"
    },
    "guidethread": {
      "path": "/case-study-guidethread.html",
      "title": "GuideThread | Herman Green III",
      "description": "Designed and built a library that explains how to use each AI resource. Step-by-step implementation guides help builders combine them.",
      "image": "/social/guidethread.jpg"
    },
    "guidethread-admin": {
      "path": "/case-study-guidethread-admin.html",
      "title": "GuideThread Admin | Herman Green III",
      "description": "Designed and built an AI-assisted workspace that automates routine curation while keeping editorial decisions in human hands.",
      "image": "/social/guidethread-admin.jpg"
    },
    "synergy": {
      "path": "/case-study-synergy.html",
      "title": "Synergy Alliance | Herman Green III",
      "description": "Designed a mobile app concept connecting Central Texans with community programs and opportunities to contribute.",
      "image": "/social/synergy.jpg"
    }
  };
  const projects = ["acc", "guidethread", "guidethread-admin", "synergy"];
  const homeSections = {
    '#work': 'wf-home-selected-work',
    '#contact': 'wf-home-contact',
    '#wf-home-selected-work': 'wf-home-selected-work',
    '#wf-home-contact': 'wf-home-contact',
    '#wf-home-intro': 'wf-home-intro'
  };
  const accSections = {
    '#overview-section': 'overview',
    '#problem-section': 'challenge',
    '#solution-section': 'strategy',
    '#research-section': 'research',
    '#research-accordion-trigger': 'research',
    '#research-accordion-body': 'research',
    '#design-direction-section': 'identity',
    '#v1-concept-section': 'evolution',
    '#v2-redesign-section': 'application',
    '#final-design-section': 'application',
    '#prototype-section': 'application',
    '#validation-accordion-trigger': 'validation',
    '#validation-accordion-body': 'validation',
    '#outcomes-section': 'outcome'
  };
  const synergySections = {
    '#overview-section': 'synoverview',
    '#problem-section': 'synproblem',
    '#solution-section': 'synsolution',
    '#research-section': 'synresearch',
    '#research-accordion-trigger': 'synresearch',
    '#research-accordion-body': 'synresearch',
    '#synthesis-section': 'synkeyinsight',
    '#design-direction-section': 'syndirection',
    '#final-design-section': 'synfinal',
    '#final-screens-section': 'synfinal',
    '#outcomes-section': 'synoutcome'
  };
  const projectIndex = () => projects.findIndex(key => pages[key].path === location.pathname);
  const homeSection = () => homeSections[location.hash];
  const setMeta = (selector, value) => document.querySelector(selector).setAttribute('content', value);

  function updateMetadata() {
    const page = pages[projects[projectIndex()] || 'home'];
    document.title = page.title;
    document.querySelector('link[rel="canonical"]').href = origin + page.path;
    setMeta('meta[name="description"]', page.description);
    setMeta('meta[property="og:title"]', page.title);
    setMeta('meta[property="og:description"]', page.description);
    setMeta('meta[property="og:url"]', origin + page.path);
    setMeta('meta[property="og:image"]', origin + page.image);
    setMeta('meta[property="og:image:alt"]', page.title);
  }

  function push(path, state = {}) {
    if (location.pathname + location.hash === path && !location.search) return;
    history.pushState(state, '', path);
    updateMetadata();
  }

  function projectSection() {
    const aliases = projectIndex() === 0 ? accSections : projectIndex() === 3 ? synergySections : {};
    const hash = location.hash;
    if (!hash) return null;
    try { return document.getElementById(aliases[hash] || decodeURIComponent(hash.slice(1))); }
    catch { return null; }
  }

  window.PortfolioNavigation = {
    projectIndex,
    projectPath: key => pages[key].path,
    projectSection,
    homeSection,
    push,
    updateMetadata
  };
  window.__resources = {
    'https://unpkg.com/react@18.3.1/umd/react.production.min.js': '/portfolio/vendor/react.production.min.js',
    'https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js': '/portfolio/vendor/react-dom.production.min.js'
  };
})();
