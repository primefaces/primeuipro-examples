import { computed, Injectable, signal } from '@angular/core';

type AppTheme = 'light' | 'dark';

const STORAGE_KEY = 'primeui-quickstart-theme';

@Injectable({ providedIn: 'root' })
export class AppThemeService {
    private readonly theme = signal<AppTheme>('light');
    readonly isDark = computed(() => this.theme() === 'dark');

    initializeTheme(): void {
        const stored = localStorage.getItem(STORAGE_KEY);
        const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

        this.theme.set(stored === 'dark' || stored === 'light' ? stored : preferred);
        this.applyTheme(this.theme());
    }

    toggleTheme(): void {
        this.setTheme(this.isDark() ? 'light' : 'dark');
    }

    private setTheme(value: AppTheme): void {
        this.theme.set(value);
        this.applyTheme(value);
        localStorage.setItem(STORAGE_KEY, value);
    }

    private applyTheme(value: AppTheme): void {
        document.documentElement.classList.toggle('p-dark', value === 'dark');
        document.documentElement.style.colorScheme = value;
    }
}
