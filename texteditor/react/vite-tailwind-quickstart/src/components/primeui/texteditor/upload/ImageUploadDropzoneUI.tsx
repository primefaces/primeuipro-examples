import { Image as ImageIcon } from '@primeicons/react/image';
import { Times as TimesIcon } from '@primeicons/react/times';
import { useUploadContext } from '@primeui/react-texteditor';
import { memo, useCallback } from 'react';

export const ImageUploadDropzoneUI = memo(function ImageUploadDropzoneUI() {
    const { selectFiles, onDrop, dismiss } = useUploadContext();
    const allowDrop = useCallback((event: React.DragEvent) => event.preventDefault(), []);

    return (
        <div className="relative w-full">
            <button
                type="button"
                className="flex flex-col items-center gap-2 p-6 border-2 border-dashed border-slate-300 dark:border-zinc-600 rounded-lg cursor-pointer w-full bg-transparent"
                onClick={selectFiles}
                onDragOver={allowDrop}
                onDrop={onDrop}
            >
                <ImageIcon className="size-8 text-slate-400 dark:text-zinc-500" />
                <span className="text-sm text-slate-500 dark:text-zinc-400">Click to upload images or drag and drop</span>
            </button>
            <button
                type="button"
                aria-label="Cancel upload"
                className="absolute top-2 right-2 inline-flex items-center justify-center size-6 rounded-full bg-white dark:bg-zinc-800 text-slate-400 dark:text-zinc-500 hover:bg-slate-100 dark:hover:bg-zinc-700 hover:text-slate-600 dark:hover:text-zinc-300"
                onClick={dismiss}
            >
                <TimesIcon className="size-3" />
            </button>
        </div>
    );
});
