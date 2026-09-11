import { ListOl as ListOlIcon } from '@primeicons/react/list-ol';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const OrderedListUI = memo(function OrderedListUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button type="button" className={cn('text-editor-toolbar-item', { 'text-editor-toolbar-item-active': state.orderedList })} aria-pressed={state.orderedList} aria-label="Ordered list" title="Ordered List" onClick={() => commands.orderedList()}>
            <ListOlIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
