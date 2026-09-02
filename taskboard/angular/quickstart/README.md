# PrimeUI Pro TaskBoard Angular Quickstart

A minimal Angular application for starting with [PrimeUI Pro TaskBoard for Angular](https://angular.primeuipro.dev/taskboard). It contains one standard board, editable PrimeOne UI parts, a PrimeNG task editor, and a lightweight topbar and footer with light and dark modes.

## Run the App

From this directory:

```bash
corepack pnpm install
corepack pnpm dev
```

Set your PrimeUI Pro license key in `src/environments/environment.ts`:

```ts
export const environment = {
    primeuiLicense: 'your-license-key'
};
```

Keep your key out of version control. Open the local URL printed by the Angular CLI.

## What the Example Shows

- Explicit license setup in `src/main.ts` and PrimeNG plus Aura setup in `src/app/app.config.ts`
- A controlled TaskBoard with reorderable columns and tasks
- Add, edit, and delete actions through TaskBoard's exposed methods
- An application-owned PrimeNG dialog for task editing
- Editable PrimeOne card and column-header UI parts
- A persistent light and dark mode switch

## Project Map

```text
src/
├── main.ts                             Keep: license registration and bootstrap
├── app/app.config.ts                   Keep: PrimeNG and Aura setup
├── app/components/primeui/taskboard/  Keep: editable PrimeOne TaskBoard UI parts
├── app/components/shell/              Optional: quickstart topbar and footer
├── app/services/AppThemeService.ts    Optional: light and dark mode state
├── app/demo/taskboard/                Replace: board, task editor, and fixture data
└── app/app.ts                          Replace: one-page quickstart composition
```

TaskBoard structural styles, the PrimeOne theme, and the copied component styles are registered in `angular.json`.

## Adapt the Quickstart

The task model, columns, and fixture tasks are in `src/app/demo/taskboard/data.ts`. Replace those values with data from your store or API. Persistence stays in your application; update your store or backend when accepting board changes.

To replace the example, update `src/app/app.ts`, then delete `src/app/demo/taskboard` when it is no longer imported. Keep `src/app/components/primeui/taskboard` for the PrimeOne appearance, or replace those components with your own TaskBoard content.

## PrimeOne UI Parts

The TaskBoard UI parts in `src/app/components/primeui/taskboard` are copied into and owned by this application. Regenerate the complete PrimeOne set with:

```bash
corepack pnpm dlx @primeui/cli add taskboard --framework angular --ui primeone --output-dir src/app/components/primeui
```

Columns iterate with `*pTaskBoardColumnDef`, which exposes the resolved column to the card loop.

## Commands

```bash
corepack pnpm dev
corepack pnpm build
corepack pnpm preview
```

## Documentation

- [TaskBoard overview](https://angular.primeuipro.dev/taskboard)
- [TaskBoard setup](https://angular.primeuipro.dev/taskboard/getting-started/setup)
- [PrimeUI Pro](https://primeuipro.dev/)
