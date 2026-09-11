import { AlignLeft as AlignLeftIcon } from '@primeicons/react/align-left';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const TextAlignLeftUI = memo(function TextAlignLeftUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button
            type="button"
            className={cn('text-editor-toolbar-item', { 'text-editor-toolbar-item-active': state.textAlign === 'left' })}
            aria-pressed={state.textAlign === 'left'}
            aria-label="Align left"
            title="Align Left"
            onClick={() => commands.textAlign('left')}
        >
            <AlignLeftIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
