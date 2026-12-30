import { escapeHtml, copyToClipboard } from '../utils/dom.js';
import { markStageDone } from '../state/store.js';

export function renderReviewerChallenge(container, lesson, onUpdate) {
  const rc = lesson.reviewerChallenge;
  let picked = null;

  function render() {
    const selectedOpt = picked !== null ? rc.options[picked] : null;

    container.innerHTML = `
      <div class="card card--coral" style="margin-bottom:12px;">
        <span class="tag-pill tag-pill--coral" style="margin-bottom:6px;">🧑‍⚖️ Q1/Q2 Reviewer 靈魂拷問</span>
        <p style="margin:0 0 6px;font-size:0.86rem;color:var(--fg-secondary);">${escapeHtml(rc.situation)}</p>
        <div style="font-size:0.95rem;font-weight:800;">${escapeHtml(rc.question)}</div>
      </div>

      <div>
        ${rc.options
          .map((opt, idx) => {
            let cls = 'option-btn';
            if (picked !== null) {
              if (opt.isBest) cls += ' is-correct';
              else if (idx === picked) cls += ' is-wrong';
            }
            return `
              <button type="button" class="${cls}" data-pick="${idx}" ${picked !== null ? 'disabled' : ''}>
                ${String.fromCharCode(65 + idx)}. ${escapeHtml(opt.label)}
              </button>
            `;
          })
          .join('')}
      </div>

      ${
        selectedOpt
          ? `
        <div class="card" style="margin-top:12px;">
          <div style="font-weight:800;font-size:0.92rem;color:${selectedOpt.isBest ? 'var(--green)' : 'var(--coral)'};margin-bottom:4px;">
            ${selectedOpt.isBest ? '🎉 漂亮防禦！' : '⚠ 審稿人可能會再退修'} ${escapeHtml(selectedOpt.consequence)}
          </div>
          <p style="margin:0 0 10px;font-size:0.84rem;color:var(--fg-secondary);">${escapeHtml(selectedOpt.explanation)}</p>

          <div style="font-size:0.78rem;font-weight:800;color:var(--accent);margin-bottom:5px;">✨ 解鎖 Methods 論文英文金句（可一鍵複製）</div>
          <div class="code-box">${escapeHtml(rc.methodsSnippet)}</div>
          <div style="display:flex;gap:8px;margin-top:8px;">
            <button type="button" class="btn btn--soft btn--sm" style="flex:1;" id="rc-copy-btn">📋 複製 Methods 參考句</button>
            <button type="button" class="btn btn--sm" id="rc-retry-btn">再試一次</button>
          </div>
        </div>
      `
          : ''
      }
    `;

    container.querySelectorAll('[data-pick]').forEach((btn) =>
      btn.addEventListener('click', () => {
        picked = Number(btn.dataset.pick);
        if (rc.options[picked].isBest) {
          if (markStageDone(lesson.id, 'archDone', 25) && onUpdate) onUpdate();
        }
        render();
      })
    );

    container.querySelector('#rc-copy-btn')?.addEventListener('click', () =>
      copyToClipboard(rc.methodsSnippet, '已複製 Methods 英文範本')
    );

    container.querySelector('#rc-retry-btn')?.addEventListener('click', () => {
      picked = null;
      render();
    });
  }

  render();
}
