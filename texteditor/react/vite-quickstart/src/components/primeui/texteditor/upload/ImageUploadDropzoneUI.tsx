import { Image as ImageIcon } from '@primeicons/react/image';
import { Times as TimesIcon } from '@primeicons/react/times';
import { useUploadContext } from '@primeui/react-texteditor';
import { memo, useCallback } from 'react';

export const ImageUploadDropzoneUI = memo(function ImageUploadDropzoneUI() {
    const { selectFiles, onDrop, dismiss } = useUploadContext();
    const allowDrop = useCallback((event: React.DragEvent) => event.preventDefault(), []);

    return (
        <div className="text-editor-image-upload-wrapper">
            <button type="button" className="text-editor-image-upload-idle" onClick={selectFiles} onDragOver={allowDrop} onDrop={onDrop}>
                <ImageIcon className="text-editor-image-upload-icon" />
                <span className="text-editor-image-upload-text">Click to upload images or drag and drop</span>
            </button>
            <button type="button" className="text-editor-upload-dismiss" aria-label="Cancel upload" onClick={dismiss}>
                <TimesIcon />
            </button>
        </div>
    );
});
