import { Upload as UploadIcon } from '@primeicons/react/upload';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const DocumentUploadUI = memo(function DocumentUploadUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button type="button" className="text-editor-toolbar-item" disabled={state.hasDocumentUploadPlaceholder} aria-label="Upload document" title="Upload Document" onClick={() => commands.uploadDocuments()}>
            <UploadIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
