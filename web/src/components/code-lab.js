import { escapeHtml, copyToClipboard, showToast } from '../utils/dom.js';
import { markStageDone } from '../state/store.js';

export function renderCodeLab(container, lesson, onUpdate) {
  const cp = lesson.codePuzzle;
  // Deterministic shuffled display indices so puzzle is never accidentally pre-solved
  const shuffledOrder = cp.blocks.map((_, i) => i).sort((a, b) => ((a * 7 + Number(lesson.id) * 3) % 11) - ((b * 7 + Number(lesson.id) * 3) % 11));
  if (shuffledOrder.every((v, i) => v === cp.answerOrder[i]) && shuffledOrder.length > 1) {
    [shuffledOrder[0], shuffledOrder[1]] = [shuffledOrder[1], shuffledOrder[0]];
  }

  let placed = [];
  let showHint = false;
  let solved = false;

  function render() {
    const remaining = shuffledOrder.filter((idx) => !placed.includes(idx));
    const fullAnswerCode = cp.answerOrder.map((i) => cp.blocks[i]).join('\n');

    container.innerHTML = `
      <div class="card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <h2 style="margin:0;font-size:1.02rem;font-weight:800;">🧩 ${escapeHtml(cp.title)}</h2>
          <span class="tag-pill tag-pill--accent">${cp.language === 'python' ? 'Python' : 'AnyScript'}</span>
        </div>
        <p class="page-subtitle" style="margin:6px 0 10px;">${escapeHtml(cp.prompt)}</p>

        <div style="font-size:0.75rem;font-weight:700;color:var(--fg-muted);">已組裝區（點按方塊可退回）</div>
        <div class="puzzle-zone" id="puzzle-placed-zone">
          ${
            placed.length === 0
              ? `<span class="muted-note" style="text-align:center;margin:auto;">👇 從下方點選程式碼積木依序放入</span>`
              : placed
                  .map(
                    (idx, pos) =>
                      `<button type="button" class="puzzle-chip is-placed" data-remove="${pos}">${escapeHtml(cp.blocks[idx])}</button>`
                  )
                  .join('')
          }
        </div>

        <div style="font-size:0.75rem;font-weight:700;color:var(--fg-muted);">待選積木池</div>
        <div class="puzzle-pool">
          ${remaining
            .map((idx) => `<button type="button" class="puzzle-chip" data-add="${idx}">${escapeHtml(cp.blocks[idx])}</button>`)
            .join('')}
        </div>

        ${showHint ? `<div class="card card--compact card--alt" style="margin-bottom:10px;font-size:0.82rem;">💡 提示：${escapeHtml(cp.hint)}</div>` : ''}

        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn--primary" style="flex:1;" id="puzzle-check" ${placed.length !== cp.blocks.length ? 'disabled' : ''}>檢查答案</button>
          <button type="button" class="btn" id="puzzle-hint">💡 提示</button>
          <button type="button" class="btn" id="puzzle-reset">重置</button>
        </div>

        ${
          solved
            ? `<div style="margin-top:12px;">
                <div style="color:var(--green);font-weight:800;font-size:0.9rem;margin-bottom:6px;">🎉 拼裝完全正確！+25 XP</div>
                <button type="button" class="btn btn--soft btn--sm btn--block" id="puzzle-copy">📋 複製完整程式碼範本</button>
              </div>`
            : ''
        }
      </div>
    `;

    container.querySelectorAll('[data-add]').forEach((b) =>
      b.addEventListener('click', () => {
        placed.push(Number(b.dataset.add));
        solved = false;
        render();
      })
    );

    container.querySelectorAll('[data-remove]').forEach((b) =>
      b.addEventListener('click', () => {
        placed.splice(Number(b.dataset.remove), 1);
        solved = false;
        render();
      })
    );

    container.querySelector('#puzzle-hint')?.addEventListener('click', () => {
      showHint = !showHint;
      render();
    });

    container.querySelector('#puzzle-reset')?.addEventListener('click', () => {
      placed = [];
      solved = false;
      render();
    });

    container.querySelector('#puzzle-check')?.addEventListener('click', () => {
      const ok = placed.every((val, i) => val === cp.answerOrder[i]);
      if (ok) {
        solved = true;
        if (markStageDone(lesson.id, 'puzzleDone', 25) && onUpdate) onUpdate();
        showToast('✓ 程式碼拼圖過關！');
      } else {
        showToast('順序還差一點點，參考提示再試試');
      }
      render();
    });

    container.querySelector('#puzzle-copy')?.addEventListener('click', () =>
      copyToClipboard(fullAnswerCode, '已複製完整程式碼')
    );
  }

  render();
}
