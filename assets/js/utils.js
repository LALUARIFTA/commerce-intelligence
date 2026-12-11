'use strict';

/* =====================================================================
   1. UTILITIES: HTML Escaping, Formatting, Image Fallback, Safe Storage
===================================================================== */
const STORAGE_KEY = 'heroes_dashboard_state_v1';

function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatCurrency(num) {
  const n = Number(num) || 0;
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatCompactCurrency(num) {
  const n = Number(num) || 0;
  if (n >= 1000000) return '$' + (n / 1000000).toFixed(2) + 'M';
  if (n >= 1000) return '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 });
  return '$' + n.toFixed(0);
}

function handleImgError(imgEl, label) {
  if (!imgEl || imgEl.dataset.fallbackApplied) return;
  imgEl.dataset.fallbackApplied = '1';
  const initials = (label || 'HR').slice(0, 2).toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4F46E5"/><stop offset="100%" stop-color="#818CF8"/></linearGradient></defs>
    <rect width="120" height="120" fill="url(#g)"/>
    <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#FFFFFF" font-family="Inter,sans-serif" font-size="42" font-weight="700">${initials}</text>
  </svg>`;
  imgEl.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function animateCountUp(el, targetValue, isCurrency = true, suffix = '') {
  if (!el) return;
  const duration = 550;
  const start = performance.now();
  const from = Number(el.dataset.lastVal) || 0;
  el.dataset.lastVal = targetValue;

  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = from + (targetValue - from) * eased;
    if (isCurrency) {
      el.textContent = formatCurrency(current);
    } else {
      el.textContent = Math.round(current).toLocaleString('en-US') + suffix;
    }
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

