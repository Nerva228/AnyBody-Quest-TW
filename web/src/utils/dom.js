export function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function showToast(message, durationMs = 2400) {
  if (typeof document === 'undefined') return;
  const region = document.getElementById('toast-region');
  if (!region) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  region.appendChild(el);
  window.setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.2s ease';
    window.setTimeout(() => el.remove(), 220);
  }, durationMs);
}

export async function copyToClipboard(text, label = '已複製到剪貼簿') {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(`✓ ${label}`);
    return true;
  } catch {
    showToast('無法自動複製，請長按手動選取');
    return false;
  }
}

export function openLightbox(svgMarkup, caption = '') {
  if (typeof document === 'undefined') return;
  const modal = document.getElementById('lightbox-modal');
  const body = document.getElementById('lightbox-body');
  const cap = document.getElementById('lightbox-caption');
  if (!modal || !body || !cap) return;
  body.innerHTML = svgMarkup;
  cap.textContent = caption;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

export function closeLightbox() {
  if (typeof document === 'undefined') return;
  const modal = document.getElementById('lightbox-modal');
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

export function initLightboxEvents() {
  if (typeof document === 'undefined') return;
  const modal = document.getElementById('lightbox-modal');
  const closeBtn = document.getElementById('lightbox-close-btn');
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}
