'use strict';

/* =====================================================================
   6. TOAST NOTIFICATIONS & DROPDOWNS & MODALS
===================================================================== */
function showToast(message, type = 'success') {
  const stack = document.getElementById('toastStack');
  if (!stack) return;

  const styles = {
    success: { bg: 'bg-white border-emerald-200', icon: 'check-circle-2', iconColor: 'text-emerald-600' },
    error: { bg: 'bg-white border-rose-200', icon: 'alert-circle', iconColor: 'text-rose-600' },
    warning: { bg: 'bg-white border-amber-200', icon: 'alert-triangle', iconColor: 'text-amber-500' },
    info: { bg: 'bg-white border-brand-200', icon: 'info', iconColor: 'text-brand-600' }
  };
  const cfg = styles[type] || styles.info;

  const toast = document.createElement('div');
  toast.className = `pointer-events-auto animate-toast flex items-center gap-3 px-4 py-3 rounded-2xl border shadow-float ${cfg.bg}`;
  toast.innerHTML = `
    <i data-lucide="${cfg.icon}" class="w-4 h-4 shrink-0 ${cfg.iconColor}"></i>
    <p class="text-[13px] font-medium text-slate-800 flex-1">${escapeHtml(message)}</p>
    <button onclick="this.parentElement.remove()" class="text-slate-400 hover:text-slate-600 p-0.5"><i data-lucide="x" class="w-3.5 h-3.5"></i></button>
  `;
  stack.appendChild(toast);
  refreshIcons();

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(16px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 3400);
}

function toggleDropdown(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const isHidden = target.classList.contains('hidden');
  closeAllDropdowns();
  if (isHidden) {
    target.classList.remove('hidden');
    if (id === 'notifDropdown') renderNotifications();
  }
}

function closeAllDropdowns() {
  document.querySelectorAll('.dropdown-panel').forEach(el => el.classList.add('hidden'));
  const gs = document.getElementById('globalSearchDropdown');
  if (gs) gs.classList.add('hidden');
}

function openModal(htmlContent) {
  const root = document.getElementById('modalRoot');
  const dialog = document.getElementById('modalDialog');
  if (!root || !dialog) return;
  dialog.innerHTML = htmlContent;
  root.classList.remove('hidden');
  root.classList.add('flex');
  refreshIcons();
}

function closeModal() {
  const root = document.getElementById('modalRoot');
  if (!root) return;
  root.classList.add('hidden');
  root.classList.remove('flex');
}

function openDrawer(htmlContent) {
  const root = document.getElementById('drawerRoot');
  const panel = document.getElementById('drawerPanel');
  if (!root || !panel) return;
  panel.innerHTML = htmlContent;
  root.classList.remove('hidden');
  root.classList.add('flex');
  refreshIcons();
}

function closeDrawer() {
  const root = document.getElementById('drawerRoot');
  if (!root) return;
  root.classList.add('hidden');
  root.classList.remove('flex');
}

function toggleMobileSidebar(show) {
  const sb = document.getElementById('appSidebar');
  const bd = document.getElementById('mobileSidebarBackdrop');
  if (!sb || !bd) return;
  if (show) {
    sb.classList.remove('-translate-x-full');
    bd.classList.remove('hidden');
  } else {
    sb.classList.add('-translate-x-full');
    bd.classList.add('hidden');
  }
}

/* =====================================================================
   7. SIDEBAR RENDERING & NAVIGATION
===================================================================== */
function toggleSidebarGroup(groupName) {
  appState.sidebarGroups[groupName] = !appState.sidebarGroups[groupName];
  saveState();
  applySidebarGroupState();
}

function applySidebarGroupState() {
  ['mainMenu', 'tools'].forEach(g => {
    const el = document.getElementById('group-' + g);
    const chev = document.getElementById('chevron-' + g);
    if (!el || !chev) return;
    if (appState.sidebarGroups[g]) {
      el.classList.remove('hidden');
      chev.style.transform = 'rotate(0deg)';
    } else {
      el.classList.add('hidden');
      chev.style.transform = 'rotate(180deg)';
    }
  });
}

function renderSidebarTools() {
  const container = document.getElementById('sidebarToolsList');
  if (!container) return;
  container.innerHTML = appState.tools.map(t => {
    const isActive = appState.activeView === 'tools' && appState.activeToolId === t.id;
    return `
      <button onclick="navigateToTool('${escapeHtml(t.id)}')" class="nav-item ${isActive ? 'active' : ''} w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] text-slate-600">
        <span class="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold text-white shrink-0 shadow-xs" style="background-color:${escapeHtml(t.badgeBg)}">
          ${escapeHtml(t.badgeText)}
        </span>
        <span class="truncate flex-1 text-left">${escapeHtml(t.name)}</span>
        <span class="w-1.5 h-1.5 rounded-full ${t.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-400'}"></span>
      </button>
    `;
  }).join('');
}

function updateBadges() {
  const unreadMsgs = appState.messages.filter(m => m.unread).length;
  const msgBadge = document.getElementById('sidebarUnreadBadge');
  if (msgBadge) {
    if (unreadMsgs === 0) {
      msgBadge.classList.add('hidden');
    } else {
      msgBadge.classList.remove('hidden');
      msgBadge.textContent = unreadMsgs >= 4 ? '9+' : String(unreadMsgs);
    }
  }

  const unreadNotifs = appState.notifications.filter(n => !n.read).length;
  const notifDot = document.getElementById('notifDot');
  if (notifDot) {
    notifDot.classList.toggle('hidden', unreadNotifs === 0);
  }
}

function renderNotifications() {
  const list = document.getElementById('notifListContainer');
  const countBadge = document.getElementById('notifUnreadCountBadge');
  if (!list) return;
  const unreadCount = appState.notifications.filter(n => !n.read).length;
  if (countBadge) countBadge.textContent = `${unreadCount} new`;

  if (appState.notifications.length === 0) {
    list.innerHTML = `<div class="p-6 text-center text-xs text-slate-400">No notifications yet.</div>`;
    return;
  }

  list.innerHTML = appState.notifications.map(n => `
    <div onclick="toggleNotificationRead('${escapeHtml(n.id)}')" class="px-4 py-3 flex items-start gap-3 cursor-pointer hover:bg-slate-50 transition-colors ${n.read ? 'opacity-65' : 'bg-brand-50/30'}">
      <div class="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
        n.type === 'order' ? 'bg-brand-100 text-brand-600' :
        n.type === 'alert' ? 'bg-amber-100 text-amber-600' :
        n.type === 'success' ? 'bg-emerald-100 text-emerald-600' : 'bg-sky-100 text-sky-600'
      }">
        <i data-lucide="${n.type === 'order' ? 'shopping-bag' : n.type === 'alert' ? 'alert-triangle' : n.type === 'success' ? 'trending-up' : 'refresh-cw'}" class="w-4 h-4"></i>
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex items-center justify-between gap-2">
          <p class="text-xs font-semibold text-slate-900 truncate">${escapeHtml(n.title)}</p>
          ${!n.read ? '<span class="w-2 h-2 rounded-full bg-brand-600 shrink-0"></span>' : ''}
        </div>
        <p class="text-[11.5px] text-slate-500 mt-0.5 leading-snug">${escapeHtml(n.desc)}</p>
        <p class="text-[10.5px] text-slate-400 mt-1">${escapeHtml(n.time)}</p>
      </div>
    </div>
  `).join('');
  refreshIcons();
}

function toggleNotificationRead(id) {
  const n = appState.notifications.find(x => x.id === id);
  if (n) {
    n.read = !n.read;
    saveState();
    updateBadges();
    renderNotifications();
  }
}

function markAllNotificationsRead() {
  appState.notifications.forEach(n => n.read = true);
  saveState();
  updateBadges();
  renderNotifications();
  showToast('All notifications marked as read.', 'success');
}

