'use strict';

/* =====================================================================
   19. VIEW 5: MARKETPLACE CHANNELS + DONUT CHART + CRUD
===================================================================== */
function renderMarketplaceView(container) {
  const totalRev = appState.marketplaces.reduce((s, m) => s + m.revenue, 0);

  container.innerHTML = `
    <section class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-up">
      <div>
        <div class="text-[11px] font-medium text-slate-400 mb-0.5">Main Menu / <span class="text-brand-600">Marketplace</span></div>
        <h1 class="font-display font-bold text-2xl text-slate-900">Marketplace Channels</h1>
      </div>
      <button onclick="openMarketplaceModal()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-xs self-start">
        <i data-lucide="plus" class="w-3.5 h-3.5"></i> Connect Storefront
      </button>
    </section>

    <section class="grid grid-cols-1 lg:grid-cols-12 gap-4 animate-fade-up stagger-1">
      <div class="lg:col-span-4 bg-white rounded-2xl p-5 border border-[#ECEEF3] shadow-card">
        <h2 class="font-display font-semibold text-base text-slate-900 mb-1">Revenue Share by Channel</h2>
        <p class="text-xs text-slate-400 mb-4">Total: ${formatCurrency(totalRev)}</p>
        <div class="h-[220px] relative"><canvas id="marketplaceDonutCanvas"></canvas></div>
      </div>

      <div class="lg:col-span-8 bg-white rounded-2xl border border-[#ECEEF3] shadow-card overflow-hidden">
        <div class="p-4 sm:px-5 border-b border-slate-100 flex items-center justify-between">
          <h2 class="font-display font-semibold text-base text-slate-900">Connected Storefronts</h2>
          <span class="text-xs text-slate-400">${appState.marketplaces.length} channels</span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse min-w-[620px]">
            <thead>
              <tr class="bg-[#F8F9FC] border-b border-slate-100 text-[11.5px] font-semibold text-slate-500">
                <th class="py-3 pl-5 pr-3">Channel</th>
                <th class="py-3 px-3">Listings</th>
                <th class="py-3 px-3">Orders</th>
                <th class="py-3 px-3">Revenue</th>
                <th class="py-3 px-3">Status</th>
                <th class="py-3 pl-3 pr-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-[13px]">
              ${appState.marketplaces.map(ch => `
                <tr class="hover:bg-brand-50/30">
                  <td class="py-3.5 pl-5 pr-3">
                    <p class="font-semibold text-slate-900">${escapeHtml(ch.channel)}</p>
                    <p class="text-[11px] text-slate-400">${escapeHtml(ch.region)} · Synced ${escapeHtml(ch.sync)}</p>
                  </td>
                  <td class="py-3.5 px-3 text-slate-600">${ch.listings}</td>
                  <td class="py-3.5 px-3 text-slate-600">${ch.orders.toLocaleString()}</td>
                  <td class="py-3.5 px-3 font-bold text-slate-900 tabular-nums">${formatCurrency(ch.revenue)}</td>
                  <td class="py-3.5 px-3">${getStatusBadgeHtml(ch.status)}</td>
                  <td class="py-3.5 pl-3 pr-5 text-right whitespace-nowrap">
                    <button onclick="toggleMarketplaceStatus('${escapeHtml(ch.id)}')" data-tooltip="Toggle Active/Paused" class="p-1.5 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-brand-50"><i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i></button>
                    <button onclick="deleteMarketplace('${escapeHtml(ch.id)}')" data-tooltip="Disconnect" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;

  // Init Marketplace Donut Chart
  const ctx = document.getElementById('marketplaceDonutCanvas')?.getContext('2d');
  if (ctx) {
    chartInstances.marketplaceDonut = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: appState.marketplaces.map(m => m.channel),
        datasets: [{
          data: appState.marketplaces.map(m => m.revenue),
          backgroundColor: ['#4F46E5', '#818CF8', '#F59E0B', '#10B981', '#94A3B8'],
          borderWidth: 3,
          borderColor: '#FFFFFF'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '64%',
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11, family: 'Inter' } } }
        }
      }
    });
  }
}

function openMarketplaceModal() {
  openModal(`
    <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
      <h3 class="font-display font-bold text-base text-slate-900">Connect Marketplace Channel</h3>
      <button onclick="closeModal()" class="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100"><i data-lucide="x" class="w-4 h-4"></i></button>
    </div>
    <form onsubmit="saveMarketplace(event)" class="p-6 space-y-3.5">
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Storefront Name *</label>
        <input name="channel" required placeholder="e.g. Tokopedia Official Store" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none" />
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Region</label>
          <input name="region" value="APAC" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Initial Revenue ($)</label>
          <input name="revenue" type="number" value="42000" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none" />
        </div>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
        <button type="submit" class="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold">Connect Store</button>
      </div>
    </form>
  `);
}

function saveMarketplace(event) {
  event.preventDefault();
  const f = event.target;
  appState.marketplaces.push({
    id: 'MKT-' + Date.now(),
    channel: f.channel.value.trim(),
    region: f.region.value.trim() || 'Global',
    listings: 45,
    orders: 120,
    revenue: Number(f.revenue.value) || 25000,
    conversion: 4.1,
    status: 'Connected',
    sync: 'Just now'
  });
  saveState();
  closeModal();
  renderCurrentView();
  showToast('Marketplace connected & synced!', 'success');
}

function toggleMarketplaceStatus(id) {
  const m = appState.marketplaces.find(x => x.id === id);
  if (m) {
    m.status = m.status === 'Connected' ? 'Paused' : 'Connected';
    m.sync = 'Just now';
    saveState();
    renderCurrentView();
    showToast(`${m.channel} is now ${m.status}.`, 'info');
  }
}

function deleteMarketplace(id) {
  appState.marketplaces = appState.marketplaces.filter(x => x.id !== id);
  saveState();
  renderCurrentView();
  showToast('Marketplace disconnected.', 'success');
}

