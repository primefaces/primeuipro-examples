import { useCallback, useEffect, useState } from 'react';

type AppTheme = 'light' | 'dark';

const STORAGE_KEY = 'primeui-quickstart-theme';

function applyTheme(value: AppTheme) {
    document.documentElement.classList.toggle('p-dark', value === 'dark');
    document.documentElement.style.colorScheme = value;
}

export function useAppTheme() {
    const [theme, setTheme] = useState<AppTheme>('light');

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        const initial = stored === 'dark' || stored === 'light' ? stored : preferred;

        setTheme(initial);
        applyTheme(initial);
    }, []);

    const toggleTheme = useCallback(() => {
        setTheme((current) => {
            const next: AppTheme = current === 'dark' ? 'light' : 'dark';

            applyTheme(next);
            localStorage.setItem(STORAGE_KEY, next);

            return next;
        });
    }, []);

    return { isDark: theme === 'dark', toggleTheme };
}
