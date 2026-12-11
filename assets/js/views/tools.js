'use strict';

/* =====================================================================
   21. VIEW 7: CONNECTED TOOLS (Google Analytics, Pipedrive, Salesforce + Custom)
===================================================================== */
function renderToolsView(container) {
  const tool = appState.tools.find(t => t.id === appState.activeToolId) || appState.tools[0];
  if (!tool) {
    container.innerHTML = `<div class="p-10 text-center text-sm text-slate-500">No tools connected. Click "+ Add New Tool" in sidebar.</div>`;
    return;
  }

  container.innerHTML = `
    <section class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-up">
      <div class="flex items-center gap-3.5">
        <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-base font-bold text-white shadow-sm" style="background-color:${escapeHtml(tool.badgeBg)}">
          ${escapeHtml(tool.badgeText)}
        </div>
        <div>
          <div class="text-[11px] font-medium text-slate-400">Tools / <span class="text-brand-600">${escapeHtml(tool.category)}</span></div>
          <h1 class="font-display font-bold text-2xl text-slate-900">${escapeHtml(tool.name)}</h1>
        </div>
      </div>

      <div class="flex items-center gap-2">
        <button onclick="syncToolNow('${escapeHtml(tool.id)}')" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-xs">
          <i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i> Sync Now
        </button>
        <button onclick="toggleToolStatus('${escapeHtml(tool.id)}')" class="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50">
          ${tool.status === 'Active' ? 'Pause Sync' : 'Resume Sync'}
        </button>
        <button onclick="removeTool('${escapeHtml(tool.id)}')" class="px-3 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold">Disconnect</button>
      </div>
    </section>

    <section class="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-up stagger-1">
      <div class="bg-white rounded-2xl p-4 border border-[#ECEEF3] shadow-card">
        <p class="text-xs text-slate-500">Integration Status</p>
        <div class="mt-2">${getStatusBadgeHtml(tool.status)}</div>
      </div>
      <div class="bg-white rounded-2xl p-4 border border-[#ECEEF3] shadow-card">
        <p class="text-xs text-slate-500">Events Synced (30d)</p>
        <p class="font-display font-bold text-2xl text-slate-900 mt-1 tabular-nums">${tool.eventsSynced.toLocaleString()}</p>
      </div>
      <div class="bg-white rounded-2xl p-4 border border-[#ECEEF3] shadow-card">
        <p class="text-xs text-slate-500">Last Webhook Heartbeat</p>
        <p class="font-display font-bold text-lg text-brand-600 mt-1.5">${escapeHtml(tool.lastSync)}</p>
      </div>
    </section>

    <section class="bg-white rounded-2xl border border-[#ECEEF3] shadow-card overflow-hidden animate-fade-up stagger-2">
      <div class="p-4 sm:px-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="font-display font-semibold text-base text-slate-900">Webhook Delivery Logs</h2>
          <p class="text-xs text-slate-400 font-mono mt-0.5">${escapeHtml(tool.endpoint)}</p>
        </div>
        <button onclick="syncToolNow('${escapeHtml(tool.id)}')" class="text-xs font-semibold text-brand-600 hover:underline">+ Trigger Test Event</button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-[#F8F9FC] border-b border-slate-100 text-[11.5px] font-semibold text-slate-500">
              <th class="py-3 pl-5 pr-3">Event Payload</th>
              <th class="py-3 px-3">Latency</th>
              <th class="py-3 px-3">HTTP Status</th>
              <th class="py-3 pl-3 pr-5 text-right">Timestamp</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-xs">
            ${tool.logs.map(l => `
              <tr class="hover:bg-slate-50">
                <td class="py-3 pl-5 pr-3 font-mono font-medium text-slate-800">${escapeHtml(l.event)}</td>
                <td class="py-3 px-3 text-slate-500">${escapeHtml(l.latency)}</td>
                <td class="py-3 px-3"><span class="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600 font-semibold">${escapeHtml(l.status)}</span></td>
                <td class="py-3 pl-3 pr-5 text-right text-slate-400">${escapeHtml(l.time)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function syncToolNow(id) {
  const t = appState.tools.find(x => x.id === id);
  if (!t) return;
  t.eventsSynced += Math.floor(25 + Math.random() * 80);
  t.lastSync = 'Just now';
  t.logs.unshift({
    id: 'LOG-' + Date.now(),
    event: 'manual_telemetry_sync',
    latency: Math.floor(32 + Math.random() * 55) + 'ms',
    status: '200 OK',
    time: 'Just now'
  });
  saveState();
  renderCurrentView();
  showToast(`${t.name} synced cleanly (200 OK).`, 'success');
}

function toggleToolStatus(id) {
  const t = appState.tools.find(x => x.id === id);
  if (!t) return;
  t.status = t.status === 'Active' ? 'Paused' : 'Active';
  saveState();
  renderSidebarTools();
  renderCurrentView();
  showToast(`${t.name} status set to ${t.status}.`, 'info');
}

function removeTool(id) {
  appState.tools = appState.tools.filter(x => x.id !== id);
  appState.activeToolId = appState.tools[0]?.id || null;
  if (!appState.activeToolId) appState.activeView = 'dashboard';
  saveState();
  updateActiveNavHighlight();
  renderCurrentView();
  showToast('Tool integration disconnected.', 'success');
}

function openAddToolModal() {
  openModal(`
    <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
      <h3 class="font-display font-bold text-base text-slate-900">Add New Tool Integration</h3>
      <button onclick="closeModal()" class="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100"><i data-lucide="x" class="w-4 h-4"></i></button>
    </div>
    <form onsubmit="saveNewTool(event)" class="p-6 space-y-3.5">
      <div class="grid grid-cols-3 gap-3">
        <div class="col-span-2">
          <label class="block text-xs font-semibold text-slate-700 mb-1">Tool Name *</label>
          <input name="name" required placeholder="e.g. HubSpot CRM" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-brand-500" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Badge Code *</label>
          <input name="badgeText" required maxlength="2" placeholder="HS" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs uppercase outline-none" />
        </div>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Category</label>
          <input name="category" value="Marketing & CRM" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Brand Color</label>
          <input name="badgeBg" type="color" value="#F59E0B" class="w-full h-[34px] p-1 rounded-xl border border-slate-200 cursor-pointer" />
        </div>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
        <button type="submit" class="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold">Install Tool</button>
      </div>
    </form>
  `);
}

function saveNewTool(event) {
  event.preventDefault();
  const f = event.target;
  const id = 'tool-' + Date.now();
  appState.tools.push({
    id,
    name: f.name.value.trim(),
    badgeText: f.badgeText.value.trim().toUpperCase() || 'TL',
    badgeBg: f.badgeBg.value || '#4F46E5',
    category: f.category.value.trim() || 'Integration',
    status: 'Active',
    eventsSynced: 120,
    lastSync: 'Just now',
    endpoint: `https://api.heroes.io/webhooks/${id}`,
    logs: [{ id: 'LOG-INIT', event: 'integration_connected', latency: '29ms', status: '200 OK', time: 'Just now' }]
  });
  saveState();
  closeModal();
  navigateToTool(id);
  showToast('New tool added to sidebar!', 'success');
}

