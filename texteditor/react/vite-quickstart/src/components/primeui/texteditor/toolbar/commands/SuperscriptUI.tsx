import { Superscript as SuperscriptIcon } from '@primeicons/react/superscript';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const SuperscriptUI = memo(function SuperscriptUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button type="button" className={cn('text-editor-toolbar-item', { 'text-editor-toolbar-item-active': state.superscript })} aria-pressed={state.superscript} aria-label="Superscript" title="Superscript" onClick={() => commands.superscript()}>
            <SuperscriptIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
