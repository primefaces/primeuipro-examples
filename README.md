# PrimeUI Pro Examples

Framework-specific quickstarts for [PrimeUI Pro](https://primeuipro.dev/).

Each quickstart is a standalone application with one focused component example and a minimal topbar and footer. It shows package installation, license setup, styles, UI parts, and the component integration without turning the starter into a full application template.

## Available Quickstarts

| Component | Vue | React | Angular |
| --- | --- | --- | --- |
| [Scheduler](./scheduler) | [Vite](./scheduler/vue/vite-quickstart), [Nuxt](./scheduler/vue/nuxt-quickstart), [Vite + Tailwind](./scheduler/vue/vite-tailwind-quickstart), [Nuxt + Tailwind](./scheduler/vue/nuxt-tailwind-quickstart) | Planned | [Quickstart](./scheduler/angular/quickstart), [Tailwind](./scheduler/angular/tailwind-quickstart) |
| [TextEditor](./texteditor) | [Vite](./texteditor/vue/vite-quickstart), [Nuxt](./texteditor/vue/nuxt-quickstart), [Vite + Tailwind](./texteditor/vue/vite-tailwind-quickstart), [Nuxt + Tailwind](./texteditor/vue/nuxt-tailwind-quickstart) | Planned | [Quickstart](./texteditor/angular/quickstart), [Tailwind](./texteditor/angular/tailwind-quickstart) |
| [TaskBoard](./taskboard) | [Vite](./taskboard/vue/vite-quickstart), [Nuxt](./taskboard/vue/nuxt-quickstart), [Vite + Tailwind](./taskboard/vue/vite-tailwind-quickstart), [Nuxt + Tailwind](./taskboard/vue/nuxt-tailwind-quickstart) | Planned | [Quickstart](./taskboard/angular/quickstart), [Tailwind](./taskboard/angular/tailwind-quickstart) |
| [Charts](./chart) | [Vite](./chart/vue/vite-quickstart), [Nuxt](./chart/vue/nuxt-quickstart) | Planned | [Quickstart](./chart/angular/quickstart) |

The React directories are placeholders for upcoming framework examples, and future React quickstarts will use [PrimeReact](https://primereact.org/) as their framework UI baseline. A folder is listed as available only when it contains a runnable application and its own README.

## Documentation

- [PrimeUI Pro](https://primeuipro.dev/) - product and framework overview
- [PrimeUI Pro for Vue](https://vue.primeuipro.dev/) - Vue component documentation and live examples
- [PrimeUI Pro for Angular](https://angular.primeuipro.dev/) - Angular component documentation and live examples
- [PrimeReact](https://primereact.org/) - React component documentation and live examples
- [PrimeNG](https://primeng.org/) - Angular component documentation and live examples
- [Scheduler for Vue](https://vue.primeuipro.dev/scheduler) - [for Angular](https://angular.primeuipro.dev/scheduler)
- [TextEditor for Vue](https://vue.primeuipro.dev/texteditor) - [for Angular](https://angular.primeuipro.dev/texteditor)
- [TaskBoard for Vue](https://vue.primeuipro.dev/taskboard) - [for Angular](https://angular.primeuipro.dev/taskboard)
- [Charts for Vue](https://vue.primeuipro.dev/charts) - [for Angular](https://angular.primeuipro.dev/charts)

## Repository Structure

Examples are grouped by component, framework, and quickstart application:

```text
{component}/{framework}/{quickstart}
```

The planned Vue quickstart matrix is:

```text
vite-quickstart
nuxt-quickstart
vite-tailwind-quickstart
nuxt-tailwind-quickstart
```

The Angular quickstart matrix is:

```text
quickstart
tailwind-quickstart
```

Angular ships a single official build tool, so its folders are named after the UI baseline rather than the bundler.

The default quickstarts use PrimeOne UI parts with the framework's Prime UI library, such as PrimeVue or PrimeNG. The Tailwind quickstarts use the component's editable Tailwind UI parts without requiring PrimeVue, PrimeReact, or PrimeNG.

## Working With an Example

Every runnable quickstart has its own dependencies, lockfile, and setup instructions. Run package manager commands from that quickstart's directory rather than from the repository root.

The Vue quickstarts read the PrimeUI Pro license key from a `.env` file. Angular has no `.env` support, so the Angular quickstarts read it from `src/environments/environment.ts` instead. Each app README shows the exact step.

The example page, fixture data, and lightweight shell are starter code. Each app README identifies what is required for the PrimeUI Pro integration and what can be replaced or removed.

## License

This public repository contains example application source. Running an example that imports PrimeUI Pro packages requires your own valid PrimeUI Pro license key and is subject to the [PrimeUI License](https://primeui.dev/licenses). Follow the environment setup in the selected quickstart README.
