import { ListOl as ListOlIcon } from '@primeicons/react/list-ol';
import { useTextEditorContext } from '@primeui/react-texteditor';
import { cn } from '@primeuix/utils';
import { memo } from 'react';

export const OrderedListUI = memo(function OrderedListUI() {
    const { commands, state } = useTextEditorContext();

    return (
        <button
            type="button"
            className={cn('inline-flex items-center justify-center size-7 rounded hover:bg-slate-100 dark:hover:bg-zinc-700 border-0 cursor-pointer', { 'bg-slate-200 dark:bg-zinc-600': state.orderedList })}
            aria-pressed={state.orderedList}
            aria-label="Ordered list"
            title="Ordered List"
            onClick={() => commands.orderedList()}
        >
            <ListOlIcon className="size-3.5 text-slate-600 dark:text-zinc-400" />
        </button>
    );
});
