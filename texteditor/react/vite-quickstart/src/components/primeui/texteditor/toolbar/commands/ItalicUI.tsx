import { Italic as ItalicIcon } from '@primeicons/react/italic';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const ItalicUI = memo(function ItalicUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button type="button" className={cn('text-editor-toolbar-item', { 'text-editor-toolbar-item-active': state.italic })} aria-pressed={state.italic} aria-label="Italic" title="Italic" onClick={() => commands.italic()}>
            <ItalicIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
