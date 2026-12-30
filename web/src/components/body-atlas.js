import { BODY_ATLAS_ZONES } from '../data/body-atlas-data.js';
import { getLessonById, PRIVATE_MATERIALS_REPO_URL } from '../data/index.js';
import { escapeHtml, copyToClipboard } from '../utils/dom.js';
import { isLessonUnlocked } from '../state/store.js';

function buildPrivateGithubUrl(relPath) {
  const clean = String(relPath || '').replace(/\/+$/, '');
  const isFile = /\.[a-z0-9]+$/i.test(clean.split('/').pop() || '');
  const encoded = encodeURI(clean).replaceAll('[', '%5B').replaceAll(']', '%5D');
  return `${PRIVATE_MATERIALS_REPO_URL}/${isFile ? 'blob' : 'tree'}/main/${encoded}`;
}

export function renderBodyAtlas(container, navigateTo) {
  let activeId = 'rowing-wholebody';

  function render() {
    const zone = BODY_ATLAS_ZONES.find((z) => z.id === activeId) || BODY_ATLAS_ZONES[0];

    container.innerHTML = `
      <div class="atlas-wrap">
        <div class="atlas-svg-card">
          <div style="font-size:0.8rem;font-weight:800;color:var(--accent);margin-bottom:6px;">
            點選紅／青圓點探索部位對應資源
          </div>
          <svg class="atlas-svg" viewBox="0 0 240 340" role="img" aria-label="互動人體骨骼圖譜">
            <!-- Stylized anatomical silhouette -->
            <g fill="none" stroke="var(--fg-muted)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.45">
              <!-- Head -->
              <circle cx="120" cy="42" r="22" fill="var(--bg-surface-alt)"/>
              <!-- Spine & Ribcage -->
              <line x1="120" y1="64" x2="120" y2="182" stroke-width="5"/>
              <ellipse cx="120" cy="116" rx="34" ry="30" fill="var(--bg-surface-alt)"/>
              <!-- Pelvis -->
              <path d="M90 176 Q120 202 150 176 L142 196 Q120 208 98 196 Z" fill="var(--bg-surface-alt)"/>
              <!-- Arms -->
              <path d="M86 96 L56 142 L48 198"/>
              <path d="M154 96 L184 142 L192 198"/>
              <!-- Legs -->
              <path d="M100 192 L94 268 L90 322"/>
              <path d="M140 192 L146 268 L150 322"/>
            </g>
            <!-- Rowing chain decorative badge -->
            <path d="M36 162 L66 162" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 3" opacity="0.6"/>
            ${BODY_ATLAS_ZONES.map((z) => {
              const isActive = z.id === activeId;
              return `
                <g class="atlas-hotspot ${isActive ? 'is-active' : ''}" data-zone="${z.id}" tabindex="0" role="button" aria-label="${escapeHtml(z.label)}">
                  <circle class="atlas-hotspot__pulse" cx="${z.cx}" cy="${z.cy}" r="${isActive ? 17 : 13}"/>
                  <circle class="atlas-hotspot__dot" cx="${z.cx}" cy="${z.cy}" r="${isActive ? 9 : 7}"/>
                  <rect x="${z.cx - 24}" y="${z.cy + 11}" width="48" height="16" rx="6" fill="var(--bg-surface)" stroke="${isActive ? 'var(--accent)' : 'var(--border)'}" stroke-width="1"/>
                  <text x="${z.cx}" y="${z.cy + 22}" text-anchor="middle" font-size="8.5" font-weight="700" fill="${isActive ? 'var(--accent)' : 'var(--fg-secondary)'}">${escapeHtml(z.shortLabel)}</text>
                </g>
              `;
            }).join('')}
          </svg>
        </div>

        <div class="card" style="margin-top:0;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <h2 style="margin:0;font-size:1.1rem;font-weight:800;">${zone.icon} ${escapeHtml(zone.label)}</h2>
            <button type="button" class="btn btn--primary btn--sm" data-goto-sandbox="${zone.sandboxPreset}">
              🧪 開啟對應沙盒
            </button>
          </div>

          <div class="divider"></div>
          <div style="font-size:0.78rem;font-weight:800;color:var(--fg-muted);margin-bottom:5px;">核心研究指標</div>
          <div class="tags-row" style="margin-bottom:12px;">
            ${zone.metrics.map((m) => `<span class="tag-pill tag-pill--accent">${escapeHtml(m)}</span>`).join('')}
          </div>

          <div style="font-size:0.78rem;font-weight:800;color:var(--fg-muted);margin-bottom:4px;">對應 AMMR / Private Repo 路徑（🔒 需登入 GitHub）</div>
          ${zone.ammrPaths
            .map(
              (p) => `
            <div class="path-row" style="flex-wrap:wrap;">
              <span class="path-row__code">${escapeHtml(p)}</span>
              <div style="display:flex;gap:5px;flex-shrink:0;">
                <a class="btn btn--soft btn--sm" href="${escapeHtml(buildPrivateGithubUrl(p))}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                <button type="button" class="btn btn--sm" data-copy="${escapeHtml(p)}">複製</button>
              </div>
            </div>`
            )
            .join('')}

          <div style="font-size:0.78rem;font-weight:800;color:var(--fg-muted);margin:12px 0 4px;">常用 SelectedOutput 路徑</div>
          ${zone.outputs
            .map(
              (o) => `
            <div class="path-row">
              <span class="path-row__code">${escapeHtml(o)}</span>
              <button type="button" class="btn btn--sm" data-copy="${escapeHtml(o)}">複製</button>
            </div>`
            )
            .join('')}

          <div style="font-size:0.78rem;font-weight:800;color:var(--fg-muted);margin:12px 0 6px;">推薦實戰關卡</div>
          <div class="tags-row">
            ${zone.lessonIds
              .map((lid) => {
                const l = getLessonById(lid);
                if (!l) return '';
                const unlocked = isLessonUnlocked(lid);
                return `<button type="button" class="btn btn--sm ${unlocked ? 'btn--soft' : ''}" data-open-lesson="${lid}">
                  ${unlocked ? '▶' : '🔒'} ${lid}. ${escapeHtml(l.title.replace(/^主戰場 [①②③]：/, '').slice(0, 12))}
                </button>`;
              })
              .join('')}
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-zone]').forEach((el) => {
      const select = () => {
        activeId = el.dataset.zone;
        render();
      };
      el.addEventListener('click', select);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          select();
        }
      });
    });

    container.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', () => copyToClipboard(btn.dataset.copy, '已複製路徑'));
    });

    container.querySelectorAll('[data-goto-sandbox]').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(`#/sandbox/${btn.dataset.gotoSandbox}`));
    });

    container.querySelectorAll('[data-open-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(`#/lesson/${btn.dataset.openLesson}/overview`));
    });
  }

  render();
}
