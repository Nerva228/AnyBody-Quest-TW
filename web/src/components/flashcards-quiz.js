import { escapeHtml, showToast } from '../utils/dom.js';
import { getState, markFlashcard, markQuizResult } from '../state/store.js';

export function renderFlashcardsAndQuiz(container, lesson, onUpdate) {
  let cardIdx = 0;
  let flipped = false;
  const answers = {};
  let quizSubmitted = false;

  function render() {
    const st = getState();
    const fc = lesson.flashcards[cardIdx];
    const fcId = `${lesson.id}-${cardIdx}`;
    const isMastered = st.masteredDeck.includes(fcId);
    const isReview = st.reviewDeck.includes(fcId);

    const allAnswered = lesson.quiz.every((_, i) => answers[i] !== undefined);
    let score = 0;
    if (quizSubmitted) {
      lesson.quiz.forEach((q, i) => {
        if (answers[i] === q.answerIndex) score++;
      });
    }

    container.innerHTML = `
      <div class="card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <h2 style="margin:0;font-size:1.02rem;font-weight:800;">🃏 本課中英雙標翻牌卡 (${cardIdx + 1}/${lesson.flashcards.length})</h2>
          ${isMastered ? '<span class="tag-pill tag-pill--green">已精通</span>' : isReview ? '<span class="tag-pill tag-pill--amber">待複習</span>' : ''}
        </div>

        <div class="flashcard-stage">
          <div class="flashcard-inner ${flipped ? 'is-flipped' : ''}" id="lesson-fc-card" role="button" tabindex="0" aria-label="翻轉術語卡">
            <div class="flashcard-face flashcard-front">
              <div class="flashcard-term">${escapeHtml(fc.en)}</div>
              <div class="flashcard-zh">${escapeHtml(fc.zh)}</div>
              <div class="muted-note" style="margin-top:12px;">👆 點按翻面看核心白話</div>
            </div>
            <div class="flashcard-face flashcard-back">
              <div style="font-size:0.78rem;font-weight:800;color:var(--accent);margin-bottom:6px;">${escapeHtml(fc.en)}</div>
              <div class="flashcard-desc">${escapeHtml(fc.desc)}</div>
            </div>
          </div>
        </div>

        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn--sm" style="flex:1;" id="fc-review">🔖 待複習</button>
          <button type="button" class="btn btn--primary btn--sm" style="flex:1;" id="fc-mastered">✓ 我懂了 (+5 XP)</button>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:8px;">
          <button type="button" class="btn btn--sm" id="fc-prev" ${cardIdx === 0 ? 'disabled' : ''}>← 上一張</button>
          <button type="button" class="btn btn--sm" id="fc-next" ${cardIdx >= lesson.flashcards.length - 1 ? 'disabled' : ''}>下一張 →</button>
        </div>
      </div>

      <div class="card">
        <h2 style="margin:0 0 6px;font-size:1.02rem;font-weight:800;">🏆 過關快測（答對解鎖下一關）</h2>
        ${lesson.quiz
          .map(
            (q, qi) => `
          <div style="margin-top:${qi === 0 ? '4px' : '14px'};">
            <div style="font-size:0.89rem;font-weight:700;">Q${qi + 1}. ${escapeHtml(q.question)}</div>
            ${q.options
              .map((opt, oi) => {
                let cls = 'option-btn';
                if (quizSubmitted) {
                  if (oi === q.answerIndex) cls += ' is-correct';
                  else if (answers[qi] === oi) cls += ' is-wrong';
                } else if (answers[qi] === oi) {
                  cls += ' btn--soft';
                }
                return `<button type="button" class="${cls}" data-q="${qi}" data-o="${oi}" ${quizSubmitted ? 'disabled' : ''}>${escapeHtml(opt)}</button>`;
              })
              .join('')}
            ${quizSubmitted ? `<div class="muted-note" style="margin-top:5px;">💡 ${escapeHtml(q.explanation)}</div>` : ''}
          </div>`
          )
          .join('')}

        <div style="margin-top:14px;">
          ${
            !quizSubmitted
              ? `<button type="button" class="btn btn--primary btn--block" id="quiz-submit" ${allAnswered ? '' : 'disabled'}>送出測驗並解鎖下一關</button>`
              : `<div class="card card--compact ${score / lesson.quiz.length >= 0.6 ? 'card--accent' : 'card--coral'}" style="text-align:center;">
                  <div style="font-weight:800;font-size:0.95rem;">
                    得分：${score} / ${lesson.quiz.length} ${score / lesson.quiz.length >= 0.6 ? '🎉 已通關並解鎖下一關！' : '再複習一下重新挑戰！'}
                  </div>
                  <button type="button" class="btn btn--sm" id="quiz-retry" style="margin-top:8px;">重做測驗</button>
                </div>`
          }
        </div>
      </div>
    `;

    const fcEl = container.querySelector('#lesson-fc-card');
    const flip = () => {
      flipped = !flipped;
      fcEl?.classList.toggle('is-flipped', flipped);
    };
    fcEl?.addEventListener('click', flip);
    fcEl?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        flip();
      }
    });

    container.querySelector('#fc-prev')?.addEventListener('click', () => {
      if (cardIdx > 0) { cardIdx--; flipped = false; render(); }
    });
    container.querySelector('#fc-next')?.addEventListener('click', () => {
      if (cardIdx < lesson.flashcards.length - 1) { cardIdx++; flipped = false; render(); }
    });
    container.querySelector('#fc-review')?.addEventListener('click', () => {
      markFlashcard(fcId, 'review');
      showToast('已加入待複習牌庫');
      if (cardIdx < lesson.flashcards.length - 1) { cardIdx++; flipped = false; }
      render();
    });
    container.querySelector('#fc-mastered')?.addEventListener('click', () => {
      markFlashcard(fcId, 'mastered');
      showToast('✓ 已標記精通 +5 XP');
      if (cardIdx < lesson.flashcards.length - 1) { cardIdx++; flipped = false; }
      if (onUpdate) onUpdate();
      render();
    });

    container.querySelectorAll('[data-q]').forEach((b) =>
      b.addEventListener('click', () => {
        answers[Number(b.dataset.q)] = Number(b.dataset.o);
        render();
      })
    );

    container.querySelector('#quiz-submit')?.addEventListener('click', () => {
      quizSubmitted = true;
      let sc = 0;
      lesson.quiz.forEach((q, i) => {
        if (answers[i] === q.answerIndex) sc++;
      });
      const res = markQuizResult(lesson.id, sc, lesson.quiz.length);
      if (res.newlyPassed) {
        showToast('🎉 通關成功！已解鎖下一關');
      }
      if (onUpdate) onUpdate();
      render();
    });

    container.querySelector('#quiz-retry')?.addEventListener('click', () => {
      Object.keys(answers).forEach((k) => delete answers[k]);
      quizSubmitted = false;
      render();
    });
  }

  render();
}
