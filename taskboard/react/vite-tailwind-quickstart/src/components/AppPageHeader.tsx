export interface AppPageHeaderProps {
    title: string;
    context: string;
    meta: string;
}

export default function AppPageHeader({ title, context, meta }: AppPageHeaderProps) {
    return (
        <header className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
                <p className="m-0 text-sm font-medium text-primary-700 dark:text-primary-300">{context}</p>
                <h1 className="mt-1 text-2xl font-semibold leading-tight text-[var(--app-text)] text-balance">{title}</h1>
            </div>
            <p className="m-0 pb-0.5 text-sm text-[var(--app-text-muted)]">{meta}</p>
        </header>
    );
}
