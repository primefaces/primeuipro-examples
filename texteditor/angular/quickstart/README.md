# PrimeUI Pro Text Editor Angular Quickstart

A minimal Angular application for starting with [PrimeUI Pro Text Editor for Angular](https://angular.primeuipro.dev/texteditor). It contains one editable document, application-owned PrimeOne toolbar parts, and a lightweight topbar and footer with light and dark modes.

## Run the App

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

Keep your key out of version control.

## What the Example Shows

- Text Editor, PrimeNG, Aura, styles, icons, and license setup across `src/main.ts`, `src/app/app.config.ts`, and `angular.json`
- A controlled HTML document using the two-way `[(value)]` binding
- Formatting, headings, lists, checklists, and history controls
- Editable PrimeOne toolbar parts using PrimeNG Select and Tooltip
- A persistent light and dark mode switch

## Project Map

```text
src/
├── main.ts                              Keep: license registration and bootstrap
├── app/app.config.ts                    Keep: PrimeNG and Aura setup
├── app/components/primeui/texteditor/  Keep or edit: application-owned PrimeOne UI parts
├── app/components/shell/               Optional: quickstart topbar and footer
├── app/services/AppThemeService.ts     Optional: light and dark mode state
├── app/demo/texteditor/                Replace: sample document and editor composition
└── app/app.ts                           Replace: one-page quickstart composition
```

Replace `src/app/demo/texteditor/TextEditorDemo.ts` with your document and persistence logic. Delete `src/app/demo/texteditor` after it is no longer imported. The Text Editor value is application state; save it to your store or API when it changes.

## PrimeOne UI Parts

The toolbar parts are copied into and owned by this application. Regenerate the complete PrimeOne set with:

```bash
corepack pnpm dlx @primeui/cli add texteditor --framework angular --ui primeone --output-dir src/app/components/primeui
```

## Commands

```bash
corepack pnpm dev
corepack pnpm build
corepack pnpm preview
```

## Documentation

- [Text Editor overview](https://angular.primeuipro.dev/texteditor)
- [Text Editor setup](https://angular.primeuipro.dev/texteditor/getting-started/setup)
- [PrimeUI Pro](https://primeuipro.dev/)
