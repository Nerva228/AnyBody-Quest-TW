import { ALL_FLASHCARDS } from '../data/index.js';
import { getState, markFlashcard } from '../state/store.js';
import { escapeHtml, showToast } from '../utils/dom.js';

export function renderDeckView(container, onChromeUpdate) {
  let filter = 'all';
  let idx = 0;
  let flipped = false;

  function getFiltered() {
    const st = getState();
    if (filter === 'review') return ALL_FLASHCARDS.filter((c) => st.reviewDeck.includes(c.id));
    if (filter === 'mastered') return ALL_FLASHCARDS.filter((c) => st.masteredDeck.includes(c.id));
    if (filter === 'new') return ALL_FLASHCARDS.filter((c) => !st.reviewDeck.includes(c.id) && !st.masteredDeck.includes(c.id));
    return ALL_FLASHCARDS;
  }

  function render() {
    const st = getState();
    const cards = getFiltered();
    if (idx >= cards.length) idx = 0;
    const card = cards[idx];

    container.innerHTML = `
      <header class="section-header">
        <h1 class="page-title">🃏 中英雙標術語牌庫</h1>
        <p class="page-subtitle">零碎時間快速翻牌複習 AnyBody 8.0 核心名詞與論文術語</p>
      </header>

      <div class="chip-strip">
        <button type="button" class="chip-btn ${filter === 'all' ? 'is-active' : ''}" data-df="all">全部 (${ALL_FLASHCARDS.length})</button>
        <button type="button" class="chip-btn ${filter === 'new' ? 'is-active' : ''}" data-df="new">未分類</button>
        <button type="button" class="chip-btn ${filter === 'review' ? 'is-active' : ''}" data-df="review">待複習 (${st.reviewDeck.length})</button>
        <button type="button" class="chip-btn ${filter === 'mastered' ? 'is-active' : ''}" data-df="mastered">已精通 (${st.masteredDeck.length})</button>
      </div>

      ${
        !card
          ? `<div class="card" style="text-align:center;padding:28px;">
              <div style="font-size:2rem;">🎉</div>
              <p class="page-subtitle" style="margin-top:8px;">這個分類目前是空的！切換其他分頁繼續練習吧。</p>
            </div>`
          : `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;font-weight:700;color:var(--fg-muted);">
            <span>Lesson ${card.lessonId} · ${escapeHtml(card.lessonTitle)}</span>
            <span>${idx + 1} / ${cards.length}</span>
          </div>

          <div class="flashcard-stage">
            <div class="flashcard-inner ${flipped ? 'is-flipped' : ''}" id="deck-card" role="button" tabindex="0" aria-label="翻轉術語卡">
              <div class="flashcard-face flashcard-front">
                <div class="flashcard-term">${escapeHtml(card.en)}</div>
                <div class="flashcard-zh">${escapeHtml(card.zh)}</div>
                <div class="muted-note" style="margin-top:12px;">👆 點按翻面</div>
              </div>
              <div class="flashcard-face flashcard-back">
                <div style="font-size:0.78rem;font-weight:800;color:var(--accent);margin-bottom:6px;">${escapeHtml(card.en)}</div>
                <div class="flashcard-desc">${escapeHtml(card.desc)}</div>
              </div>
            </div>
          </div>

          <div style="display:flex;gap:8px;margin-bottom:10px;">
            <button type="button" class="btn" style="flex:1;" id="deck-review">🔖 待複習</button>
            <button type="button" class="btn btn--primary" style="flex:1;" id="deck-master">✓ 已精通 (+5 XP)</button>
          </div>

          <div style="display:flex;justify-content:space-between;gap:8px;">
            <button type="button" class="btn btn--sm" id="deck-prev" ${idx === 0 ? 'disabled' : ''}>← 上一張</button>
            <button type="button" class="btn btn--sm" id="deck-next" ${idx >= cards.length - 1 ? 'disabled' : ''}>下一張 →</button>
          </div>
        </div>
      `
      }
    `;

    container.querySelectorAll('[data-df]').forEach((b) =>
      b.addEventListener('click', () => {
        filter = b.dataset.df;
        idx = 0;
        flipped = false;
        render();
      })
    );

    const cardEl = container.querySelector('#deck-card');
    const toggle = () => {
      flipped = !flipped;
      cardEl?.classList.toggle('is-flipped', flipped);
    };
    cardEl?.addEventListener('click', toggle);
    cardEl?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });

    container.querySelector('#deck-prev')?.addEventListener('click', () => { if (idx > 0) { idx--; flipped = false; render(); } });
    container.querySelector('#deck-next')?.addEventListener('click', () => { if (idx < cards.length - 1) { idx++; flipped = false; render(); } });
    container.querySelector('#deck-review')?.addEventListener('click', () => {
      markFlashcard(card.id, 'review');
      showToast('已移至待複習');
      flipped = false;
      render();
    });
    container.querySelector('#deck-master')?.addEventListener('click', () => {
      markFlashcard(card.id, 'mastered');
      showToast('✓ 已精通 +5 XP');
      if (onChromeUpdate) onChromeUpdate();
      flipped = false;
      render();
    });
  }

  render();
}
