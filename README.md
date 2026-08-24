# YusraBiz AI — Small Business Decision Assistant

A lightweight AI-powered dashboard that turns everyday sales, expense, and
inventory numbers into plain-language business insight — no analyst,
database, or account required.

## Design concept: "Ledger & Glass"

The UI blends two tactile surface languages on purpose:

- **Neumorphism** (soft-molded panels, dual-direction shadows) for the
  ledger surfaces — sales, expenses, inventory — the everyday bookkeeping.
- **Glassmorphism** (frosted, translucent panels) reserved for anything
  AI-generated — the insight card, the sidebar — so synthetic analysis
  always reads visually distinct from raw recorded data.

A thin animated **"ledger thread"** — a dashed gradient line running teal →
violet → amber — ties the three core metrics together on the dashboard,
echoing a stitched ledger seam.

Type system: **Sora** for display/headings, **Inter** for body copy, and
**JetBrains Mono** for all numeric/ledger figures, so every number in the
app reads like it came from a ledger, not a marketing page.

## Tech stack

- React 18 + Vite
- Plain CSS (design tokens in `src/styles/theme.css`, components in
  `src/styles/global.css`) — no UI framework, no Tailwind
- `localStorage` as the MVP's database — nothing leaves the browser
- Zero icon/animation dependencies — icons are hand-rolled inline SVG

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To build a production bundle:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── App.jsx                 # Page router (tab-based, no external router)
├── main.jsx                # Entry point
├── components/
│   ├── Sidebar.jsx
│   ├── Dashboard.jsx
│   ├── Sales.jsx
│   ├── Expenses.jsx
│   ├── Inventory.jsx
│   ├── AIInsights.jsx
│   ├── StatCard.jsx
│   ├── InsightPanel.jsx    # Glass "AI insight" component
│   └── Icons.jsx
├── utils/
│   ├── insightEngine.js    # Rule-based "AI" — plain-language analysis
│   ├── storage.js          # localStorage read/write helpers
│   └── sampleData.js       # Seed data shown on first load
└── styles/
    ├── theme.css            # Design tokens
    └── global.css           # Layout + component styles
```

## How the AI insight works

`src/utils/insightEngine.js` is a deterministic, explainable rules engine —
no external API key required, and nothing leaves the browser. It:

1. Compares this period's totals against the previous period for sales and
   expenses.
2. Flags the single best- and fastest-changing product/category.
3. Cross-checks inventory levels against reorder thresholds and average
   weekly demand.
4. Produces one narrative paragraph plus **one** suggestion — phrased as
   "consider," never as an instruction — so the tool assists the owner's
   decision rather than making it for them.

Swapping this for a live LLM call later only means replacing the body of
`buildInsightReport()` — every component that consumes it stays the same.

## MVP scope (Workshop 1)

- Dashboard
- Sales summary
- Expense summary
- Inventory alerts
- AI business insight

No authentication, no external database, and no sensitive health or
financial data — by design, to keep the build light and the AI workload low.
