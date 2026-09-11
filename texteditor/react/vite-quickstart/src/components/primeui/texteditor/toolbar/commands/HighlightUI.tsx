import { Highlighter as HighlighterIcon } from '@primeicons/react/highlighter';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const HighlightUI = memo(function HighlightUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button type="button" className={cn('text-editor-toolbar-item', { 'text-editor-toolbar-item-active': state.highlight })} aria-pressed={state.highlight} aria-label="Highlight" title="Highlight" onClick={() => commands.highlight()}>
            <HighlighterIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
