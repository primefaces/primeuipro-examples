import { Minus as HorizontalRuleIcon } from '@primeicons/react/minus';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const HorizontalRuleUI = memo(function HorizontalRuleUI() {
    const { commands } = useTextEditorContext();

    return (
        <button type="button" className="text-editor-toolbar-item" aria-label="Horizontal rule" title="Horizontal Rule" onClick={() => commands.insertHorizontalRule()}>
            <HorizontalRuleIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
