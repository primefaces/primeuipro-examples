import { Images as ImagesIcon } from '@primeicons/react/images';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const ImageUploadUI = memo(function ImageUploadUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button type="button" className="text-editor-toolbar-item" disabled={state.hasImageUploadPlaceholder} aria-label="Upload images" title="Upload Images" onClick={() => commands.uploadImages()}>
            <ImagesIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
