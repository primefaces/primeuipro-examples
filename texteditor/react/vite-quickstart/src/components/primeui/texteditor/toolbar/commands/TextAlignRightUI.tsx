import { AlignRight as AlignRightIcon } from '@primeicons/react/align-right';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const TextAlignRightUI = memo(function TextAlignRightUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button
            type="button"
            className={cn('text-editor-toolbar-item', { 'text-editor-toolbar-item-active': state.textAlign === 'right' })}
            aria-pressed={state.textAlign === 'right'}
            aria-label="Align right"
            title="Align Right"
            onClick={() => commands.textAlign('right')}
        >
            <AlignRightIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
