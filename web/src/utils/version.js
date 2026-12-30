export const APP_BUILD_VERSION = '__BUILD_VERSION__';

export function isDevBuild() {
  return APP_BUILD_VERSION === '__BUILD_' + 'VERSION__';
}

export async function checkForAppUpdate() {
  if (isDevBuild()) {
    return { hasUpdate: false, currentVersion: 'dev', remoteVersion: 'dev', dev: true };
  }
  try {
    const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok || res.redirected) {
      return { hasUpdate: false, currentVersion: APP_BUILD_VERSION, error: 'offline-or-auth' };
    }
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (!contentType.includes('json')) {
      return { hasUpdate: false, currentVersion: APP_BUILD_VERSION, error: 'non-json' };
    }
    const data = await res.json();
    const remoteVersion = String(data?.buildId || '');
    const hasUpdate = Boolean(remoteVersion && remoteVersion !== APP_BUILD_VERSION);
    return {
      hasUpdate,
      currentVersion: APP_BUILD_VERSION,
      remoteVersion,
      builtAt: data?.builtAt || ''
    };
  } catch {
    return { hasUpdate: false, currentVersion: APP_BUILD_VERSION, error: 'network' };
  }
}

export async function applyAppUpdateAndReload() {
  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg) {
        await reg.update();
        if (reg.waiting) {
          reg.waiting.postMessage({ type: 'SKIP_WAITING' });
        }
      }
    }
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith('anybody-quest-tw-')).map((k) => caches.delete(k)));
    }
  } catch {
    // ignore cleanup failures
  }
  const url = new URL(window.location.href);
  url.searchParams.set('v', String(Date.now()));
  window.location.replace(url.toString());
}
