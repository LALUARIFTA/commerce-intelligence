'use strict';

/* =====================================================================
   17. VIEW 3: MESSAGES & AI INBOX WORKSPACE (Full CRUD + AI Smart Reply)
===================================================================== */
function renderMessagesView(container) {
  const activeMsg = appState.messages.find(m => m.id === appState.activeMessageId) || appState.messages[0];
  if (activeMsg) appState.activeMessageId = activeMsg.id;

  container.innerHTML = `
    <section class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-up">
      <div>
        <div class="text-[11px] font-medium text-slate-400 mb-0.5">Main Menu / <span class="text-brand-600">Message</span></div>
        <h1 class="font-display font-bold text-2xl text-slate-900">Customer Inbox</h1>
      </div>
      <button onclick="openComposeMessageModal()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-xs self-start">
        <i data-lucide="square-pen" class="w-3.5 h-3.5"></i> Compose Message
      </button>
    </section>

    <section class="bg-white rounded-2xl border border-[#ECEEF3] shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[540px] animate-fade-up stagger-1">
      <!-- Left Conversations List -->
      <div class="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-100 flex flex-col">
        <div class="p-3.5 border-b border-slate-100">
          <div class="relative">
            <i data-lucide="search" class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"></i>
            <input id="msgFilterInput" oninput="filterMessageList(this.value)" type="text" placeholder="Filter conversations..." class="w-full bg-[#F6F7FB] rounded-xl pl-8 pr-3 py-2 text-xs outline-none focus:ring-2 focus:ring-brand-500/15" />
          </div>
        </div>
        <div id="msgListBody" class="divide-y divide-slate-100 overflow-y-auto max-h-[480px]">
          ${appState.messages.map(m => `
            <button onclick="selectMessageThread('${escapeHtml(m.id)}')" data-msg-search="${escapeHtml((m.sender + ' ' + m.subject).toLowerCase())}" class="msg-row w-full p-3.5 flex items-start gap-3 text-left transition-colors ${activeMsg?.id === m.id ? 'bg-brand-50/70' : 'hover:bg-slate-50'}">
              <div class="relative shrink-0">
                <img src="${escapeHtml(m.avatar)}" onerror="handleImgError(this,'${escapeHtml(m.sender)}')" class="w-10 h-10 rounded-full object-cover border border-slate-200" />
                ${m.unread ? '<span class="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-brand-600 ring-2 ring-white"></span>' : ''}
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between gap-2">
                  <p class="text-xs font-bold text-slate-900 truncate">${escapeHtml(m.sender)}</p>
                  <span class="text-[10.5px] text-slate-400 shrink-0">${escapeHtml(m.time)}</span>
                </div>
                <p class="text-xs font-medium text-slate-700 truncate mt-0.5">${escapeHtml(m.subject)}</p>
                <span class="inline-block mt-1.5 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-600">${escapeHtml(m.tag)}</span>
              </div>
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Right Active Chat Thread -->
      <div class="lg:col-span-8 flex flex-col bg-[#FAFBFD]">
        ${activeMsg ? `
          <div class="px-5 py-4 bg-white border-b border-slate-100 flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <img src="${escapeHtml(activeMsg.avatar)}" onerror="handleImgError(this,'${escapeHtml(activeMsg.sender)}')" class="w-10 h-10 rounded-full object-cover" />
              <div class="truncate">
                <p class="text-sm font-bold text-slate-900 truncate">${escapeHtml(activeMsg.sender)}</p>
                <p class="text-xs text-slate-500 truncate">${escapeHtml(activeMsg.subject)}</p>
              </div>
            </div>
            <div class="flex items-center gap-1.5">
              <button onclick="toggleMessageUnread('${escapeHtml(activeMsg.id)}')" data-tooltip="Toggle Unread" class="p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-brand-600 hover:bg-brand-50">
                <i data-lucide="${activeMsg.unread ? 'mail-open' : 'mail'}" class="w-4 h-4"></i>
              </button>
              <button onclick="deleteMessageThread('${escapeHtml(activeMsg.id)}')" data-tooltip="Delete Thread" class="p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-rose-600 hover:bg-rose-50">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
              </button>
            </div>
          </div>

          <div class="flex-1 p-5 space-y-3.5 overflow-y-auto max-h-[360px]">
            ${activeMsg.thread.map(t => `
              <div class="flex ${t.from === 'me' ? 'justify-end' : 'justify-start'}">
                <div class="max-w-[80%] rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-xs ${
                  t.from === 'me'
                    ? 'bg-brand-600 text-white rounded-br-sm'
                    : 'bg-white border border-slate-200/80 text-slate-700 rounded-bl-sm'
                }">
                  <p>${escapeHtml(t.text)}</p>
                  <p class="text-[10px] mt-1.5 ${t.from === 'me' ? 'text-brand-200' : 'text-slate-400'}">${escapeHtml(t.time)}</p>
                </div>
              </div>
            `).join('')}
          </div>

          <form onsubmit="sendMessageReply(event, '${escapeHtml(activeMsg.id)}')" class="p-4 bg-white border-t border-slate-100 space-y-2.5">
            <div class="flex items-center gap-2">
              <button type="button" onclick="fillAiSmartReply('${escapeHtml(activeMsg.id)}')" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand-50 text-brand-700 hover:bg-brand-100 text-[11px] font-semibold transition-colors">
                <i data-lucide="sparkles" class="w-3 h-3"></i> Insert AI Smart Reply
              </button>
            </div>
            <div class="flex items-center gap-2">
              <input id="replyInput" type="text" placeholder="Type your reply to ${escapeHtml(activeMsg.sender)}..." class="flex-1 bg-[#F6F7FB] focus:bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:border-brand-400" />
              <button type="submit" class="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs">
                <span>Send</span>
                <i data-lucide="send" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </form>
        ` : `
          <div class="flex-1 flex flex-col items-center justify-center p-10 text-center">
            <i data-lucide="message-square" class="w-10 h-10 text-slate-300 mb-2"></i>
            <p class="text-sm font-semibold text-slate-700">No conversation selected</p>
          </div>
        `}
      </div>
    </section>
  `;
}

function filterMessageList(val) {
  const q = (val || '').toLowerCase();
  document.querySelectorAll('.msg-row').forEach(btn => {
    btn.classList.toggle('hidden', !btn.dataset.msgSearch.includes(q));
  });
}

function selectMessageThread(id) {
  appState.activeMessageId = id;
  const msg = appState.messages.find(m => m.id === id);
  if (msg) msg.unread = false;
  saveState();
  renderCurrentView();
}

function toggleMessageUnread(id) {
  const msg = appState.messages.find(m => m.id === id);
  if (msg) {
    msg.unread = !msg.unread;
    saveState();
    renderCurrentView();
  }
}

function fillAiSmartReply(id) {
  const msg = appState.messages.find(m => m.id === id);
  const input = document.getElementById('replyInput');
  if (!msg || !input) return;
  input.value = `Hi ${msg.sender.split(' ')[0]}, thanks for reaching out to Heroes! Your request regarding "${msg.subject}" has been prioritized and our fulfillment lead will send tracking confirmation within 15 minutes.`;
  input.focus();
  showToast('Heroes AI drafted a tailored reply.', 'info');
}

function sendMessageReply(event, id) {
  event.preventDefault();
  const input = document.getElementById('replyInput');
  const text = (input?.value || '').trim();
  if (!text) return;
  const msg = appState.messages.find(m => m.id === id);
  if (msg) {
    msg.thread.push({ from: 'me', text, time: 'Just now' });
    msg.time = 'Just now';
    msg.unread = false;
    saveState();
    renderCurrentView();
    showToast('Reply sent!', 'success');
  }
}

function deleteMessageThread(id) {
  appState.messages = appState.messages.filter(m => m.id !== id);
  appState.activeMessageId = appState.messages[0]?.id || null;
  saveState();
  renderCurrentView();
  showToast('Conversation deleted.', 'success');
}

function openComposeMessageModal() {
  openModal(`
    <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
      <h3 class="font-display font-bold text-base text-slate-900">New Customer Message</h3>
      <button onclick="closeModal()" class="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100"><i data-lucide="x" class="w-4 h-4"></i></button>
    </div>
    <form onsubmit="createNewMessage(event)" class="p-6 space-y-3.5">
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Recipient Name *</label>
        <input name="sender" required type="text" placeholder="e.g. Victoria Lane" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-brand-500" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Subject *</label>
        <input name="subject" required type="text" placeholder="Order follow-up or VIP offer" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-brand-500" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1">Message Body *</label>
        <textarea name="body" required rows="3" placeholder="Write your message..." class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-brand-500"></textarea>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
        <button type="submit" class="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold">Send Message</button>
      </div>
    </form>
  `);
}

function createNewMessage(event) {
  event.preventDefault();
  const f = event.target;
  const newId = 'msg-' + Date.now();
  appState.messages.unshift({
    id: newId,
    sender: f.sender.value.trim(),
    email: 'client@heroes.io',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80',
    subject: f.subject.value.trim(),
    time: 'Just now',
    unread: false,
    tag: 'Outbound',
    thread: [{ from: 'me', text: f.body.value.trim(), time: 'Just now' }]
  });
  appState.activeMessageId = newId;
  saveState();
  closeModal();
  renderCurrentView();
  showToast('Message sent and added to Inbox.', 'success');
}

