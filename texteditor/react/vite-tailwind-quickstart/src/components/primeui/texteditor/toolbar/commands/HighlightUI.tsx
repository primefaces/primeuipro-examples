import { Highlighter as HighlighterIcon } from '@primeicons/react/highlighter';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const HighlightUI = memo(function HighlightUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button
            type="button"
            className={cn('inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer', { 'bg-slate-200 dark:bg-zinc-600': state.highlight })}
            aria-pressed={state.highlight}
            aria-label="Highlight"
            title="Highlight"
            onClick={() => commands.highlight()}
        >
            <HighlighterIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
        </button>
    );
});
