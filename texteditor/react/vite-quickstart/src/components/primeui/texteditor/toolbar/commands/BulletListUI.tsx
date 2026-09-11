import { List as ListIcon } from '@primeicons/react/list';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const BulletListUI = memo(function BulletListUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button type="button" className={cn('text-editor-toolbar-item', { 'text-editor-toolbar-item-active': state.bulletList })} aria-pressed={state.bulletList} aria-label="Bullet list" title="Bullet List" onClick={() => commands.bulletList()}>
            <ListIcon className="text-editor-toolbar-item-icon" />
        </button>
    );
});
