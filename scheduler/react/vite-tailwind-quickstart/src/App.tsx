import AppPageHeader from '@/components/AppPageHeader';
import AppFooter from '@/components/shell/AppFooter';
import AppHeader from '@/components/shell/AppHeader';
import SchedulerDemo from '@/demo/scheduler/SchedulerDemo';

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
                        <AppPageHeader title="Scheduler" context="Team operations" meta="3 sample views" />
                        <div className="mt-5 h-[calc(100svh-11rem)] min-h-[48rem] max-h-[60rem] overflow-hidden rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)]">
                            <SchedulerDemo />
                        </div>
                    </section>
                </main>
                <AppFooter />
            </div>
        </div>
    );
}
