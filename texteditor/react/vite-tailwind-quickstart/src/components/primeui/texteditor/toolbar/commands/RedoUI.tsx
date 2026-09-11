import { Refresh as RefreshIcon } from '@primeicons/react/refresh';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const RedoUI = memo(function RedoUI() {
    const { state, commands } = useTextEditorContext();

    return (
        <button
            type="button"
            className="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
            aria-label="Redo"
            disabled={!state.canRedo}
            title="Redo (Ctrl+Shift+Z)"
            onClick={() => commands.redo()}
        >
            <RefreshIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
        </button>
    );
});
