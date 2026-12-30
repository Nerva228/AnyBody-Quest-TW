import { ALL_LESSONS } from '../data/index.js';
import {
  getState,
  getCurrentRank,
  getEarnedBadges,
  getCompletedCount,
  setFreeExploreMode,
  exportStateJson,
  importStateJson,
  resetAllProgress
} from '../state/store.js';
import { getGistConfig, saveGistConfig, clearGistConfig, syncWithGist } from '../state/gist-sync.js';
import { APP_BUILD_VERSION, checkForAppUpdate, applyAppUpdateAndReload, isDevBuild } from '../utils/version.js';
import { escapeHtml, copyToClipboard, showToast } from '../utils/dom.js';

export function renderProfileView(container, onChromeUpdate) {
  let syncStatusMsg = '';

  function render() {
    const st = getState();
    const { current: rank, next: nextRank } = getCurrentRank(st.xp);
    const completed = getCompletedCount(st);
    const badges = getEarnedBadges(st);
    const gCfg = getGistConfig();
    const rankPct = nextRank
      ? Math.min(100, Math.round(((st.xp - rank.minXp) / (nextRank.minXp - rank.minXp)) * 100))
      : 100;

    container.innerHTML = `
      <header class="section-header">
        <h1 class="page-title">🏆 成就與雲端同步</h1>
        <p class="page-subtitle">管理解鎖模式、GitHub Gist 跨裝置同步、備份碼與 App 更新</p>
      </header>

      <div class="card card--accent">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
          <div style="font-size:2.4rem;">${rank.emoji}</div>
          <div style="flex:1;">
            <div style="font-size:1.1rem;font-weight:800;">${escapeHtml(rank.title)}</div>
            <div class="muted-note">${st.xp} XP · ${st.streak} 天連勝 · 已通關 ${completed}/${ALL_LESSONS.length}</div>
          </div>
        </div>
        <div class="progress-bar"><div class="progress-bar__fill" style="width:${rankPct}%;"></div></div>
        <div class="muted-note" style="margin-top:5px;">
          ${nextRank ? `再拿 ${nextRank.minXp - st.xp} XP 升級「${escapeHtml(nextRank.title)}」` : '已達最高研究員頭銜！'}
        </div>
      </div>

      <div class="card">
        <div class="switch-row">
          <div>
            <div style="font-weight:800;font-size:0.94rem;">🔓 研究員自由模式</div>
            <div class="muted-note">開啟後一鍵解鎖全部 21 關，方便臨時查划船機、FDK 或 Python 批次章節</div>
          </div>
          <label class="switch" aria-label="切換研究員自由模式">
            <input type="checkbox" id="toggle-free-mode" ${st.freeExploreMode ? 'checked' : ''} />
            <span class="switch__track"></span>
          </label>
        </div>
      </div>

      <div class="card">
        <h2 style="margin:0 0 6px;font-size:1rem;font-weight:800;">🔄 GitHub Gist 跨裝置自動同步</h2>
        <p class="muted-note" style="margin-bottom:8px;">
          使用 <strong>Classic PAT（僅勾選 <code>gist</code> 權限）</strong>，同步 XP、關卡進度、術語牌庫與投稿 V&amp;V 清單。
          <strong>Token 僅存於本裝置瀏覽器 localStorage</strong>，絕不會寫入程式碼或 Repo。
        </p>

        <div style="display:flex;flex-direction:column;gap:8px;">
          <input class="text-input" type="password" id="gist-token-input" placeholder="貼上 ghp_ 開頭的 Classic PAT (gist-only)" value="${escapeHtml(gCfg.token)}" autocomplete="off" />
          <input class="text-input" type="text" id="gist-id-input" placeholder="Gist ID（留空會在首次同步自動建立私密 Gist）" value="${escapeHtml(gCfg.gistId)}" />
          <div class="switch-row" style="padding:2px 0;">
            <span style="font-size:0.84rem;font-weight:700;">有進度變更時自動同步（防抖 2.5s）</span>
            <label class="switch">
              <input type="checkbox" id="gist-auto-toggle" ${gCfg.autoSync ? 'checked' : ''} />
              <span class="switch__track"></span>
            </label>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn--primary btn--sm" id="btn-gist-save-sync" style="flex:1;">儲存並立即同步</button>
            <button type="button" class="btn btn--sm" id="btn-gist-clear">清除 Token</button>
          </div>
          ${gCfg.lastSyncAt ? `<div class="muted-note">上次成功同步：${escapeHtml(new Date(gCfg.lastSyncAt).toLocaleString('zh-TW'))}</div>` : ''}
          ${syncStatusMsg ? `<div class="card card--compact card--alt" style="font-size:0.8rem;">${escapeHtml(syncStatusMsg)}</div>` : ''}
        </div>
      </div>

      <div class="card">
        <h2 style="margin:0 0 8px;font-size:1rem;font-weight:800;">🏅 研究成就徽章 (${badges.filter((b) => b.earned).length}/${badges.length})</h2>
        <div class="grid-2" style="gap:8px;">
          ${badges
            .map(
              (b) => `
            <div class="card card--compact ${b.earned ? 'card--accent' : 'card--alt'}" style="margin-top:0;opacity:${b.earned ? 1 : 0.6};">
              <div style="font-size:0.9rem;font-weight:800;">${b.icon} ${escapeHtml(b.title)}</div>
              <div class="muted-note">${escapeHtml(b.desc)}</div>
            </div>`
            )
            .join('')}
        </div>
      </div>

      <div class="card">
        <h2 style="margin:0 0 6px;font-size:1rem;font-weight:800;">💾 JSON 備份碼匯出／還原</h2>
        <textarea class="text-area" id="backup-json-area" placeholder="點「匯出」產生備份 JSON，或貼上其他裝置的備份碼後按「匯入合併」"></textarea>
        <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn--soft btn--sm" id="btn-export-json">匯出並複製</button>
          <button type="button" class="btn btn--primary btn--sm" id="btn-import-json">匯入合併</button>
          <button type="button" class="btn btn--sm" id="btn-reset-all" style="color:var(--coral);">重設進度</button>
        </div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div>
            <div style="font-weight:800;font-size:0.92rem;">📲 App 版本與更新</div>
            <div class="muted-note">目前建置：<code>${escapeHtml(isDevBuild() ? 'local-dev' : APP_BUILD_VERSION)}</code></div>
          </div>
          <button type="button" class="btn btn--soft btn--sm" id="btn-check-update">檢查新版</button>
        </div>
      </div>
    `;

    container.querySelector('#toggle-free-mode')?.addEventListener('change', (e) => {
      setFreeExploreMode(e.target.checked);
      showToast(e.target.checked ? '🔓 已開啟研究員自由模式' : '🔒 已恢復依世界順序解鎖');
      if (onChromeUpdate) onChromeUpdate();
      render();
    });

    container.querySelector('#btn-gist-save-sync')?.addEventListener('click', async () => {
      const token = container.querySelector('#gist-token-input')?.value.trim() || '';
      const gistId = container.querySelector('#gist-id-input')?.value.trim() || '';
      const autoSync = Boolean(container.querySelector('#gist-auto-toggle')?.checked);
      saveGistConfig({ token, gistId, autoSync });
      syncStatusMsg = '正在同步 GitHub Gist...';
      render();
      try {
        const res = await syncWithGist({ silent: false });
        if (res.ok) {
          syncStatusMsg = `✓ 同步成功！私密 Gist ID：${res.gistId}`;
          showToast('✓ GitHub Gist 同步成功');
          if (onChromeUpdate) onChromeUpdate();
        }
      } catch (err) {
        syncStatusMsg = `⚠ ${err.message}`;
        showToast('Gist 同步失敗，請查看說明');
      }
      render();
    });

    container.querySelector('#btn-gist-clear')?.addEventListener('click', () => {
      clearGistConfig();
      syncStatusMsg = '已清除此裝置儲存的 Gist Token。';
      showToast('已清除本機 Token');
      render();
    });

    container.querySelector('#btn-export-json')?.addEventListener('click', () => {
      const json = exportStateJson();
      const area = container.querySelector('#backup-json-area');
      if (area) area.value = json;
      copyToClipboard(json, '已匯出並複製 JSON 備份碼');
    });

    container.querySelector('#btn-import-json')?.addEventListener('click', () => {
      const raw = container.querySelector('#backup-json-area')?.value.trim();
      if (!raw) {
        showToast('請先貼上備份 JSON');
        return;
      }
      try {
        importStateJson(raw);
        showToast('✓ 已成功合併還原學習進度！');
        if (onChromeUpdate) onChromeUpdate();
        render();
      } catch {
        showToast('JSON 格式不正確，請確認內容完整');
      }
    });

    container.querySelector('#btn-reset-all')?.addEventListener('click', () => {
      if (window.confirm('確定要清空本機所有學習進度、XP 與檢核表嗎？')) {
        resetAllProgress();
        showToast('已重設本機進度');
        if (onChromeUpdate) onChromeUpdate();
        render();
      }
    });

    container.querySelector('#btn-check-update')?.addEventListener('click', async () => {
      const res = await checkForAppUpdate();
      if (res.dev) {
        showToast('目前為本機開發模式');
      } else if (res.hasUpdate) {
        showToast('發現新版！正在重新載入...');
        applyAppUpdateAndReload();
      } else if (res.error) {
        showToast('目前無法連線檢查更新');
      } else {
        showToast('✓ 已是最新版本！');
      }
    });
  }

  render();
}
