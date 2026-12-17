# Artemon

**Win the engagement, prove the ROI, keep the client.** Artemon is a workspace for financial consultants: build a proposal in 3 steps, give every client a live dashboard, and track whether your projections came true.

![CI](https://github.com/myblackguard/artemon/actions/workflows/ci.yml/badge.svg) ![React 18](https://img.shields.io/badge/React-18-61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6) ![Tailwind](https://img.shields.io/badge/Tailwind-3-38BDF8) ![License: MIT](https://img.shields.io/badge/License-MIT-green)

### [▶ Try the live demo: artemon.vercel.app](https://artemon.vercel.app)

[![Artemon dashboard](https://screenshot2.lovable.dev/bf36fb88-9b89-4185-aae3-4e414a2566cf/id-preview-f8e6a44a--2165b566-042d-48b1-b01a-e2a76f5c0c95.lovable.app-1777051121225.png)](https://artemon.vercel.app)

## Who it's for

You run a financial advisory or fractional-CFO practice. You lose hours on three jobs:

- writing proposals from scratch for every prospect
- building monthly client reports by hand
- proving, with numbers, that your advice paid off

Artemon puts all three in one place.

## What it does

| Screen | Route | What you get |
|---|---|---|
| **Dashboard** | `/` | Revenue, active clients, open proposals and average ROI delivered, plus a revenue trend and your latest proposals |
| **Proposal Builder** | `/proposals/new` | 3 steps: client intake → analysis → a finished proposal with scope, deliverables, timeline, 3 pricing tiers and projected ROI |
| **Proposals** | `/proposals` | Every proposal with tier, value and status (Draft, Sent, Accepted). Search by client or title |
| **Clients** | `/clients` | Client cards with industry, revenue and proposal count. Search by name |
| **Client Dashboard** | `/clients/:id` | One client's KPIs, revenue vs. expenses chart, and a plain-English summary: what changed, why, what to do next |
| **Reports** | `/reports` | Monthly, quarterly and annual reports per client |
| **Insight Loop** | `/insights` | Projected vs. actual results, ROI by client, and suggestions such as "you underpriced similar projects by 18%" |
| **Settings** | `/settings` | Profile and notification preferences |

### The Insight Loop

Most advisors promise ROI and never check it. Artemon plots every projection against what happened, then feeds the gap back into your next proposal. Over time your estimates get sharper and your pitch gets harder to argue with.

## Project status: interactive prototype

What works today:

- every screen, chart and navigation path
- the full 3-step proposal flow, including your typed client name on the final proposal
- search on Proposals and Clients
- a collapsible sidebar (press `Ctrl/Cmd + B`) and a mobile layout

What's simulated:

- **All data is sample data**, hard-coded in each page file.
- **The "AI Analysis" step is a 2-second placeholder** that shows fixed findings. No AI model is called yet.
- Export PDF, Send to Client, Share, Add Client and Save Changes are buttons only.

See [Make it production-ready](#make-it-production-ready) for the path to a live product.

## Quick start

You need [Node.js 18+](https://nodejs.org).

```bash
git clone https://github.com/myblackguard/artemon.git
cd artemon
npm install
npm run dev
```

Open http://localhost:8080.

## Try it in 2 minutes

1. Click **New Proposal** in the top bar.
2. Type a business name, pick an industry and revenue range, and tap 2-3 challenges.
3. Click **Continue**, then **Run Analysis**.
4. Click **Generate Proposal**. Your client's name now heads a full proposal with pricing tiers and projected ROI.
5. Open **Clients**, then click **Acme Corp** to see a client dashboard.
6. Open **Insights** to see projections vs. reality.

## Deploy

Artemon builds to static files in `dist/`, so any static host works. The app uses client-side routing, so the host must send unknown paths to `index.html`. This repo already includes the config for the two most common hosts.

### Vercel (recommended)

The [live demo](https://artemon.vercel.app) runs on Vercel's free Hobby plan.

1. Push this repo to your GitHub account (or fork it).
2. In Vercel, click **Add New → Project** and import the repo.
3. Vercel detects Vite. Keep the defaults: build `npm run build`, output `dist`.
4. Click **Deploy**. `vercel.json` handles the route rewrites.

Or from the terminal: `npx vercel`.

### Netlify

1. Click **Add new site → Import an existing project** and pick the repo.
2. Build command `npm run build`, publish directory `dist`.
3. Deploy. `public/_redirects` handles the route rewrites.

### Any other static host

```bash
npm run build
```

Upload `dist/` to Cloudflare Pages, GitHub Pages, S3 or your own server. Add a rule that serves `index.html` for every path, or deep links like `/clients/1` will 404 on refresh.

No environment variables are needed for the prototype.

## Make it your own

All sample data sits at the top of each page file. Swap it for your own numbers or an API call.

| Change this | In this file |
|---|---|
| KPIs, revenue trend, recent proposals | `src/pages/Dashboard.tsx` |
| Proposal list | `src/pages/Proposals.tsx` |
| Intake options, findings, pricing tiers | `src/pages/ProposalBuilder.tsx` |
| Client list | `src/pages/Clients.tsx` |
| Client KPIs, chart, summaries | `src/pages/ClientDashboard.tsx` |
| Reports | `src/pages/Reports.tsx` |
| Projections, benchmarks, suggestions | `src/pages/Insights.tsx` |
| Brand colors | CSS variables in `src/index.css` (`--primary` is the blue) |
| Logo and name | `src/components/AppSidebar.tsx`, `public/favicon.svg`, `index.html` |

## Make it production-ready

1. **Database and login.** Add [Supabase](https://supabase.com) for auth plus `clients`, `proposals`, `reports` and `projections` tables. Fetch with `@tanstack/react-query`, which is already installed and wired up in `App.tsx`.
2. **Real AI analysis.** Replace `handleAnalyze` in `ProposalBuilder.tsx` with a call to a server function (a Supabase Edge Function, for example) that sends the intake form to an LLM and returns findings and focus areas. Keep the API key on the server, never in the browser.
3. **Insight Loop data.** Store each proposal's projected ROI, then record actual results monthly. The Insights page already expects `projected` and `actual` pairs.
4. **PDF export and sending.** Render the proposal preview to PDF and email it through a service such as Resend.
5. **Code splitting.** Lazy-load pages with `React.lazy` to shrink the main bundle.

## Tech stack

- **React 18 + TypeScript**, bundled with **Vite**
- **Tailwind CSS** with **shadcn/ui** components on **Radix UI**
- **Recharts** for charts, **lucide-react** for icons
- **React Router** for routing, **TanStack Query** ready for data fetching
- **Vitest + Testing Library** for tests, with GitHub Actions CI on every push

## Project structure

```
src/
  pages/          one file per screen, sample data at the top
  components/     layout: AppLayout, AppSidebar, TopBar, KpiCard
  components/ui/  shadcn/ui building blocks
  hooks/          useIsMobile, useToast
  test/           app tests and jsdom setup
public/           favicon, robots.txt, Netlify redirects
vercel.json       Vercel route rewrites
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server on port 8080 |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm test` | Run the test suite once |
| `npm run lint` | Lint the code |

## Built by

**Michael Burks Jr.** I build AI agents, Claude skills and operator dashboards for small businesses.
More work: [github.com/myblackguard](https://github.com/myblackguard)

Which would save you more hours this month: proposals that write themselves, or reports that do?

## License

MIT. See [LICENSE](LICENSE).
