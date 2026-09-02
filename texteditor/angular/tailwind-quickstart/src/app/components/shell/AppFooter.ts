import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Book } from '@primeicons/angular/book';
import { ExternalLink } from '@primeicons/angular/external-link';

@Component({
    selector: 'app-footer',
    imports: [Book, ExternalLink],
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'contents' },
    template: `
        <footer class="mt-8 flex h-[var(--app-footer-height)] shrink-0 items-center gap-3 border-t border-[var(--app-border)] text-xs text-[var(--app-text-muted)]">
            <a
                href="https://angular.primeuipro.dev/texteditor"
                target="_blank"
                rel="noreferrer"
                class="group inline-flex items-center gap-2 font-medium text-[var(--app-text)] no-underline transition-colors hover:text-primary-600 dark:hover:text-primary-300"
            >
                <span
                    class="inline-flex size-7 items-center justify-center rounded-md border border-[var(--app-border)] bg-[var(--app-panel)] text-primary-600 transition-colors group-hover:border-primary-300 dark:text-primary-300 dark:group-hover:border-primary-700"
                >
                    <svg data-p-icon="book" size="12" aria-hidden="true"></svg>
                </span>
                <span>PrimeUI Pro Text Editor docs</span>
                <svg data-p-icon="external-link" size="11" class="text-[var(--app-text-muted)]" aria-hidden="true"></svg>
            </a>
            <span class="inline-flex items-center rounded-md border border-[var(--app-border)] bg-[var(--app-panel)] px-2 py-1 font-semibold text-[var(--app-text-muted)]">v{{ texteditorVersion }}</span>
        </footer>
    `
})
export class AppFooter {
    protected readonly texteditorVersion = '1.0.0';
}
