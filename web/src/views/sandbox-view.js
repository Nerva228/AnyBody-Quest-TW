import { renderBiomechSandbox } from '../components/biomech-sandboxes.js';

const PRESETS = [
  { id: 'rowing', label: '🚣 划船機 & Pmet2' },
  { id: 'rotation-driver', label: '🌀 旋轉順序 & 驅動' },
  { id: 'spine-exo', label: '🦾 脊椎 & 外骨骼' },
  { id: 'shoulder-rehab', label: '💪 肩臂 & 旋轉肌袖' }
];

export function renderSandboxView(container, initialPreset = 'rowing') {
  let preset = PRESETS.some((p) => p.id === initialPreset) ? initialPreset : 'rowing';
  let cleanup = null;

  function render() {
    if (typeof cleanup === 'function') {
      cleanup();
      cleanup = null;
    }

    container.innerHTML = `
      <header class="section-header">
        <h1 class="page-title">🧪 即時生物力學沙盒</h1>
        <p class="page-subtitle">隨時開放！免打字直接拖拉參數，建立直覺的物理與 AnyScript 肌肉記憶</p>
      </header>

      <div class="chip-strip">
        ${PRESETS.map(
          (p) => `<button type="button" class="chip-btn ${preset === p.id ? 'is-active' : ''}" data-preset="${p.id}">${p.label}</button>`
        ).join('')}
      </div>

      <div id="sandbox-host"></div>
    `;

    const host = container.querySelector('#sandbox-host');
    cleanup = renderBiomechSandbox(host, preset);

    container.querySelectorAll('[data-preset]').forEach((b) =>
      b.addEventListener('click', () => {
        preset = b.dataset.preset;
        render();
      })
    );
  }

  render();

  return () => {
    if (typeof cleanup === 'function') {
      cleanup();
      cleanup = null;
    }
  };
}
