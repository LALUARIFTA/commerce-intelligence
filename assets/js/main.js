'use strict';

/* =====================================================================
   22. SPECIAL MODALS: BOOST WITH AI PRO, HELP, CSV EXPORT, RESET DATA
===================================================================== */
function openUpgradeModal() {
  openModal(`
    <div class="p-6 bg-gradient-to-br from-brand-950 via-brand-900 to-brand-700 text-white relative">
      <button onclick="closeModal()" class="absolute top-4 right-4 p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white"><i data-lucide="x" class="w-4 h-4"></i></button>
      <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-accent-400 text-[11px] font-bold mb-3">
        <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> HEROES AI PRO
      </span>
      <h3 class="font-display font-bold text-xl">Automate Commerce with Heroes AI</h3>
      <p class="text-xs text-brand-100 mt-1.5 leading-relaxed">Unlock instant AI customer replies, predictive inventory restocking, and automated anomaly detection across all sales channels.</p>
    </div>
    <div class="p-6 space-y-3">
      <div class="flex items-center justify-between p-3.5 rounded-xl bg-brand-50/70 border border-brand-100">
        <div>
          <p class="text-xs font-bold text-slate-900">Pro Growth Plan</p>
          <p class="text-[11px] text-slate-500">Unlimited AI replies + 10 team seats</p>
        </div>
        <p class="font-display font-bold text-xl text-brand-600">$49<span class="text-xs font-medium text-slate-400">/mo</span></p>
      </div>
      <ul class="space-y-2 text-xs text-slate-600">
        <li class="flex items-center gap-2"><i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500"></i> 1-Click AI Smart Replies in Inbox</li>
        <li class="flex items-center gap-2"><i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500"></i> Automated Revenue Forecasting & Alerts</li>
        <li class="flex items-center gap-2"><i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500"></i> Priority Salesforce & Pipedrive Sync</li>
      </ul>
      <div class="flex justify-end gap-2 pt-3">
        <button onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600">Maybe Later</button>
        <button onclick="closeModal(); showToast('14-day Heroes AI Pro trial activated!', 'success')" class="px-5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-sm">Start 14-Day Free Trial</button>
      </div>
    </div>
  `);
}

function openHelpModal() {
  openModal(`
    <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
      <h3 class="font-display font-bold text-base text-slate-900">Help & Keyboard Shortcuts</h3>
      <button onclick="closeModal()" class="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100"><i data-lucide="x" class="w-4 h-4"></i></button>
    </div>
    <div class="p-6 space-y-3 text-xs text-slate-600">
      <div class="flex items-center justify-between py-2 border-b border-slate-100">
        <span>Focus Global Search</span>
        <span class="font-mono bg-slate-100 px-2 py-0.5 rounded font-semibold">⌘K / Ctrl+K</span>
      </div>
      <div class="flex items-center justify-between py-2 border-b border-slate-100">
        <span>Close Active Modal, Drawer or Dropdown</span>
        <span class="font-mono bg-slate-100 px-2 py-0.5 rounded font-semibold">Esc</span>
      </div>
      <div class="flex items-center justify-between py-2 border-b border-slate-100">
        <span>Cross-Filter Table by Month</span>
        <span class="font-semibold text-brand-600">Click any Revenue Bar</span>
      </div>
      <div class="flex items-center justify-between py-2">
        <span>Quick-Cycle Order Status</span>
        <span class="font-semibold text-brand-600">Click Status Pill in Table</span>
      </div>
    </div>
  `);
}

function confirmResetData() {
  openModal(`
    <div class="p-6">
      <h3 class="font-display font-bold text-base text-slate-900">Reset All Data to Default?</h3>
      <p class="text-xs text-slate-500 mt-1.5">This restores the initial Heroes seed dataset across Orders, Products, Messages, Marketplace, Analytics, and Tools.</p>
      <div class="flex justify-end gap-2 mt-5">
        <button onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
        <button onclick="executeResetData()" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold">Reset Default Data</button>
      </div>
    </div>
  `);
}

function executeResetData() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  appState = getDefaultState();
  saveState();
  closeModal();
  applySidebarGroupState();
  updateActiveNavHighlight();
  renderCurrentView();
  showToast('All Heroes datasets restored to default.', 'info');
}

function exportCurrentCSV() {
  const headers = ['Order ID', 'Date', 'Customer', 'Category', 'Status', 'Items', 'Total'];
  const rows = appState.orders.map(o => [
    o.id, o.date, `"${o.customer}"`, `"${o.category}"`, o.status, o.items, o.total.toFixed(2)
  ]);
  const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `heroes-sales-report-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('CSV report exported successfully!', 'success');
}

/* =====================================================================
   23. GLOBAL EVENTS (Backdrop Close, Escape Key, ⌘K Shortcut)
===================================================================== */
document.addEventListener('click', (e) => {
  const clickedDropdown = e.target.closest('.dropdown-panel');
  const clickedTrigger = e.target.closest('[onclick*="toggleDropdown"]');
  const clickedSearch = e.target.closest('#globalSearchInput') || e.target.closest('#globalSearchDropdown');
  if (!clickedDropdown && !clickedTrigger) {
    document.querySelectorAll('.dropdown-panel').forEach(el => el.classList.add('hidden'));
  }
  if (!clickedSearch) {
    const gs = document.getElementById('globalSearchDropdown');
    if (gs) gs.classList.add('hidden');
  }
});

document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    const input = document.getElementById('globalSearchInput');
    if (input) { input.focus(); input.select(); }
  }
  if (e.key === 'Escape') {
    closeModal();
    closeDrawer();
    closeAllDropdowns();
    toggleMobileSidebar(false);
  }
});

/* =====================================================================
   24. INITIAL BOOTSTRAP
===================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  applySidebarGroupState();
  updateActiveNavHighlight();
  renderCurrentView();
  refreshIcons();
});
