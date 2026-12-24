'use strict';

/* =====================================================================
   14. INTERACTIVE ORDERS TABLE BUILDER (Used on Dashboard & Orders View)
===================================================================== */
function getFilteredOrders(scope) {
  const ctrl = appState.tableControls[scope];
  const q = (ctrl.search || '').trim().toLowerCase();

  let list = appState.orders.filter(o => {
    if (scope === 'dashboard' && appState.chartMonthFilter && o.month !== appState.chartMonthFilter) return false;
    if (ctrl.category !== 'All' && o.primaryCat !== ctrl.category) return false;
    if (ctrl.status !== 'All' && o.status !== ctrl.status) return false;
    if (q) {
      const hay = `${o.id} ${o.customer} ${o.category} ${o.status} ${o.date} ${o.channel}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  list.sort((a, b) => {
    const col = ctrl.sortCol;
    let va = a[col];
    let vb = b[col];
    if (typeof va === 'string') {
      va = va.toLowerCase();
      vb = String(vb || '').toLowerCase();
    }
    if (va < vb) return ctrl.sortDir === 'asc' ? -1 : 1;
    if (va > vb) return ctrl.sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  return list;
}

function buildOrdersTableMarkup(scope, title) {
  const ctrl = appState.tableControls[scope];
  const filtered = getFilteredOrders(scope);
  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / ctrl.pageSize));
  if (ctrl.page > totalPages) ctrl.page = totalPages;

  const startIdx = (ctrl.page - 1) * ctrl.pageSize;
  const pageRows = filtered.slice(startIdx, startIdx + ctrl.pageSize);
  const allPageSelected = pageRows.length > 0 && pageRows.every(r => ctrl.selected.includes(r.id));

  const sortIcon = (col) => {
    if (ctrl.sortCol !== col) return '<i data-lucide="chevrons-up-down" class="w-3 h-3 text-slate-300 inline ml-1"></i>';
    return ctrl.sortDir === 'asc'
      ? '<i data-lucide="chevron-up" class="w-3 h-3 text-brand-600 inline ml-1"></i>'
      : '<i data-lucide="chevron-down" class="w-3 h-3 text-brand-600 inline ml-1"></i>';
  };

  return `
    <!-- Table Header Bar (1:1 Screenshot Alignment) -->
    <div class="p-4 sm:px-5 sm:py-4 flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100">
      <div class="flex items-center gap-2.5 flex-wrap">
        <h2 class="font-display font-semibold text-[16px] text-slate-900">${escapeHtml(title)}</h2>
        ${scope === 'dashboard' && appState.chartMonthFilter ? `
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 text-[11px] font-semibold">
            Month: ${escapeHtml(appState.chartMonthFilter)}
            <button onclick="clearChartMonthFilter()" class="hover:text-brand-900">×</button>
          </span>
        ` : ''}
        <button onclick="openOrderModal()" class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-[11.5px] font-semibold shadow-xs transition-all active:scale-95">
          <i data-lucide="plus" class="w-3.5 h-3.5"></i> Add Sale
        </button>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <!-- Inline Search -->
        <div class="relative flex-1 sm:flex-initial">
          <i data-lucide="search" class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"></i>
          <input
            type="text"
            value="${escapeHtml(ctrl.search)}"
            oninput="updateTableSearch('${scope}', this.value)"
            placeholder="Search"
            class="w-full sm:w-44 bg-[#F7F8FB] focus:bg-white border border-slate-200/80 focus:border-brand-300 rounded-xl pl-8 pr-3 py-1.5 text-[12.5px] text-slate-700 placeholder:text-slate-400 outline-none transition-all"
          />
        </div>

        <!-- Category Select -->
        <select onchange="updateTableFilter('${scope}', 'category', this.value)" class="bg-white border border-slate-200/90 hover:border-brand-300 rounded-xl px-3 py-1.5 text-[12.5px] font-medium text-slate-700 outline-none cursor-pointer">
          ${['All', 'Shoes', 'Apparel', 'Electronics', 'Accessories'].map(cat => `
            <option value="${cat}" ${ctrl.category === cat ? 'selected' : ''}>${cat === 'All' ? 'All Category' : cat}</option>
          `).join('')}
        </select>

        <!-- Status Filter Select -->
        <div class="relative">
          <select onchange="updateTableFilter('${scope}', 'status', this.value)" class="bg-white border border-slate-200/90 hover:border-brand-300 rounded-xl px-3 py-1.5 text-[12.5px] font-medium text-slate-700 outline-none cursor-pointer">
            ${['All', 'Completed', 'Pending', 'Processing', 'Cancelled'].map(st => `
              <option value="${st}" ${ctrl.status === st ? 'selected' : ''}>${st === 'All' ? 'Filter: All' : st}</option>
            `).join('')}
          </select>
        </div>
      </div>
    </div>

    <!-- Bulk Actions Dynamic Bar -->
    ${ctrl.selected.length > 0 ? `
      <div class="px-5 py-2.5 bg-brand-50/90 border-b border-brand-100 flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-semibold text-brand-800">${ctrl.selected.length} order(s) selected</span>
        <div class="flex items-center gap-2">
          <button onclick="bulkUpdateOrderStatus('${scope}', 'Completed')" class="px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-emerald-700 text-xs font-semibold hover:bg-emerald-50">Mark Completed</button>
          <button onclick="bulkUpdateOrderStatus('${scope}', 'Pending')" class="px-2.5 py-1 rounded-lg bg-white border border-amber-200 text-amber-700 text-xs font-semibold hover:bg-amber-50">Mark Pending</button>
          <button onclick="bulkDeleteOrders('${scope}')" class="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700">Delete Selected</button>
        </div>
      </div>
    ` : ''}

    <!-- Horizontal Scrollable Table -->
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse min-w-[760px]">
        <thead>
          <tr class="bg-[#F8F9FC] border-b border-slate-100 text-[11.5px] font-semibold text-slate-500">
            <th class="py-3 pl-5 pr-2 w-10">
              <input type="checkbox" ${allPageSelected ? 'checked' : ''} onchange="toggleSelectAllOrders('${scope}', this.checked)" class="custom-check" aria-label="Select all" />
            </th>
            <th onclick="sortTable('${scope}', 'id')" class="py-3 px-3 cursor-pointer hover:text-brand-600 select-none">Order Id ${sortIcon('id')}</th>
            <th onclick="sortTable('${scope}', 'dateSort')" class="py-3 px-3 cursor-pointer hover:text-brand-600 select-none">Date ${sortIcon('dateSort')}</th>
            <th onclick="sortTable('${scope}', 'customer')" class="py-3 px-3 cursor-pointer hover:text-brand-600 select-none">Customer ${sortIcon('customer')}</th>
            <th onclick="sortTable('${scope}', 'category')" class="py-3 px-3 cursor-pointer hover:text-brand-600 select-none">Category ${sortIcon('category')}</th>
            <th onclick="sortTable('${scope}', 'status')" class="py-3 px-3 cursor-pointer hover:text-brand-600 select-none">Status ${sortIcon('status')}</th>
            <th onclick="sortTable('${scope}', 'items')" class="py-3 px-3 cursor-pointer hover:text-brand-600 select-none">Items ${sortIcon('items')}</th>
            <th onclick="sortTable('${scope}', 'total')" class="py-3 px-3 cursor-pointer hover:text-brand-600 select-none">Total ${sortIcon('total')}</th>
            <th class="py-3 pl-3 pr-5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100 text-[13px]">
          ${pageRows.length === 0 ? `
            <tr>
              <td colspan="9" class="py-12 text-center">
                <i data-lucide="inbox" class="w-9 h-9 text-slate-300 mx-auto mb-2"></i>
                <p class="text-sm font-semibold text-slate-700">No matching sales records</p>
                <p class="text-xs text-slate-400 mt-1">Try adjusting your search query or filters.</p>
                <button onclick="resetTableFilters('${scope}')" class="mt-3 px-3.5 py-1.5 rounded-xl bg-brand-50 text-brand-600 text-xs font-semibold hover:bg-brand-100">Reset Filter</button>
              </td>
            </tr>
          ` : pageRows.map(row => {
            const isChecked = ctrl.selected.includes(row.id);
            return `
              <tr class="hover:bg-brand-50/30 transition-colors ${isChecked ? 'bg-brand-50/40' : ''}">
                <td class="py-3.5 pl-5 pr-2">
                  <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleSelectOrder('${scope}', '${escapeHtml(row.id)}', this.checked)" class="custom-check" aria-label="Select order ${escapeHtml(row.id)}" />
                </td>
                <td class="py-3.5 px-3 font-medium text-slate-700 tabular-nums">${escapeHtml(row.id)}</td>
                <td class="py-3.5 px-3 text-slate-600 whitespace-nowrap">${escapeHtml(row.date)}</td>
                <td class="py-3.5 px-3">
                  <button onclick="openOrderDrawer('${escapeHtml(row.id)}')" class="flex items-center gap-2.5 text-left group">
                    <img src="${escapeHtml(row.avatar)}" alt="${escapeHtml(row.customer)}" onerror="handleImgError(this,'${escapeHtml(row.customer)}')" class="w-7 h-7 rounded-full object-cover border border-slate-200 shrink-0" />
                    <span class="font-medium text-slate-800 group-hover:text-brand-600 transition-colors whitespace-nowrap">${escapeHtml(row.customer)}</span>
                  </button>
                </td>
                <td class="py-3.5 px-3 text-slate-600 max-w-[200px] truncate">${escapeHtml(row.category)}</td>
                <td class="py-3.5 px-3">${getStatusBadgeHtml(row.status, row.id)}</td>
                <td class="py-3.5 px-3 text-slate-600 whitespace-nowrap">${row.items} Items</td>
                <td class="py-3.5 px-3 font-semibold text-slate-900 tabular-nums whitespace-nowrap">${formatCurrency(row.total)}</td>
                <td class="py-3.5 pl-3 pr-5 text-right whitespace-nowrap">
                  <div class="inline-flex items-center gap-1">
                    <button aria-label="View details for order ${escapeHtml(row.id)}" onclick="openOrderDrawer('${escapeHtml(row.id)}')" data-tooltip="View Detail" class="p-1.5 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition-colors">
                      <i data-lucide="eye" class="w-3.5 h-3.5"></i>
                    </button>
                    <button aria-label="Edit order ${escapeHtml(row.id)}" onclick="openOrderModal('${escapeHtml(row.id)}')" data-tooltip="Edit Order" class="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-colors">
                      <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
                    </button>
                    <button aria-label="Delete order ${escapeHtml(row.id)}" onclick="confirmDeleteOrder('${escapeHtml(row.id)}')" data-tooltip="Delete" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors">
                      <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                    </button>
                  </div>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>

    <!-- Pagination Footer -->
    <div class="px-5 py-3.5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
      <div class="flex items-center gap-3">
        <span>Showing <strong class="text-slate-800">${totalItems === 0 ? 0 : startIdx + 1}–${Math.min(startIdx + ctrl.pageSize, totalItems)}</strong> of <strong class="text-slate-800">${totalItems}</strong> orders</span>
        <select onchange="changePageSize('${scope}', this.value)" class="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-xs font-medium text-slate-700 outline-none">
          ${[5, 8, 12, 20].map(n => `<option value="${n}" ${ctrl.pageSize === n ? 'selected' : ''}>${n} / page</option>`).join('')}
        </select>
      </div>
      <div class="flex items-center gap-1.5">
        <button onclick="changePage('${scope}', ${ctrl.page - 1})" ${ctrl.page <= 1 ? 'disabled' : ''} class="px-2.5 py-1.5 rounded-lg border border-slate-200 font-medium hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed">Previous</button>
        ${Array.from({ length: totalPages }, (_, i) => i + 1).map(p => `
          <button onclick="changePage('${scope}', ${p})" class="w-7 h-7 rounded-lg font-semibold ${p === ctrl.page ? 'bg-brand-600 text-white shadow-xs' : 'border border-slate-200 hover:bg-slate-50 text-slate-600'}">${p}</button>
        `).join('')}
        <button onclick="changePage('${scope}', ${ctrl.page + 1})" ${ctrl.page >= totalPages ? 'disabled' : ''} class="px-2.5 py-1.5 rounded-lg border border-slate-200 font-medium hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed">Next</button>
      </div>
    </div>
  `;
}

function rerenderTableOnly(scope) {
  if (scope === 'dashboard') {
    const el = document.getElementById('dashboardOrdersSection');
    if (el) { el.innerHTML = buildOrdersTableMarkup('dashboard', 'Recent Sales'); refreshIcons(); return; }
  }
  renderCurrentView();
}

function updateTableSearch(scope, val) {
  appState.tableControls[scope].search = val;
  appState.tableControls[scope].page = 1;
  saveState();
  rerenderTableOnly(scope);
}

function updateTableFilter(scope, key, val) {
  appState.tableControls[scope][key] = val;
  appState.tableControls[scope].page = 1;
  saveState();
  rerenderTableOnly(scope);
}

function resetTableFilters(scope) {
  appState.tableControls[scope].search = '';
  appState.tableControls[scope].category = 'All';
  appState.tableControls[scope].status = 'All';
  appState.tableControls[scope].page = 1;
  if (scope === 'dashboard') appState.chartMonthFilter = null;
  saveState();
  renderCurrentView();
}

function sortTable(scope, col) {
  const ctrl = appState.tableControls[scope];
  if (ctrl.sortCol === col) {
    ctrl.sortDir = ctrl.sortDir === 'asc' ? 'desc' : 'asc';
  } else {
    ctrl.sortCol = col;
    ctrl.sortDir = 'asc';
  }
  saveState();
  rerenderTableOnly(scope);
}

function changePage(scope, page) {
  if (page < 1) return;
  appState.tableControls[scope].page = page;
  rerenderTableOnly(scope);
}

function changePageSize(scope, size) {
  appState.tableControls[scope].pageSize = Number(size) || 5;
  appState.tableControls[scope].page = 1;
  rerenderTableOnly(scope);
}

function toggleSelectOrder(scope, id, checked) {
  const sel = appState.tableControls[scope].selected;
  if (checked && !sel.includes(id)) sel.push(id);
  if (!checked) appState.tableControls[scope].selected = sel.filter(x => x !== id);
  rerenderTableOnly(scope);
}

function toggleSelectAllOrders(scope, checked) {
  const ctrl = appState.tableControls[scope];
  const filtered = getFilteredOrders(scope);
  const start = (ctrl.page - 1) * ctrl.pageSize;
  const pageIds = filtered.slice(start, start + ctrl.pageSize).map(o => o.id);
  if (checked) {
    pageIds.forEach(id => { if (!ctrl.selected.includes(id)) ctrl.selected.push(id); });
  } else {
    ctrl.selected = ctrl.selected.filter(id => !pageIds.includes(id));
  }
  rerenderTableOnly(scope);
}

function bulkUpdateOrderStatus(scope, status) {
  const ids = appState.tableControls[scope].selected;
  appState.orders.forEach(o => { if (ids.includes(o.id)) o.status = status; });
  appState.tableControls[scope].selected = [];
  saveState();
  renderCurrentView();
  showToast(`${ids.length} order(s) marked as ${status}.`, 'success');
}

function bulkDeleteOrders(scope) {
  const ids = [...appState.tableControls[scope].selected];
  openModal(`
    <div class="p-6">
      <div class="w-11 h-11 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
        <i data-lucide="trash-2" class="w-5 h-5"></i>
      </div>
      <h3 class="font-display font-bold text-lg text-slate-900">Delete ${ids.length} Selected Orders?</h3>
      <p class="text-xs text-slate-500 mt-1.5 leading-relaxed">This action will permanently remove the selected sales records and recalculate all dashboard KPIs & charts.</p>
      <div class="flex items-center justify-end gap-2.5 mt-6">
        <button onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
        <button onclick="executeBulkDeleteOrders('${scope}')" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-xs">Yes, Delete All</button>
      </div>
    </div>
  `);
}

function executeBulkDeleteOrders(scope) {
  const ids = appState.tableControls[scope].selected;
  appState.orders = appState.orders.filter(o => !ids.includes(o.id));
  appState.tableControls[scope].selected = [];
  saveState();
  closeModal();
  renderCurrentView();
  showToast(`Deleted ${ids.length} order(s). KPIs & charts updated.`, 'success');
}

function cycleOrderStatus(orderId) {
  const order = appState.orders.find(o => o.id === orderId);
  if (!order) return;
  const seq = ['Pending', 'Processing', 'Completed', 'Cancelled'];
  order.status = seq[(seq.indexOf(order.status) + 1) % seq.length];
  saveState();
  renderCurrentView();
  showToast(`Order #${order.id} status changed to ${order.status}.`, 'info');
}

/* =====================================================================
   15. ORDERS CRUD: DETAIL DRAWER, CREATE/EDIT MODAL, DELETE CONFIRM
===================================================================== */
function openOrderDrawer(orderId) {
  const o = appState.orders.find(x => x.id === orderId);
  if (!o) return;
  openDrawer(`
    <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
      <div>
        <span class="text-[11px] font-semibold uppercase tracking-wider text-brand-600">Order Details</span>
        <h3 class="font-display font-bold text-lg text-slate-900">Order #${escapeHtml(o.id)}</h3>
      </div>
      <button aria-label="Close order details" onclick="closeDrawer()" class="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"><i data-lucide="x" class="w-4 h-4"></i></button>
    </div>
    <div class="flex-1 overflow-y-auto p-6 space-y-5">
      <div class="flex items-center justify-between p-4 rounded-2xl bg-[#F7F8FC] border border-slate-100">
        <div class="flex items-center gap-3">
          <img src="${escapeHtml(o.avatar)}" onerror="handleImgError(this,'${escapeHtml(o.customer)}')" class="w-11 h-11 rounded-full object-cover border-2 border-white shadow-xs" />
          <div>
            <p class="font-semibold text-sm text-slate-900">${escapeHtml(o.customer)}</p>
            <p class="text-xs text-slate-500">${escapeHtml(o.email || 'customer@heroes.io')}</p>
          </div>
        </div>
        ${getStatusBadgeHtml(o.status, o.id)}
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div class="p-3.5 rounded-xl border border-slate-100 bg-white">
          <p class="text-[11px] text-slate-400">Order Date</p>
          <p class="text-xs font-semibold text-slate-800 mt-1">${escapeHtml(o.date)}</p>
        </div>
        <div class="p-3.5 rounded-xl border border-slate-100 bg-white">
          <p class="text-[11px] text-slate-400">Sales Channel</p>
          <p class="text-xs font-semibold text-slate-800 mt-1">${escapeHtml(o.channel || 'Shopify')}</p>
        </div>
        <div class="p-3.5 rounded-xl border border-slate-100 bg-white">
          <p class="text-[11px] text-slate-400">Items Count</p>
          <p class="text-xs font-semibold text-slate-800 mt-1">${o.items} Items</p>
        </div>
        <div class="p-3.5 rounded-xl border border-slate-100 bg-white">
          <p class="text-[11px] text-slate-400">Total Amount</p>
          <p class="text-sm font-bold text-brand-600 mt-0.5 tabular-nums">${formatCurrency(o.total)}</p>
        </div>
      </div>

      <div class="space-y-2.5 text-xs">
        <div class="p-3.5 rounded-xl bg-slate-50/80 border border-slate-100">
          <p class="text-[11px] text-slate-400 font-medium">Purchased Items / Category</p>
          <p class="font-semibold text-slate-800 mt-1">${escapeHtml(o.category)}</p>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-50/80 border border-slate-100">
          <p class="text-[11px] text-slate-400 font-medium">Payment Method</p>
          <p class="font-semibold text-slate-800 mt-1">${escapeHtml(o.payment || 'Visa •• 4242')}</p>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-50/80 border border-slate-100">
          <p class="text-[11px] text-slate-400 font-medium">Shipping Address</p>
          <p class="font-medium text-slate-700 mt-1">${escapeHtml(o.address || '412 Mercer St, New York, NY')}</p>
        </div>
        <div class="p-3.5 rounded-xl bg-brand-50/50 border border-brand-100">
          <p class="text-[11px] text-brand-600 font-semibold">Fulfillment Note</p>
          <p class="text-slate-700 mt-1">${escapeHtml(o.notes || 'Standard verified order.')}</p>
        </div>
      </div>
    </div>
    <div class="px-6 py-4 border-t border-slate-100 flex items-center gap-2.5 bg-slate-50/50">
      <button onclick="closeDrawer(); openOrderModal('${escapeHtml(o.id)}')" class="flex-1 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-xs transition-colors">Edit Order</button>
      <button onclick="closeDrawer(); confirmDeleteOrder('${escapeHtml(o.id)}')" class="px-4 py-2.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold transition-colors">Delete</button>
    </div>
  `);
}

function openOrderModal(editId = null) {
  const existing = editId ? appState.orders.find(o => o.id === editId) : null;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  openModal(`
    <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
      <div>
        <h3 class="font-display font-bold text-base text-slate-900">${existing ? 'Edit Order #' + escapeHtml(existing.id) : 'Create New Sale Order'}</h3>
        <p class="text-xs text-slate-400">Changes update Revenue Insights, Gauge & KPIs in real time.</p>
      </div>
      <button aria-label="Close order form" onclick="closeModal()" class="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"><i data-lucide="x" class="w-4 h-4"></i></button>
    </div>

    <form id="orderForm" onsubmit="saveOrderForm(event, '${existing ? escapeHtml(existing.id) : ''}')" class="p-6 space-y-4 overflow-y-auto">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Customer Name *</label>
          <input name="customer" type="text" value="${escapeHtml(existing?.customer || '')}" placeholder="e.g. Lucas Sterling" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15 outline-none" />
          <p id="err-customer" class="text-[11px] text-rose-600 mt-1 hidden"></p>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Customer Email</label>
          <input name="email" type="email" value="${escapeHtml(existing?.email || '')}" placeholder="lucas@company.com" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15 outline-none" />
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Items Description *</label>
          <input name="category" type="text" value="${escapeHtml(existing?.category || '')}" placeholder="e.g. Sneakers, Hoodie" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:border-brand-500 outline-none" />
          <p id="err-category" class="text-[11px] text-rose-600 mt-1 hidden"></p>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Primary Category</label>
          <select name="primaryCat" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white outline-none">
            ${['Shoes', 'Apparel', 'Electronics', 'Accessories'].map(c => `<option value="${c}" ${existing?.primaryCat === c ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Month</label>
          <select name="month" class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs bg-white outline-none">
            ${months.map(m => `<option value="${m}" ${(existing?.month || 'Jul') === m ? 'selected' : ''}>${m}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Status</label>
          <select name="status" class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs bg-white outline-none">
            ${['Completed', 'Pending', 'Processing', 'Cancelled'].map(s => `<option value="${s}" ${(existing?.status || 'Completed') === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Qty *</label>
          <input name="items" type="number" min="1" value="${existing?.items || 2}" class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs outline-none" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Total ($) *</label>
          <input name="total" type="number" step="0.01" min="1" value="${existing?.total || ''}" placeholder="1250.00" class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs outline-none" />
          <p id="err-total" class="text-[11px] text-rose-600 mt-1 hidden"></p>
        </div>
      </div>

      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Avatar Image URL (Optional)</label>
        <div class="flex items-center gap-2.5">
          <img id="orderAvatarPreview" src="${escapeHtml(existing?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80')}" onerror="handleImgError(this,'HR')" class="w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0" />
          <input name="avatar" type="url" value="${escapeHtml(existing?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80')}" oninput="document.getElementById('orderAvatarPreview').src=this.value" class="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none" />
        </div>
      </div>

      <div class="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
        <button type="submit" class="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-xs">${existing ? 'Save Changes' : 'Create Order'}</button>
      </div>
    </form>
  `);
}

function saveOrderForm(event, editId) {
  event.preventDefault();
  const form = event.target;
  const customer = form.customer.value.trim();
  const email = form.email.value.trim() || 'buyer@heroes-commerce.io';
  const category = form.category.value.trim();
  const primaryCat = form.primaryCat.value;
  const month = form.month.value;
  const status = form.status.value;
  const items = parseInt(form.items.value, 10) || 1;
  const total = parseFloat(form.total.value);
  const avatar = form.avatar.value.trim() || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80';

  // Inline validation
  let valid = true;
  const setErr = (id, msg) => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = msg;
      el.classList.toggle('hidden', !msg);
    }
    if (msg) valid = false;
  };

  setErr('err-customer', customer.length < 2 ? 'Customer name is required.' : '');
  setErr('err-category', category.length < 2 ? 'Items description is required.' : '');
  setErr('err-total', isNaN(total) || total <= 0 ? 'Enter a valid amount > 0.' : '');
  if (!valid) return;

  const monthIdx = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(month) + 1;
  const monthPad = String(monthIdx).padStart(2, '0');

  if (editId) {
    const idx = appState.orders.findIndex(o => o.id === editId);
    if (idx !== -1) {
      appState.orders[idx] = {
        ...appState.orders[idx],
        customer, email, category, primaryCat, month, status, items, total, avatar,
        date: `15 ${month} 2026`, dateSort: `2026-${monthPad}-15`
      };
    }
    showToast(`Order #${editId} updated successfully.`, 'success');
  } else {
    const newId = String(564800 + Math.floor(Math.random() * 900));
    appState.orders.unshift({
      id: newId,
      date: `15 ${month} 2026`,
      dateSort: `2026-${monthPad}-15`,
      month, customer, email, avatar, category, primaryCat, status, items, total,
      channel: 'Shopify', payment: 'Visa •• 4242', address: '100 Innovation Way, San Francisco, CA',
      notes: 'Created manually via Heroes Dashboard.'
    });
    showToast(`New sale #${newId} (${formatCurrency(total)}) added!`, 'success');
  }

  saveState();
  closeModal();
  renderCurrentView();
}

function confirmDeleteOrder(orderId) {
  openModal(`
    <div class="p-6">
      <div class="w-11 h-11 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
        <i data-lucide="alert-triangle" class="w-5 h-5"></i>
      </div>
      <h3 class="font-display font-bold text-lg text-slate-900">Delete Order #${escapeHtml(orderId)}?</h3>
      <p class="text-xs text-slate-500 mt-1.5">This order will be permanently removed and your charts will recalculate immediately.</p>
      <div class="flex items-center justify-end gap-2.5 mt-6">
        <button onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
        <button onclick="executeDeleteOrder('${escapeHtml(orderId)}')" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold">Delete Order</button>
      </div>
    </div>
  `);
}

function executeDeleteOrder(orderId) {
  appState.orders = appState.orders.filter(o => o.id !== orderId);
  saveState();
  closeModal();
  renderCurrentView();
  showToast(`Order #${orderId} deleted.`, 'success');
}

/* =====================================================================
   16. VIEW 2: ORDERS MANAGEMENT HUB
===================================================================== */
function renderOrdersView(container) {
  const total = appState.orders.length;
  const completed = appState.orders.filter(o => o.status === 'Completed').length;
  const pending = appState.orders.filter(o => o.status === 'Pending' || o.status === 'Processing').length;
  const avgOrder = total ? appState.orders.reduce((s, o) => s + o.total, 0) / total : 0;

  container.innerHTML = `
    <section class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-up">
      <div>
        <div class="text-[11px] font-medium text-slate-400 mb-0.5">Main Menu / <span class="text-brand-600">Orders</span></div>
        <h1 class="font-display font-bold text-2xl text-slate-900">Orders Management</h1>
      </div>
      <div class="flex items-center gap-2">
        <button onclick="exportCurrentCSV()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-brand-300">
          <i data-lucide="download" class="w-3.5 h-3.5"></i> Export CSV
        </button>
        <button onclick="openOrderModal()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-xs">
          <i data-lucide="plus" class="w-3.5 h-3.5"></i> New Order
        </button>
      </div>
    </section>

    <section class="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-up stagger-1">
      <div class="bg-white rounded-2xl p-4 border border-[#ECEEF3] shadow-card">
        <p class="text-xs text-slate-500 font-medium">Total Orders</p>
        <p class="font-display font-bold text-2xl text-slate-900 mt-1.5 tabular-nums">${total}</p>
        <span class="text-[11px] text-emerald-600 font-semibold">Live inventory synced</span>
      </div>
      <div class="bg-white rounded-2xl p-4 border border-[#ECEEF3] shadow-card">
        <p class="text-xs text-slate-500 font-medium">Completed</p>
        <p class="font-display font-bold text-2xl text-emerald-600 mt-1.5 tabular-nums">${completed}</p>
        <span class="text-[11px] text-slate-400">${total ? Math.round((completed/total)*100) : 0}% fulfillment rate</span>
      </div>
      <div class="bg-white rounded-2xl p-4 border border-[#ECEEF3] shadow-card">
        <p class="text-xs text-slate-500 font-medium">Pending / Processing</p>
        <p class="font-display font-bold text-2xl text-amber-500 mt-1.5 tabular-nums">${pending}</p>
        <span class="text-[11px] text-slate-400">Requires action</span>
      </div>
      <div class="bg-white rounded-2xl p-4 border border-[#ECEEF3] shadow-card">
        <p class="text-xs text-slate-500 font-medium">Average Order Value</p>
        <p class="font-display font-bold text-2xl text-brand-600 mt-1.5 tabular-nums">${formatCurrency(avgOrder)}</p>
        <span class="text-[11px] text-brand-600 font-semibold">+6.4% vs last period</span>
      </div>
    </section>

    <section class="bg-white rounded-2xl border border-[#ECEEF3] shadow-card overflow-hidden animate-fade-up stagger-2">
      ${buildOrdersTableMarkup('orders', 'All Customer Orders')}
    </section>
  `;
}

