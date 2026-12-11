'use strict';

function navigateTo(view) {
  appState.activeView = view;
  saveState();
  toggleMobileSidebar(false);
  closeAllDropdowns();
  updateActiveNavHighlight();
  renderCurrentView();
}

function navigateToTool(toolId) {
  appState.activeView = 'tools';
  appState.activeToolId = toolId;
  saveState();
  toggleMobileSidebar(false);
  closeAllDropdowns();
  updateActiveNavHighlight();
  renderCurrentView();
}

function updateActiveNavHighlight() {
  document.querySelectorAll('[data-nav]').forEach(btn => {
    const isMatch = btn.getAttribute('data-nav') === appState.activeView;
    btn.classList.toggle('active', isMatch);
  });
  renderSidebarTools();
}

/* =====================================================================
   8. GLOBAL SEARCH (⌘K) ACROSS ORDERS, PRODUCTS & MESSAGES
===================================================================== */
function handleGlobalSearch(query) {
  const dropdown = document.getElementById('globalSearchDropdown');
  if (!dropdown) return;
  const q = (query || '').trim().toLowerCase();
  if (!q) {
    dropdown.classList.add('hidden');
    return;
  }

  const matchedOrders = appState.orders.filter(o =>
    o.id.toLowerCase().includes(q) ||
    o.customer.toLowerCase().includes(q) ||
    o.category.toLowerCase().includes(q)
  ).slice(0, 4);

  const matchedProducts = appState.products.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.sku.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q)
  ).slice(0, 3);

  const matchedMsgs = appState.messages.filter(m =>
    m.sender.toLowerCase().includes(q) ||
    m.subject.toLowerCase().includes(q)
  ).slice(0, 2);

  if (!matchedOrders.length && !matchedProducts.length && !matchedMsgs.length) {
    dropdown.innerHTML = `
      <div class="p-6 text-center">
        <i data-lucide="search-x" class="w-7 h-7 text-slate-300 mx-auto mb-2"></i>
        <p class="text-xs font-medium text-slate-600">No results for "${escapeHtml(query)}"</p>
        <p class="text-[11px] text-slate-400 mt-0.5">Try searching order ID, customer name, or product SKU.</p>
      </div>
    `;
  } else {
    let html = '';
    if (matchedOrders.length) {
      html += `<div class="px-3 pt-2.5 pb-1 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">Orders</div>`;
      html += matchedOrders.map(o => `
        <button onclick="closeAllDropdowns(); openOrderDrawer('${escapeHtml(o.id)}')" class="w-full px-3.5 py-2 flex items-center justify-between hover:bg-brand-50/60 transition-colors text-left">
          <div class="flex items-center gap-2.5 min-w-0">
            <img src="${escapeHtml(o.avatar)}" onerror="handleImgError(this,'${escapeHtml(o.customer)}')" class="w-7 h-7 rounded-full object-cover" />
            <div class="truncate">
              <p class="text-xs font-semibold text-slate-800 truncate">#${escapeHtml(o.id)} · ${escapeHtml(o.customer)}</p>
              <p class="text-[11px] text-slate-400 truncate">${escapeHtml(o.category)}</p>
            </div>
          </div>
          <span class="text-xs font-bold text-slate-800 tabular-nums ml-2">${formatCurrency(o.total)}</span>
        </button>
      `).join('');
    }
    if (matchedProducts.length) {
      html += `<div class="px-3 pt-2.5 pb-1 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 border-t border-slate-100">Products</div>`;
      html += matchedProducts.map(p => `
        <button onclick="closeAllDropdowns(); navigateTo('products'); openProductModal('${escapeHtml(p.id)}')" class="w-full px-3.5 py-2 flex items-center justify-between hover:bg-brand-50/60 transition-colors text-left">
          <div class="flex items-center gap-2.5 min-w-0">
            <img src="${escapeHtml(p.image)}" onerror="handleImgError(this,'${escapeHtml(p.name)}')" class="w-7 h-7 rounded-lg object-cover" />
            <div class="truncate">
              <p class="text-xs font-semibold text-slate-800 truncate">${escapeHtml(p.name)}</p>
              <p class="text-[11px] text-slate-400">${escapeHtml(p.sku)} · ${escapeHtml(p.stock)} in stock</p>
            </div>
          </div>
          <span class="text-xs font-bold text-brand-600 tabular-nums ml-2">${formatCurrency(p.price)}</span>
        </button>
      `).join('');
    }
    if (matchedMsgs.length) {
      html += `<div class="px-3 pt-2.5 pb-1 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 border-t border-slate-100">Messages</div>`;
      html += matchedMsgs.map(m => `
        <button onclick="closeAllDropdowns(); appState.activeMessageId='${escapeHtml(m.id)}'; navigateTo('messages')" class="w-full px-3.5 py-2 flex items-center gap-2.5 hover:bg-brand-50/60 transition-colors text-left">
          <i data-lucide="mail" class="w-4 h-4 text-brand-500 shrink-0"></i>
          <div class="truncate">
            <p class="text-xs font-semibold text-slate-800 truncate">${escapeHtml(m.sender)}</p>
            <p class="text-[11px] text-slate-400 truncate">${escapeHtml(m.subject)}</p>
          </div>
        </button>
      `).join('');
    }
    dropdown.innerHTML = html;
  }
  dropdown.classList.remove('hidden');
  refreshIcons();
}

/* =====================================================================
   9. STATUS BADGE HELPER
===================================================================== */
function getStatusBadgeHtml(status, clickableOrderId = null) {
  const map = {
    'Pending': 'bg-amber-50 text-amber-600 border-amber-200/70',
    'Completed': 'bg-emerald-50 text-emerald-600 border-emerald-200/70',
    'Processing': 'bg-brand-50 text-brand-600 border-brand-200/70',
    'Cancelled': 'bg-rose-50 text-rose-600 border-rose-200/70',
    'In Stock': 'bg-emerald-50 text-emerald-600 border-emerald-200/70',
    'Low Stock': 'bg-amber-50 text-amber-600 border-amber-200/70',
    'Out of Stock': 'bg-rose-50 text-rose-600 border-rose-200/70',
    'Connected': 'bg-emerald-50 text-emerald-600 border-emerald-200/70',
    'Syncing': 'bg-brand-50 text-brand-600 border-brand-200/70',
    'Paused': 'bg-slate-100 text-slate-600 border-slate-200',
    'Active': 'bg-emerald-50 text-emerald-600 border-emerald-200/70'
  };
  const cls = map[status] || 'bg-slate-100 text-slate-600 border-slate-200';
  if (clickableOrderId) {
    return `<button onclick="cycleOrderStatus('${escapeHtml(clickableOrderId)}')" data-tooltip="Click to cycle status" class="inline-flex items-center px-2.5 py-0.5 rounded-lg text-[11.5px] font-semibold border transition-transform active:scale-95 ${cls}">${escapeHtml(status)}</button>`;
  }
  return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-lg text-[11.5px] font-semibold border ${cls}">${escapeHtml(status)}</span>`;
}

/* =====================================================================
   10. MAIN VIEW ROUTER
===================================================================== */
function renderCurrentView() {
  destroyAllCharts();
  const main = document.getElementById('mainContent');
  if (!main) return;
  main.scrollTop = 0;

  switch (appState.activeView) {
    case 'dashboard': renderDashboardView(main); break;
    case 'orders': renderOrdersView(main); break;
    case 'messages': renderMessagesView(main); break;
    case 'products': renderProductsView(main); break;
    case 'marketplace': renderMarketplaceView(main); break;
    case 'analytics': renderAnalyticsView(main); break;
    case 'tools': renderToolsView(main); break;
    default: renderDashboardView(main);
  }

  refreshIcons();
  updateBadges();
}

