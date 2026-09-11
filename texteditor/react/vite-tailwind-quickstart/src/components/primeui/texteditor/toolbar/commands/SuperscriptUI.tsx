import { Superscript as SuperscriptIcon } from '@primeicons/react/superscript';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const SuperscriptUI = memo(function SuperscriptUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button
            type="button"
            className={cn('inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer', { 'bg-slate-200 dark:bg-zinc-600': state.superscript })}
            aria-pressed={state.superscript}
            aria-label="Superscript"
            title="Superscript"
            onClick={() => commands.superscript()}
        >
            <SuperscriptIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
        </button>
    );
});
