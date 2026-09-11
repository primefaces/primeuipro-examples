import { Underline as UnderlineIcon } from '@primeicons/react/underline';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const UnderlineUI = memo(function UnderlineUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button type="button" className={cn('text-editor-toolbar-item', { 'text-editor-toolbar-item-active': state.underline })} aria-pressed={state.underline} aria-label="Underline" title="Underline" onClick={() => commands.underline()}>
            <UnderlineIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
