import { Undo as UndoIcon } from '@primeicons/react/undo';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const UndoUI = memo(function UndoUI() {
    const { state, commands } = useTextEditorContext();

    return (
        <button
            type="button"
            className="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
            aria-label="Undo"
            disabled={!state.canUndo}
            title="Undo (Ctrl+Z)"
            onClick={() => commands.undo()}
        >
            <UndoIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
        </button>
    );
});
