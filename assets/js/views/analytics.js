'use strict';

/* =====================================================================
   20. VIEW 6: ANALYTICS DEEP-DIVE (Area Chart + Category Bar + Campaigns CRUD)
===================================================================== */
function renderAnalyticsView(container) {
  container.innerHTML = `
    <section class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-up">
      <div>
        <div class="text-[11px] font-medium text-slate-400 mb-0.5">Main Menu / <span class="text-brand-600">Analytics</span></div>
        <h1 class="font-display font-bold text-2xl text-slate-900">Growth & Conversion Analytics</h1>
      </div>
      <button onclick="openCampaignModal()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-xs self-start">
        <i data-lucide="plus" class="w-3.5 h-3.5"></i> Track Campaign
      </button>
    </section>

    <section class="grid grid-cols-1 lg:grid-cols-12 gap-4 animate-fade-up stagger-1">
      <div class="lg:col-span-7 bg-white rounded-2xl p-5 border border-[#ECEEF3] shadow-card">
        <h2 class="font-display font-semibold text-base text-slate-900 mb-1">Traffic vs Conversion Trend</h2>
        <p class="text-xs text-slate-400 mb-4">Smooth gradient area visualization across 12 months</p>
        <div class="h-[240px] relative"><canvas id="analyticsAreaCanvas"></canvas></div>
      </div>

      <div class="lg:col-span-5 bg-white rounded-2xl p-5 border border-[#ECEEF3] shadow-card">
        <h2 class="font-display font-semibold text-base text-slate-900 mb-1">Revenue by Product Category</h2>
        <p class="text-xs text-slate-400 mb-4">Computed dynamically from active Orders dataset</p>
        <div class="h-[240px] relative"><canvas id="analyticsCatCanvas"></canvas></div>
      </div>
    </section>

    <section class="bg-white rounded-2xl border border-[#ECEEF3] shadow-card overflow-hidden animate-fade-up stagger-2">
      <div class="p-4 sm:px-5 border-b border-slate-100 flex items-center justify-between">
        <h2 class="font-display font-semibold text-base text-slate-900">Acquisition Campaigns</h2>
        <span class="text-xs text-slate-400">${appState.campaigns.length} tracked campaigns</span>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse min-w-[680px]">
          <thead>
            <tr class="bg-[#F8F9FC] border-b border-slate-100 text-[11.5px] font-semibold text-slate-500">
              <th class="py-3 pl-5 pr-3">Campaign</th>
              <th class="py-3 px-3">Channel</th>
              <th class="py-3 px-3">Ad Spend</th>
              <th class="py-3 px-3">Attributed Revenue</th>
              <th class="py-3 px-3">ROAS</th>
              <th class="py-3 px-3">Status</th>
              <th class="py-3 pl-3 pr-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-[13px]">
            ${appState.campaigns.map(c => `
              <tr class="hover:bg-brand-50/30">
                <td class="py-3.5 pl-5 pr-3 font-semibold text-slate-900">${escapeHtml(c.name)}</td>
                <td class="py-3.5 px-3 text-slate-600">${escapeHtml(c.channel)}</td>
                <td class="py-3.5 px-3 tabular-nums text-slate-600">${formatCurrency(c.spend)}</td>
                <td class="py-3.5 px-3 font-bold text-slate-900 tabular-nums">${formatCurrency(c.revenue)}</td>
                <td class="py-3.5 px-3 font-bold text-brand-600 tabular-nums">${c.roas}x</td>
                <td class="py-3.5 px-3">${getStatusBadgeHtml(c.status)}</td>
                <td class="py-3.5 pl-3 pr-5 text-right">
                  <button onclick="deleteCampaign('${escapeHtml(c.id)}')" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;

  // Init Area Chart
  const areaCtx = document.getElementById('analyticsAreaCanvas')?.getContext('2d');
  if (areaCtx) {
    const grad = areaCtx.createLinearGradient(0, 0, 0, 230);
    grad.addColorStop(0, 'rgba(79, 70, 229, 0.25)');
    grad.addColorStop(1, 'rgba(79, 70, 229, 0.0)');
    chartInstances.analyticsArea = new Chart(areaCtx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [
          {
            label: 'Conversions',
            data: [420, 490, 560, 520, 640, 710, 845, 790, 860, 920, 980, 1120],
            borderColor: '#4F46E5',
            backgroundColor: grad,
            fill: true,
            tension: 0.42,
            borderWidth: 2.5,
            pointRadius: 3,
            pointBackgroundColor: '#4F46E5'
          },
          {
            label: 'Returning Sessions',
            data: [290, 320, 390, 370, 450, 480, 570, 540, 610, 650, 700, 790],
            borderColor: '#F59E0B',
            borderWidth: 2,
            tension: 0.42,
            pointRadius: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: { legend: { position: 'top', align: 'end', labels: { boxWidth: 10, font: { size: 11 } } } },
        scales: {
          x: { grid: { display: false }, border: { display: false } },
          y: { grid: { color: '#F1F3F8' }, border: { display: false } }
        }
      }
    });
  }

  // Init Category Bar Chart computed live from appState.orders
  const catCtx = document.getElementById('analyticsCatCanvas')?.getContext('2d');
  if (catCtx) {
    const cats = ['Shoes', 'Apparel', 'Electronics', 'Accessories'];
    const totals = cats.map(c => appState.orders.filter(o => o.primaryCat === c).reduce((s, o) => s + o.total, 0));
    chartInstances.analyticsCat = new Chart(catCtx, {
      type: 'bar',
      data: {
        labels: cats,
        datasets: [{
          label: 'Order Revenue ($)',
          data: totals,
          backgroundColor: ['#4F46E5', '#6366F1', '#F59E0B', '#10B981'],
          borderRadius: 8,
          barThickness: 26
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { color: '#F1F3F8' }, border: { display: false } },
          y: { grid: { display: false }, border: { display: false } }
        }
      }
    });
  }
}

function openCampaignModal() {
  openModal(`
    <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
      <h3 class="font-display font-bold text-base text-slate-900">Track New Campaign</h3>
      <button onclick="closeModal()" class="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100"><i data-lucide="x" class="w-4 h-4"></i></button>
    </div>
    <form onsubmit="saveCampaign(event)" class="p-6 space-y-3.5">
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Campaign Name *</label>
        <input name="name" required placeholder="e.g. Q4 Holiday Flash Sale" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none" />
      </div>
      <div class="grid grid-cols-3 gap-3">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Channel</label>
          <input name="channel" value="Meta Ads" class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs outline-none" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Spend ($)</label>
          <input name="spend" type="number" value="5000" class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs outline-none" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Revenue ($)</label>
          <input name="revenue" type="number" value="28500" class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs outline-none" />
        </div>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
        <button type="submit" class="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold">Add Campaign</button>
      </div>
    </form>
  `);
}

function saveCampaign(event) {
  event.preventDefault();
  const f = event.target;
  const spend = Math.max(1, Number(f.spend.value) || 1000);
  const rev = Number(f.revenue.value) || 5000;
  appState.campaigns.unshift({
    id: 'CMP-' + Date.now(),
    name: f.name.value.trim(),
    channel: f.channel.value.trim() || 'Meta Ads',
    spend, revenue: rev,
    roas: Number((rev / spend).toFixed(1)),
    clicks: 12400,
    status: 'Active'
  });
  saveState();
  closeModal();
  renderCurrentView();
  showToast('Campaign added to Analytics.', 'success');
}

function deleteCampaign(id) {
  appState.campaigns = appState.campaigns.filter(c => c.id !== id);
  saveState();
  renderCurrentView();
  showToast('Campaign removed.', 'success');
}

