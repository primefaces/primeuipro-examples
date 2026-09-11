import { useUploadContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const UploadProgressUI = memo(function UploadProgressUI() {
    const { uploads } = useUploadContext();

    return (
        <div className="text-editor-upload-progress-list" role="status" aria-live="polite">
            {uploads.map((upload) => (
                <div key={upload.id} className="text-editor-upload-item">
                    <div className="text-editor-upload-item-info">
                        <span className="text-editor-upload-item-name">{upload.fileName}</span>
                        <span className="text-editor-upload-item-size">{upload.fileSizeFormatted}</span>
                    </div>
                    <div className="text-editor-upload-item-bar" role="progressbar" aria-valuenow={upload.progress} aria-valuemin={0} aria-valuemax={100} aria-label={`Uploading ${upload.fileName}`}>
                        <div className="text-editor-upload-item-fill" style={{ width: `${upload.progress}%` }} />
                    </div>
                    {upload.status === 'uploading' ? (
                        <button type="button" className="text-editor-upload-item-cancel" aria-label={`Cancel upload of ${upload.fileName}`} onClick={upload.cancel}>
                            <span aria-hidden="true">✕</span>
                        </button>
                    ) : null}
                </div>
            ))}
        </div>
    );
});
