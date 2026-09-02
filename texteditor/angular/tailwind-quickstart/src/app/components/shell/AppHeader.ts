import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Moon } from '@primeicons/angular/moon';
import { Sun } from '@primeicons/angular/sun';
import { AppThemeService } from '@/services/AppThemeService';

@Component({
    selector: 'app-header',
    imports: [Moon, Sun],
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'contents' },
    template: `
        <header class="sticky top-0 z-40 h-[var(--app-topbar-height)] border-b border-[var(--app-border)] bg-[color-mix(in_oklch,var(--app-ground)_92%,transparent)] backdrop-blur-md">
            <div class="mx-auto flex h-full max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-8">
                <a href="/" class="flex min-w-0 items-center gap-2.5 text-[var(--app-text)] no-underline" aria-label="PrimeUI Pro Text Editor quickstart home">
                    <img src="/primeuipro-logo-black.svg" width="105" height="20" alt="PrimeUI Pro" class="h-5 w-auto dark:hidden" />
                    <img src="/primeuipro-logo-white.svg" width="105" height="20" alt="" class="hidden h-5 w-auto dark:block" aria-hidden="true" />
                    <span class="hidden h-4 w-px bg-[var(--app-border)] sm:block" aria-hidden="true"></span>
                    <span class="hidden truncate text-sm font-medium text-[var(--app-text-muted)] sm:block">Text Editor - Angular Tailwind</span>
                </a>

                <button
                    type="button"
                    class="inline-flex size-8 items-center justify-center rounded-md border border-[var(--app-border)] bg-[var(--app-panel)] text-[var(--app-text-muted)] transition-colors duration-150 hover:text-[var(--app-text)]"
                    [attr.aria-label]="appTheme.isDark() ? 'Use light theme' : 'Use dark theme'"
                    [attr.title]="appTheme.isDark() ? 'Use light theme' : 'Use dark theme'"
                    (click)="appTheme.toggleTheme()"
                >
                    @if (appTheme.isDark()) {
                        <svg data-p-icon="sun" size="14" aria-hidden="true"></svg>
                    } @else {
                        <svg data-p-icon="moon" size="14" aria-hidden="true"></svg>
                    }
                </button>
            </div>
        </header>
    `
})
export class AppHeader implements OnInit {
    protected readonly appTheme = inject(AppThemeService);

    ngOnInit(): void {
        this.appTheme.initializeTheme();
    }
}
