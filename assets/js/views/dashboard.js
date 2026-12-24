'use strict';

/* =====================================================================
   11. VIEW 1: DASHBOARD (100% 1:1 VISUAL CLONE OF SCREENSHOT)
===================================================================== */
function renderDashboardView(container) {
  const m = computeDashboardMetrics();
  const periodLabels = { week: 'This Week', month: 'This Month', quarter: 'This Quarter', year: 'This Year' };

  container.innerHTML = `
    <!-- Greeting & Period Action Row (Exact Screenshot Hierarchy) -->
    <section class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-up">
      <div>
        <h1 class="font-display font-bold text-[22px] sm:text-[24px] tracking-tight text-slate-900 leading-tight">Welcome back, Anik!</h1>
        <p class="text-[12px] text-slate-500 mt-0.5">Here's a quick look at how your business is performing today.</p>
        <p class="text-[12px] font-medium text-slate-500 mt-2">Friday, 11 December 2026</p>
      </div>

      <div class="flex items-center gap-2.5 self-start sm:self-center">
        <!-- Period Selector Dropdown -->
        <div class="relative">
          <button onclick="toggleDropdown('periodDropdown')" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#E6E8F0] hover:border-brand-300 text-[12.5px] font-medium text-slate-700 shadow-xs transition-all">
            <span>${periodLabels[appState.period]}</span>
            <i data-lucide="chevron-down" class="w-3.5 h-3.5 text-slate-400"></i>
          </button>
          <div id="periodDropdown" class="dropdown-panel hidden absolute right-0 top-[calc(100%+6px)] w-40 bg-white rounded-xl border border-[#ECEEF3] shadow-float z-40 p-1">
            ${['week', 'month', 'quarter', 'year'].map(p => `
              <button onclick="setPeriod('${p}')" class="w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium ${appState.period === p ? 'bg-brand-50 text-brand-600 font-semibold' : 'text-slate-600 hover:bg-slate-50'}">
                ${periodLabels[p]}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Export Report Button -->
        <button onclick="exportCurrentCSV()" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#E6E8F0] hover:border-brand-300 hover:text-brand-600 text-[12.5px] font-medium text-slate-700 shadow-xs transition-all active:scale-[0.98]">
          <i data-lucide="upload" class="w-3.5 h-3.5 text-slate-500"></i>
          <span>Export Report</span>
        </button>
      </div>
    </section>

    <!-- 4 KPI Stat Cards Grid (Exact 1:1 Screenshot Proportions) -->
    <section class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <!-- KPI 1: Total Orders -->
      <div class="kpi-card animate-fade-up stagger-1 bg-white rounded-2xl p-5 border border-[#ECEEF3] shadow-card">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2 text-slate-600">
            <i data-lucide="shopping-bag" class="w-4 h-4 text-slate-500"></i>
            <span class="text-[12.5px] font-medium text-slate-700">Total Orders</span>
          </div>
          <span data-tooltip="Aggregated order value in selected period" class="text-slate-400 hover:text-brand-600 cursor-help">
            <i data-lucide="info" class="w-3.5 h-3.5"></i>
          </span>
        </div>
        <p id="kpiTotalOrders" class="font-display font-bold text-[24px] tracking-tight text-slate-900 tabular-nums">${formatCurrency(m.totalOrdersValue)}</p>
        <div class="flex items-center gap-2 mt-3">
          <span class="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-brand-50 text-brand-600 text-[11px] font-semibold">↑ 5.2%</span>
          <span class="text-[11px] text-slate-400">From the Last month</span>
        </div>
      </div>

      <!-- KPI 2: Total Customers -->
      <div class="kpi-card animate-fade-up stagger-2 bg-white rounded-2xl p-5 border border-[#ECEEF3] shadow-card">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2 text-slate-600">
            <i data-lucide="users" class="w-4 h-4 text-slate-500"></i>
            <span class="text-[12.5px] font-medium text-slate-700">Total Customers</span>
          </div>
          <span data-tooltip="Active paying customer value index" class="text-slate-400 hover:text-brand-600 cursor-help">
            <i data-lucide="info" class="w-3.5 h-3.5"></i>
          </span>
        </div>
        <p id="kpiTotalCustomers" class="font-display font-bold text-[24px] tracking-tight text-slate-900 tabular-nums">${formatCurrency(m.totalCustomersValue)}</p>
        <div class="flex items-center gap-2 mt-3">
          <span class="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-brand-50 text-brand-600 text-[11px] font-semibold">↑ 3.1%</span>
          <span class="text-[11px] text-slate-400">From the Last month</span>
        </div>
      </div>

      <!-- KPI 3: Total Revenue -->
      <div class="kpi-card animate-fade-up stagger-3 bg-white rounded-2xl p-5 border border-[#ECEEF3] shadow-card">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2 text-slate-600">
            <i data-lucide="dollar-sign" class="w-4 h-4 text-slate-500"></i>
            <span class="text-[12.5px] font-medium text-slate-700">Total Revenue</span>
          </div>
          <span data-tooltip="Gross revenue live-synced with Orders CRUD" class="text-slate-400 hover:text-brand-600 cursor-help">
            <i data-lucide="info" class="w-3.5 h-3.5"></i>
          </span>
        </div>
        <p id="kpiTotalRevenue" class="font-display font-bold text-[24px] tracking-tight text-slate-900 tabular-nums">${formatCurrency(m.totalRevenueValue)}</p>
        <div class="flex items-center gap-2 mt-3">
          <span class="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-brand-50 text-brand-600 text-[11px] font-semibold">↑ 8.3%</span>
          <span class="text-[11px] text-slate-400">From the Last month</span>
        </div>
      </div>

      <!-- KPI 4: Returning Buyers -->
      <div class="kpi-card animate-fade-up stagger-4 bg-white rounded-2xl p-5 border border-[#ECEEF3] shadow-card">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2 text-slate-600">
            <i data-lucide="user-round-check" class="w-4 h-4 text-slate-500"></i>
            <span class="text-[12.5px] font-medium text-slate-700">Returning Buyers</span>
          </div>
          <span data-tooltip="Repeat customer order retention volume" class="text-slate-400 hover:text-brand-600 cursor-help">
            <i data-lucide="info" class="w-3.5 h-3.5"></i>
          </span>
        </div>
        <p id="kpiReturningBuyers" class="font-display font-bold text-[24px] tracking-tight text-slate-900 tabular-nums">${formatCurrency(m.returningBuyersValue)}</p>
        <div class="flex items-center gap-2 mt-3">
          <span class="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-brand-50 text-brand-600 text-[11px] font-semibold">↑ 4.5%</span>
          <span class="text-[11px] text-slate-400">From the Last month</span>
        </div>
      </div>
    </section>

    <!-- Charts Row: Asymmetric 8 : 4 Grid (Exact 1:1 Screenshot Layout) -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-4">

      <!-- LEFT: Revenue Insights Card (8 cols) -->
      <div class="lg:col-span-8 animate-fade-up stagger-5 bg-white rounded-2xl p-5 border border-[#ECEEF3] shadow-card flex flex-col">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="font-display font-semibold text-[16px] text-slate-900">Revenue Insights</h2>

          <!-- Monthly / Yearly Segmented Pill Switcher -->
          <div class="inline-flex items-center gap-1.5">
            <button onclick="setRevenueMode('monthly')" class="px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all ${
              appState.revenueMode === 'monthly'
                ? 'bg-brand-950 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-brand-300'
            }">
              ${appState.revenueMode === 'monthly' ? '<span class="inline-block w-1.5 h-1.5 rounded-full bg-brand-400 mr-1.5 align-middle"></span>' : ''}Monthly
            </button>
            <button onclick="setRevenueMode('yearly')" class="px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all ${
              appState.revenueMode === 'yearly'
                ? 'bg-brand-950 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-brand-300'
            }">
              ${appState.revenueMode === 'yearly' ? '<span class="inline-block w-1.5 h-1.5 rounded-full bg-brand-400 mr-1.5 align-middle"></span>' : ''}Yearly
            </button>
          </div>
        </div>

        <!-- Big Revenue Number + Clickable Interactive Legend -->
        <div class="flex flex-wrap items-center justify-between gap-3 mt-2 mb-4">
          <div class="flex items-center gap-2.5">
            <span id="revInsightsHeadline" class="font-display font-bold text-[26px] tracking-tight text-slate-900 tabular-nums">${formatCurrency(m.totalRevenueValue)}</span>
            <span class="inline-flex items-center px-1.5 py-0.5 rounded-md bg-brand-50 text-brand-600 text-[11px] font-semibold">↑ 8.3%</span>
          </div>

          <!-- Clickable Series Toggle Legend -->
          <div class="flex items-center gap-3 text-[12px]">
            <button onclick="toggleRevenueSeries('revenue')" class="inline-flex items-center gap-1.5 font-medium transition-opacity ${appState.visibleSeries.revenue ? 'text-slate-700' : 'text-slate-300 line-through'}">
              <span class="w-2 h-2 rounded-full bg-brand-600"></span> Revenue
            </button>
            <button onclick="toggleRevenueSeries('expenses')" class="inline-flex items-center gap-1.5 font-medium transition-opacity ${appState.visibleSeries.expenses ? 'text-slate-700' : 'text-slate-300 line-through'}">
              <span class="w-2 h-2 rounded-full bg-accent-500"></span> Expenses
            </button>
            <button onclick="toggleRevenueSeries('refunds')" class="inline-flex items-center gap-1.5 font-medium transition-opacity ${appState.visibleSeries.refunds ? 'text-slate-700' : 'text-slate-300 line-through'}">
              <span class="w-2 h-2 rounded-full bg-slate-400"></span> Refunds
            </button>
          </div>
        </div>

        <!-- Chart Canvas Container -->
        <div class="relative flex-1 min-h-[245px] w-full">
          <canvas id="revenueInsightsCanvas"></canvas>
        </div>
        <p class="text-[11px] text-slate-400 mt-2 flex items-center justify-between">
          <span>Tip: Click any month bar to highlight & cross-filter Recent Sales below.</span>
          ${appState.chartMonthFilter ? `<button onclick="clearChartMonthFilter()" class="text-brand-600 font-semibold hover:underline">Clear "${escapeHtml(appState.chartMonthFilter)}" filter ×</button>` : ''}
        </p>
      </div>

      <!-- RIGHT: Sales Overview Semi-Circle Segmented Gauge Card (4 cols) -->
      <div class="lg:col-span-4 animate-fade-up stagger-6 bg-white rounded-2xl p-5 border border-[#ECEEF3] shadow-card flex flex-col justify-between">
        <div class="flex items-center justify-between">
          <h2 class="font-display font-semibold text-[16px] text-slate-900">Sales Overview</h2>
          <div class="relative">
            <button aria-label="Sales overview actions" onclick="toggleDropdown('salesOverviewMenu')" class="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors">
              <i data-lucide="more-horizontal" class="w-4 h-4"></i>
            </button>
            <div id="salesOverviewMenu" class="dropdown-panel hidden absolute right-0 top-[calc(100%+4px)] w-44 bg-white rounded-xl border border-[#ECEEF3] shadow-float z-40 p-1">
              <button onclick="closeAllDropdowns(); navigateTo('analytics')" class="w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-brand-50 hover:text-brand-600">Open Full Analytics</button>
              <button onclick="closeAllDropdowns(); openOrderModal()" class="w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-brand-50 hover:text-brand-600">Record New Sale</button>
            </div>
          </div>
        </div>

        <!-- Segmented Arc Gauge Canvas + Centered Percentage -->
        <div class="relative flex items-center justify-center my-2 h-[185px]">
          <canvas id="salesOverviewGaugeCanvas"></canvas>
          <div class="absolute bottom-4 inset-x-0 text-center pointer-events-none">
            <p id="gaugePctText" class="font-display font-bold text-[28px] tracking-tight text-slate-900 leading-none tabular-nums">${m.salesGrowthPct}%</p>
            <p class="text-[11px] font-medium text-slate-400 mt-1">Sales Growth</p>
          </div>
        </div>

        <!-- Sales vs Target Progress Footer (1:1 Screenshot Layout) -->
        <div class="pt-2">
          <div class="flex items-end justify-between text-xs mb-2">
            <div>
              <p class="text-[11px] text-slate-400 font-medium">Sales</p>
              <p id="gaugeSalesVal" class="font-display font-bold text-[15px] text-slate-900 tabular-nums mt-0.5">${formatCurrency(m.currentSales)}</p>
            </div>
            <p class="text-[11.5px] font-medium text-slate-500 tabular-nums">Target <span class="font-semibold text-slate-700">${formatCurrency(m.salesTarget)}</span></p>
          </div>
          <div class="w-full h-2.5 rounded-full bg-brand-50 overflow-hidden">
            <div class="h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-400 transition-all duration-700" style="width:${Math.min(100, m.salesGrowthPct)}%"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Recent Sales Full Interactive CRUD Table Card (1:1 Screenshot Design) -->
    <section id="dashboardOrdersSection" class="animate-fade-up bg-white rounded-2xl border border-[#ECEEF3] shadow-card overflow-hidden">
      ${buildOrdersTableMarkup('dashboard', 'Recent Sales')}
    </section>
  `;

  // Animate KPI numbers cleanly
  animateCountUp(document.getElementById('kpiTotalOrders'), m.totalOrdersValue, true);
  animateCountUp(document.getElementById('kpiTotalCustomers'), m.totalCustomersValue, true);
  animateCountUp(document.getElementById('kpiTotalRevenue'), m.totalRevenueValue, true);
  animateCountUp(document.getElementById('kpiReturningBuyers'), m.returningBuyersValue, true);

  // Initialize Both Interactive Charts
  initRevenueInsightsChart();
  initSalesOverviewGauge(m);
}

/* =====================================================================
   12. CHART 1: REVENUE INSIGHTS (Diagonal Hatch + Active Gradient + Floating Callout Pill)
===================================================================== */
function createDiagonalHatchPattern() {
  const pCanvas = document.createElement('canvas');
  pCanvas.width = 10;
  pCanvas.height = 10;
  const pCtx = pCanvas.getContext('2d');
  pCtx.fillStyle = '#F3F4F8';
  pCtx.fillRect(0, 0, 10, 10);
  pCtx.strokeStyle = '#E2E5EE';
  pCtx.lineWidth = 2;
  pCtx.beginPath();
  pCtx.moveTo(-2, 10);
  pCtx.lineTo(10, -2);
  pCtx.moveTo(0, 12);
  pCtx.lineTo(12, 0);
  pCtx.stroke();
  return pCtx.createPattern(pCanvas, 'repeat');
}

function initRevenueInsightsChart() {
  destroyChart('revenueInsights');
  const canvas = document.getElementById('revenueInsightsCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const data = getRevenueChartData();
  const hatchPattern = createDiagonalHatchPattern();

  const activeGradient = ctx.createLinearGradient(0, 20, 0, 240);
  activeGradient.addColorStop(0, '#4F46E5');
  activeGradient.addColorStop(0.55, '#818CF8');
  activeGradient.addColorStop(1, 'rgba(129, 140, 248, 0.14)');

  // Custom Plugin: Draws floating rounded pill callout & top dot on the highlighted bar (exact 1:1 screenshot detail!)
  const activeCalloutPlugin = {
    id: 'activeCalloutPlugin',
    afterDatasetsDraw(chart) {
      const meta = chart.getDatasetMeta(0);
      if (!meta || meta.hidden || !meta.data[appState.selectedBarIndex]) return;
      const bar = meta.data[appState.selectedBarIndex];
      const val = data.revenue[appState.selectedBarIndex];
      const { ctx: c } = chart;

      c.save();
      // Top dot with crisp white ring
      c.beginPath();
      c.arc(bar.x, bar.y, 4.5, 0, Math.PI * 2);
      c.fillStyle = '#4F46E5';
      c.fill();
      c.lineWidth = 2.5;
      c.strokeStyle = '#FFFFFF';
      c.stroke();

      // Floating rounded pill badge above bar (like "$25,245" in screenshot)
      const text = formatCompactCurrency(val);
      c.font = '600 11px Inter, sans-serif';
      const textWidth = c.measureText(text).width;
      const pillW = textWidth + 16;
      const pillH = 22;
      const pillX = Math.max(8, Math.min(chart.width - pillW - 8, bar.x - pillW / 2));
      const pillY = Math.max(6, bar.y - pillH - 12);

      // Rounded rect
      const r = 6;
      c.fillStyle = '#4F46E5';
      c.beginPath();
      c.moveTo(pillX + r, pillY);
      c.lineTo(pillX + pillW - r, pillY);
      c.quadraticCurveTo(pillX + pillW, pillY, pillX + pillW, pillY + r);
      c.lineTo(pillX + pillW, pillY + pillH - r);
      c.quadraticCurveTo(pillX + pillW, pillY + pillH, pillX + pillW - r, pillY + pillH);
      c.lineTo(pillX + r, pillY + pillH);
      c.quadraticCurveTo(pillX, pillY + pillH, pillX, pillY + pillH - r);
      c.lineTo(pillX, pillY + r);
      c.quadraticCurveTo(pillX, pillY, pillX + r, pillY);
      c.closePath();
      c.fill();

      // Tiny pointer triangle
      c.beginPath();
      c.moveTo(bar.x - 4, pillY + pillH);
      c.lineTo(bar.x + 4, pillY + pillH);
      c.lineTo(bar.x, pillY + pillH + 4);
      c.closePath();
      c.fill();

      // Badge text
      c.fillStyle = '#FFFFFF';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(text, pillX + pillW / 2, pillY + pillH / 2 + 0.5);
      c.restore();
    }
  };

  const datasets = [
    {
      type: 'bar',
      label: 'Revenue',
      data: data.revenue,
      hidden: !appState.visibleSeries.revenue,
      backgroundColor: (context) => context.dataIndex === appState.selectedBarIndex ? activeGradient : hatchPattern,
      hoverBackgroundColor: (context) => context.dataIndex === appState.selectedBarIndex ? activeGradient : '#C7D2FE',
      borderRadius: { topLeft: 10, topRight: 10, bottomLeft: 4, bottomRight: 4 },
      borderSkipped: false,
      barPercentage: 0.64,
      categoryPercentage: 0.82,
      order: 2
    },
    {
      type: 'line',
      label: 'Expenses',
      data: data.expenses,
      hidden: !appState.visibleSeries.expenses,
      borderColor: '#F59E0B',
      backgroundColor: 'rgba(245, 158, 11, 0.1)',
      borderWidth: 2,
      tension: 0.42,
      pointRadius: 0,
      pointHoverRadius: 5,
      pointHoverBackgroundColor: '#F59E0B',
      pointHoverBorderColor: '#FFFFFF',
      pointHoverBorderWidth: 2,
      order: 1
    },
    {
      type: 'line',
      label: 'Refunds',
      data: data.refunds,
      hidden: !appState.visibleSeries.refunds,
      borderColor: '#94A3B8',
      borderDash: [4, 4],
      borderWidth: 1.75,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 4,
      pointHoverBackgroundColor: '#64748B',
      order: 1
    }
  ];

  chartInstances.revenueInsights = new Chart(ctx, {
    type: 'bar',
    data: { labels: data.labels, datasets },
    plugins: [activeCalloutPlugin],
    options: {
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: { top: 34, right: 6, left: 0, bottom: 0 } },
      interaction: { mode: 'index', intersect: false },
      onClick: (evt, elements) => {
        if (elements && elements.length > 0) {
          const idx = elements[0].index;
          const clickedMonth = data.labels[idx];
          appState.selectedBarIndex = idx;
          appState.chartMonthFilter = (appState.chartMonthFilter === clickedMonth) ? null : clickedMonth;
          appState.tableControls.dashboard.page = 1;
          saveState();
          renderCurrentView();
          showToast(
            appState.chartMonthFilter
              ? `Filtered Recent Sales by ${clickedMonth} (${formatCompactCurrency(data.revenue[idx])})`
              : 'Cleared month cross-filter.',
            'info'
          );
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1E1B4B',
          titleColor: '#E0E7FF',
          bodyColor: '#FFFFFF',
          padding: 12,
          cornerRadius: 12,
          displayColors: true,
          boxPadding: 5,
          callbacks: {
            title: (items) => `${items[0].label} 2026 Performance`,
            label: (item) => ` ${item.dataset.label}: ${formatCurrency(item.parsed.y)}`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: {
            color: (ctxTick) => ctxTick.index === appState.selectedBarIndex ? '#1E1B4B' : '#94A3B8',
            font: (ctxTick) => ({
              family: 'Inter',
              size: 11.5,
              weight: ctxTick.index === appState.selectedBarIndex ? '700' : '500'
            })
          }
        },
        y: {
          beginAtZero: true,
          suggestedMax: 42000,
          border: { display: false },
          grid: { color: '#F1F3F8', drawTicks: false },
          ticks: {
            stepSize: 10000,
            padding: 8,
            color: '#94A3B8',
            font: { family: 'Inter', size: 11 },
            callback: (val) => val === 0 ? '0k' : (val / 1000) + 'k'
          }
        }
      }
    }
  });
}

function setRevenueMode(mode) {
  appState.revenueMode = mode;
  saveState();
  renderCurrentView();
}

function toggleRevenueSeries(seriesKey) {
  appState.visibleSeries[seriesKey] = !appState.visibleSeries[seriesKey];
  saveState();
  renderCurrentView();
}

function clearChartMonthFilter() {
  appState.chartMonthFilter = null;
  saveState();
  renderCurrentView();
}

function setPeriod(period) {
  appState.period = period;
  closeAllDropdowns();
  saveState();
  renderCurrentView();
  showToast(`Dashboard timeframe updated to ${period.toUpperCase()}.`, 'info');
}

/* =====================================================================
   13. CHART 2: SALES OVERVIEW (12-Segment Semi-Circle Fan Gauge)
===================================================================== */
function initSalesOverviewGauge(metrics) {
  destroyChart('salesOverviewGauge');
  const canvas = document.getElementById('salesOverviewGaugeCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const totalSegments = 12;
  const filledSegments = Math.max(1, Math.min(totalSegments, Math.round((metrics.salesGrowthPct / 100) * totalSegments)));

  // Smooth Royal Indigo gradient ramp across active segments -> soft lavender on remaining
  const activeRamp = ['#3730A3', '#4338CA', '#4F46E5', '#4F46E5', '#6366F1', '#6366F1', '#818CF8', '#818CF8', '#A5B4FC', '#A5B4FC', '#C7D2FE', '#C7D2FE'];
  const segmentColors = Array.from({ length: totalSegments }, (_, idx) =>
    idx < filledSegments ? activeRamp[idx] : '#EEF1FA'
  );

  chartInstances.salesOverviewGauge = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: Array.from({ length: totalSegments }, (_, i) => `Milestone ${Math.round(((i + 1) / totalSegments) * 100)}%`),
      datasets: [{
        data: Array(totalSegments).fill(1),
        backgroundColor: segmentColors,
        hoverBackgroundColor: segmentColors.map((c, i) => i < filledSegments ? '#312E81' : '#C7D2FE'),
        borderColor: '#FFFFFF',
        borderWidth: 5,
        borderRadius: 5
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      rotation: -90,
      circumference: 180,
      cutout: '58%',
      animation: { animateRotate: true, duration: 750 },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1E1B4B',
          padding: 10,
          cornerRadius: 10,
          callbacks: {
            label: (item) => {
              const isAchieved = item.dataIndex < filledSegments;
              const targetSlice = (metrics.salesTarget / totalSegments) * (item.dataIndex + 1);
              return ` ${isAchieved ? 'Achieved' : 'Remaining'} · ${formatCompactCurrency(targetSlice)}`;
            }
          }
        }
      }
    }
  });
}

