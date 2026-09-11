import { memo } from 'react';

export const SeparatorUI = memo(function SeparatorUI() {
    return <span role="separator" aria-orientation="vertical" className="w-px h-4 bg-slate-300 dark:bg-zinc-600 mx-1" />;
});
