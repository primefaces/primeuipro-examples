import { Bold as BoldIcon } from '@primeicons/react/bold';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const BoldUI = memo(function BoldUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button
            type="button"
            className={cn('inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer', { 'bg-slate-200 dark:bg-zinc-600': state.bold })}
            aria-pressed={state.bold}
            aria-label="Bold"
            title="Bold"
            onClick={() => commands.bold()}
        >
            <BoldIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
        </button>
    );
});
