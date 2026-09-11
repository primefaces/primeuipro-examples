import { Undo as UndoIcon } from '@primeicons/react/undo';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const UndoUI = memo(function UndoUI() {
    const { state, commands } = useTextEditorContext();

    return (
        <button type="button" className="text-editor-toolbar-item" aria-label="Undo" disabled={!state.canUndo} title="Undo (Ctrl+Z)" onClick={() => commands.undo()}>
            <UndoIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
