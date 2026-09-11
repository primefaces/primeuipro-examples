import { Strikethrough as StrikethroughIcon } from '@primeicons/react/strikethrough';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const StrikethroughUI = memo(function StrikethroughUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button
            type="button"
            className={cn('inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer', { 'bg-slate-200 dark:bg-zinc-600': state.strikethrough })}
            aria-pressed={state.strikethrough}
            aria-label="Strikethrough"
            title="Strikethrough"
            onClick={() => commands.strikethrough()}
        >
            <StrikethroughIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
        </button>
    );
});
