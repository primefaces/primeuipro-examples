import AppPageHeader from '@/components/AppPageHeader';
import AppFooter from '@/components/shell/AppFooter';
import AppHeader from '@/components/shell/AppHeader';
import BarChart from '@/demo/chart/BarChart';
import LineChart from '@/demo/chart/LineChart';
import PieChart from '@/demo/chart/PieChart';

export default function App() {
    return (
        <div className="min-h-screen bg-[var(--app-ground)] text-[var(--app-text)]">
            <a href="#main-content" className="fixed left-3 top-3 z-50 -translate-y-20 rounded-md bg-surface-950 px-3 py-2 text-sm font-semibold text-white transition-transform focus:translate-y-0 dark:bg-surface-50 dark:text-surface-950">
                Skip to content
            </a>

            <AppHeader />

            <div className="mx-auto flex min-h-[calc(100svh-var(--app-topbar-height))] w-full max-w-[1600px] min-w-0 flex-col px-4 pt-6 sm:px-6 lg:px-8 lg:pt-8">
                <main id="main-content" className="min-w-0 flex-1" tabIndex={-1}>
                    <section className="min-w-0">
                        <AppPageHeader title="Charts" context="Analytics" meta="Bar, line, and pie" />
                        <div className="mt-5 grid gap-4 sm:gap-6">
                            <div className="rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] p-4 sm:p-6">
                                <BarChart />
                            </div>
                            <div className="rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] p-4 sm:p-6">
                                <LineChart />
                            </div>
                            <div className="rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] p-4 sm:p-6">
                                <PieChart />
                            </div>
                        </div>
                    </section>
                </main>
                <AppFooter />
            </div>
        </div>
    );
}
