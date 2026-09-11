import { Table as TableIcon } from '@primeicons/react/table';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const TableUI = memo(function TableUI() {
    const { commands } = useTextEditorContext();

    return (
        <button type="button" className="text-editor-toolbar-item" aria-label="Insert table" title="Insert Table" onClick={() => commands.table()}>
            <TableIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
