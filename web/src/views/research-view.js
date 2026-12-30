import {
  PUBLICATIONS,
  OUTPUT_CHEATSHEET,
  DEBUG_CLINIC,
  VV_CHECKLIST,
  OFFICIAL_WEBCASTS,
  PRIVATE_FOLDERS
} from '../data/research-data.js';
import { OFFICIAL_LINKS, PRIVATE_MATERIALS_REPO_URL } from '../data/index.js';
import { getState, toggleChecklistItem } from '../state/store.js';
import { escapeHtml, copyToClipboard } from '../utils/dom.js';

const TABS = [
  { id: 'papers', label: '📄 論文庫' },
  { id: 'outputs', label: '🎯 Output速查' },
  { id: 'debug', label: '🚑 除錯箱' },
  { id: 'checklist', label: '✅ 投稿清單' },
  { id: 'official', label: '🎬 官方資源' }
];

export function renderResearchView(container, initialTab = 'papers', onChromeUpdate) {
  let activeTab = TABS.some((t) => t.id === initialTab) ? initialTab : 'papers';
  let paperRegion = 'all';
  let paperDomain = 'all';
  let outputQuery = '';
  let debugQuery = '';

  function buildChecklistMarkdown() {
    const st = getState();
    const lines = ['# AnyBody Q1/Q2 論文 V&V 與投稿檢核表', '', `產生時間：${new Date().toLocaleString('zh-TW')}`, ''];
    const groups = [...new Set(VV_CHECKLIST.map((x) => x.category))];
    for (const g of groups) {
      lines.push(`## ${g}`);
      for (const item of VV_CHECKLIST.filter((x) => x.category === g)) {
        const mark = st.vvChecklist[item.id] ? 'x' : ' ';
        lines.push(`- [${mark}] ${item.title}`);
      }
      lines.push('');
    }
    return lines.join('\n');
  }

  function render() {
    container.innerHTML = `
      <header class="section-header">
        <h1 class="page-title">📚 研究工具與論文庫</h1>
        <p class="page-subtitle">整合 Q1/Q2 精選文獻、AMMR 3.0 變數速查、Forum 除錯箱與投稿檢核表</p>
      </header>

      <div class="chip-strip">
        ${TABS.map(
          (t) => `<button type="button" class="chip-btn ${activeTab === t.id ? 'is-active' : ''}" data-rtab="${t.id}">${t.label}</button>`
        ).join('')}
      </div>

      <div id="research-body"></div>
    `;

    const body = container.querySelector('#research-body');

    if (activeTab === 'papers') {
      const filtered = PUBLICATIONS.filter(
        (p) => (paperRegion === 'all' || p.region === paperRegion) && (paperDomain === 'all' || p.domain === paperDomain)
      );
      body.innerHTML = `
        <div class="grid-2" style="margin-bottom:10px;">
          <select class="select-input" id="filter-region" aria-label="篩選部位">
            <option value="all" ${paperRegion === 'all' ? 'selected' : ''}>部位：全部</option>
            <option value="spine" ${paperRegion === 'spine' ? 'selected' : ''}>脊椎 / 軀幹</option>
            <option value="shoulder" ${paperRegion === 'shoulder' ? 'selected' : ''}>肩臂 / 上肢</option>
            <option value="rowing" ${paperRegion === 'rowing' ? 'selected' : ''}>划船 / 測功儀</option>
            <option value="lower" ${paperRegion === 'lower' ? 'selected' : ''}>下肢 / 骨科</option>
          </select>
          <select class="select-input" id="filter-domain" aria-label="篩選領域">
            <option value="all" ${paperDomain === 'all' ? 'selected' : ''}>領域：全部</option>
            <option value="exoskeleton" ${paperDomain === 'exoskeleton' ? 'selected' : ''}>外骨骼 / 人因</option>
            <option value="rehab" ${paperDomain === 'rehab' ? 'selected' : ''}>復健 / 輔具</option>
            <option value="metabolic" ${paperDomain === 'metabolic' ? 'selected' : ''}>代謝功耗 Pmet</option>
            <option value="fea" ${paperDomain === 'fea' ? 'selected' : ''}>FEA 有限元素</option>
            <option value="validation" ${paperDomain === 'validation' ? 'selected' : ''}>V&V 驗證</option>
            <option value="ai-morphing" ${paperDomain === 'ai-morphing' ? 'selected' : ''}>AI / Morphing</option>
          </select>
        </div>

        <div class="muted-note" style="margin-bottom:8px;">顯示 ${filtered.length} / ${PUBLICATIONS.length} 篇精選參考文獻 · <a href="${OFFICIAL_LINKS.publications}" target="_blank" rel="noopener noreferrer">前往官網 1350+ 篇總庫 ↗</a></div>

        ${filtered
          .map(
            (p) => `
          <div class="card card--compact" style="margin-bottom:9px;">
            <div class="tags-row" style="margin-bottom:5px;">
              <span class="tag-pill tag-pill--accent">${p.year}</span>
              <span class="tag-pill">${escapeHtml(p.journal)}</span>
              <span class="tag-pill tag-pill--coral">${escapeHtml(p.region)}</span>
            </div>
            <div style="font-size:0.9rem;font-weight:800;line-height:1.35;">${escapeHtml(p.title)}</div>
            <div class="muted-note">${escapeHtml(p.authors)}</div>
            <p style="margin:5px 0 8px;font-size:0.82rem;color:var(--fg-secondary);">${escapeHtml(p.highlight)}</p>
            <a class="btn btn--soft btn--sm" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">查看文獻來源 ↗</a>
          </div>`
          )
          .join('')}
      `;

      body.querySelector('#filter-region')?.addEventListener('change', (e) => { paperRegion = e.target.value; render(); });
      body.querySelector('#filter-domain')?.addEventListener('change', (e) => { paperDomain = e.target.value; render(); });
    } else if (activeTab === 'outputs') {
      const q = outputQuery.trim().toLowerCase();
      body.innerHTML = `
        <input class="text-input" id="out-search" type="search" placeholder="搜尋變數路徑（例如 L4L5、GH、Pmet2、BM_）..." value="${escapeHtml(outputQuery)}" style="margin-bottom:10px;" />
        ${OUTPUT_CHEATSHEET.map((grp) => {
          const items = grp.items.filter(
            (it) => !q || `${grp.group} ${it.label} ${it.path} ${it.note}`.toLowerCase().includes(q)
          );
          if (items.length === 0) return '';
          return `
            <div class="card card--compact" style="margin-bottom:10px;">
              <h2 style="margin:0 0 6px;font-size:0.95rem;font-weight:800;color:var(--accent);">${escapeHtml(grp.group)}</h2>
              ${items
                .map(
                  (it) => `
                <div style="margin-top:8px;">
                  <div style="font-size:0.82rem;font-weight:700;">${escapeHtml(it.label)}</div>
                  <div class="path-row">
                    <span class="path-row__code">${escapeHtml(it.path)}</span>
                    <button type="button" class="btn btn--sm" data-copy-out="${escapeHtml(it.path)}">複製</button>
                  </div>
                  <div class="muted-note">${escapeHtml(it.note)}</div>
                </div>`
                )
                .join('')}
            </div>`;
        }).join('')}
      `;
      body.querySelector('#out-search')?.addEventListener('input', (e) => {
        outputQuery = e.target.value;
        render();
        const inp = container.querySelector('#out-search');
        if (inp) { inp.focus(); inp.setSelectionRange(outputQuery.length, outputQuery.length); }
      });
      body.querySelectorAll('[data-copy-out]').forEach((b) =>
        b.addEventListener('click', () => copyToClipboard(b.dataset.copyOut, '已複製 Output 路徑'))
      );
    } else if (activeTab === 'debug') {
      const q = debugQuery.trim().toLowerCase();
      const list = DEBUG_CLINIC.filter(
        (d) => !q || `${d.error} ${d.badge} ${d.symptom} ${d.cause}`.toLowerCase().includes(q)
      );
      body.innerHTML = `
        <input class="text-input" id="dbg-search" type="search" placeholder="貼上報錯關鍵字（如 -22、Overload、Gimbal、FDK）..." value="${escapeHtml(debugQuery)}" style="margin-bottom:10px;" />
        ${list
          .map(
            (d) => `
          <details class="deep-dive" style="margin:0 0 9px;">
            <summary style="background:var(--bg-surface);color:var(--fg-primary);">
              <span><span class="tag-pill tag-pill--coral" style="margin-right:6px;">${escapeHtml(d.badge)}</span>${escapeHtml(d.error)}</span>
            </summary>
            <div class="deep-dive__content">
              <div style="margin-bottom:5px;"><strong>症狀：</strong>${escapeHtml(d.symptom)}</div>
              <div style="margin-bottom:6px;"><strong>主因：</strong>${escapeHtml(d.cause)}</div>
              <ol style="margin:0 0 10px;padding-left:18px;">
                ${d.steps.map((s) => `<li style="margin-top:3px;">${escapeHtml(s)}</li>`).join('')}
              </ol>
              <a class="btn btn--soft btn--sm" href="${OFFICIAL_LINKS.forum}search?q=${encodeURIComponent(d.forumQuery)}" target="_blank" rel="noopener noreferrer">
                💬 直連 AnyScript Forum 搜尋 ↗
              </a>
            </div>
          </details>`
          )
          .join('')}
      `;
      body.querySelector('#dbg-search')?.addEventListener('input', (e) => {
        debugQuery = e.target.value;
        render();
        const inp = container.querySelector('#dbg-search');
        if (inp) { inp.focus(); inp.setSelectionRange(debugQuery.length, debugQuery.length); }
      });
    } else if (activeTab === 'checklist') {
      const st = getState();
      const doneCount = VV_CHECKLIST.filter((x) => st.vvChecklist[x.id]).length;
      const pct = Math.round((doneCount / VV_CHECKLIST.length) * 100);
      const groups = [...new Set(VV_CHECKLIST.map((x) => x.category))];

      body.innerHTML = `
        <div class="card card--accent" style="margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <strong style="font-size:0.95rem;">Q1/Q2 投稿 V&amp;V 完成度：${doneCount} / ${VV_CHECKLIST.length} (${pct}%)</strong>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn--soft btn--sm" id="btn-copy-md">📋 複製 Markdown</button>
              <button type="button" class="btn btn--primary btn--sm" id="btn-dl-md">⬇ 匯出 .md</button>
            </div>
          </div>
          <div class="progress-bar"><div class="progress-bar__fill" style="width:${pct}%;"></div></div>
          <div class="muted-note" style="margin-top:6px;">勾選狀態自動隨 GitHub Gist 跨裝置同步</div>
        </div>

        ${groups
          .map(
            (g) => `
          <div class="card card--compact" style="margin-bottom:10px;">
            <h2 style="margin:0 0 4px;font-size:0.92rem;font-weight:800;color:var(--accent);">${escapeHtml(g)}</h2>
            ${VV_CHECKLIST.filter((x) => x.category === g)
              .map((item) => {
                const checked = Boolean(st.vvChecklist[item.id]);
                return `
                  <label class="check-item ${checked ? 'is-checked' : ''}">
                    <input type="checkbox" data-vv="${item.id}" ${checked ? 'checked' : ''} />
                    <span class="check-item__title" style="font-size:0.84rem;">${escapeHtml(item.title)}</span>
                  </label>`;
              })
              .join('')}
          </div>`
          )
          .join('')}
      `;

      body.querySelectorAll('[data-vv]').forEach((cb) =>
        cb.addEventListener('change', () => {
          toggleChecklistItem(cb.dataset.vv);
          if (onChromeUpdate) onChromeUpdate();
          render();
        })
      );
      body.querySelector('#btn-copy-md')?.addEventListener('click', () =>
        copyToClipboard(buildChecklistMarkdown(), '已複製 Markdown 投稿檢核表')
      );
      body.querySelector('#btn-dl-md')?.addEventListener('click', () => {
        const blob = new Blob([buildChecklistMarkdown()], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'anybody-vv-checklist.md';
        a.click();
        URL.revokeObjectURL(url);
      });
    } else if (activeTab === 'official') {
      body.innerHTML = `
        <div class="card card--accent" style="margin-bottom:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <h2 style="margin:0;font-size:1.02rem;font-weight:800;">📂 我的 AnyBody 8.0 三大資料夾（Private Repo 直連）</h2>
            <span class="tag-pill tag-pill--coral">🔒 僅本人登入 GitHub 可開啟</span>
          </div>
          <p class="muted-note" style="margin-bottom:10px;">
            已同步至 Private Repo：<a href="${escapeHtml(PRIVATE_MATERIALS_REPO_URL)}" target="_blank" rel="noopener noreferrer"><code>Nerva228/My-AnyBody-Tutorial</code> ↗</a>（點選卡片或子路徑可直接瀏覽）
          </p>
          <div class="grid-3" style="gap:10px;">
            ${PRIVATE_FOLDERS.map(
              (f) => `
              <div class="card card--compact" style="margin-top:0;display:flex;flex-direction:column;gap:8px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <span class="tag-pill tag-pill--accent">${f.icon} ${escapeHtml(f.badge)}</span>
                  <span class="muted-note" style="font-size:0.7rem;">🔒 Private</span>
                </div>
                <div style="font-size:0.98rem;font-weight:800;font-family:var(--font-mono);">${escapeHtml(f.name)}</div>
                <div class="muted-note" style="margin:0;flex:1;">${escapeHtml(f.desc)}</div>
                <div class="tags-row">
                  ${f.subLinks
                    .map(
                      (sl) => `<a class="btn btn--sm" style="font-family:var(--font-mono);font-size:0.69rem;padding:4px 7px;" href="${escapeHtml(sl.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(sl.label)} ↗</a>`
                    )
                    .join('')}
                </div>
                <a class="btn btn--primary btn--sm btn--block" href="${escapeHtml(f.url)}" target="_blank" rel="noopener noreferrer">開啟資料夾 ↗</a>
              </div>`
            ).join('')}
          </div>
        </div>

        <h2 style="margin:0 0 8px;font-size:0.96rem;font-weight:800;">🌐 官方網站、影片與教學資源</h2>
        <div class="grid-2">
          ${OFFICIAL_WEBCASTS.map(
            (w) => `
            <a class="card card--compact" style="display:block;text-decoration:none;color:inherit;" href="${escapeHtml(w.url)}" target="_blank" rel="noopener noreferrer">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
                <span class="tag-pill tag-pill--accent">${w.icon} ${escapeHtml(w.type)}</span>
                <span style="color:var(--accent);font-weight:800;">↗</span>
              </div>
              <div style="font-size:0.9rem;font-weight:800;margin-bottom:3px;">${escapeHtml(w.title)}</div>
              <div class="muted-note">${escapeHtml(w.desc)}</div>
            </a>`
          ).join('')}
        </div>

        <div class="card" style="margin-top:12px;">
          <h2 style="margin:0 0 6px;font-size:0.96rem;font-weight:800;">💻 本機 3 資料夾同步腳本（限 Private Repo）</h2>
          <p class="page-subtitle" style="margin-bottom:8px;">回電腦後請在 <strong>Private Repo（<code>My-AnyBody-Tutorial</code>）</strong> 根目錄開啟 PowerShell 執行此指令，過濾 &gt;50 MB 大檔後備份 <code>AMMR</code>、<code>anyscript-demos</code>、<code>Documentation</code>（<code>Python</code> 為內嵌執行環境不需備份；公開 Repo <code>AnyBody-Quest-TW</code> 僅放 100% 原創教材）：</p>
          <div class="code-box">.\\scripts\\sync-local-anybody.cmd -DryRun
.\\scripts\\sync-local-anybody.cmd -AutoPush
# 或：powershell -NoProfile -ExecutionPolicy Bypass -File .\\scripts\\sync-local-anybody.ps1 -DryRun</div>
          <button type="button" class="btn btn--soft btn--sm" id="btn-copy-ps1" style="margin-top:8px;">📋 複製同步指令</button>
        </div>
      `;
      body.querySelector('#btn-copy-ps1')?.addEventListener('click', () =>
        copyToClipboard('.\\scripts\\sync-local-anybody.cmd -DryRun', '已複製 Windows 同步預覽指令')
      );
    }

    container.querySelectorAll('[data-rtab]').forEach((b) =>
      b.addEventListener('click', () => {
        activeTab = b.dataset.rtab;
        render();
      })
    );
  }

  render();
}
