import { getState, mergeStates, applyMergedState, subscribe } from './store.js';

const GIST_CONFIG_KEY = 'anybody_quest_gist_config';
const GIST_FILENAME = 'anybody-quest-tw-state.json';
const GIST_DESCRIPTION = 'AnyBody 8.0 Quest TW — Cross-Device Progress Sync (Private)';

let debounceTimer = null;
let autoSyncHooked = false;
let isSyncingNow = false;

function readConfig() {
  if (typeof localStorage === 'undefined') return { token: '', gistId: '', autoSync: true, lastSyncAt: '' };
  try {
    const raw = localStorage.getItem(GIST_CONFIG_KEY);
    if (!raw) return { token: '', gistId: '', autoSync: true, lastSyncAt: '' };
    const parsed = JSON.parse(raw);
    return {
      token: String(parsed.token || '').trim(),
      gistId: String(parsed.gistId || '').trim(),
      autoSync: parsed.autoSync !== false,
      lastSyncAt: String(parsed.lastSyncAt || '')
    };
  } catch {
    return { token: '', gistId: '', autoSync: true, lastSyncAt: '' };
  }
}

function writeConfig(cfg) {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(GIST_CONFIG_KEY, JSON.stringify(cfg));
  } catch {
    // ignore
  }
}

export function getGistConfig() {
  return readConfig();
}

export function saveGistConfig({ token, gistId, autoSync }) {
  const prev = readConfig();
  const next = {
    token: token !== undefined ? String(token).trim() : prev.token,
    gistId: gistId !== undefined ? String(gistId).trim() : prev.gistId,
    autoSync: autoSync !== undefined ? Boolean(autoSync) : prev.autoSync,
    lastSyncAt: prev.lastSyncAt
  };
  writeConfig(next);
  if (next.token && next.autoSync) initAutoSyncListener();
  return next;
}

export function clearGistConfig() {
  if (typeof localStorage !== 'undefined') {
    localStorage.removeItem(GIST_CONFIG_KEY);
  }
}

function makeHeaders(token) {
  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json'
  };
}

function explainApiError(status) {
  if (status === 401) {
    return 'Token 無效或已過期（HTTP 401）。請確認已貼上正確的 Classic PAT（僅需勾選 gist 權限）。';
  }
  if (status === 403 || status === 404) {
    return `權限不足或找不到 Gist（HTTP ${status}）。注意：GitHub Gist API 需使用 Personal Access Token (Classic) 並勾選 gist scope！`;
  }
  return `GitHub Gist API 失敗（HTTP ${status}），請稍後再試。`;
}

export async function findOrCreateSyncGist(token, stateSnapshot) {
  const headers = makeHeaders(token);
  const listRes = await fetch('https://api.github.com/gists?per_page=100', { headers });
  if (!listRes.ok) throw new Error(explainApiError(listRes.status));
  const list = await listRes.json();
  const existing = Array.isArray(list)
    ? list.find((g) => g && g.files && Object.prototype.hasOwnProperty.call(g.files, GIST_FILENAME))
    : null;

  if (existing?.id) {
    return existing.id;
  }

  const createRes = await fetch('https://api.github.com/gists', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      description: GIST_DESCRIPTION,
      public: false,
      files: {
        [GIST_FILENAME]: {
          content: JSON.stringify(stateSnapshot, null, 2)
        }
      }
    })
  });
  if (!createRes.ok) throw new Error(explainApiError(createRes.status));
  const created = await createRes.json();
  return created.id;
}

export async function syncWithGist({ silent = false } = {}) {
  const cfg = readConfig();
  if (!cfg.token) {
    if (silent) return { ok: false, skipped: true };
    throw new Error('請先輸入 GitHub Classic PAT（僅勾選 gist 權限）。');
  }
  if (isSyncingNow) return { ok: false, skipped: true };
  isSyncingNow = true;

  try {
    const localState = getState();
    let gistId = cfg.gistId;
    if (!gistId) {
      gistId = await findOrCreateSyncGist(cfg.token, localState);
    }

    const headers = makeHeaders(cfg.token);
    const getRes = await fetch(`https://api.github.com/gists/${gistId}`, { headers });
    if (getRes.status === 404) {
      gistId = await findOrCreateSyncGist(cfg.token, localState);
    } else if (!getRes.ok) {
      throw new Error(explainApiError(getRes.status));
    }

    let remoteState = null;
    if (getRes.ok) {
      const gistData = await getRes.json();
      const fileObj = gistData?.files?.[GIST_FILENAME];
      if (fileObj?.content) {
        try {
          remoteState = JSON.parse(fileObj.content);
        } catch {
          remoteState = null;
        }
      }
    }

    const merged = remoteState ? mergeStates(localState, remoteState) : localState;
    applyMergedState(merged);

    const patchRes = await fetch(`https://api.github.com/gists/${gistId}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify({
        files: {
          [GIST_FILENAME]: {
            content: JSON.stringify(merged, null, 2)
          }
        }
      })
    });
    if (!patchRes.ok) throw new Error(explainApiError(patchRes.status));

    const lastSyncAt = new Date().toISOString();
    writeConfig({ ...cfg, gistId, lastSyncAt });
    return { ok: true, gistId, lastSyncAt, merged };
  } finally {
    isSyncingNow = false;
  }
}

export function initAutoSyncListener() {
  if (autoSyncHooked) return;
  autoSyncHooked = true;
  subscribe(() => {
    const cfg = readConfig();
    if (!cfg.token || !cfg.autoSync || isSyncingNow) return;
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      syncWithGist({ silent: true }).catch(() => {
        // Silent background error; manual button surfaces full diagnostics
      });
    }, 2500);
  });
}
