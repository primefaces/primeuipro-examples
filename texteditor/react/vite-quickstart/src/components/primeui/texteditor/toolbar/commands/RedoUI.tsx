import { Refresh as RefreshIcon } from '@primeicons/react/refresh';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const RedoUI = memo(function RedoUI() {
    const { state, commands } = useTextEditorContext();

    return (
        <button type="button" className="text-editor-toolbar-item" aria-label="Redo" disabled={!state.canRedo} title="Redo (Ctrl+Shift+Z)" onClick={() => commands.redo()}>
            <RefreshIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
