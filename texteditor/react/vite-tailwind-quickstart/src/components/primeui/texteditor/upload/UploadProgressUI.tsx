import { useUploadContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const UploadProgressUI = memo(function UploadProgressUI() {
    const { uploads } = useUploadContext();

    return (
        <div className="flex flex-col gap-2 p-3" role="status" aria-live="polite">
            {uploads.map((upload) => (
                <div key={upload.id} className="flex items-center gap-3">
                    <div className="flex flex-col flex-1 min-w-0">
                        <span className="text-sm font-medium text-slate-700 dark:text-zinc-300 truncate">{upload.fileName}</span>
                        <span className="text-xs text-slate-500 dark:text-zinc-400">{upload.fileSizeFormatted}</span>
                    </div>
                    <div className="h-1 bg-slate-200 dark:bg-zinc-700 rounded-full overflow-hidden" role="progressbar" aria-valuenow={upload.progress} aria-valuemin={0} aria-valuemax={100} aria-label={`Uploading ${upload.fileName}`}>
                        <div className="h-full bg-primary rounded-full transition-[width]" style={{ width: `${upload.progress}%` }} />
                    </div>
                    {upload.status === 'uploading' ? (
                        <button
                            type="button"
                            aria-label={`Cancel upload of ${upload.fileName}`}
                            className="inline-flex items-center justify-center size-5 rounded border-0 text-slate-400 dark:text-zinc-500 hover:text-red-500 cursor-pointer p-0"
                            onClick={upload.cancel}
                        >
                            <span aria-hidden="true">✕</span>
                        </button>
                    ) : null}
                </div>
            ))}
        </div>
    );
});
