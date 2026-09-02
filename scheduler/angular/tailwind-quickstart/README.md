# PrimeUI Pro Scheduler Angular Tailwind Quickstart

An Angular Scheduler quickstart using the editable Tailwind UI parts with native HTML controls. It does not depend on PrimeNG or PrimeOne.

The toolbar switches between Month, Week, and Resource Timeline Week. Events can be added, edited, deleted, dragged, and resized.

## Run

```bash
pnpm install
pnpm dev
```

Set `primeuiLicense` in `src/environments/environment.ts` to your PrimeUI Pro license key. Keep your key out of version control.

## Project Map

- `src/app/demo/scheduler/SchedulerDemo.ts` contains the Scheduler integration.
- `src/app/demo/scheduler/EventEditorDialog.ts` uses a native `<dialog>` and form controls.
- `src/app/demo/scheduler/data.ts` contains replaceable fixtures.
- `src/app/components/primeui/scheduler` contains the official editable Tailwind UI parts.
- `src/styles.css` and `src/scheduler-theme.css` define the design tokens the Scheduler reads.

See the [Scheduler documentation](https://angular.primeuipro.dev/scheduler) and [setup guide](https://angular.primeuipro.dev/scheduler/getting-started/setup).
