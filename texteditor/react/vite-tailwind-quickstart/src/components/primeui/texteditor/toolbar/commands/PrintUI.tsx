import { Print as PrintIcon } from '@primeicons/react/print';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const PrintUI = memo(function PrintUI() {
    const { commands } = useTextEditorContext();

    return (
        <button type="button" className="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer" aria-label="Print" title="Print" onClick={() => commands.print()}>
            <PrintIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
        </button>
    );
});
