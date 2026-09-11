import { Paperclip as PaperClipIcon } from '@primeicons/react/paperclip';
import { Times as TimesIcon } from '@primeicons/react/times';
import { useUploadContext } from '@primeui/react-texteditor';
import { memo, useCallback } from 'react';

export const DocumentUploadDropzoneUI = memo(function DocumentUploadDropzoneUI() {
    const { selectFiles, onDrop, dismiss } = useUploadContext();
    const allowDrop = useCallback((event: React.DragEvent) => event.preventDefault(), []);

    return (
        <div className="text-editor-document-upload-wrapper">
            <button type="button" className="text-editor-document-upload-idle" onClick={selectFiles} onDragOver={allowDrop} onDrop={onDrop}>
                <PaperClipIcon className="text-editor-document-upload-icon" />
                <span className="text-editor-document-upload-text">Click to upload documents or drag and drop</span>
            </button>
            <button type="button" className="text-editor-upload-dismiss" aria-label="Cancel upload" onClick={dismiss}>
                <TimesIcon />
            </button>
        </div>
    );
});
