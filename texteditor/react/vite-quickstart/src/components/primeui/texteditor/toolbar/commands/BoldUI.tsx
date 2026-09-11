import { Bold as BoldIcon } from '@primeicons/react/bold';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const BoldUI = memo(function BoldUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button type="button" className={cn('text-editor-toolbar-item', { 'text-editor-toolbar-item-active': state.bold })} aria-pressed={state.bold} aria-label="Bold" title="Bold" onClick={() => commands.bold()}>
            <BoldIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
