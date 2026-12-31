# Heroes — Commerce Intelligence & Sales Dashboard

Dibuat oleh [Lalu Arif Trasna Ashari](https://github.com/LALUARIFTA) · [Portofolio](https://porto.laluarif.site/)

A responsive, dependency-light **SaaS analytics dashboard template** for commerce teams — orders, revenue insights, customers, products, marketplace integrations and AI tools in one clean interface. The layout, charts and icons work without a CDN. No build step: clone, open, done.

![Heroes dashboard preview](assets/img/preview.png)

## Live demo

> https://laluarifta.github.io/commerce-intelligence/

## Features

- **Dashboard** — KPI cards, cross-filterable revenue chart, sales-overview gauge and recent sales table
- **Orders** — full CRUD (add / edit / delete), inline status cycling, bulk select & status update, search, filters, sorting, pagination
- **Messages** — threaded inbox with unread state, AI smart-reply and compose
- **Products** — product catalog with add / edit / delete
- **Marketplace** — channel integrations with live status toggling
- **Analytics** — campaign performance and exportable reports
- **Tools** — pluggable tool connectors (Google Analytics, Pipedrive, Salesforce…) persisted locally
- **Responsive** — mobile drawer sidebar, adaptive grids and tables
- **Persistent** — all state saved to `localStorage`, reset to defaults anytime

## Tech stack

| Layer     | Choice |
|-----------|--------|
| Markup    | Semantic HTML5, single-page app shell |
| Styling   | Precompiled Tailwind CSS + layered custom CSS |
| Charts    | Chart.js 4 |
| Icons     | Lucide |
| Logic     | Vanilla ES2020+, `localStorage` persistence |
| Fonts     | Inter & Plus Jakarta Sans (Google Fonts) |

## Project structure

```
commerce-intelligence/
├── index.html                 # App shell (sidebar, topbar, workspace)
├── assets/
│   ├── vendor/                # Chart.js, Lucide and third-party licenses
│   ├── css/
│   │   ├── tailwind.css       # Generated utility styles
│   │   ├── theme.css          # Design tokens, base reset, animations
│   │   ├── layout.css         # Sidebar nav, KPI cards
│   │   └── components.css     # Tooltips, checkboxes
│   ├── js/
│   │   ├── config.js          # Tailwind theme tokens
│   │   ├── utils.js           # Formatting & DOM helpers
│   │   ├── data.js            # Seed data, state, persistence, metrics
│   │   ├── ui.js              # Toasts, modals, drawer, sidebar, notifications
│   │   ├── router.js          # View routing, search, navigation
│   │   ├── views/
│   │   │   ├── dashboard.js
│   │   │   ├── orders.js
│   │   │   ├── messages.js
│   │   │   ├── products.js
│   │   │   ├── marketplace.js
│   │   │   ├── analytics.js
│   │   │   └── tools.js
│   │   └── main.js            # Global modals, shortcuts, bootstrap
│   └── img/
│       ├── favicon.svg
│       └── preview.png
├── .gitignore
├── LICENSE
└── README.md
```

## Quick start

No build tools required.

```bash
git clone https://github.com/LALUARIFTA/commerce-intelligence.git
cd commerce-intelligence
# open index.html directly, or serve it:
npx serve .
```

Then browse to the printed URL (default `http://localhost:3000`). Google Fonts and sample photos use the network. If unavailable, the dashboard uses system fonts and initials.

## Customization

- **Brand colors & fonts** — edit `assets/js/config.js` (Tailwind theme) and the `:root` tokens in `assets/css/theme.css`.
- **Seed data** — `getDefaultState()` in `assets/js/data.js`; click **Reset Data Default** from the profile menu to reload it.
- **Add a view** — drop a `renderXView()` into `assets/js/views/`, register it in the `switch` inside `renderCurrentView()` (`assets/js/router.js`), then add a nav item in `index.html`.

> Data is stored client-side under the `localStorage` key `heroes_dashboard_state_v1`. Clear that key to force a factory reset.

If you change Tailwind tokens or introduce new utility classes, regenerate the stylesheet from the repository root and include it with your changes:

```bash
npx tailwindcss@3.4.17 -c assets/js/config.js -o assets/css/tailwind.css --minify
```

## License

[MIT](LICENSE). The local browser bundles come from `chart.js@4.4.1` (`dist/chart.umd.js`) and `lucide@0.460.0` (`dist/umd/lucide.min.js`). See [third-party licenses](assets/vendor/LICENSES.txt).
