import { Book as BookIcon } from '@primeicons/react/book';
import { ExternalLink as ExternalLinkIcon } from '@primeicons/react/external-link';

const texteditorVersion = '1.0.0';

export default function AppFooter() {
    return (
        <footer className="mt-8 flex h-[var(--app-footer-height)] shrink-0 items-center gap-3 border-t border-[var(--app-border)] text-xs text-[var(--app-text-muted)]">
            <a
                href="https://react.primeuipro.dev/texteditor"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 font-medium text-[var(--app-text)] no-underline transition-colors hover:text-primary-600 dark:hover:text-primary-300"
            >
                <span className="inline-flex size-7 items-center justify-center rounded-md border border-[var(--app-border)] bg-[var(--app-panel)] text-primary-600 transition-colors group-hover:border-primary-300 dark:text-primary-300 dark:group-hover:border-primary-700">
                    <BookIcon size={12} aria-hidden="true" />
                </span>
                <span>PrimeUI Pro Text Editor docs</span>
                <ExternalLinkIcon size={11} className="text-[var(--app-text-muted)]" aria-hidden="true" />
            </a>
            <span className="inline-flex items-center rounded-md border border-[var(--app-border)] bg-[var(--app-panel)] px-2 py-1 font-semibold text-[var(--app-text-muted)]">v{texteditorVersion}</span>
        </footer>
    );
}
