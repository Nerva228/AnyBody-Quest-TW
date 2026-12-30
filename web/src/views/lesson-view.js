import { getLessonById, getAdjacentLessons, LOCAL_ANYBODY_ROOT, PRIVATE_MATERIALS_REPO_URL } from '../data/index.js';
import {
  getState,
  markLessonVisited,
  markLessonCompleted,
  isLessonUnlocked
} from '../state/store.js';
import { escapeHtml, copyToClipboard, openLightbox, showToast } from '../utils/dom.js';
import { getLessonDiagramSvg } from '../components/lesson-diagrams.js';
import { renderFlowSimulator } from '../components/flow-simulator.js';
import { renderReviewerChallenge } from '../components/reviewer-challenge.js';
import { renderCodeLab } from '../components/code-lab.js';
import { renderFlashcardsAndQuiz } from '../components/flashcards-quiz.js';

const STAGES = [
  { id: 'overview', icon: '📖', label: '圖卡重點' },
  { id: 'sim', icon: '⚡', label: '求解模擬' },
  { id: 'arch', icon: '🧑‍⚖️', label: '審稿挑戰' },
  { id: 'code', icon: '🧩', label: '語法拼圖' },
  { id: 'quiz', icon: '🏆', label: '翻牌測驗' },
  { id: 'resources', icon: '🔗', label: '本機/官網' }
];

export function renderLessonView(container, lessonId, initialStage = 'overview', navigateTo, onChromeUpdate) {
  const lesson = getLessonById(lessonId);
  if (!lesson) {
    container.innerHTML = `
      <div class="card" style="text-align:center;">
        <h1>找不到該關卡</h1>
        <button type="button" class="btn btn--primary" id="err-back-map">返回闖關地圖</button>
      </div>
    `;
    container.querySelector('#err-back-map')?.addEventListener('click', () => navigateTo('#/map'));
    return;
  }

  if (!isLessonUnlocked(lesson.id)) {
    container.innerHTML = `
      <div class="card" style="text-align:center;">
        <div style="font-size:2.2rem;">🔒</div>
        <h1 style="margin:6px 0;font-size:1.2rem;">第 ${lesson.id} 關尚未解鎖</h1>
        <p class="page-subtitle" style="margin-bottom:14px;">請先完成上一關，或至「成就同步」開啟研究員自由模式。</p>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
          <button type="button" class="btn btn--primary" id="lock-back-map">返回闖關地圖</button>
          <button type="button" class="btn btn--soft" id="lock-goto-profile">前往開啟自由模式</button>
        </div>
      </div>
    `;
    container.querySelector('#lock-back-map')?.addEventListener('click', () => navigateTo('#/map'));
    container.querySelector('#lock-goto-profile')?.addEventListener('click', () => navigateTo('#/profile'));
    return;
  }

  markLessonVisited(lesson.id);
  if (onChromeUpdate) onChromeUpdate();

  let activeStage = STAGES.some((s) => s.id === initialStage) ? initialStage : 'overview';

  function render() {
    const st = getState();
    const rec = st.lessons[lesson.id] || {};
    const { prev, next } = getAdjacentLessons(lesson.id);
    const stageIdx = STAGES.findIndex((s) => s.id === activeStage);
    const nextStage = stageIdx < STAGES.length - 1 ? STAGES[stageIdx + 1] : null;
    const isCompleted = Boolean(rec.completed || rec.quizPassed);

    const doneMap = {
      overview: Boolean(rec.visited),
      sim: Boolean(rec.simDone),
      arch: Boolean(rec.archDone),
      code: Boolean(rec.puzzleDone),
      quiz: Boolean(rec.quizPassed),
      resources: Boolean(rec.visited)
    };

    container.innerHTML = `
      <article aria-labelledby="lesson-main-title">
        <div class="lesson-topbar">
          <button type="button" id="back-to-map-btn" class="btn btn--sm">← 返回地圖</button>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <span class="tag-pill tag-pill--accent">Lesson ${lesson.id} · ${lesson.estimatedMinutes} 分</span>
            <button type="button" id="mark-complete-btn" class="btn btn--sm ${isCompleted ? 'btn--soft' : 'btn--primary'}">
              ${isCompleted ? '✓ 已完成本關' : '標記完成並解鎖'}
            </button>
          </div>
        </div>

        <header class="section-header">
          <h1 id="lesson-main-title" class="page-title">${escapeHtml(lesson.title)}</h1>
          <p class="page-subtitle">${escapeHtml(lesson.subtitle)}</p>
          <div class="tags-row" style="margin-top:8px;">
            ${lesson.tags.map((tg) => `<span class="tag-pill">${escapeHtml(tg)}</span>`).join('')}
            ${lesson.sandboxLink ? `<button type="button" class="btn btn--coral btn--sm" data-open-sb="${lesson.sandboxLink}">🧪 開啟即時沙盒</button>` : ''}
          </div>
        </header>

        <nav class="stage-stepper" aria-label="本課互動階段">
          ${STAGES.map(
            (s) => `
            <button
              type="button"
              class="stage-pill ${activeStage === s.id ? 'is-active' : ''} ${doneMap[s.id] ? 'is-done' : ''}"
              data-stage="${s.id}"
            >
              <span>${s.icon}</span>
              <span>${escapeHtml(s.label)}</span>
              ${doneMap[s.id] && activeStage !== s.id ? '<span>✓</span>' : ''}
            </button>`
          ).join('')}
        </nav>

        <div id="lesson-stage-body"></div>

        <footer style="margin-top:18px;padding-top:14px;border-top:1px solid var(--border-subtle);display:flex;flex-direction:column;gap:10px;">
          ${
            nextStage
              ? `<button type="button" id="next-stage-btn" class="btn btn--primary btn--block">
                  下一階段：${nextStage.icon} ${escapeHtml(nextStage.label)} ➔
                </button>`
              : ''
          }
          <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            ${prev ? `<button type="button" class="btn btn--sm" id="prev-lesson-btn">← 第 ${prev.id} 關</button>` : '<span></span>'}
            ${
              next
                ? `<button type="button" class="btn btn--sm ${isLessonUnlocked(next.id, st) ? 'btn--soft' : ''}" id="next-lesson-btn">
                    ${isLessonUnlocked(next.id, st) ? `前往第 ${next.id} 關 ➔` : `🔒 完成本關解鎖第 ${next.id} 關`}
                  </button>`
                : ''
            }
          </div>
        </footer>
      </article>
    `;

    const bodyEl = container.querySelector('#lesson-stage-body');
    const refreshChrome = () => {
      if (onChromeUpdate) onChromeUpdate();
    };

    if (activeStage === 'overview') {
      const svgHtml = getLessonDiagramSvg(lesson.diagramType);
      bodyEl.innerHTML = `
        <div class="diagram-frame">
          ${svgHtml}
          <div class="diagram-frame__bar">
            <span>客製向量圖解（支援日/夜主題）</span>
            <button type="button" class="btn btn--sm" id="btn-zoom-svg">🔍 放大檢視</button>
          </div>
        </div>

        ${lesson.microCards
          .map(
            (c) => `
          <div class="micro-card">
            <span class="tag-pill tag-pill--accent">${escapeHtml(c.tag)}</span>
            <h2 class="micro-card__title">${escapeHtml(c.title)}</h2>
            <p class="micro-card__body">${escapeHtml(c.body)}</p>
            <ul class="micro-list">
              ${c.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
            </ul>
          </div>`
          )
          .join('')}

        <div class="pitfall-card">
          <div class="pitfall-card__title">⚠ ${escapeHtml(lesson.pitfallCard.title)}</div>
          <div style="margin-bottom:5px;"><strong>錯誤做法：</strong>${escapeHtml(lesson.pitfallCard.mistake)}</div>
          <div><strong>正解：</strong>${escapeHtml(lesson.pitfallCard.fix)}</div>
        </div>

        <details class="deep-dive">
          <summary>🔬 ${escapeHtml(lesson.deepDive.title)}</summary>
          <div class="deep-dive__content">
            ${lesson.deepDive.items
              .map(
                (it) => `
              <div class="deep-dive__item">
                <div style="font-weight:800;color:var(--fg-primary);margin-bottom:3px;">${escapeHtml(it.heading)}</div>
                <div>${escapeHtml(it.text)}</div>
                ${it.formula ? `<div class="deep-dive__formula">${escapeHtml(it.formula)}</div>` : ''}
              </div>`
              )
              .join('')}
          </div>
        </details>
      `;

      bodyEl.querySelector('#btn-zoom-svg')?.addEventListener('click', () => openLightbox(svgHtml, lesson.title));
    } else if (activeStage === 'sim') {
      renderFlowSimulator(bodyEl, lesson, refreshChrome);
    } else if (activeStage === 'arch') {
      renderReviewerChallenge(bodyEl, lesson, refreshChrome);
    } else if (activeStage === 'code') {
      renderCodeLab(bodyEl, lesson, refreshChrome);
    } else if (activeStage === 'quiz') {
      renderFlashcardsAndQuiz(bodyEl, lesson, () => {
        refreshChrome();
        // Refresh footer lock button state quietly via top mark-complete state
        const nextBtn = container.querySelector('#next-lesson-btn');
        if (next && nextBtn && isLessonUnlocked(next.id)) {
          nextBtn.textContent = `前往第 ${next.id} 關 ➔`;
          nextBtn.classList.add('btn--soft');
        }
        const compBtn = container.querySelector('#mark-complete-btn');
        if (compBtn && (getState().lessons[lesson.id]?.completed || getState().lessons[lesson.id]?.quizPassed)) {
          compBtn.textContent = '✓ 已完成本關';
          compBtn.classList.remove('btn--primary');
          compBtn.classList.add('btn--soft');
        }
      });
    } else if (activeStage === 'resources') {
      const buildPrivateGithubUrl = (relPath) => {
        const clean = String(relPath || '').replace(/\/+$/, '');
        const isFile = /\.[a-z0-9]+$/i.test(clean.split('/').pop() || '');
        const encoded = encodeURI(clean).replaceAll('[', '%5B').replaceAll(']', '%5D');
        return `${PRIVATE_MATERIALS_REPO_URL}/${isFile ? 'blob' : 'tree'}/main/${encoded}`;
      };

      bodyEl.innerHTML = `
        <div class="card">
          <h2 style="margin:0 0 6px;font-size:1.02rem;font-weight:800;">💻 本機 &amp; Private Repo 對應檔案</h2>
          <p class="muted-note" style="margin-bottom:8px;">本機根目錄：<code>${escapeHtml(LOCAL_ANYBODY_ROOT)}</code> ｜ 🔒 點 <strong>GitHub ↗</strong> 需登入帳號瀏覽 Private Repo</p>
          ${lesson.localFiles
            .map((p) => {
              const fullWin = `${LOCAL_ANYBODY_ROOT}\\${p.replaceAll('/', '\\')}`;
              return `
                <div class="path-row" style="flex-wrap:wrap;">
                  <span class="path-row__code">${escapeHtml(p)}</span>
                  <div style="display:flex;gap:5px;flex-shrink:0;">
                    <a class="btn btn--soft btn--sm" href="${escapeHtml(buildPrivateGithubUrl(p))}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                    <button type="button" class="btn btn--sm" data-copy-path="${escapeHtml(fullWin)}">複製路徑</button>
                  </div>
                </div>`;
            })
            .join('')}
          <p class="muted-note" style="margin-top:8px;">※ 回電腦後請在 Private Repo（<code>My-AnyBody-Tutorial</code>）根目錄執行 <code>.\\scripts\\sync-local-anybody.cmd -DryRun</code> 過濾同步本機 3 個資料夾（AMMR、anyscript-demos、Documentation；絕不放進公開 App Repo）。</p>
        </div>

        <div class="card">
          <h2 style="margin:0 0 8px;font-size:1.02rem;font-weight:800;">🌐 官網學習與論壇直連</h2>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${lesson.officialLinks
              .map(
                (lk) => `
              <a class="btn btn--soft" style="justify-content:space-between;" href="${escapeHtml(lk.url)}" target="_blank" rel="noopener noreferrer">
                <span>${escapeHtml(lk.label)}</span><span>↗</span>
              </a>`
              )
              .join('')}
          </div>
        </div>
      `;

      bodyEl.querySelectorAll('[data-copy-path]').forEach((b) =>
        b.addEventListener('click', () => copyToClipboard(b.dataset.copyPath, '已複製 Windows 完整路徑'))
      );
    }

    container.querySelector('#back-to-map-btn')?.addEventListener('click', () => navigateTo('#/map'));
    container.querySelector('[data-open-sb]')?.addEventListener('click', (e) => {
      navigateTo(`#/sandbox/${e.currentTarget.dataset.openSb}`);
    });
    container.querySelector('#mark-complete-btn')?.addEventListener('click', () => {
      const newly = markLessonCompleted(lesson.id);
      refreshChrome();
      showToast(newly ? '🎉 已完成本關並解鎖下一關！' : '本關已標記完成');
      render();
    });
    container.querySelectorAll('[data-stage]').forEach((btn) =>
      btn.addEventListener('click', () => {
        activeStage = btn.dataset.stage;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      })
    );
    container.querySelector('#next-stage-btn')?.addEventListener('click', () => {
      if (nextStage) {
        activeStage = nextStage.id;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    container.querySelector('#prev-lesson-btn')?.addEventListener('click', () => {
      if (prev) navigateTo(`#/lesson/${prev.id}/overview`);
    });
    container.querySelector('#next-lesson-btn')?.addEventListener('click', () => {
      if (!next) return;
      if (!isLessonUnlocked(next.id)) {
        showToast('請先通過測驗或點右上角「標記完成並解鎖」');
        return;
      }
      navigateTo(`#/lesson/${next.id}/overview`);
    });
  }

  render();
}
