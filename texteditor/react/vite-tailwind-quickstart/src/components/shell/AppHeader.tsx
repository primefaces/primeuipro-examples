import { Moon as MoonIcon } from '@primeicons/react/moon';
import { Sun as SunIcon } from '@primeicons/react/sun';
import { useAppTheme } from '@/hooks/useAppTheme';

export default function AppHeader() {
    const { isDark, toggleTheme } = useAppTheme();

    return (
        <header className="sticky top-0 z-40 h-[var(--app-topbar-height)] border-b border-[var(--app-border)] bg-[color-mix(in_oklch,var(--app-ground)_92%,transparent)] backdrop-blur-md">
            <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-8">
                <a href="/" className="flex min-w-0 items-center gap-2.5 text-[var(--app-text)] no-underline" aria-label="PrimeUI Pro Text Editor quickstart home">
                    <img src="/primeuipro-logo-black.svg" width="105" height="20" alt="PrimeUI Pro" className="h-5 w-auto dark:hidden" />
                    <img src="/primeuipro-logo-white.svg" width="105" height="20" alt="" className="hidden h-5 w-auto dark:block" aria-hidden="true" />
                    <span className="hidden h-4 w-px bg-[var(--app-border)] sm:block" aria-hidden="true" />
                    <span className="hidden truncate text-sm font-medium text-[var(--app-text-muted)] sm:block">Text Editor - Vite + Tailwind</span>
                </a>

                <button
                    type="button"
                    className="inline-flex size-8 items-center justify-center rounded-md border border-[var(--app-border)] bg-[var(--app-panel)] text-[var(--app-text-muted)] transition-colors duration-150 hover:text-[var(--app-text)]"
                    aria-label={isDark ? 'Use light theme' : 'Use dark theme'}
                    title={isDark ? 'Use light theme' : 'Use dark theme'}
                    onClick={toggleTheme}
                >
                    {isDark ? <SunIcon size={14} aria-hidden="true" /> : <MoonIcon size={14} aria-hidden="true" />}
                </button>
            </div>
        </header>
    );
}
