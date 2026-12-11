'use strict';

/* =====================================================================
   18. VIEW 4: PRODUCTS INVENTORY CRUD (With HD Product Photos)
===================================================================== */
function renderProductsView(container) {
  const ctrl = appState.tableControls.products;
  const q = (ctrl.search || '').trim().toLowerCase();
  let list = appState.products.filter(p => {
    if (ctrl.category !== 'All' && p.category !== ctrl.category) return false;
    if (ctrl.status !== 'All' && p.status !== ctrl.status) return false;
    if (q && !`${p.name} ${p.sku} ${p.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  list.sort((a, b) => {
    const va = a[ctrl.sortCol], vb = b[ctrl.sortCol];
    return ctrl.sortDir === 'asc' ? (va > vb ? 1 : -1) : (va < vb ? 1 : -1);
  });

  const totalStockVal = appState.products.reduce((s, p) => s + (p.price * p.stock), 0);
  const lowStockCount = appState.products.filter(p => p.stock <= 15).length;

  container.innerHTML = `
    <section class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-up">
      <div>
        <div class="text-[11px] font-medium text-slate-400 mb-0.5">Main Menu / <span class="text-brand-600">Products</span></div>
        <h1 class="font-display font-bold text-2xl text-slate-900">Product Inventory</h1>
      </div>
      <button onclick="openProductModal()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-xs self-start">
        <i data-lucide="plus" class="w-3.5 h-3.5"></i> Add Product
      </button>
    </section>

    <section class="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-up stagger-1">
      <div class="bg-white rounded-2xl p-4 border border-[#ECEEF3] shadow-card">
        <p class="text-xs text-slate-500">Active Catalog SKUs</p>
        <p class="font-display font-bold text-2xl text-slate-900 mt-1 tabular-nums">${appState.products.length}</p>
      </div>
      <div class="bg-white rounded-2xl p-4 border border-[#ECEEF3] shadow-card">
        <p class="text-xs text-slate-500">Inventory Valuation</p>
        <p class="font-display font-bold text-2xl text-brand-600 mt-1 tabular-nums">${formatCurrency(totalStockVal)}</p>
      </div>
      <div class="bg-white rounded-2xl p-4 border border-[#ECEEF3] shadow-card">
        <p class="text-xs text-slate-500">Low / Out of Stock Alerts</p>
        <p class="font-display font-bold text-2xl text-amber-500 mt-1 tabular-nums">${lowStockCount}</p>
      </div>
    </section>

    <section class="bg-white rounded-2xl border border-[#ECEEF3] shadow-card overflow-hidden animate-fade-up stagger-2">
      <div class="p-4 sm:px-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <h2 class="font-display font-semibold text-base text-slate-900">Catalog Items</h2>
        <div class="flex flex-wrap items-center gap-2">
          <input type="text" value="${escapeHtml(ctrl.search)}" oninput="appState.tableControls.products.search=this.value; renderCurrentView()" placeholder="Search SKU or name..." class="bg-[#F6F7FB] border border-slate-200 rounded-xl px-3 py-1.5 text-xs outline-none focus:border-brand-400" />
          <select onchange="appState.tableControls.products.category=this.value; renderCurrentView()" class="bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-medium outline-none">
            ${['All', 'Shoes', 'Apparel', 'Electronics', 'Accessories'].map(c => `<option value="${c}" ${ctrl.category === c ? 'selected' : ''}>${c === 'All' ? 'All Categories' : c}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse min-w-[720px]">
          <thead>
            <tr class="bg-[#F8F9FC] border-b border-slate-100 text-[11.5px] font-semibold text-slate-500">
              <th class="py-3 pl-5 pr-3">Product</th>
              <th class="py-3 px-3">SKU</th>
              <th class="py-3 px-3">Category</th>
              <th onclick="sortTable('products','price')" class="py-3 px-3 cursor-pointer hover:text-brand-600">Price</th>
              <th onclick="sortTable('products','stock')" class="py-3 px-3 cursor-pointer hover:text-brand-600">Stock</th>
              <th class="py-3 px-3">Status</th>
              <th class="py-3 pl-3 pr-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-[13px]">
            ${list.length === 0 ? `
              <tr><td colspan="7" class="py-10 text-center text-xs text-slate-400">No products match your filter.</td></tr>
            ` : list.map(p => `
              <tr class="hover:bg-brand-50/30 transition-colors">
                <td class="py-3 pl-5 pr-3">
                  <div class="flex items-center gap-3">
                    <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" onerror="handleImgError(this,'${escapeHtml(p.name)}')" class="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0" />
                    <div>
                      <p class="font-semibold text-slate-900">${escapeHtml(p.name)}</p>
                      <p class="text-[11px] text-slate-400">${p.sales} units sold</p>
                    </div>
                  </div>
                </td>
                <td class="py-3 px-3 font-mono text-xs text-slate-500">${escapeHtml(p.sku)}</td>
                <td class="py-3 px-3 text-slate-600">${escapeHtml(p.category)}</td>
                <td class="py-3 px-3 font-bold text-slate-900 tabular-nums">${formatCurrency(p.price)}</td>
                <td class="py-3 px-3">
                  <div class="w-24">
                    <div class="flex justify-between text-[11px] font-medium mb-1"><span>${p.stock}</span></div>
                    <div class="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div class="h-full rounded-full ${p.stock === 0 ? 'bg-rose-500' : p.stock <= 15 ? 'bg-amber-500' : 'bg-brand-600'}" style="width:${Math.min(100, p.stock)}%"></div>
                    </div>
                  </div>
                </td>
                <td class="py-3 px-3">${getStatusBadgeHtml(p.status)}</td>
                <td class="py-3 pl-3 pr-5 text-right whitespace-nowrap">
                  <button onclick="openProductModal('${escapeHtml(p.id)}')" class="p-1.5 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-brand-50"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                  <button onclick="deleteProduct('${escapeHtml(p.id)}')" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function openProductModal(editId = null) {
  const p = editId ? appState.products.find(x => x.id === editId) : null;
  openModal(`
    <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
      <h3 class="font-display font-bold text-base text-slate-900">${p ? 'Edit Product' : 'Add New Product'}</h3>
      <button onclick="closeModal()" class="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100"><i data-lucide="x" class="w-4 h-4"></i></button>
    </div>
    <form onsubmit="saveProductForm(event, '${p ? escapeHtml(p.id) : ''}')" class="p-6 space-y-3.5">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Product Name *</label>
          <input name="name" required value="${escapeHtml(p?.name || '')}" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-brand-500" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">SKU *</label>
          <input name="sku" required value="${escapeHtml(p?.sku || 'HR-NEW-' + Math.floor(10 + Math.random()*89))}" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-brand-500" />
        </div>
      </div>
      <div class="grid grid-cols-3 gap-3">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Category</label>
          <select name="category" class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs bg-white">
            ${['Shoes', 'Apparel', 'Electronics', 'Accessories'].map(c => `<option value="${c}" ${p?.category === c ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Price ($) *</label>
          <input name="price" type="number" step="0.01" min="1" required value="${p?.price || ''}" class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs outline-none" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Stock *</label>
          <input name="stock" type="number" min="0" required value="${p ? p.stock : 50}" class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs outline-none" />
        </div>
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Product Photo URL</label>
        <div class="flex items-center gap-2.5">
          <img id="prodImgPrev" src="${escapeHtml(p?.image || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=180&q=80')}" onerror="handleImgError(this,'PR')" class="w-10 h-10 rounded-xl object-cover border border-slate-200" />
          <input name="image" type="url" value="${escapeHtml(p?.image || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=180&q=80')}" oninput="document.getElementById('prodImgPrev').src=this.value" class="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none" />
        </div>
      </div>
      <div class="flex justify-end gap-2 pt-2 border-t border-slate-100">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
        <button type="submit" class="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold">${p ? 'Save Changes' : 'Add Product'}</button>
      </div>
    </form>
  `);
}

function saveProductForm(event, editId) {
  event.preventDefault();
  const f = event.target;
  const stock = parseInt(f.stock.value, 10) || 0;
  const status = stock === 0 ? 'Out of Stock' : stock <= 15 ? 'Low Stock' : 'In Stock';
  const payload = {
    name: f.name.value.trim(),
    sku: f.sku.value.trim(),
    category: f.category.value,
    price: parseFloat(f.price.value) || 0,
    stock, status,
    image: f.image.value.trim()
  };
  if (editId) {
    const idx = appState.products.findIndex(x => x.id === editId);
    if (idx !== -1) appState.products[idx] = { ...appState.products[idx], ...payload };
    showToast('Product updated.', 'success');
  } else {
    appState.products.unshift({ id: 'PRD-' + Date.now(), sales: 0, ...payload });
    showToast('Product added to catalog.', 'success');
  }
  saveState();
  closeModal();
  renderCurrentView();
}

function deleteProduct(id) {
  appState.products = appState.products.filter(p => p.id !== id);
  saveState();
  renderCurrentView();
  showToast('Product removed from inventory.', 'success');
}

