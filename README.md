# SARGuardian

**AI-powered Earth intelligence platform that detects landslides, floods, and wildfires from orbit — hours before they become crises.**

---

## Mission

Traditional disaster monitoring relies on ground inspections, optical satellites, and reactive reporting. SARGuardian replaces that paradigm with all-weather, day-and-night synthetic aperture radar (SAR) combined with multi-model AI — delivering millimeter-precision ground deformation analysis at continental scale, continuously.

---

## Features

- **All-weather SAR Intelligence** — C-band radar penetrates cloud, smoke, and darkness where optical satellites fail
- **InSAR Displacement Mapping** — ±2mm ground deformation detection at 20m resolution via interferometric phase unwrapping
- **Multi-hazard Coverage** — Landslides, glacier collapse, floods, volcanic unrest, wildfires, and subsidence
- **Explainable AI Alerts** — Every alert includes feature attribution, confidence scores, and the satellite evidence chain
- **Sensor Fusion Engine** — Sentinel-1 SAR + Sentinel-2 optical + SRTM elevation + climate reanalysis fused into a unified risk score
- **Sub-6-hour Latency** — From satellite overpass to analyst-ready alert
- **Global Scale** — 150M km² monitored, 500+ active hazard zones tracked
- **API-first Architecture** — REST and streaming WebSocket endpoints for integration into existing EWS workflows

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript 5.9, Vite 6 |
| Styling | Tailwind CSS 4, tw-animate-css |
| Animation | Framer Motion 12 |
| Monorepo | pnpm workspaces |
| Backend | Node.js 24, Express 5 |
| Database | PostgreSQL + Drizzle ORM |
| Validation | Zod v4, drizzle-zod |
| API Codegen | Orval (OpenAPI → React Query + Zod) |
| Build | esbuild (server), Vite (frontend) |
| Deploy | Vercel (frontend), configurable for backend |

---

## Repository Structure

```
sarguardian/
├── artifacts/
│   ├── sarguardian/          # Landing page SPA (React + Vite)
│   │   ├── src/
│   │   │   ├── sections/     # 17 fully-animated page sections
│   │   │   ├── App.tsx
│   │   │   └── main.tsx
│   │   ├── public/
│   │   │   ├── favicon.svg
│   │   │   ├── opengraph.jpg
│   │   │   └── robots.txt
│   │   ├── index.html
│   │   └── vite.config.ts
│   └── api-server/           # Express 5 REST API
│       └── src/
│           ├── app.ts
│           ├── index.ts
│           ├── routes/
│           ├── middlewares/
│           └── lib/
├── lib/
│   ├── db/                   # Drizzle ORM + PostgreSQL schema
│   ├── api-spec/             # OpenAPI specification (source of truth)
│   ├── api-zod/              # Generated Zod validators
│   └── api-client-react/     # Generated React Query hooks
├── scripts/                  # Shared utility scripts
├── vercel.json               # Vercel deployment config
├── pnpm-workspace.yaml       # Workspace package catalog
└── tsconfig.base.json        # Shared TypeScript config
```

---

## Local Development

### Prerequisites

- Node.js 20+
- pnpm 10+ (`npm install -g pnpm`)
- PostgreSQL database (for API server)

### Setup

```bash
# Clone the repository
git clone https://github.com/your-org/sarguardian.git
cd sarguardian

# Install all workspace dependencies
pnpm install

# Set up environment variables
cp .env.example .env
# Edit .env and set DATABASE_URL to your PostgreSQL connection string

# Push the database schema
pnpm --filter @workspace/db run push
```

### Running the Landing Page

```bash
# Start the SARGuardian landing page (auto-opens on PORT)
PORT=3000 BASE_PATH=/ pnpm --filter @workspace/sarguardian run dev
```

Visit `http://localhost:3000`

### Running the API Server

```bash
# Start the Express API server
PORT=5000 pnpm --filter @workspace/api-server run dev
```

API is available at `http://localhost:5000/api`

Health check: `http://localhost:5000/api/healthz`

---

## Build

```bash
# Typecheck all packages
pnpm run typecheck

# Build all packages
pnpm run build

# Build only the landing page
PORT=3000 BASE_PATH=/ pnpm --filter @workspace/sarguardian run build
# Output: artifacts/sarguardian/dist/public/
```

---

## Deployment

### Vercel (Landing Page)

The `vercel.json` at the repository root configures everything automatically.

**Vercel Project Settings:**

| Setting | Value |
|---|---|
| Root Directory | *(leave blank — repo root)* |
| Framework Preset | Other |
| Build Command | `pnpm --filter @workspace/sarguardian run build` |
| Output Directory | `artifacts/sarguardian/dist/public` |
| Install Command | `pnpm install` |

**Required Environment Variables in Vercel Dashboard:**

| Variable | Value |
|---|---|
| `PORT` | `3000` |
| `BASE_PATH` | `/` |

### API Server

The API server (`artifacts/api-server`) is a standard Express 5 application and can be deployed to any Node.js host (Railway, Render, Fly.io, etc.).

Required environment variables:
- `PORT` — Port to listen on
- `DATABASE_URL` — PostgreSQL connection string

---

## API Codegen

The API contract is defined in OpenAPI format at `lib/api-spec/`. Zod validators and React Query hooks are generated from it:

```bash
pnpm --filter @workspace/api-spec run codegen
```

---

## Sections

The landing page comprises 17 animated sections:

| # | Section | Description |
|---|---|---|
| 1 | Nav | Sticky navigation with scroll-aware highlight |
| 2 | Hero | Full-viewport cinematic opener |
| 3 | Problem | Scale of undetected natural hazards |
| 4 | WhyFails | Why traditional monitoring fails |
| 5 | Solution | SARGuardian's core approach |
| 6 | Hazards | Six hazard types with detection specs |
| 7 | WhyDifferent | Competitive differentiation matrix |
| 8 | AIIntelligence | Multi-model AI architecture |
| 9 | ExplainableAI | Feature attribution and confidence scoring |
| 10 | DataEcosystem | Satellite and reference data sources |
| 11 | InSARTech | Interferometric SAR deep dive |
| 12 | SensorFusion | Multi-sensor fusion pipeline |
| 13 | AlertEngine | Alert generation and delivery |
| 14 | Architecture | System architecture overview |
| 15 | ScaleReliability | Infrastructure scale and SLA specs |
| 16 | Impact | Measured operational outcomes |
| 17 | FinalCTA | Waitlist / contact conversion |

---

## Future Roadmap

- [ ] Interactive global hazard map with live Sentinel-1 composite
- [ ] Waitlist / early-access form with email capture backend
- [ ] Public API documentation portal
- [ ] Case study pages (Chamoli, Türkiye earthquake, Pakistan floods)
- [ ] Real-time alert feed demo
- [ ] Mobile-responsive refinements for all sections
- [ ] i18n support (Spanish, French, Arabic)
- [ ] Blog / technical notes on InSAR methodology

---

## License

MIT — see `LICENSE` for details.
