import { Subscript as SubscriptIcon } from '@primeicons/react/subscript';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const SubscriptUI = memo(function SubscriptUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button type="button" className={cn('text-editor-toolbar-item', { 'text-editor-toolbar-item-active': state.subscript })} aria-pressed={state.subscript} aria-label="Subscript" title="Subscript" onClick={() => commands.subscript()}>
            <SubscriptIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
