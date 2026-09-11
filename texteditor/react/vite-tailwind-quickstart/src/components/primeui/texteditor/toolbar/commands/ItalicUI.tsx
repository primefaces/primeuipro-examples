import { Italic as ItalicIcon } from '@primeicons/react/italic';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const ItalicUI = memo(function ItalicUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button
            type="button"
            className={cn('inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer', { 'bg-slate-200 dark:bg-zinc-600': state.italic })}
            aria-pressed={state.italic}
            aria-label="Italic"
            title="Italic"
            onClick={() => commands.italic()}
        >
            <ItalicIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
        </button>
    );
});
