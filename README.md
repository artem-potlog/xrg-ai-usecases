# XRG AI Workflow Simulations — editable replica

A 1:1 port of the team's simulation at
`https://zbcwwz7vf9nnj2dxzi90p-preview-4200.runable.site/`, restructured so
every piece of content lives in one editable data file.

## Quick start

```bash
cd app
npm install   # already done
npm run dev   # http://127.0.0.1:5173/
```

## Where to edit content

**All use-case content lives in `src/data/useCases.ts`.** Types are defined
in `src/data/types.ts`.

Each use case has:

- top-level: `id`, `title`, `domain`, `deployment`, `riskLevel`,
  `description`, `businessValue`, `timeSaved`, `tools[]`
- `workflow[]` — the default-operation steps. Each step has a
  `mockInterface` (chat / dashboard / table / document / graph / terminal /
  form / kanban) rendered by `<Widget />`.
- `scenarios[]` — adversarial scenarios. **Each scenario has its own
  `workflow[]`** — clicking "Simulate this scenario" swaps the workflow
  simulator to that scenario's walkthrough.

Mock-interface data shapes:

| `type`     | Expected `data` keys |
|------------|----------------------|
| `chat`     | `messages: [{ role: 'user' \| 'agent', text }]` |
| `dashboard`| any of: `query`, scalar KPIs, `results[]`, `multiLine[{name,data,color}]`, `chartData[]`, `areaData[]`, `barData[]`, `donutData[]`, `regions[]`, `sectors[]`, `riskFlags[]`, `recommendation` |
| `table`    | `columns: string[]`, `rows: string[][]` |
| `document` | `sections: [{ title, status, preview }]` |
| `graph`    | `entities: [{ name, type, signal }]`, `anomalies: string[]` |
| `terminal` | `lines: string[]` |
| `form`     | `entity`, `screeningDate`, `results: [{ category \| check, status, detail }]`, `recommendation` |
| `kanban`   | `columns: [{ title, items: string[] }]` |

Changes hot-reload in `npm run dev`.

## Project layout

```
app/
├── src/
│   ├── data/
│   │   ├── types.ts         # type definitions
│   │   └── useCases.ts      # *** all content lives here ***
│   ├── pages/
│   │   ├── HomePage.tsx     # 9-card grid
│   │   └── UseCasePage.tsx  # per-UC page (header, overview, tools, scenarios, workflow)
│   ├── components/
│   │   ├── AdversarialScenarios.tsx
│   │   ├── WorkflowSimulation.tsx   # step-by-step player
│   │   └── Widget.tsx               # renders any mockInterface in dark theme
│   ├── App.tsx              # shell + routing
│   ├── main.tsx             # entry (HashRouter for static hosting)
│   └── index.css            # Tailwind theme tokens
└── vite.config.ts           # IPv4-pinned dev server (host: 127.0.0.1, port: 5173)
```

## Build

```bash
npm run build   # outputs to ./dist (fully static, hash-routed)
```
