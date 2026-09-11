import { Print as PrintIcon } from '@primeicons/react/print';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const PrintUI = memo(function PrintUI() {
    const { commands } = useTextEditorContext();

    return (
        <button type="button" className="text-editor-toolbar-item" aria-label="Print" title="Print" onClick={() => commands.print()}>
            <PrintIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
