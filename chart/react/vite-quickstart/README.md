# PrimeUI Pro Charts React Vite Quickstart

A minimal React and Vite application showing PrimeUI Pro Charts with the SVG renderer and the PrimeOne theme.

Bar, line, and pie charts built from the compositional Charts API. The app shell, demo fixtures, and chart demos are kept separate so users can quickly identify what to replace in their own application.

## Run

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Add your PrimeUI Pro license key to `.env`:

```dotenv
VITE_PRIMEUI_LICENSE=your-license-key
```

## Project Map

- `src/main.tsx` registers the license, PrimeReact, theme, and Charts styles from `@primeui/chart-style`.
- `src/demo/chart/BarChart.tsx`, `LineChart.tsx`, and `PieChart.tsx` contain the chart integrations.
- `src/demo/chart/data.ts` contains disposable example datasets.
- `src/components/shell` contains the minimal quickstart header and footer.

Remove or replace `src/demo/chart` when connecting your own data.

## Documentation

- [Charts documentation](https://react.primeuipro.dev/charts)
- [Charts setup](https://react.primeuipro.dev/charts/getting-started/setup)
- [PrimeReact](https://primereact.org/)
