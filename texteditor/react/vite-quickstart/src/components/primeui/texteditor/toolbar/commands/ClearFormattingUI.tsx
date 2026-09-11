import { Eraser as EraserIcon } from '@primeicons/react/eraser';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const ClearFormattingUI = memo(function ClearFormattingUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button type="button" className="text-editor-toolbar-item" disabled={!state.hasSelection} aria-label="Clear formatting" title="Clear Formatting" onClick={() => commands.clearFormatting()}>
            <EraserIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
