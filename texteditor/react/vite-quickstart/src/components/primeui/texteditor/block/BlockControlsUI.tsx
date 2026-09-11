import { EllipsisV as EllipsisVIcon } from '@primeicons/react/ellipsis-v';
import { Plus as PlusIcon } from '@primeicons/react/plus';
import { useBlockControlsContext } from '@primeui/react-texteditor';
import { memo } from 'react';

export const BlockControlsUI = memo(function BlockControlsUI() {
    const { index, addBlock, onDragStart, onDragEnd, onDragHandleClick } = useBlockControlsContext();

    return (
        <div className="text-editor-block-controls-content">
            <button type="button" className="text-editor-block-add" aria-label="Add block below" title="Add block below" onClick={() => addBlock(index)}>
                <PlusIcon />
            </button>
            <button
                type="button"
                className="text-editor-block-drag-handle"
                aria-label="Block options"
                aria-haspopup="menu"
                draggable
                title="Drag to reorder"
                onDragStart={(e) => onDragStart(index, e)}
                onDragEnd={onDragEnd}
                onClick={(e) => onDragHandleClick(index, e)}
            >
                <EllipsisVIcon />
            </button>
        </div>
    );
});
