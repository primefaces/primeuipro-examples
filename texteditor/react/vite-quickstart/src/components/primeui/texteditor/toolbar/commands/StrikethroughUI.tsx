import { Strikethrough as StrikethroughIcon } from '@primeicons/react/strikethrough';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const StrikethroughUI = memo(function StrikethroughUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button
            type="button"
            className={cn('text-editor-toolbar-item', { 'text-editor-toolbar-item-active': state.strikethrough })}
            aria-pressed={state.strikethrough}
            aria-label="Strikethrough"
            title="Strikethrough"
            onClick={() => commands.strikethrough()}
        >
            <StrikethroughIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
