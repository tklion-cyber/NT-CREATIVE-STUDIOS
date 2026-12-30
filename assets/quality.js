/* NT Creative Studios — site-wide functionality and route QA layer */
(() => {
  'use strict';
  const app = document.getElementById('app');
  if (!app) return;

  const path = '/' + location.pathname.split('/').filter(Boolean).join('/');
  const routeMap = [
    ['Home','/'],['About the studio','/about/'],['All services','/services/'],
    ['Branding & creative design','/services/create/'],
    ['Digital marketing & communication','/services/grow/'],
    ['Media & visual production','/services/produce/'],
    ['Digital experiences & technology','/services/innovate/'],
    ['Selected work','/work/'],['Journal','/journal/'],['Brand identity','/identity/'],
    ['Our process','/process/'],['Engagements & pricing','/pricing/'],
    ['Frequently asked questions','/faq/'],['Contact','/contact/'],
    ['Start a project','/project-brief/'],['Search','/search/'],
    ['Privacy','/privacy/'],['Terms','/terms/'],
    ['SABU','/work/sabu/'],['Sidora','/work/sidora/'],
    ['Kefeta Global Tec','/work/kefeta-global-tec/'],['IBRAS','/work/ibras/'],
    ['KIYA','/work/kiya/'],['NAWA','/work/nawa/'],['HUNE','/work/hune/'],
    ['FIELDLINK','/work/fieldlink/'],['Harambee Campus Connect','/work/harambee-campus-connect/'],
    ['Wheat Disease Protection System','/work/wheat-disease-protection-system/'],
    ['Eldana Supermarket ICT Security','/work/eldana-supermarket-ict-security/'],
    ['Harambee University Campaigns','/work/harambee-university-campaigns/'],
    ['Brand identity article','/journal/article-1/'],
    ['Content strategy article','/journal/article-2/'],
    ['Digital experience article','/journal/article-3/']
  ];

  // Make navigation state accessible and ensure every internal navigation link has a real destination.
  document.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (href && href.startsWith('/') && href !== '#') {
      a.setAttribute('data-site-link','true');
      if (href.replace(/\/$/,'') === path) a.setAttribute('aria-current','page');
    }
    if (a.target === '_blank') a.rel = 'noopener noreferrer';
  });

  // Route-specific recovery pages for routes that existed in the site map.
  if (path === '/thank-you') {
    document.title = 'Inquiry prepared — NT Creative Studios';
    app.innerHTML = '<section class="pagehero"><div class="wrap"><div class="kicker">NEXT STEP / WHATSAPP</div><h1>Your next move<br><span class="accent">starts with a conversation.</span></h1><p>Your project brief should be reviewed and sent in WhatsApp. If WhatsApp did not open, use the contact link below.</p></div></section><section class="section"><div class="wrap"><a class="btn primary" href="https://wa.me/251922753649" target="_blank" rel="noopener noreferrer">OPEN WHATSAPP ↗</a> <a class="btn" href="/project-brief/">EDIT YOUR BRIEF</a> <a class="btn" href="/">RETURN HOME</a></div></section>';
  }

  // Replace the narrow first-pass search with a complete index of published routes.
  const searchForm = document.getElementById('siteSearch');
  if (searchForm) {
    searchForm.addEventListener('submit', event => {
      event.preventDefault();
      const input = document.getElementById('siteQuery');
      const results = document.getElementById('searchResults');
      if (!input || !results) return;
      const query = input.value.trim().toLowerCase();
      const keywords = { 'FIELDLINK':'agriculture wheat sensors engineering Ethiopia Russia', 'Harambee Campus Connect':'student clubs events directory lost found AI assistant', 'Wheat Disease Protection System':'Arduino wheat humidity temperature fungicide ventilation 50 hectares', 'Eldana Supermarket ICT Security':'CCTV generator backup POS field report', 'Harambee University Campaigns':'Culture Day Innovation Week digital marketing university promotion', 'Branding & creative design':'logo identity typography visual design', 'Digital marketing & communication':'social media campaigns content strategy', 'Media & visual production':'video editing motion graphics storytelling', 'Digital experiences & technology':'website UI UX digital products' };
      const matches = routeMap.filter(([name,url]) => (name + ' ' + url + ' ' + (keywords[name] || '')).toLowerCase().includes(query));
      results.innerHTML = matches.length
        ? matches.map(([name,url]) => '<a class="tile" href="' + url + '"><small class="kicker">OPEN PAGE ↗</small><h3>' + name + '</h3><p>' + url + '</p></a>').join('')
        : '<div class="tile"><h3>No matching page found.</h3><p>Try a different phrase, browse the services or contact the studio directly.</p><a class="btn" href="/contact/">CONTACT THE STUDIO ↗</a></div>';
      results.setAttribute('aria-live','polite');
    });
  }

  // Improve filter feedback and preserve a useful empty state.
  const grid = document.getElementById('workgrid');
  if (grid) {
    const filters = [...document.querySelectorAll('[data-filter]')];
    const announce = document.createElement('p');
    announce.className = 'status';
    announce.setAttribute('aria-live','polite');
    grid.insertAdjacentElement('afterend',announce);
    const updateCount = () => {
      const visible = [...grid.querySelectorAll('.project')].filter(card => !card.hidden);
      announce.textContent = visible.length + (visible.length === 1 ? ' project shown.' : ' projects shown.');
    };
    filters.forEach(button => button.addEventListener('click', () => requestAnimationFrame(updateCount)));
    updateCount();
  }

  // Ensure the inquiry form has clear feedback and a safe WhatsApp hand-off.
  const brief = document.getElementById('briefForm');
  if (brief) {
    const status = document.getElementById('status');
    const submit = brief.querySelector('[type="submit"]');
    if (submit) submit.setAttribute('aria-describedby','status');
    if (status) status.setAttribute('role','status');
    brief.querySelectorAll('input,textarea,select').forEach(field => {
      field.addEventListener('invalid', () => field.setAttribute('aria-invalid','true'));
      field.addEventListener('input', () => {
        if (field.checkValidity()) field.removeAttribute('aria-invalid');
      });
      field.addEventListener('change', () => {
        if (field.checkValidity()) field.removeAttribute('aria-invalid');
      });
    });
  }

  // Close the mobile navigation when the visitor taps outside it or follows a route.
  const mobileMenu = document.getElementById('menu');
  const mobileLinks = document.getElementById('links');
  if (mobileMenu && mobileLinks) {
    document.addEventListener('pointerdown', event => {
      if (!mobileLinks.contains(event.target) && !mobileMenu.contains(event.target) && mobileLinks.classList.contains('open')) {
        mobileLinks.classList.remove('open');
        mobileMenu.setAttribute('aria-expanded','false');
      }
    });
    mobileLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      mobileLinks.classList.remove('open');
      mobileMenu.setAttribute('aria-expanded','false');
    }));
  }

  // Add a compact route-aware page utility to the footer on long pages.
  const footer = document.getElementById('foot');
  if (footer && !footer.querySelector('.nt-footer-utility')) {
    const utility = document.createElement('div');
    utility.className = 'nt-footer-utility wrap';
    utility.innerHTML = '<a href="/search/">SEARCH THE STUDIO ↗</a><a href="/project-brief/">START A PROJECT ↗</a><a href="#app">BACK TO TOP ↑</a>';
    footer.append(utility);
  }

  // Make external contact actions explicit and prevent empty links from appearing clickable.
  document.querySelectorAll('a[href="#"]').forEach(a => {
    a.addEventListener('click', e => e.preventDefault());
    a.setAttribute('aria-disabled','true');
  });

  // Mobile menu closes after navigation and when focus moves away via Escape.
  const menu = document.getElementById('menu');
  const nav = document.getElementById('links');
  if (menu && nav) {
    menu.setAttribute('aria-controls','links');
    menu.setAttribute('aria-expanded',String(nav.classList.contains('open')));
    menu.addEventListener('click', () => menu.setAttribute('aria-expanded',String(nav.classList.contains('open'))));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        menu.setAttribute('aria-expanded','false');
        menu.focus();
      }
    });
  }
})();