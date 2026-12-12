import { siteContent } from './content.js';

const sections = siteContent.sections;
const viewStage = document.querySelector('#main');
const header = document.querySelector('#site-header');
const nav = document.querySelector('#primary-nav');
const menuToggle = document.querySelector('.menu-toggle');
const intro = document.querySelector('#intro');
const video = document.querySelector('#intro-video');
const prelude = document.querySelector('#intro-prelude');
const word = document.querySelector('#intro-word');
const follow = document.querySelector('#intro-follow');
const progress = document.querySelector('#intro-progress-fill');
const skipButton = document.querySelector('#skip-intro');
const routePath = window.location.pathname.replace(/\/+$/, '') || '/';
const route = routePath.split('/').filter(Boolean).at(-1) || 'home';
const primaryPaths = { home: '/', about: '/about', sections: '/sections', contact: '/contact' };
const territory = sections.find((item) => item.id === route);
let introTimers = [];

function renderIndex() {
  const list = document.querySelector('#home-section-links');
  list.innerHTML = sections.map((section) => `
    <li><a href="/${section.id}" aria-label="Open ${section.title}"><span>${section.number}</span>${section.title}<span class="home-territory-arrow" aria-hidden="true">↗</span></a></li>
  `).join('');
}

function renderTerritories() {
  const grid = document.querySelector('#territory-grid');
  grid.innerHTML = sections.map((section, index) => `
    <a class="territory-card territory-card-${index + 1}" href="/${section.id}" aria-label="${section.number} ${section.title}. ${section.short} Open workspace.">
      <img src="${section.image}" alt="${section.alt}" loading="eager" decoding="async" />
      <span class="territory-action" aria-hidden="true">↗</span>
    </a>
  `).join('');
}

function renderContact() {
  const host = document.querySelector('#contact-links');
  const links = [];
  if (siteContent.contact.email) {
    links.push(`<a class="contact-email" href="mailto:${siteContent.contact.email}">WRITE A NOTE <span aria-hidden="true">↗</span></a>`);
  }
  siteContent.contact.socials.forEach((item) => {
    if (item.label && item.url) {
      links.push(`<a href="${item.url}" target="_blank" rel="noreferrer">${item.label} <span aria-hidden="true">↗</span></a>`);
    }
  });
  host.innerHTML = links.join('');
}

function renderEntries(section) {
  if (!section.entries.length) {
    return `
      <div class="empty-state">
        <span class="empty-star" aria-hidden="true">✳</span>
        <p>No works in this space yet.</p>
        <span>This part of the archive is ready for Sakib’s work.</span>
      </div>
    `;
  }
  return section.entries.map((entry) => {
    if (entry.type === 'poem') {
      return `<article class="entry entry-poem"><p class="entry-meta">${entry.date || ''}</p><h3>${entry.title}</h3><div class="entry-body">${entry.body}</div></article>`;
    }
    if (entry.type === 'video') {
      return `<article class="entry"><div class="entry-video">${entry.embedUrl ? `<iframe src="${entry.embedUrl}" title="${entry.title}" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>` : ''}</div><h3>${entry.title}</h3><p>${entry.description || ''}</p></article>`;
    }
    return `<article class="entry"><p class="entry-meta">${entry.date || ''}</p><h3>${entry.title}</h3><p>${entry.description || ''}</p></article>`;
  }).join('');
}

function renderTerritoryPage(section) {
  const page = document.createElement('section');
  page.className = 'view-panel territory-route is-active';
  page.id = `territory-${section.id}`;
  page.setAttribute('aria-labelledby', 'territory-page-title');
  document.body.classList.remove('poster-active');
  page.setAttribute('tabindex', '-1');
  page.innerHTML = `
    <div class="dialog-art"><img src="${section.image}" alt="${section.alt}" /></div>
    <a class="dialog-close" href="/sections" aria-label="Back to sections"><span aria-hidden="true">←</span> Back to sections</a>
    <div class="dialog-content">
      <p class="dialog-number">${section.number} / PERSONAL ARCHIVE</p>
      <h1 id="territory-page-title">${section.title}</h1>
      <p class="dialog-description">${section.description}</p>
      <div class="dialog-rule"></div>
      <div class="entry-list">${renderEntries(section)}</div>
    </div>
  `;
  viewStage.replaceChildren(page);
  intro.remove();
  viewStage.inert = false;
  header.inert = false;
  document.title = `${section.title} — SAKIB Personal Archive`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', section.description);
  setPrimaryNavigation('sections');
}

function setPrimaryNavigation(activeId) {
  document.querySelectorAll('.primary-nav a[data-page]').forEach((link) => {
    if (link.dataset.page === activeId) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  header.classList.toggle('header-on-home', activeId === 'home');
  header.classList.toggle('header-on-page', activeId !== 'home');
}

function resolvePage() {
  if (territory) {
    renderTerritoryPage(territory);
    return;
  }
  const pageId = Object.hasOwn(primaryPaths, route) ? route : 'home';
  document.body.classList.toggle('poster-active', pageId === 'home');
  const selected = document.getElementById(pageId);
  const allPages = [...viewStage.querySelectorAll('[data-page-view]')];
  allPages.forEach((page) => {
    if (page !== selected) {
      page.remove();
      return;
    }
    page.classList.add('is-active');
    page.classList.remove('view-enter');
    page.removeAttribute('inert');
    page.setAttribute('aria-hidden', 'false');
  });
  if (pageId !== route) history.replaceState(null, '', '/');
  setPrimaryNavigation(pageId);
  const titles = {
    home: 'SAKIB — Between Thought and Reality',
    about: 'About Sakib — Personal Archive',
    sections: 'Sections — Sakib Personal Archive',
    contact: 'Contact Sakib — Personal Archive'
  };
  const descriptions = {
    home: 'Sakib — writer, philosopher, synthesizer, and practitioner exploring ideas, disciplines, and reality.',
    about: 'About Sakib: a writer, philosopher, and interdisciplinary practitioner exploring ideas, disciplines, and reality.',
    sections: 'Explore the six territories in Sakib’s personal archive: Philosophy, Poems, Documentaries, Synthesis, Technology, and Practice.',
    contact: 'Contact Sakib to collaborate, exchange ideas, or discuss a project.'
  };
  document.title = titles[pageId];
  document.querySelector('meta[name="description"]')?.setAttribute('content', descriptions[pageId]);
  if (pageId !== 'home') {
    intro.remove();
    viewStage.inert = false;
    header.inert = false;
  }
}

function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  nav.classList.remove('nav-open');
}

menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  nav.classList.toggle('nav-open', open);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuToggle.focus();
  }
});

const introScenes = [
  { at: 200, prelude: 'In the silence...', word: '', follow: '' },
  { at: 1450, prelude: '', word: 'IDEAS', follow: 'emerge.' },
  { at: 2850, prelude: '', word: 'WORLDS', follow: 'converge.' },
  { at: 4250, prelude: '', word: 'THOUGHT', follow: 'takes form.' },
  { at: 5900, prelude: '', word: 'SAKIB', follow: 'Between thought and reality.' }
];

function finishIntro() {
  if (!intro || intro.classList.contains('intro-finished')) return;
  introTimers.forEach(window.clearTimeout);
  intro.classList.add('intro-finished');
  intro.setAttribute('aria-hidden', 'true');
  viewStage.inert = false;
  header.inert = false;
  video.pause();
  window.setTimeout(() => intro.remove(), 1000);
}

function startIntro() {
  if (!intro) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.pause();
    prelude.textContent = '';
    word.textContent = 'SAKIB';
    follow.textContent = 'Between thought and reality.';
    finishIntro();
    return;
  }
  introScenes.forEach((scene, index) => {
    introTimers.push(window.setTimeout(() => {
      prelude.textContent = scene.prelude;
      word.textContent = scene.word;
      follow.textContent = scene.follow;
      const text = document.querySelector('.intro-text');
      text.classList.remove('scene-on');
      void text.offsetWidth;
      text.classList.add('scene-on');
      progress.style.transform = `scaleX(${(index + 1) / introScenes.length})`;
    }, scene.at));
  });
  introTimers.push(window.setTimeout(finishIntro, 8300));
}

skipButton.addEventListener('click', finishIntro);

renderIndex();
renderTerritories();
renderContact();
resolvePage();
if (intro.isConnected) {
  video.play().catch(() => { /* The skip option remains usable if autoplay is blocked. */ });
  startIntro();
}

const home = document.querySelector('#home');
if (!home) document.body.classList.remove('poster-active');
