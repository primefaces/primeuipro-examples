# PrimeUI Pro Charts Angular Quickstart

A minimal Angular application showing PrimeUI Pro Charts with the SVG renderer and the PrimeOne theme.

Bar, line, and pie charts built from the compositional Charts API. The app shell, demo fixtures, and chart demos are kept separate so users can quickly identify what to replace in their own application.

## Run

```bash
pnpm install
pnpm dev
```

Add your PrimeUI Pro license key to `src/environments/environment.ts`:

```ts
export const environment = {
    primeuiLicense: 'your-license-key'
};
```

Keep your key out of version control.

## Project Map

- `src/main.ts` registers the license and bootstraps the application.
- `src/app/app.config.ts` registers PrimeNG and the Aura theme preset.
- `angular.json` registers the Charts styles from `@primeui/chart-style`.
- `src/app/demo/chart/BarChart.ts`, `LineChart.ts`, and `PieChart.ts` contain the chart integrations.
- `src/app/demo/chart/data.ts` contains disposable example datasets.
- `src/app/components/shell` contains the minimal quickstart header and footer.

Remove or replace `src/app/demo/chart` when connecting your own data.

## Documentation

- [Charts documentation](https://angular.primeuipro.dev/charts)
- [Charts setup](https://angular.primeuipro.dev/charts/getting-started/setup)
- [PrimeNG](https://primeng.org/)
