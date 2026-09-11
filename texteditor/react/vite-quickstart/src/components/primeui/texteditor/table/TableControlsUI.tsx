import { Plus as PlusIcon } from '@primeicons/react/plus';
import { useTableControlsContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const TableControlsUI = memo(function TableControlsUI() {
    const { position, commands } = useTableControlsContext();

    if (!position) return null;

    return (
        <>
            {position.isLastColumn ? (
                <button
                    type="button"
                    className="text-editor-table-control"
                    aria-label="Add column"
                    style={{
                        left: `${position.tableRect.right + 4}px`,
                        top: `${position.tableRect.top}px`,
                        height: `${position.tableRect.height}px`
                    }}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={commands.addColumn}
                >
                    <PlusIcon className="text-editor-table-control-icon" />
                </button>
            ) : null}
            {position.isLastRow ? (
                <button
                    type="button"
                    className="text-editor-table-control"
                    aria-label="Add row"
                    style={{
                        left: `${position.tableRect.left}px`,
                        top: `${position.tableRect.bottom + 4}px`,
                        width: `${position.tableRect.width}px`
                    }}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={commands.addRow}
                >
                    <PlusIcon className="text-editor-table-control-icon" />
                </button>
            ) : null}
        </>
    );
});
