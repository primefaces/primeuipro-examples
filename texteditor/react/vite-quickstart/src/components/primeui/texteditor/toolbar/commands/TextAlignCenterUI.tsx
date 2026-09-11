import { AlignCenter as AlignCenterIcon } from '@primeicons/react/align-center';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const TextAlignCenterUI = memo(function TextAlignCenterUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button
            type="button"
            className={cn('text-editor-toolbar-item', { 'text-editor-toolbar-item-active': state.textAlign === 'center' })}
            aria-pressed={state.textAlign === 'center'}
            aria-label="Align center"
            title="Align Center"
            onClick={() => commands.textAlign('center')}
        >
            <AlignCenterIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
