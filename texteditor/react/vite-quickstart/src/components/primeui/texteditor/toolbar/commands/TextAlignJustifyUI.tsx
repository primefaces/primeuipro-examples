import { AlignJustify as AlignJustifyIcon } from '@primeicons/react/align-justify';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const TextAlignJustifyUI = memo(function TextAlignJustifyUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button
            type="button"
            className={cn('text-editor-toolbar-item', { 'text-editor-toolbar-item-active': state.textAlign === 'justify' })}
            aria-pressed={state.textAlign === 'justify'}
            aria-label="Align justify"
            title="Justify"
            onClick={() => commands.textAlign('justify')}
        >
            <AlignJustifyIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
