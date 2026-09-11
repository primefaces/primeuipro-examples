import { BlockQuote as BlockQuoteIcon } from '@primeicons/react/block-quote';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const BlockquoteUI = memo(function BlockquoteUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button
            type="button"
            className={cn('inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer', { 'bg-slate-200 dark:bg-zinc-600': state.blockquote })}
            aria-pressed={state.blockquote}
            aria-label="Blockquote"
            title="Blockquote"
            onClick={() => commands.blockquote()}
        >
            <BlockQuoteIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
        </button>
    );
});
