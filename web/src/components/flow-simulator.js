import { escapeHtml } from '../utils/dom.js';
import { markStageDone } from '../state/store.js';

export function renderFlowSimulator(container, lesson, onUpdate) {
  const sim = lesson.flowSimulator;
  let scenarioIdx = 0;
  let stepIdx = 0;

  function render() {
    const scenario = sim.scenarios[scenarioIdx] || sim.scenarios[0];
    const step = scenario.steps[stepIdx] || scenario.steps[0];

    container.innerHTML = `
      <div class="card">
        <h2 style="margin:0 0 4px;font-size:1.02rem;font-weight:800;">⚡ ${escapeHtml(sim.title)}</h2>
        <p class="page-subtitle" style="margin-bottom:10px;">${escapeHtml(sim.description)}</p>

        <div class="chip-strip">
          ${sim.scenarios
            .map(
              (sc, i) => `
            <button type="button" class="chip-btn ${i === scenarioIdx ? 'is-active' : ''}" data-sc="${i}">
              ${escapeHtml(sc.name)}
            </button>`
            )
            .join('')}
        </div>

        <div class="flow-nodes">
          ${sim.nodes
            .map(
              (n) => `
            <div class="flow-node ${n.id === step.activeNode ? 'is-active' : ''}">
              <span class="flow-node__icon">${n.icon}</span>
              <span>${escapeHtml(n.label)}</span>
            </div>`
            )
            .join('')}
        </div>

        <div class="card card--compact card--alt" style="margin-bottom:10px;">
          <span class="tag-pill tag-pill--accent" style="margin-bottom:6px;">${escapeHtml(step.badge)} (${stepIdx + 1}/${scenario.steps.length})</span>
          <p style="margin:0 0 8px;font-size:0.86rem;font-weight:600;">${escapeHtml(step.text)}</p>
          <div class="code-box">${escapeHtml(step.payload)}</div>
        </div>

        <div style="display:flex;gap:8px;">
          <button type="button" class="btn" id="sim-prev" ${stepIdx === 0 ? 'disabled' : ''}>← 上一步</button>
          <button type="button" class="btn btn--primary" style="flex:1;" id="sim-next">
            ${stepIdx < scenario.steps.length - 1 ? '下一步 ➔' : '✓ 重新播放模擬'}
          </button>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-sc]').forEach((b) =>
      b.addEventListener('click', () => {
        scenarioIdx = Number(b.dataset.sc);
        stepIdx = 0;
        render();
      })
    );

    container.querySelector('#sim-prev')?.addEventListener('click', () => {
      if (stepIdx > 0) stepIdx--;
      render();
    });

    container.querySelector('#sim-next')?.addEventListener('click', () => {
      if (stepIdx < scenario.steps.length - 1) {
        stepIdx++;
        if (stepIdx === scenario.steps.length - 1) {
          if (markStageDone(lesson.id, 'simDone', 20) && onUpdate) onUpdate();
        }
      } else {
        stepIdx = 0;
      }
      render();
    });
  }

  render();
}
