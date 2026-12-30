import { getState, subscribe, getCurrentRank, getTheme, toggleTheme } from './state/store.js';
import { getGistConfig, initAutoSyncListener, syncWithGist } from './state/gist-sync.js';
import { checkForAppUpdate, applyAppUpdateAndReload } from './utils/version.js';
import { escapeHtml, initLightboxEvents } from './utils/dom.js';
import { renderMapView } from './views/map-view.js';
import { renderLessonView } from './views/lesson-view.js';
import { renderSandboxView } from './views/sandbox-view.js';
import { renderResearchView } from './views/research-view.js';
import { renderDeckView } from './views/deck-view.js';
import { renderProfileView } from './views/profile-view.js';

const topBarEl = document.getElementById('top-bar');
const updateBannerEl = document.getElementById('update-banner');
const mainStageEl = document.getElementById('main-stage');
const bottomNavEl = document.getElementById('bottom-nav');

const NAV_ITEMS = [
  { id: 'map', href: '#/map', icon: '🗺️', label: '地圖圖譜' },
  { id: 'sandbox', href: '#/sandbox/rowing', icon: '🧪', label: '力學沙盒' },
  { id: 'research', href: '#/research/papers', icon: '📚', label: '研究工具' },
  { id: 'deck', href: '#/deck', icon: '🃏', label: '術語牌庫' },
  { id: 'profile', href: '#/profile', icon: '🏆', label: '成就同步' }
];

let currentRouteHash = window.location.hash && window.location.hash.startsWith('#/')
  ? window.location.hash
  : '#/map';
let activeCleanup = null;

function parseRoute() {
  const clean = (currentRouteHash || '#/map').replace(/^#\/?/, '');
  const parts = clean.split('/');
  if (parts[0] === 'lesson' && parts[1]) {
    return { view: 'lesson', lessonId: parts[1].padStart(2, '0'), stage: parts[2] || 'overview' };
  }
  if (parts[0] === 'atlas') return { view: 'map', mapMode: 'atlas' };
  if (parts[0] === 'sandbox') return { view: 'sandbox', preset: parts[1] || 'rowing' };
  if (parts[0] === 'research') return { view: 'research', tab: parts[1] || 'papers' };
  if (['map', 'deck', 'profile'].includes(parts[0])) return { view: parts[0], mapMode: 'map' };
  return { view: 'map', mapMode: 'map' };
}

function navigateTo(hash) {
  currentRouteHash = hash;
  try {
    if (window.location.hash !== hash) {
      window.history.replaceState(null, '', hash);
    }
  } catch {
    // ignore in sandboxed iframes
  }
  renderRoute();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function renderChrome() {
  const st = getState();
  const { current: rank } = getCurrentRank(st.xp);
  const theme = getTheme();
  const route = parseRoute();

  topBarEl.innerHTML = `
    <div class="top-bar__inner">
      <button type="button" class="brand-btn" id="brand-home-btn" aria-label="回首頁地圖">
        <img class="brand-btn__icon" src="./icons/favicon-64.png" alt="AnyBody Quest" />
        <span class="brand-btn__title">AnyBody 8.0 闖關學</span>
      </button>
      <div class="top-bar__actions">
        <button type="button" class="xp-chip" id="top-xp-btn" title="${escapeHtml(rank.title)}">
          <span>${rank.emoji}</span>
          <span>${st.xp} XP</span>
        </button>
        <button type="button" class="icon-btn" id="theme-toggle-btn" aria-label="切換日夜主題" title="切換日夜主題">
          ${theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </div>
  `;

  topBarEl.querySelector('#brand-home-btn')?.addEventListener('click', () => navigateTo('#/map'));
  topBarEl.querySelector('#top-xp-btn')?.addEventListener('click', () => navigateTo('#/profile'));
  topBarEl.querySelector('#theme-toggle-btn')?.addEventListener('click', () => {
    toggleTheme();
    renderChrome();
  });

  const activeNavId = route.view === 'lesson' ? 'map' : route.view;
  bottomNavEl.innerHTML = `
    <div class="bottom-nav__inner">
      ${NAV_ITEMS.map(
        (item) => `
        <button
          type="button"
          class="nav-item ${activeNavId === item.id ? 'is-active' : ''}"
          data-nav="${item.href}"
          aria-current="${activeNavId === item.id ? 'page' : 'false'}"
        >
          <span class="nav-item__icon">${item.icon}</span>
          <span class="nav-item__label">${escapeHtml(item.label)}</span>
        </button>`
      ).join('')}
    </div>
  `;

  bottomNavEl.querySelectorAll('[data-nav]').forEach((b) =>
    b.addEventListener('click', () => navigateTo(b.dataset.nav))
  );
}

function renderRoute() {
  if (typeof activeCleanup === 'function') {
    activeCleanup();
    activeCleanup = null;
  }

  const route = parseRoute();
  renderChrome();

  if (route.view === 'map') {
    renderMapView(mainStageEl, navigateTo, route.mapMode || 'map');
  } else if (route.view === 'lesson') {
    renderLessonView(mainStageEl, route.lessonId, route.stage, navigateTo, renderChrome);
  } else if (route.view === 'sandbox') {
    activeCleanup = renderSandboxView(mainStageEl, route.preset);
  } else if (route.view === 'research') {
    renderResearchView(mainStageEl, route.tab, renderChrome);
  } else if (route.view === 'deck') {
    renderDeckView(mainStageEl, renderChrome);
  } else if (route.view === 'profile') {
    renderProfileView(mainStageEl, renderChrome);
  }
}

function showUpdateBanner(remoteVersion) {
  if (!updateBannerEl) return;
  updateBannerEl.hidden = false;
  updateBannerEl.innerHTML = `
    <span>✨ 偵測到新版課程 (${escapeHtml(remoteVersion.slice(0, 12))})</span>
    <button type="button" class="btn btn--white btn--sm" id="btn-apply-pwa-update">立即更新</button>
  `;
  updateBannerEl.querySelector('#btn-apply-pwa-update')?.addEventListener('click', () => {
    applyAppUpdateAndReload();
  });
}

async function runUpdateCheck() {
  const res = await checkForAppUpdate();
  if (res.hasUpdate) showUpdateBanner(res.remoteVersion);
}

function initServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if (location.protocol !== 'https:' && !isLocal) return;

  navigator.serviceWorker
    .register('./sw.js', { scope: './' })
    .then((reg) => {
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', () => {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) {
            runUpdateCheck();
          }
        });
      });
    })
    .catch(() => {
      // ignore SW registration failure in restricted environments
    });
}

// Boot
initLightboxEvents();
subscribe(() => renderChrome());

window.addEventListener('hashchange', () => {
  if (window.location.hash && window.location.hash.startsWith('#/')) {
    currentRouteHash = window.location.hash;
    renderRoute();
  }
});

renderRoute();
initServiceWorker();
runUpdateCheck();
window.addEventListener('focus', () => runUpdateCheck());

// Optional Gist auto-sync on boot if user already configured Classic PAT locally
const cfg = getGistConfig();
if (cfg.token) {
  initAutoSyncListener();
  syncWithGist({ silent: true })
    .then((res) => {
      if (res?.ok) renderRoute();
    })
    .catch(() => {});
}
