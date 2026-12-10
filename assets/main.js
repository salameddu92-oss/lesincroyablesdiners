/* Les Incroyables Dîners — Main JS */

// ── Transitions de page (fade out → navigate → fade in) ──
function navigateTo(href) {
  document.body.classList.add('page-out');
  setTimeout(() => { window.location.href = href; }, 300);
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (
      !href || href.startsWith('mailto:') || href.startsWith('http') ||
      href.startsWith('#') || link.getAttribute('target') === '_blank'
    ) return;
    if (href.endsWith('.html')) {
      link.addEventListener('click', e => {
        e.preventDefault();
        navigateTo(href);
      });
    }
  });
});

// ── Scroll position restore (changement de langue) ───────
if (sessionStorage.getItem('scrollRestore') !== null) {
  const y = parseInt(sessionStorage.getItem('scrollRestore'), 10);
  sessionStorage.removeItem('scrollRestore');
  window.scrollTo(0, y);
}

// ── Language management ──────────────────────────────────
const LANG_KEY = 'siteLang';

function detectPageLang() {
  const p = location.pathname;
  if (p.endsWith('en.html')) return 'en';
  if (p.endsWith('index.html') || p.endsWith('/') || p === '') return 'fr';
  return null; // page bilingue
}

function applyLang(lang) {
  document.querySelectorAll('.lang-fr').forEach(el => {
    el.style.display = lang === 'fr' ? '' : 'none';
  });
  document.querySelectorAll('.lang-en').forEach(el => {
    el.style.display = lang === 'en' ? '' : 'none';
  });
  // Marquer le bouton actif dans le nav
  document.querySelectorAll('.lang-switch a[data-lang]').forEach(a => {
    a.classList.toggle('current', a.dataset.lang === lang);
  });
  // Syncer les panneaux FAQ si présents
  const faqPanel = document.querySelector(`.faq-panel[data-lang="${lang}"]`);
  if (faqPanel) {
    document.querySelectorAll('.faq-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.faq-lang-btn').forEach(b => b.classList.remove('active'));
    faqPanel.classList.add('active');
    const faqBtn = document.querySelector(`.faq-lang-btn[data-lang="${lang}"]`);
    if (faqBtn) faqBtn.classList.add('active');
  }
  document.documentElement.lang = lang === 'en' ? 'en' : 'fr';
  // Mettre à jour les liens "home" selon la langue
  document.querySelectorAll('a.home-link').forEach(a => {
    a.href = lang === 'en' ? 'en.html' : 'index.html';
  });
}

function setLang(lang) {
  localStorage.setItem(LANG_KEY, lang);
  const pageLang = detectPageLang();
  if (pageLang !== null) {
    // Page mono-langue : naviguer vers l'autre page
    sessionStorage.setItem('scrollRestore', window.scrollY);
    navigateTo(lang === 'en' ? 'en.html' : 'index.html');
    return;
  }
  applyLang(lang);
}

// Initialisation au chargement
const pageLang = detectPageLang();
if (pageLang !== null) {
  // Page mono-langue : on enregistre la langue de la page
  localStorage.setItem(LANG_KEY, pageLang);
} else {
  // Page bilingue : on applique la langue sauvegardée
  applyLang(localStorage.getItem(LANG_KEY) || 'fr');
}

// Boutons de langue dans le nav
document.querySelectorAll('.lang-switch a[data-lang]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    setLang(a.dataset.lang);
  });
});

// ── Sticky nav ───────────────────────────────────────────
const nav = document.querySelector('.site-nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });
}

// ── Mobile nav toggle ────────────────────────────────────
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (toggle && navLinks) {
  toggle.addEventListener('click', () => navLinks.classList.toggle('open'));
}

// ── Fade-in au scroll ────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ── FAQ accordion ────────────────────────────────────────
document.querySelectorAll('.faq-question').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.closest('.faq-item');
    const answer = item.querySelector('.faq-answer');
    const isOpen = item.classList.contains('open');
    item.closest('.faq-panel').querySelectorAll('.faq-item.open').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq-answer').style.display = 'none';
    });
    if (!isOpen) { item.classList.add('open'); answer.style.display = 'block'; }
  });
});

// ── FAQ lang toggle (boutons dans la page FAQ) ───────────
document.querySelectorAll('.faq-lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    setLang(btn.dataset.lang);
  });
});
