# PrimeUI Pro Scheduler React Vite + Tailwind Quickstart

A React and Vite Scheduler quickstart using the editable Tailwind UI parts with native HTML controls. It does not depend on PrimeReact or PrimeOne.

The toolbar switches between Month, Week, and Resource Timeline Week. Events can be added, edited, deleted, dragged, and resized.

## Run

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Set `VITE_PRIMEUI_LICENSE` in `.env` to your PrimeUI Pro license key.

## Project Map

- `src/demo/scheduler/SchedulerDemo.tsx` contains the Scheduler integration.
- `src/demo/scheduler/EventEditorDialog.tsx` uses native `<dialog>` and form controls.
- `src/demo/scheduler/data.ts` contains replaceable fixtures.
- `src/components/primeui/scheduler` contains the official editable Tailwind UI parts.

See the [Scheduler documentation](https://react.primeuipro.dev/scheduler) and [setup guide](https://react.primeuipro.dev/scheduler/getting-started/setup).
