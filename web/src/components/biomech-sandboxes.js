import {
  computeRotationMatrix,
  applyMat3Vec,
  projectIso3D,
  detectGimbalLock,
  computeDriverWave,
  computeMuscleTorque,
  computeRowingMetrics,
  computeSpineExoMetrics,
  computeShoulderMetrics
} from '../utils/physics.js';
import { escapeHtml, copyToClipboard } from '../utils/dom.js';

export function renderBiomechSandbox(container, preset = 'rowing') {
  let animFrameId = null;

  function stopAnim() {
    if (animFrameId !== null) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }
  }

  if (preset === 'rotation-driver') {
    renderRotationDriverLab(container);
  } else if (preset === 'spine-exo') {
    renderSpineExoLab(container);
  } else if (preset === 'shoulder-rehab') {
    renderShoulderLab(container);
  } else {
    stopAnim = renderRowingLab(container);
  }

  return stopAnim;
}

/* ================= 1. Rotation Sequence + Gimbal Lock + Driver Lab ================= */
function renderRotationDriverLab(container) {
  const st = {
    seq: 'ZXY',
    alpha: 25,
    beta: 20,
    gamma: 35,
    driverType: 'interpol',
    reactionOn: false
  };

  function drawAxesSvg(seq, a, b, g, colorOverride) {
    const m = computeRotationMatrix(seq, a, b, g);
    const o = projectIso3D([0, 0, 0], 90, 88, 52);
    const gx = projectIso3D([1, 0, 0], 90, 88, 52);
    const gy = projectIso3D([0, 1, 0], 90, 88, 52);
    const gz = projectIso3D([0, 0, 1], 90, 88, 52);
    const lx = projectIso3D(applyMat3Vec(m, [1, 0, 0]), 90, 88, 52);
    const ly = projectIso3D(applyMat3Vec(m, [0, 1, 0]), 90, 88, 52);
    const lz = projectIso3D(applyMat3Vec(m, [0, 0, 1]), 90, 88, 52);

    const lock = detectGimbalLock(seq, b);
    const labelColor = colorOverride || (lock.locked ? 'var(--coral)' : 'var(--accent)');

    return `
      <svg viewBox="0 0 180 164" aria-label="${seq} 旋轉座標">
        <text x="90" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="${labelColor}">
          ${seq} ${lock.locked ? '⚠ LOCK!' : `Margin ${lock.marginDeg}°`}
        </text>
        <!-- Reference ghost axes -->
        <line x1="${o.x}" y1="${o.y}" x2="${gx.x}" y2="${gx.y}" stroke="var(--fg-muted)" stroke-dasharray="3 3" stroke-width="1.2" opacity="0.45"/>
        <line x1="${o.x}" y1="${o.y}" x2="${gy.x}" y2="${gy.y}" stroke="var(--fg-muted)" stroke-dasharray="3 3" stroke-width="1.2" opacity="0.45"/>
        <line x1="${o.x}" y1="${o.y}" x2="${gz.x}" y2="${gz.y}" stroke="var(--fg-muted)" stroke-dasharray="3 3" stroke-width="1.2" opacity="0.45"/>
        <!-- Rotated bone prism indicator -->
        <polygon points="${o.x},${o.y} ${lx.x},${lx.y} ${ly.x},${ly.y}" fill="${labelColor}" opacity="0.16"/>
        <!-- Local X/Y/Z -->
        <line x1="${o.x}" y1="${o.y}" x2="${lx.x}" y2="${lx.y}" stroke="var(--coral)" stroke-width="3" stroke-linecap="round"/>
        <line x1="${o.x}" y1="${o.y}" x2="${ly.x}" y2="${ly.y}" stroke="var(--green)" stroke-width="3" stroke-linecap="round"/>
        <line x1="${o.x}" y1="${o.y}" x2="${lz.x}" y2="${lz.y}" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>
        <text x="${lx.x}" y="${lx.y - 4}" font-size="9.5" font-weight="800" fill="var(--coral)">X'</text>
        <text x="${ly.x}" y="${ly.y - 4}" font-size="9.5" font-weight="800" fill="var(--green)">Y'</text>
        <text x="${lz.x}" y="${lz.y - 4}" font-size="9.5" font-weight="800" fill="var(--accent)">Z'</text>
        <circle cx="${o.x}" cy="${o.y}" r="4" fill="var(--fg-primary)"/>
        <text x="90" y="154" text-anchor="middle" font-size="9" fill="var(--fg-muted)">奇異點 β = ${lock.singularAt}</text>
      </svg>
    `;
  }

  function buildDriverWaveSvg(type) {
    const pts = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const yVal = computeDriverWave(type, t);
      const x = 18 + t * 284;
      const y = 92 - yVal * 68;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return `
      <svg viewBox="0 0 320 112" aria-label="Driver 波形">
        <line x1="18" y1="92" x2="302" y2="92" stroke="var(--border)" stroke-width="1.5"/>
        <line x1="18" y1="20" x2="18" y2="92" stroke="var(--border)" stroke-width="1.5"/>
        <polyline points="${pts.join(' ')}" fill="none" stroke="var(--accent)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="160" y="108" text-anchor="middle" font-size="9.5" fill="var(--fg-muted)">tStart → tEnd (正規化時間 0–100%)</text>
      </svg>
    `;
  }

  function render() {
    const lockMain = detectGimbalLock(st.seq, st.beta);
    const altSeq = st.seq === 'YXY' ? 'ZXY' : 'YXY';
    const torque = computeMuscleTorque(85, st.reactionOn);
    const axisArr = st.seq.toLowerCase().split('');
    const snippet = `AnyKinRotational JointRot = {\n  Type = RotAxesAngles;\n  Axis1 = ${axisArr[0]}; Axis2 = ${axisArr[1]}; Axis3 = ${axisArr[2]};\n};\nAnyKinEq${
      st.driverType === 'interpol' ? 'InterPol' : st.driverType === 'fourier' ? 'Fourier' : st.driverType === 'polynomial' ? 'Polynomial' : 'Simple'
    }Driver JointDrv = {\n  Reaction.Type = {${st.reactionOn ? 'On' : 'Off'}};${st.driverType === 'soft' ? '\n  CType = {Soft};' : ''}\n};`;

    container.innerHTML = `
      <div class="card">
        <h2 style="margin:0 0 4px;font-size:1.08rem;font-weight:800;">🌀 旋轉順序比較 &amp; 萬向節鎖偵測</h2>
        <p class="page-subtitle" style="margin-bottom:10px;">拖動同一組 (α, β, γ)，觀察 <strong>${st.seq}</strong> 與 <strong>${altSeq}</strong> 的 3D 骨頭朝向完全不同！</p>

        <div class="chip-strip">
          ${['XYZ', 'ZXY', 'YXY']
            .map((seq) => `<button type="button" class="chip-btn ${st.seq === seq ? 'is-active' : ''}" data-seq="${seq}">${seq}${seq === 'YXY' ? ' (肩 ISB)' : seq === 'ZXY' ? ' (下肢/腰)' : ''}</button>`)
            .join('')}
          <button type="button" class="chip-btn" id="btn-trigger-lock">⚡ 一鍵踩進鎖死區</button>
        </div>

        <div class="grid-2" style="gap:8px;margin-bottom:10px;">
          <div class="sandbox-svg-box" style="margin-bottom:0;">${drawAxesSvg(st.seq, st.alpha, st.beta, st.gamma)}</div>
          <div class="sandbox-svg-box" style="margin-bottom:0;">${drawAxesSvg(altSeq, st.alpha, st.beta, st.gamma, 'var(--fg-secondary)')}</div>
        </div>

        ${lockMain.locked ? `<div class="pitfall-card" style="margin:8px 0;"><div class="pitfall-card__title">⚠ 偵測到萬向節鎖 (Gimbal Lock)！</div>第二軸 β = ${st.beta}° 落入 ${st.seq} 奇異點 (${lockMain.singularAt})，Axis1 與 Axis3 重合，請改用 RotVector 或切換另一組順序！</div>` : ''}

        <div class="slider-group">
          <div class="slider-group__head"><span>Axis 1 (${st.seq[0]}) α 旋轉角</span><span class="slider-group__val">${st.alpha}°</span></div>
          <input class="bio-slider" type="range" min="-90" max="90" value="${st.alpha}" data-bind="alpha" />
        </div>
        <div class="slider-group">
          <div class="slider-group__head"><span>Axis 2 (${st.seq[1]}) β 旋轉角</span><span class="slider-group__val">${st.beta}°</span></div>
          <input class="bio-slider" type="range" min="-90" max="120" value="${st.beta}" data-bind="beta" />
        </div>
        <div class="slider-group">
          <div class="slider-group__head"><span>Axis 3 (${st.seq[2]}) γ 旋轉角</span><span class="slider-group__val">${st.gamma}°</span></div>
          <input class="bio-slider" type="range" min="-90" max="90" value="${st.gamma}" data-bind="gamma" />
        </div>
      </div>

      <div class="card">
        <h2 style="margin:0 0 4px;font-size:1.05rem;font-weight:800;">📈 Driver 波形 &amp; Reaction.Type 陷阱測試</h2>
        <div class="chip-strip">
          ${[
            ['simple', 'Simple (等速)'],
            ['interpol', 'InterPol (B-Spline)'],
            ['fourier', 'Fourier (週期)'],
            ['polynomial', 'Polynomial (平滑)'],
            ['soft', 'Soft (軟追蹤)']
          ]
            .map(([k, lbl]) => `<button type="button" class="chip-btn ${st.driverType === k ? 'is-active' : ''}" data-drv="${k}">${lbl}</button>`)
            .join('')}
        </div>
        <div class="sandbox-svg-box">${buildDriverWaveSvg(st.driverType)}</div>

        <div class="switch-row card card--compact ${st.reactionOn ? 'card--coral' : 'card--accent'}" style="margin-bottom:10px;">
          <div>
            <div style="font-weight:800;font-size:0.88rem;">
              ${st.reactionOn ? '⚠ Reaction.Type = {On}（上帝之手已開啟！）' : '✅ Reaction.Type = {Off}（真實肌肉做功）'}
            </div>
            <div class="muted-note">關節需求力矩 85 N·m → 肌肉負擔 <strong>${torque.muscleTorqueNm} N·m</strong> ｜ 虛擬馬達 <strong>${torque.driverTorqueNm} N·m</strong></div>
          </div>
          <label class="switch" aria-label="切換 Reaction.Type">
            <input type="checkbox" id="toggle-reaction" ${st.reactionOn ? 'checked' : ''} />
            <span class="switch__track"></span>
          </label>
        </div>

        <div class="code-box">${escapeHtml(snippet)}</div>
        <button type="button" class="btn btn--soft btn--sm btn--block" id="btn-copy-rot-snippet" style="margin-top:8px;">📋 複製產生的 AnyScript 片段</button>
      </div>
    `;

    container.querySelectorAll('[data-seq]').forEach((b) =>
      b.addEventListener('click', () => {
        st.seq = b.dataset.seq;
        render();
      })
    );
    container.querySelector('#btn-trigger-lock')?.addEventListener('click', () => {
      st.beta = st.seq === 'YXY' ? 0 : 90;
      render();
    });
    container.querySelectorAll('[data-bind]').forEach((inp) =>
      inp.addEventListener('input', () => {
        st[inp.dataset.bind] = Number(inp.value);
        render();
      })
    );
    container.querySelectorAll('[data-drv]').forEach((b) =>
      b.addEventListener('click', () => {
        st.driverType = b.dataset.drv;
        render();
      })
    );
    container.querySelector('#toggle-reaction')?.addEventListener('change', (e) => {
      st.reactionOn = e.target.checked;
      render();
    });
    container.querySelector('#btn-copy-rot-snippet')?.addEventListener('click', () =>
      copyToClipboard(snippet, '已複製旋轉與驅動 AnyScript')
    );
  }

  render();
}

/* ================= 2. Concept2 Rowing Ergometer Full-Body & Pmet2 Lab ================= */
function renderRowingLab(container) {
  const st = {
    phasePct: 22,
    handleForceN: 520,
    trunkSwingDeg: 28,
    strokeRateSpm: 24,
    metabModel: 'Umberger',
    playing: false
  };
  let rafId = null;
  let lastTs = 0;

  function stop() {
    st.playing = false;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function renderDynamicOnly() {
    const m = computeRowingMetrics(st);
    const p = m.pose;

    const svgSlot = container.querySelector('#rowing-svg-slot');
    if (svgSlot) {
      const arrowLen = Math.min(48, Math.round(m.instantHandleN / 14));
      svgSlot.innerHTML = `
        <svg viewBox="0 0 320 190" role="img" aria-label="Concept2 划船機即時動態模型">
          <!-- Concept2 Frame & Rail -->
          <line x1="60" y1="158" x2="275" y2="158" stroke="var(--fg-secondary)" stroke-width="5" stroke-linecap="round"/>
          <line x1="62" y1="158" x2="48" y2="104" stroke="var(--fg-secondary)" stroke-width="5" stroke-linecap="round"/>
          <circle cx="44" cy="96" r="19" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="3"/>
          <circle cx="44" cy="96" r="6" fill="var(--accent)"/>
          <!-- Foot-stretcher -->
          <line x1="76" y1="158" x2="88" y2="132" stroke="var(--fg-muted)" stroke-width="4" stroke-linecap="round"/>
          <!-- Chain -->
          <line x1="54" y1="100" x2="${p.handleX}" y2="${p.handleY}" stroke="${m.instantHandleN > 200 ? 'var(--coral)' : 'var(--fg-muted)'}" stroke-width="${m.instantHandleN > 200 ? 3 : 2}" stroke-dasharray="${m.instantHandleN > 200 ? '' : '4 3'}"/>
          <!-- Force vector arrow on handle -->
          ${arrowLen > 4 ? `<line x1="${p.handleX}" y1="${p.handleY}" x2="${p.handleX + arrowLen}" y2="${p.handleY}" stroke="var(--coral)" stroke-width="3.5" stroke-linecap="round"/><polygon points="${p.handleX + arrowLen + 8},${p.handleY} ${p.handleX + arrowLen - 2},${p.handleY - 5} ${p.handleX + arrowLen - 2},${p.handleY + 5}" fill="var(--coral)"/>` : ''}
          <!-- Sliding seat -->
          <rect x="${p.seatX - 16}" y="${p.seatY}" width="32" height="9" rx="4" fill="var(--accent)"/>
          <!-- Athlete skeleton -->
          <line x1="${p.footX}" y1="${p.footY}" x2="${p.kneeX}" y2="${p.kneeY}" stroke="var(--fg-primary)" stroke-width="7" stroke-linecap="round"/>
          <line x1="${p.kneeX}" y1="${p.kneeY}" x2="${p.seatX}" y2="${p.seatY}" stroke="var(--fg-primary)" stroke-width="7.5" stroke-linecap="round"/>
          <line x1="${p.seatX}" y1="${p.seatY}" x2="${p.shoulderX}" y2="${p.shoulderY}" stroke="${m.l4l5CompressionN >= 3400 ? 'var(--coral)' : 'var(--fg-primary)'}" stroke-width="8" stroke-linecap="round"/>
          <line x1="${p.shoulderX}" y1="${p.shoulderY}" x2="${p.elbowX}" y2="${p.elbowY}" stroke="var(--fg-primary)" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="${p.elbowX}" y1="${p.elbowY}" x2="${p.handleX}" y2="${p.handleY}" stroke="var(--fg-primary)" stroke-width="5" stroke-linecap="round"/>
          <!-- Head & joints -->
          <circle cx="${p.headX}" cy="${p.headY}" r="11" fill="var(--bg-surface)" stroke="var(--fg-primary)" stroke-width="2.5"/>
          <circle cx="${p.seatX}" cy="${p.seatY - 8}" r="5.5" fill="var(--coral)"/>
          <circle cx="${p.kneeX}" cy="${p.kneeY}" r="4.5" fill="var(--accent)"/>
          <circle cx="${p.shoulderX}" cy="${p.shoulderY}" r="4.5" fill="var(--accent)"/>
          <!-- Labels -->
          <text x="160" y="20" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent)">${m.phaseName} · ${m.phasePct}%</text>
          <text x="160" y="182" text-anchor="middle" font-size="9.5" fill="var(--fg-muted)">瞬間手把拉力 ${m.instantHandleN} N ｜ L4/L5 ${m.l4l5CompressionN} N ｜ ${st.metabModel}</text>
        </svg>
      `;
    }

    const metricsSlot = container.querySelector('#rowing-metrics-slot');
    if (metricsSlot) {
      const l4Class = m.l4l5CompressionN >= 3400 ? 'is-danger' : m.l4l5CompressionN >= 2600 ? 'is-warn' : 'is-safe';
      metricsSlot.innerHTML = `
        <div class="metric-grid metric-grid--4">
          <div class="metric-box"><div class="metric-box__label">L4/L5 壓迫力</div><div class="metric-box__val ${l4Class}">${m.l4l5CompressionN} N</div></div>
          <div class="metric-box"><div class="metric-box__label">L4/L5 剪力</div><div class="metric-box__val">${m.l4l5ShearN} N</div></div>
          <div class="metric-box"><div class="metric-box__label">膝 / GH 反力</div><div class="metric-box__val">${m.kneeReactionN} / ${m.ghReactionN}</div></div>
          <div class="metric-box"><div class="metric-box__label">瞬時 Pmet</div><div class="metric-box__val">${m.instantPmetW} W</div></div>
        </div>

        <div class="card card--compact card--alt" style="margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:800;">
            <span>Pmet2 分區代謝佔比（平均週期 ${m.cycleTotalAvgW} W）</span>
            <span style="color:var(--accent);">${st.metabModel}</span>
          </div>
          <div class="stacked-bar">
            <div class="stacked-bar__seg" style="width:${m.pmet2.legPct}%;background:var(--accent);"></div>
            <div class="stacked-bar__seg" style="width:${m.pmet2.trunkPct}%;background:var(--coral);"></div>
            <div class="stacked-bar__seg" style="width:${m.pmet2.armPct}%;background:var(--amber);"></div>
          </div>
          <div class="legend-row">
            <span><i class="legend-dot" style="background:var(--accent);"></i>下肢 ${m.pmet2.legPct}% (${m.pmet2.legW} W)</span>
            <span><i class="legend-dot" style="background:var(--coral);"></i>軀幹 ${m.pmet2.trunkPct}% (${m.pmet2.trunkW} W)</span>
            <span><i class="legend-dot" style="background:var(--amber);"></i>上肢 ${m.pmet2.armPct}% (${m.pmet2.armW} W)</span>
          </div>
        </div>
      `;
    }

    const phaseLbl = container.querySelector('#val-phasePct');
    if (phaseLbl) phaseLbl.textContent = `${Math.round(st.phasePct)}%`;
    const phaseInp = container.querySelector('[data-rbind="phasePct"]');
    if (phaseInp && st.playing) phaseInp.value = String(Math.round(st.phasePct));
  }

  function tick(ts) {
    if (!st.playing) return;
    if (!lastTs) lastTs = ts;
    const dt = (ts - lastTs) / 1000;
    lastTs = ts;
    const cyclesPerSec = st.strokeRateSpm / 60;
    st.phasePct = (st.phasePct + dt * cyclesPerSec * 100) % 100;
    renderDynamicOnly();
    rafId = requestAnimationFrame(tick);
  }

  function renderFull() {
    container.innerHTML = `
      <div class="card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <div>
            <h2 style="margin:0;font-size:1.08rem;font-weight:800;">🚣 Concept2 滑座划船機全身與 Pmet2 沙盒</h2>
            <p class="page-subtitle">播放或拖拉週期，即時觀察閉鏈姿態、L4/L5 負荷與三區代謝佔比</p>
          </div>
          <button type="button" class="btn ${st.playing ? 'btn--coral' : 'btn--primary'} btn--sm" id="btn-row-play">
            ${st.playing ? '⏸ 暫停動畫' : '▶ 動態播放'}
          </button>
        </div>

        <div class="sandbox-svg-box" id="rowing-svg-slot"></div>
        <div id="rowing-metrics-slot"></div>

        <div class="chip-strip">
          ${['Margaria', 'Bhargava', 'Umberger']
            .map((mm) => `<button type="button" class="chip-btn ${st.metabModel === mm ? 'is-active' : ''}" data-metab="${mm}">${mm}</button>`)
            .join('')}
        </div>

        <div class="slider-group">
          <div class="slider-group__head"><span>划船週期 Stroke Cycle</span><span class="slider-group__val" id="val-phasePct">${Math.round(st.phasePct)}%</span></div>
          <input class="bio-slider" type="range" min="0" max="99" value="${Math.round(st.phasePct)}" data-rbind="phasePct" />
        </div>
        <div class="slider-group">
          <div class="slider-group__head"><span>峰值手把拉力 Handle Force</span><span class="slider-group__val">${st.handleForceN} N</span></div>
          <input class="bio-slider" type="range" min="200" max="850" step="10" value="${st.handleForceN}" data-rbind="handleForceN" />
        </div>
        <div class="slider-group">
          <div class="slider-group__head"><span>軀幹前後擺幅 Trunk Swing</span><span class="slider-group__val">${st.trunkSwingDeg}°</span></div>
          <input class="bio-slider" type="range" min="15" max="45" value="${st.trunkSwingDeg}" data-rbind="trunkSwingDeg" />
        </div>
        <div class="slider-group">
          <div class="slider-group__head"><span>划頻 Stroke Rate</span><span class="slider-group__val">${st.strokeRateSpm} SPM</span></div>
          <input class="bio-slider" type="range" min="18" max="36" value="${st.strokeRateSpm}" data-rbind="strokeRateSpm" />
        </div>
      </div>
    `;

    renderDynamicOnly();

    container.querySelector('#btn-row-play')?.addEventListener('click', () => {
      if (st.playing) {
        stop();
        renderFull();
      } else {
        st.playing = true;
        lastTs = 0;
        const btn = container.querySelector('#btn-row-play');
        if (btn) {
          btn.textContent = '⏸ 暫停動畫';
          btn.classList.remove('btn--primary');
          btn.classList.add('btn--coral');
        }
        rafId = requestAnimationFrame(tick);
      }
    });

    container.querySelectorAll('[data-metab]').forEach((b) =>
      b.addEventListener('click', () => {
        st.metabModel = b.dataset.metab;
        container.querySelectorAll('[data-metab]').forEach((x) => x.classList.toggle('is-active', x.dataset.metab === st.metabModel));
        renderDynamicOnly();
      })
    );

    container.querySelectorAll('[data-rbind]').forEach((inp) =>
      inp.addEventListener('input', () => {
        st[inp.dataset.rbind] = Number(inp.value);
        const headVal = inp.previousElementSibling?.querySelector('.slider-group__val');
        if (headVal) {
          const unit = inp.dataset.rbind === 'phasePct' ? '%' : inp.dataset.rbind === 'handleForceN' ? ' N' : inp.dataset.rbind === 'trunkSwingDeg' ? '°' : ' SPM';
          headVal.textContent = `${st[inp.dataset.rbind]}${unit}`;
        }
        renderDynamicOnly();
      })
    );
  }

  renderFull();
  return stop;
}

/* ================= 3. Spine Lifting + Exoskeleton + Recruitment Lab ================= */
function renderSpineExoLab(container) {
  const st = { loadKg: 15, flexionDeg: 45, exoAssistPct: 30, recruitmentCriterion: 'p3' };

  function render() {
    const m = computeSpineExoMetrics(st);
    const flexRad = (st.flexionDeg * Math.PI) / 180;
    const shX = 148 + Math.sin(flexRad) * 68;
    const shY = 122 - Math.cos(flexRad) * 68;
    const l4Class = m.compressionN >= 3400 ? 'is-danger' : m.compressionN >= 2600 ? 'is-warn' : 'is-safe';

    container.innerHTML = `
      <div class="card">
        <h2 style="margin:0 0 4px;font-size:1.08rem;font-weight:800;">🦾 脊椎搬運 × 背部外骨骼 × 徵召冪次 p 沙盒</h2>
        <p class="page-subtitle" style="margin-bottom:10px;">比較外骨骼減負百分比、NIOSH 3400 N 紅線與不同徵召準則的肌群分擔</p>

        <div class="sandbox-svg-box">
          <svg viewBox="0 0 320 172" role="img" aria-label="脊椎搬運外骨骼即時受力">
            <line x1="50" y1="158" x2="270" y2="158" stroke="var(--fg-secondary)" stroke-width="2.5"/>
            <line x1="148" y1="158" x2="148" y2="122" stroke="var(--fg-primary)" stroke-width="7" stroke-linecap="round"/>
            <line x1="148" y1="122" x2="${shX.toFixed(1)}" y2="${shY.toFixed(1)}" stroke="${m.compressionN >= 3400 ? 'var(--coral)' : 'var(--fg-primary)'}" stroke-width="7.5" stroke-linecap="round"/>
            <circle cx="${(shX + Math.sin(flexRad) * 14).toFixed(1)}" cy="${(shY - Math.cos(flexRad) * 14).toFixed(1)}" r="11" fill="var(--bg-surface)" stroke="var(--fg-primary)" stroke-width="2.5"/>
            <line x1="${shX.toFixed(1)}" y1="${shY.toFixed(1)}" x2="${(shX + 18).toFixed(1)}" y2="${(shY + 42).toFixed(1)}" stroke="var(--fg-primary)" stroke-width="5" stroke-linecap="round"/>
            <rect x="${(shX + 6).toFixed(1)}" y="${(shY + 38).toFixed(1)}" width="30" height="24" rx="5" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2"/>
            <text x="${(shX + 21).toFixed(1)}" y="${(shY + 54).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="800" fill="var(--amber)">${st.loadKg}kg</text>
            ${st.exoAssistPct > 0 ? `<path d="M134 152 Q112 104 ${(shX - 10).toFixed(1)} ${(shY + 4).toFixed(1)}" fill="none" stroke="var(--accent)" stroke-width="${2 + st.exoAssistPct / 18}" stroke-dasharray="6 3"/>` : ''}
            <circle cx="148" cy="122" r="7" fill="${m.compressionN >= 3400 ? 'var(--coral)' : 'var(--green)'}"/>
            <text x="100" y="125" font-size="9.5" font-weight="700" fill="var(--coral)">L4/L5</text>
            <text x="160" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent)">外骨骼輔助 ${m.exoTorqueNm} N·m ｜ 減負 ${m.offloadPct}%</text>
          </svg>
        </div>

        <div class="metric-grid metric-grid--4">
          <div class="metric-box"><div class="metric-box__label">L4/L5 壓迫力</div><div class="metric-box__val ${l4Class}">${m.compressionN} N</div></div>
          <div class="metric-box"><div class="metric-box__label">NIOSH 3400N 比</div><div class="metric-box__val ${l4Class}">${m.nioshRatio}×</div></div>
          <div class="metric-box"><div class="metric-box__label">L4/L5 剪力</div><div class="metric-box__val">${m.shearN} N</div></div>
          <div class="metric-box"><div class="metric-box__label">淨伸直力矩</div><div class="metric-box__val">${m.netMomentNm} N·m</div></div>
        </div>

        ${m.overAssisted ? `<div class="pitfall-card" style="margin:8px 0;"><div class="pitfall-card__title">⚠ 過度輔助警示 (&gt;65%)</div>外骨骼輔助過強，彎腰時反而逼迫腹肌與屈肌用力抵抗彈簧，易產生胸墊壓迫與不適！</div>` : ''}

        <div class="card card--compact card--alt" style="margin-bottom:10px;">
          <div style="font-size:0.78rem;font-weight:800;">肌肉徵召準則分擔 (${st.recruitmentCriterion.toUpperCase()})</div>
          <div class="stacked-bar">
            <div class="stacked-bar__seg" style="width:${m.shares.erectorPct}%;background:var(--coral);"></div>
            <div class="stacked-bar__seg" style="width:${m.shares.synergistPct}%;background:var(--accent);"></div>
            <div class="stacked-bar__seg" style="width:${m.shares.iapPct}%;background:var(--green);"></div>
          </div>
          <div class="legend-row">
            <span><i class="legend-dot" style="background:var(--coral);"></i>豎脊肌 ${m.shares.erectorPct}% (${m.shares.erectorN} N)</span>
            <span><i class="legend-dot" style="background:var(--accent);"></i>協同肌 ${m.shares.synergistPct}% (${m.shares.synergistN} N)</span>
            <span><i class="legend-dot" style="background:var(--green);"></i>IAP 卸載 ${m.shares.iapPct}%</span>
          </div>
        </div>

        <div class="chip-strip">
          ${[
            ['p1', 'p = 1 (線性)'],
            ['p2', 'p = 2 (二次)'],
            ['p3', 'p = 3 (預設)'],
            ['minmax', 'Min/Max']
          ]
            .map(([k, lbl]) => `<button type="button" class="chip-btn ${st.recruitmentCriterion === k ? 'is-active' : ''}" data-crit="${k}">${lbl}</button>`)
            .join('')}
        </div>

        <div class="slider-group">
          <div class="slider-group__head"><span>手部負重 Load</span><span class="slider-group__val">${st.loadKg} kg</span></div>
          <input class="bio-slider" type="range" min="0" max="30" value="${st.loadKg}" data-sbind="loadKg" />
        </div>
        <div class="slider-group">
          <div class="slider-group__head"><span>軀幹前傾角 Flexion</span><span class="slider-group__val">${st.flexionDeg}°</span></div>
          <input class="bio-slider" type="range" min="5" max="80" value="${st.flexionDeg}" data-sbind="flexionDeg" />
        </div>
        <div class="slider-group">
          <div class="slider-group__head"><span>外骨骼輔助比例 Exo Assist</span><span class="slider-group__val">${st.exoAssistPct}%</span></div>
          <input class="bio-slider" type="range" min="0" max="80" value="${st.exoAssistPct}" data-sbind="exoAssistPct" />
        </div>
      </div>
    `;

    container.querySelectorAll('[data-crit]').forEach((b) =>
      b.addEventListener('click', () => {
        st.recruitmentCriterion = b.dataset.crit;
        render();
      })
    );
    container.querySelectorAll('[data-sbind]').forEach((inp) =>
      inp.addEventListener('input', () => {
        st[inp.dataset.sbind] = Number(inp.value);
        render();
      })
    );
  }

  render();
}

/* ================= 4. Shoulder Abduction & Rotator Cuff Tear Lab ================= */
function renderShoulderLab(container) {
  const st = { abductionDeg: 90, handLoadKg: 2.5, cuffTearPct: 20, rehabSupportPct: 0 };

  function render() {
    const m = computeShoulderMetrics(st);
    const armRad = ((90 - st.abductionDeg) * Math.PI) / 180;
    const handX = 112 + Math.cos(armRad) * 92;
    const handY = 92 + Math.sin(armRad) * 92;
    const shearLen = Math.min(48, Math.round(m.uncompensatedShearN / 6));
    const compLen = Math.min(54, Math.round(m.cuffCompN / 10));

    container.innerHTML = `
      <div class="card">
        <h2 style="margin:0 0 4px;font-size:1.08rem;font-weight:800;">💪 肩臂外展 × 旋轉肌袖撕裂代償沙盒</h2>
        <p class="page-subtitle" style="margin-bottom:10px;">調整撕裂程度與復健重力補償，觀察 GH 穩定比與夾擠風險變化</p>

        <div class="sandbox-svg-box">
          <svg viewBox="0 0 320 176" role="img" aria-label="肩盂肱關節穩定向量">
            <!-- Torso -->
            <line x1="90" y1="54" x2="90" y2="162" stroke="var(--fg-secondary)" stroke-width="10" stroke-linecap="round"/>
            <circle cx="90" cy="34" r="14" fill="var(--bg-surface)" stroke="var(--fg-secondary)" stroke-width="2.5"/>
            <!-- Arm -->
            <line x1="112" y1="92" x2="${handX.toFixed(1)}" y2="${handY.toFixed(1)}" stroke="var(--fg-primary)" stroke-width="7" stroke-linecap="round"/>
            ${st.handLoadKg > 0 ? `<circle cx="${handX.toFixed(1)}" cy="${handY.toFixed(1)}" r="9" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2"/><text x="${handX.toFixed(1)}" y="${(handY + 3).toFixed(1)}" text-anchor="middle" font-size="7.5" font-weight="800" fill="var(--amber)">${st.handLoadKg}</text>` : ''}
            <!-- GH Joint Vector diagram zoomed on right -->
            <path d="M236 62 Q250 92 236 122" fill="none" stroke="var(--fg-primary)" stroke-width="5" stroke-linecap="round"/>
            <circle cx="268" cy="92" r="22" fill="var(--bg-surface)" stroke="var(--fg-secondary)" stroke-width="2"/>
            <!-- Upward shear -->
            <line x1="268" y1="92" x2="268" y2="${92 - shearLen}" stroke="var(--coral)" stroke-width="3.5" stroke-linecap="round"/>
            <text x="276" y="${94 - shearLen}" font-size="9" font-weight="700" fill="var(--coral)">剪力 ${m.uncompensatedShearN}N</text>
            <!-- Compression -->
            <line x1="268" y1="92" x2="${268 - compLen}" y2="92" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round"/>
            <text x="268" y="138" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent)">壓迫 ${m.cuffCompN} N</text>
            <text x="160" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="${m.riskLevel === 'danger' ? 'var(--coral)' : m.riskLevel === 'warn' ? 'var(--amber)' : 'var(--green)'}">
              GH 穩定比 SR = ${m.stabilityRatio}（${m.riskLabel}）
            </text>
          </svg>
        </div>

        <div class="metric-grid metric-grid--4">
          <div class="metric-box"><div class="metric-box__label">穩定比 SR</div><div class="metric-box__val is-${m.riskLevel}">${m.stabilityRatio}</div></div>
          <div class="metric-box"><div class="metric-box__label">三角肌張力</div><div class="metric-box__val">${m.deltoidN} N</div></div>
          <div class="metric-box"><div class="metric-box__label">向上剪力</div><div class="metric-box__val ${m.uncompensatedShearN > 190 ? 'is-danger' : ''}">${m.uncompensatedShearN} N</div></div>
          <div class="metric-box"><div class="metric-box__label">壓迫穩定力</div><div class="metric-box__val">${m.cuffCompN} N</div></div>
        </div>

        <div class="slider-group">
          <div class="slider-group__head"><span>手臂外展角 Abduction</span><span class="slider-group__val">${st.abductionDeg}°</span></div>
          <input class="bio-slider" type="range" min="15" max="150" value="${st.abductionDeg}" data-hbind="abductionDeg" />
        </div>
        <div class="slider-group">
          <div class="slider-group__head"><span>手持負重 Hand Load</span><span class="slider-group__val">${st.handLoadKg} kg</span></div>
          <input class="bio-slider" type="range" min="0" max="8" step="0.5" value="${st.handLoadKg}" data-hbind="handLoadKg" />
        </div>
        <div class="slider-group">
          <div class="slider-group__head"><span>旋轉肌袖撕裂程度 Cuff Tear</span><span class="slider-group__val">${st.cuffTearPct}%</span></div>
          <input class="bio-slider" type="range" min="0" max="85" value="${st.cuffTearPct}" data-hbind="cuffTearPct" />
        </div>
        <div class="slider-group">
          <div class="slider-group__head"><span>復健輔具重力補償 Support</span><span class="slider-group__val">${st.rehabSupportPct}%</span></div>
          <input class="bio-slider" type="range" min="0" max="70" value="${st.rehabSupportPct}" data-hbind="rehabSupportPct" />
        </div>
      </div>
    `;

    container.querySelectorAll('[data-hbind]').forEach((inp) =>
      inp.addEventListener('input', () => {
        st[inp.dataset.hbind] = Number(inp.value);
        render();
      })
    );
  }

  render();
}
