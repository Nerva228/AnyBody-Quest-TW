import { ALL_LESSONS, WORLDS, GOAL_SHORTCUTS, getLessonById } from '../data/index.js';
import {
  getState,
  setGoalFilter,
  isLessonUnlocked,
  getCompletedCount,
  getCurrentRank
} from '../state/store.js';
import { escapeHtml, showToast } from '../utils/dom.js';
import { renderBodyAtlas } from '../components/body-atlas.js';

export function renderMapView(container, navigateTo, initialMode = 'map') {
  let mode = initialMode === 'atlas' ? 'atlas' : 'map';

  function render() {
    const st = getState();
    const completedCount = getCompletedCount(st);
    const pct = Math.round((completedCount / ALL_LESSONS.length) * 100);
    const { current: rank } = getCurrentRank(st.xp);
    const activeGoal = GOAL_SHORTCUTS.find((g) => g.id === st.goalFilter) || GOAL_SHORTCUTS[0];
    const allowedIds = activeGoal.lessonIds ? new Set(activeGoal.lessonIds) : null;
    const resumeLesson = getLessonById(st.lastLessonId) || ALL_LESSONS[0];
    const resumeUnlocked = isLessonUnlocked(resumeLesson.id, st);

    container.innerHTML = `
      <div class="segmented" role="tablist" aria-label="切換地圖與人體圖譜">
        <button type="button" class="segmented__btn ${mode === 'map' ? 'is-active' : ''}" id="tab-mode-map" role="tab" aria-selected="${mode === 'map'}">
          🗺️ 5 世界闖關地圖
        </button>
        <button type="button" class="segmented__btn ${mode === 'atlas' ? 'is-active' : ''}" id="tab-mode-atlas" role="tab" aria-selected="${mode === 'atlas'}">
          🦴 互動人體圖譜
        </button>
      </div>

      <div id="map-mode-container"></div>
    `;

    container.querySelector('#tab-mode-map')?.addEventListener('click', () => {
      mode = 'map';
      render();
    });
    container.querySelector('#tab-mode-atlas')?.addEventListener('click', () => {
      mode = 'atlas';
      render();
    });

    const host = container.querySelector('#map-mode-container');
    if (mode === 'atlas') {
      renderBodyAtlas(host, navigateTo);
      return;
    }

    host.innerHTML = `
      <section class="hero-banner">
        <div class="hero-banner__kicker">${rank.emoji} ${escapeHtml(rank.title)} · ${st.streak} 天連勝</div>
        <h1 class="hero-banner__title">AnyBody 8.0 生物力學闖關</h1>
        <p class="hero-banner__sub">
          ${st.freeExploreMode ? '🔓 研究員自由模式已開啟（全 21 關自由跳轉）' : '完成每關測驗或點「標記完成」解鎖下一關；沙盒與研究工具隨時開放！'}
        </p>
        <div class="progress-bar" style="background:rgba(255,255,255,0.22);border-color:transparent;margin-bottom:10px;">
          <div class="progress-bar__fill" style="width:${pct}%;background:#ffffff;"></div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <span style="font-size:0.8rem;font-weight:700;">進度：${completedCount} / ${ALL_LESSONS.length} 關 (${pct}%)</span>
          <button type="button" class="btn btn--white btn--sm" id="btn-resume-lesson">
            ${resumeUnlocked ? `繼續第 ${resumeLesson.id} 關 ➔` : '從第 01 關開始 ➔'}
          </button>
        </div>
      </section>

      <div class="stat-strip" style="margin-bottom:14px;">
        <div class="stat-tile"><div class="stat-tile__val">${st.xp}</div><div class="stat-tile__label">累計 XP</div></div>
        <div class="stat-tile"><div class="stat-tile__val stat-tile__val--coral">${completedCount}/21</div><div class="stat-tile__label">已通關</div></div>
        <div class="stat-tile"><div class="stat-tile__val">${Object.values(st.vvChecklist || {}).filter(Boolean).length}/18</div><div class="stat-tile__label">投稿清單</div></div>
      </div>

      <div style="font-size:0.78rem;font-weight:800;color:var(--fg-muted);margin-bottom:6px;">🎯 目標學習路線篩選</div>
      <div class="chip-strip">
        ${GOAL_SHORTCUTS.map(
          (g) => `
          <button type="button" class="chip-btn ${g.id === st.goalFilter ? 'is-active' : ''}" data-goal="${g.id}">
            ${escapeHtml(g.label)}
          </button>`
        ).join('')}
      </div>
      <p class="muted-note" style="margin-bottom:8px;">${escapeHtml(activeGoal.description)}</p>

      ${WORLDS.map((w) => {
        const wLessons = w.lessonIds
          .map((id) => getLessonById(id))
          .filter((l) => l && (!allowedIds || allowedIds.has(l.id)));
        if (wLessons.length === 0) return '';
        const wDone = w.lessonIds.filter((id) => st.lessons[id]?.completed || st.lessons[id]?.quizPassed).length;

        return `
          <section class="world-section">
            <div class="world-header">
              <div>
                <h2 class="world-header__title">${w.icon} ${escapeHtml(w.title)}</h2>
                <p class="world-header__sub">${escapeHtml(w.subtitle)}</p>
              </div>
              <span class="tag-pill tag-pill--accent">${wDone}/${w.lessonIds.length}</span>
            </div>
            ${wLessons
              .map((l) => {
                const rec = st.lessons[l.id] || {};
                const done = Boolean(rec.completed || rec.quizPassed);
                const unlocked = isLessonUnlocked(l.id, st);
                const isCurrent = l.id === st.lastLessonId && unlocked && !done;
                return `
                  <button
                    type="button"
                    class="lesson-card ${done ? 'is-done' : ''} ${isCurrent ? 'is-current' : ''} ${!unlocked ? 'is-locked' : ''}"
                    data-lesson="${l.id}"
                    data-unlocked="${unlocked ? '1' : '0'}"
                  >
                    <div class="lesson-node">${done ? '✓' : unlocked ? l.id : '🔒'}</div>
                    <div class="lesson-card__body">
                      <div class="lesson-card__title">${escapeHtml(l.title)}</div>
                      <div class="lesson-card__sub">${escapeHtml(l.subtitle)}</div>
                      <div class="lesson-card__meta">
                        <span>⏱ ${l.estimatedMinutes} 分</span>
                        <span>+${l.xpReward} XP</span>
                        ${l.sandboxLink ? '<span class="tag-pill tag-pill--coral" style="padding:1px 6px;font-size:0.66rem;">含互動沙盒</span>' : ''}
                        ${!unlocked ? '<span style="color:var(--amber);">完成上一關解鎖</span>' : ''}
                      </div>
                    </div>
                  </button>
                `;
              })
              .join('')}
          </section>
        `;
      }).join('')}
    `;

    host.querySelector('#btn-resume-lesson')?.addEventListener('click', () => {
      const targetId = resumeUnlocked ? resumeLesson.id : '01';
      navigateTo(`#/lesson/${targetId}/overview`);
    });

    host.querySelectorAll('[data-goal]').forEach((b) =>
      b.addEventListener('click', () => {
        setGoalFilter(b.dataset.goal);
        render();
      })
    );

    host.querySelectorAll('[data-lesson]').forEach((b) =>
      b.addEventListener('click', () => {
        if (b.dataset.unlocked !== '1') {
          showToast('🔒 請先完成前一關，或至「成就同步」開啟研究員自由模式');
          return;
        }
        navigateTo(`#/lesson/${b.dataset.lesson}/overview`);
      })
    );
  }

  render();
}
