# PrimeUI Pro Text Editor React Vite Tailwind Quickstart

A minimal React and Vite application for starting with [PrimeUI Pro Text Editor for React](https://react.primeuipro.dev/texteditor) using application-owned Tailwind UI parts. It does not install PrimeReact or load the PrimeOne theme.

## Run the App

```bash
corepack pnpm install
cp .env.example .env
corepack pnpm dev
```

Set your PrimeUI Pro license key in `.env`:

```dotenv
VITE_PRIMEUI_LICENSE=your-license-key
```

## What the Example Shows

- Text Editor, default theme, Tailwind, icons, and license setup in `src/main.tsx`
- A controlled HTML document using the `value` and `onValueChange` props
- Formatting, headings, lists, checklists, and history controls
- Editable Tailwind toolbar parts built with Vue and native HTML
- A persistent light and dark mode switch

## Project Map

```text
src/
├── main.tsx                          Keep: component styles and license setup
├── assets/css/main.css              Keep or replace: Tailwind and application tokens
├── components/primeui/texteditor/   Keep or edit: application-owned Tailwind UI parts
├── components/shell/                Optional: quickstart topbar and footer
├── hooks/useAppTheme.ts             Optional: light and dark mode state
├── demo/texteditor/                 Replace: sample document and editor composition
└── App.tsx                           Replace: one-page quickstart composition
```

Replace `src/demo/texteditor/TextEditorDemo.tsx` with your document and persistence logic. Delete `src/demo/texteditor` after it is no longer imported. The Text Editor value is application state; save it to your store or API when it changes.

## Tailwind UI Parts

The toolbar parts are copied into and owned by this application. Regenerate the complete Tailwind set with:

```bash
corepack pnpm dlx @primeui/cli add texteditor --framework react --ui tailwind --output-dir ./src/components/primeui
```

## Commands

```bash
corepack pnpm dev
corepack pnpm build
corepack pnpm preview
```

## Documentation

- [Text Editor overview](https://react.primeuipro.dev/texteditor)
- [Text Editor setup](https://react.primeuipro.dev/texteditor/getting-started/setup)
- [PrimeUI Pro](https://primeuipro.dev/)
