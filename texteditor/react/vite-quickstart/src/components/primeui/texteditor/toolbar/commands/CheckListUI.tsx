import { CheckSquare as CheckSquareIcon } from '@primeicons/react/check-square';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const CheckListUI = memo(function CheckListUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button type="button" className={cn('text-editor-toolbar-item', { 'text-editor-toolbar-item-active': state.checkList })} aria-pressed={state.checkList} aria-label="Check list" title="Check List" onClick={() => commands.checkList()}>
            <CheckSquareIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
