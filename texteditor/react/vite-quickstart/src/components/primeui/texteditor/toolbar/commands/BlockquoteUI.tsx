import { BlockQuote as BlockQuoteIcon } from '@primeicons/react/block-quote';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const BlockquoteUI = memo(function BlockquoteUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button type="button" className={cn('text-editor-toolbar-item', { 'text-editor-toolbar-item-active': state.blockquote })} aria-pressed={state.blockquote} aria-label="Blockquote" title="Blockquote" onClick={() => commands.blockquote()}>
            <BlockQuoteIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
