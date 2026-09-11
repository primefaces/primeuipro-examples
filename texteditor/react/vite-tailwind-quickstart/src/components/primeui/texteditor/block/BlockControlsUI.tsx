import { EllipsisV } from '@primeicons/react/ellipsis-v';
import { Plus as PlusIcon } from '@primeicons/react/plus';
import { useBlockControlsContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const BlockControlsUI = memo(function BlockControlsUI() {
    const { index, addBlock, onDragStart, onDragEnd, onDragHandleClick } = useBlockControlsContext();

    return (
        <div className="flex items-center gap-0.5 mt-1">
            <button
                type="button"
                className="inline-flex items-center justify-center size-5 border border-transparent rounded-full cursor-pointer text-slate-500 dark:text-zinc-400 hover:border-slate-300 dark:hover:border-zinc-600 text-sm p-0"
                title="Add block below"
                aria-label="Add block below"
                onClick={() => addBlock(index)}
            >
                <PlusIcon />
            </button>
            <button
                type="button"
                className="inline-flex items-center justify-center size-5 border border-transparent rounded-full cursor-grab active:cursor-grabbing tracking-[-2px] text-slate-500 dark:text-zinc-400 hover:border-slate-300 dark:hover:border-zinc-600 text-sm p-0"
                draggable
                title="Drag to reorder"
                aria-label="Block options"
                aria-haspopup="menu"
                onDragStart={(e) => onDragStart(index, e)}
                onDragEnd={onDragEnd}
                onClick={(e) => onDragHandleClick(index, e)}
            >
                <EllipsisV />
            </button>
        </div>
    );
});
