'use strict';

/* =====================================================================
   2. DEFAULT SEED DATA (1:1 Screenshot Alignment + Rich Sub-Views)
===================================================================== */
function getDefaultState() {
  return {
    activeView: 'dashboard',
    activeToolId: 'ga',
    period: 'month',
    revenueMode: 'yearly',
    selectedBarIndex: 6, // July highlighted just like screenshot
    chartMonthFilter: null,
    visibleSeries: { revenue: true, expenses: true, refunds: true },
    sidebarGroups: { mainMenu: true, tools: true },
    activeMessageId: 'msg-1',
    // Table states per view
    tableControls: {
      dashboard: { search: '', category: 'All', status: 'All', sortCol: 'dateSort', sortDir: 'desc', page: 1, pageSize: 5, selected: [] },
      orders: { search: '', category: 'All', status: 'All', sortCol: 'dateSort', sortDir: 'desc', page: 1, pageSize: 8, selected: [] },
      products: { search: '', category: 'All', status: 'All', sortCol: 'stock', sortDir: 'desc', page: 1, pageSize: 6, selected: [] },
      marketplace: { search: '', category: 'All', status: 'All', sortCol: 'revenue', sortDir: 'desc', page: 1, pageSize: 6, selected: [] },
      analytics: { search: '', category: 'All', status: 'All', sortCol: 'revenue', sortDir: 'desc', page: 1, pageSize: 6, selected: [] }
    },
    orders: [
      {
        id: '564784', date: '5 Feb 2026', dateSort: '2026-02-05', month: 'Feb',
        customer: 'James Anderson', email: 'james.anderson@mail.com',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
        category: 'Shoes, Shirt, Sneakers', primaryCat: 'Shoes', status: 'Pending', items: 3, total: 1955.00,
        channel: 'Shopify', payment: 'Visa •• 4242', address: '412 Mercer St, New York, NY', notes: 'Priority express shipping requested.'
      },
      {
        id: '564785', date: '2 Feb 2026', dateSort: '2026-02-02', month: 'Feb',
        customer: 'Noah James Smith', email: 'noah.smith@mail.com',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80',
        category: 'Sneakers, T-shirt', primaryCat: 'Shoes', status: 'Completed', items: 2, total: 967.00,
        channel: 'Amazon', payment: 'Mastercard •• 8821', address: '890 Sunset Blvd, Los Angeles, CA', notes: 'Delivered & signed at front desk.'
      },
      {
        id: '564786', date: '18 Jul 2026', dateSort: '2026-07-18', month: 'Jul',
        customer: 'Sophia Martinez', email: 'sophia.m@studio.co',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
        category: 'Jacket, Sneakers', primaryCat: 'Apparel', status: 'Completed', items: 4, total: 2840.00,
        channel: 'Shopify', payment: 'Apple Pay', address: '1240 Market St, San Francisco, CA', notes: 'VIP repeat customer — included gift voucher.'
      },
      {
        id: '564787', date: '14 Jul 2026', dateSort: '2026-07-14', month: 'Jul',
        customer: 'Liam O’Connor', email: 'liam.oc@techcorp.io',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&q=80',
        category: 'Smartwatch, Earbuds', primaryCat: 'Electronics', status: 'Processing', items: 2, total: 1420.00,
        channel: 'TikTok Shop', payment: 'PayPal', address: '77 Wabash Ave, Chicago, IL', notes: 'Awaiting warehouse quality scan.'
      },
      {
        id: '564788', date: '29 Jun 2026', dateSort: '2026-06-29', month: 'Jun',
        customer: 'Elena Rostova', email: 'elena.r@designhub.co',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
        category: 'Leather Bag, Belt', primaryCat: 'Accessories', status: 'Completed', items: 2, total: 1185.00,
        channel: 'Etsy', payment: 'Stripe Link', address: '520 Congress Ave, Austin, TX', notes: 'Custom monogram engraving verified.'
      },
      {
        id: '564789', date: '21 May 2026', dateSort: '2026-05-21', month: 'May',
        customer: 'Marcus Chen', email: 'm.chen@venture.io',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
        category: 'Running Shoes, Hoodie', primaryCat: 'Shoes', status: 'Pending', items: 3, total: 1640.00,
        channel: 'Shopify', payment: 'Amex •• 1004', address: '300 Pike St, Seattle, WA', notes: 'Address verification pending.'
      },
      {
        id: '564790', date: '11 Apr 2026', dateSort: '2026-04-11', month: 'Apr',
        customer: 'Chloe Bennett', email: 'chloe.b@creative.net',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80',
        category: 'Denim Shirt, Cap', primaryCat: 'Apparel', status: 'Completed', items: 5, total: 2190.00,
        channel: 'Amazon', payment: 'Visa •• 7731', address: '188 Boylston St, Boston, MA', notes: 'Bulk boutique order.'
      },
      {
        id: '564791', date: '08 Mar 2026', dateSort: '2026-03-08', month: 'Mar',
        customer: 'Daniel Brooks', email: 'dbrooks@agency.co',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80',
        category: 'Headphones, Charger', primaryCat: 'Electronics', status: 'Cancelled', items: 2, total: 780.00,
        channel: 'Shopify', payment: 'Mastercard •• 3390', address: '601 Brickell Key, Miami, FL', notes: 'Customer requested size/color swap.'
      },
      {
        id: '564792', date: '19 Jan 2026', dateSort: '2026-01-19', month: 'Jan',
        customer: 'Aisha Patel', email: 'aisha.patel@cloud.io',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
        category: 'Sneakers, Backpack', primaryCat: 'Accessories', status: 'Completed', items: 2, total: 1325.00,
        channel: 'Shopify', payment: 'Apple Pay', address: '950 Peachtree St, Atlanta, GA', notes: 'Standard 2-day courier.'
      },
      {
        id: '564793', date: '12 Aug 2026', dateSort: '2026-08-12', month: 'Aug',
        customer: 'Oliver Grant', email: 'oliver.g@nordic.se',
        avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80',
        category: 'Trail Sneakers, Socks', primaryCat: 'Shoes', status: 'Completed', items: 4, total: 1790.00,
        channel: 'Amazon', payment: 'Visa •• 5519', address: '220 16th St, Denver, CO', notes: 'Delivered ahead of schedule.'
      },
      {
        id: '564794', date: '04 Jul 2026', dateSort: '2026-07-04', month: 'Jul',
        customer: 'Hannah Kim', email: 'hannah.kim@pulse.kr',
        avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=120&q=80',
        category: 'Linen Blazer, Tote', primaryCat: 'Apparel', status: 'Processing', items: 3, total: 2450.00,
        channel: 'TikTok Shop', payment: 'Stripe Link', address: '1500 Broadway, Nashville, TN', notes: 'Gift wrap applied.'
      },
      {
        id: '564795', date: '16 Sep 2026', dateSort: '2026-09-16', month: 'Sep',
        customer: 'Ethan Wright', email: 'ethan.w@summit.org',
        avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&q=80',
        category: 'Smart Ring, Watch Strap', primaryCat: 'Electronics', status: 'Completed', items: 2, total: 1560.00,
        channel: 'Shopify', payment: 'Visa •• 9912', address: '810 SW 5th Ave, Portland, OR', notes: 'Warranty registered automatically.'
      }
    ],
    products: [
      {
        id: 'PRD-101', sku: 'HR-SNK-01', name: 'AeroPulse Runner Pro', category: 'Shoes',
        price: 189.00, stock: 142, sales: 418, status: 'In Stock',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=180&q=80'
      },
      {
        id: 'PRD-102', sku: 'HR-APP-04', name: 'Merino Essential Overshirt', category: 'Apparel',
        price: 124.00, stock: 68, sales: 312, status: 'In Stock',
        image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=180&q=80'
      },
      {
        id: 'PRD-103', sku: 'HR-ELC-09', name: 'Velo ANC Studio Headphones', category: 'Electronics',
        price: 349.00, stock: 14, sales: 274, status: 'Low Stock',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=180&q=80'
      },
      {
        id: 'PRD-104', sku: 'HR-ACC-12', name: 'Nomad Full-Grain Leather Tote', category: 'Accessories',
        price: 265.00, stock: 51, sales: 195, status: 'In Stock',
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=180&q=80'
      },
      {
        id: 'PRD-105', sku: 'HR-SNK-07', name: 'CloudStride Low Sneakers', category: 'Shoes',
        price: 155.00, stock: 0, sales: 520, status: 'Out of Stock',
        image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=180&q=80'
      },
      {
        id: 'PRD-106', sku: 'HR-ELC-15', name: 'Chronos Titanium Smartwatch', category: 'Electronics',
        price: 420.00, stock: 29, sales: 164, status: 'In Stock',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=180&q=80'
      },
      {
        id: 'PRD-107', sku: 'HR-APP-19', name: 'Urban Tech Fleece Hoodie', category: 'Apparel',
        price: 112.00, stock: 88, sales: 389, status: 'In Stock',
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=180&q=80'
      }
    ],
    messages: [
      {
        id: 'msg-1', sender: 'James Anderson', email: 'james.anderson@mail.com',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
        subject: 'Express shipping confirmation for #564784',
        time: '2m ago', unread: true, tag: 'Order Inquiry',
        thread: [
          { from: 'customer', text: 'Hi Anik, I just placed order #564784 for 3 items. Can you confirm it ships via express courier today?', time: '10:24 AM' },
          { from: 'me', text: 'Hi James! Checking with our New York fulfillment hub right now — your package is already in the express queue.', time: '10:26 AM' },
          { from: 'customer', text: 'Awesome, appreciate the super fast response! Could you send the tracking link once scanned?', time: '10:28 AM' }
        ]
      },
      {
        id: 'msg-2', sender: 'Sophia Martinez', email: 'sophia.m@studio.co',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
        subject: 'VIP wholesale restock on AeroPulse Runner',
        time: '18m ago', unread: true, tag: 'VIP Client',
        thread: [
          { from: 'customer', text: 'Hello Heroes team! Our boutique customers loved the AeroPulse Runner Pro. Can we reserve 25 pairs for next week?', time: '10:05 AM' }
        ]
      },
      {
        id: 'msg-3', sender: 'Liam O’Connor', email: 'liam.oc@techcorp.io',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&q=80',
        subject: 'Invoice PDF request for #564787',
        time: '1h ago', unread: true, tag: 'Billing',
        thread: [
          { from: 'customer', text: 'Hey team, could we get a VAT-itemized PDF invoice for order #564787 for our finance department?', time: '9:14 AM' }
        ]
      },
      {
        id: 'msg-4', sender: 'Elena Rostova', email: 'elena.r@designhub.co',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
        subject: 'Thank you for the custom leather monogram!',
        time: '3h ago', unread: false, tag: 'Feedback',
        thread: [
          { from: 'customer', text: 'The Nomad Leather Tote arrived today and the monogram stitching is flawless. Left a 5-star review!', time: '7:40 AM' },
          { from: 'me', text: 'Thank you so much Elena! We thrilled you love it.', time: '8:02 AM' }
        ]
      },
      {
        id: 'msg-5', sender: 'Marcus Chen', email: 'm.chen@venture.io',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
        subject: 'Update delivery apartment number',
        time: 'Yesterday', unread: true, tag: 'Support',
        thread: [
          { from: 'customer', text: 'Quick update on order #564789 — please add Suite 14B to the Seattle shipping label.', time: 'Yesterday' }
        ]
      }
    ],
    marketplaces: [
      { id: 'MKT-01', channel: 'Shopify Flagship', region: 'Global', listings: 248, orders: 1420, revenue: 312400, conversion: 4.8, status: 'Connected', sync: '2 mins ago' },
      { id: 'MKT-02', channel: 'Amazon Prime Store', region: 'North America', listings: 184, orders: 890, revenue: 198600, conversion: 3.9, status: 'Connected', sync: '5 mins ago' },
      { id: 'MKT-03', channel: 'TikTok Shop Live', region: 'US & SEA', listings: 96, orders: 615, revenue: 104200, conversion: 5.4, status: 'Connected', sync: 'Just now' },
      { id: 'MKT-04', channel: 'Etsy Artisan Hub', region: 'EU & UK', listings: 72, orders: 210, revenue: 46800, conversion: 3.2, status: 'Syncing', sync: '14 mins ago' },
      { id: 'MKT-05', channel: 'Zalora Boutique', region: 'APAC', listings: 54, orders: 118, revenue: 23600, conversion: 2.7, status: 'Paused', sync: '2 days ago' }
    ],
    campaigns: [
      { id: 'CMP-01', name: 'Summer Drop Retargeting', channel: 'Meta Ads', spend: 12400, revenue: 78200, roas: 6.3, clicks: 42800, status: 'Active' },
      { id: 'CMP-02', name: 'High-Intent Search Brand', channel: 'Google Ads', spend: 9800, revenue: 64100, roas: 6.5, clicks: 29450, status: 'Active' },
      { id: 'CMP-03', name: 'Creator Unboxing Wave 3', channel: 'TikTok', spend: 7500, revenue: 41900, roas: 5.6, clicks: 68120, status: 'Active' },
      { id: 'CMP-04', name: 'VIP Early Access Email', channel: 'Klaviyo', spend: 1200, revenue: 28400, roas: 23.7, clicks: 11200, status: 'Completed' },
      { id: 'CMP-05', name: 'Q2 Footwear Lookalike', channel: 'Pinterest', spend: 4600, revenue: 15200, roas: 3.3, clicks: 19400, status: 'Paused' }
    ],
    tools: [
      {
        id: 'ga', name: 'Google Analytics', badgeText: 'GA', badgeBg: '#4F46E5', icon: 'bar-chart-2',
        category: 'Web Telemetry', status: 'Active', eventsSynced: 148920, lastSync: '2 mins ago',
        endpoint: 'https://analytics.heroes.io/v4/stream',
        logs: [
          { id: 'LOG-1', event: 'purchase_completed', latency: '42ms', status: '200 OK', time: '10:31 AM' },
          { id: 'LOG-2', event: 'checkout_initiated', latency: '38ms', status: '200 OK', time: '10:28 AM' },
          { id: 'LOG-3', event: 'product_impression_batch', latency: '64ms', status: '200 OK', time: '10:22 AM' }
        ]
      },
      {
        id: 'pipedrive', name: 'Pipedrive', badgeText: 'P', badgeBg: '#16A34A', icon: 'briefcase',
        category: 'Sales CRM', status: 'Active', eventsSynced: 18420, lastSync: '6 mins ago',
        endpoint: 'https://api.pipedrive.com/v1/heroes-sync',
        logs: [
          { id: 'LOG-4', event: 'deal_stage_won (#564786)', latency: '112ms', status: '200 OK', time: '10:15 AM' },
          { id: 'LOG-5', event: 'contact_enriched', latency: '95ms', status: '200 OK', time: '09:58 AM' }
        ]
      },
      {
        id: 'salesforce', name: 'Salesforce', badgeText: 'SF', badgeBg: '#0EA5E9', icon: 'cloud',
        category: 'Enterprise Cloud', status: 'Active', eventsSynced: 54110, lastSync: '11 mins ago',
        endpoint: 'https://heroes.my.salesforce.com/services/data',
        logs: [
          { id: 'LOG-6', event: 'account_revenue_rollup', latency: '148ms', status: '200 OK', time: '10:04 AM' },
          { id: 'LOG-7', event: 'order_invoice_sync', latency: '132ms', status: '200 OK', time: '09:41 AM' }
        ]
      }
    ],
    notifications: [
      { id: 'n1', title: 'New High-Value Order #564784', desc: 'James Anderson placed an order worth $1,955.00', time: '2m ago', read: false, type: 'order' },
      { id: 'n2', title: 'Low Stock Alert: Velo Headphones', desc: 'Only 14 units remaining in primary warehouse.', time: '24m ago', read: false, type: 'alert' },
      { id: 'n3', title: 'July Revenue Target Surpassed 70.8%', desc: 'Sales reached $495,200.00 toward $685,600.00 goal.', time: '1h ago', read: false, type: 'success' },
      { id: 'n4', title: 'Salesforce Sync Completed', desc: '1,240 customer records reconciled cleanly.', time: '3h ago', read: true, type: 'info' }
    ]
  };
}

/* =====================================================================
   3. STATE MANAGEMENT & PERSISTENCE (Try/Catch Defensive Storage)
===================================================================== */
let appState = loadState();
const chartInstances = {};

function loadState() {
  const defaults = getDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.orders)) {
      return defaults;
    }
    return {
      ...defaults,
      ...parsed,
      visibleSeries: { ...defaults.visibleSeries, ...(parsed.visibleSeries || {}) },
      sidebarGroups: { ...defaults.sidebarGroups, ...(parsed.sidebarGroups || {}) },
      tableControls: {
        dashboard: { ...defaults.tableControls.dashboard, ...(parsed.tableControls?.dashboard || {}), selected: [] },
        orders: { ...defaults.tableControls.orders, ...(parsed.tableControls?.orders || {}), selected: [] },
        products: { ...defaults.tableControls.products, ...(parsed.tableControls?.products || {}), selected: [] },
        marketplace: { ...defaults.tableControls.marketplace, ...(parsed.tableControls?.marketplace || {}), selected: [] },
        analytics: { ...defaults.tableControls.analytics, ...(parsed.tableControls?.analytics || {}), selected: [] }
      }
    };
  } catch (err) {
    return defaults;
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (err) {
    // Ignore storage quota errors gracefully
  }
}

/* =====================================================================
   4. CHART LIFECYCLE MANAGER (Zero "Canvas already in use" Guarantee)
===================================================================== */
function destroyChart(key) {
  if (chartInstances[key]) {
    try {
      chartInstances[key].destroy();
    } catch (e) {}
    delete chartInstances[key];
  }
}

function destroyAllCharts() {
  Object.keys(chartInstances).forEach(destroyChart);
}

/* =====================================================================
   5. DYNAMIC KPI & CHART DATA COMPUTATION (Live Synced with CRUD)
===================================================================== */
function getPeriodMultiplier() {
  const map = { week: 0.28, month: 1, quarter: 2.75, year: 11.4 };
  return map[appState.period] || 1;
}

function computeDashboardMetrics() {
  const defaultOrderSum = getDefaultState().orders.reduce((s, o) => s + Number(o.total || 0), 0);
  const currentOrderSum = appState.orders.reduce((s, o) => s + Number(o.total || 0), 0);
  const deltaRevenue = currentOrderSum - defaultOrderSum;
  const orderCountDelta = appState.orders.length - getDefaultState().orders.length;
  const mult = getPeriodMultiplier();

  // Base figures match screenshot 1:1 on initial load, then shift dynamically on CRUD & Period change!
  const totalOrdersValue = Math.max(0, (2650.00 + orderCountDelta * 125 + deltaRevenue * 0.08) * mult);
  const totalCustomersValue = Math.max(0, (1480.00 + orderCountDelta * 45) * mult);
  const totalRevenueValue = Math.max(0, (685600.00 + deltaRevenue) * mult);
  const returningBuyersValue = Math.max(0, (945.00 + appState.orders.filter(o => o.status === 'Completed').length * 12 - 84) * mult);

  const salesTarget = Math.max(100000, 685600.00 * mult);
  const completedBonus = (appState.orders.filter(o => o.status === 'Completed').reduce((s, o) => s + o.total, 0) - 12257);
  const currentSales = Math.max(0, Math.min(salesTarget * 1.15, (495200.00 + completedBonus) * mult));
  const salesGrowthPct = Math.min(100, Math.max(5, Number(((currentSales / salesTarget) * 98.05).toFixed(1))));

  return {
    totalOrdersValue,
    totalCustomersValue,
    totalRevenueValue,
    returningBuyersValue,
    currentSales,
    salesTarget,
    salesGrowthPct
  };
}

function getRevenueChartData() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const baseRevenueYearly = [26400, 21200, 32600, 23800, 24100, 18900, 25245, 25900, 16800, 24200, 19400, 32100];
  const baseRevenueMonthly = [19200, 24800, 21500, 28400, 26100, 22300, 31480, 27900, 23400, 29100, 26800, 34200];

  const baseRev = appState.revenueMode === 'yearly' ? [...baseRevenueYearly] : [...baseRevenueMonthly];

  // Reflect live CRUD orders into corresponding month bars!
  const defaultMonthSums = {};
  getDefaultState().orders.forEach(o => {
    defaultMonthSums[o.month] = (defaultMonthSums[o.month] || 0) + Number(o.total || 0);
  });
  const currentMonthSums = {};
  appState.orders.forEach(o => {
    currentMonthSums[o.month] = (currentMonthSums[o.month] || 0) + Number(o.total || 0);
  });

  const mult = getPeriodMultiplier();
  const revenue = months.map((m, i) => {
    const diff = (currentMonthSums[m] || 0) - (defaultMonthSums[m] || 0);
    return Math.max(2000, Math.round((baseRev[i] + diff) * (mult === 1 ? 1 : Math.sqrt(mult))));
  });

  const expenses = revenue.map(v => Math.round(v * 0.44));
  const refunds = revenue.map(v => Math.round(v * 0.09));

  return { labels: months, revenue, expenses, refunds };
}

