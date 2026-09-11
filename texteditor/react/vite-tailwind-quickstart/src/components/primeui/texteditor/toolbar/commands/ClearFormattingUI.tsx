import { Eraser as EraserIcon } from '@primeicons/react/eraser';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const ClearFormattingUI = memo(function ClearFormattingUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button
            type="button"
            className="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
            disabled={!state.hasSelection}
            aria-label="Clear formatting"
            title="Clear Formatting"
            onClick={() => commands.clearFormatting()}
        >
            <EraserIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
        </button>
    );
});
