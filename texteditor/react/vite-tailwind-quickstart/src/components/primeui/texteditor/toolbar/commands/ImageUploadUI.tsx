import { Images as ImagesIcon } from '@primeicons/react/images';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const ImageUploadUI = memo(function ImageUploadUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button
            type="button"
            className="inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
            disabled={state.hasImageUploadPlaceholder}
            aria-label="Upload images"
            title="Upload Images"
            onClick={() => commands.uploadImages()}
        >
            <ImagesIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
        </button>
    );
});
