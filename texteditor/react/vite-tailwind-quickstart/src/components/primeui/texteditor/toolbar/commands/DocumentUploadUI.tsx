import { Upload as UploadIcon } from '@primeicons/react/upload';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const DocumentUploadUI = memo(function DocumentUploadUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button
            type="button"
            className="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
            disabled={state.hasDocumentUploadPlaceholder}
            aria-label="Upload document"
            title="Upload Document"
            onClick={() => commands.uploadDocuments()}
        >
            <UploadIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
        </button>
    );
});
