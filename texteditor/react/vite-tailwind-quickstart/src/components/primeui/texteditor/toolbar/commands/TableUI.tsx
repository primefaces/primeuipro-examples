import { Table as TableIcon } from '@primeicons/react/table';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const TableUI = memo(function TableUI() {
    const { commands } = useTextEditorContext();

    return (
        <button type="button" className="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer" aria-label="Insert table" title="Insert Table" onClick={() => commands.table()}>
            <TableIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
        </button>
    );
});
